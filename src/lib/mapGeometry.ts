/*
 * Turns longitude/latitude into SVG for the Maps tab, at build time.
 *
 * Each map has a frame [west, south, east, north]. Points are projected with a
 * simple equirectangular projection, squeezed east-west by cos(latitude) so the
 * shapes look right at these latitudes. The coastlines, lakes and rivers in
 * basemap.json are clipped to the frame and simplified to the map's scale, so a
 * page only carries the detail it can show.
 */
import basemap from "@/data/maps/basemap.json";

export type LonLat = readonly [number, number];
export type Frame = readonly [number, number, number, number];

/** SVG width in user units; height follows from the frame. */
export const MAP_WIDTH = 1000;
/** Detail finer than this many SVG units is dropped. */
const DETAIL = 0.7;

type Point = [number, number];

export function createProjection(frame: Frame) {
  const [west, south, east, north] = frame;
  const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const scale = MAP_WIDTH / ((east - west) * squeeze);
  const height = Math.round((north - south) * scale);
  const project = ([lon, lat]: LonLat): Point => [
    (lon - west) * squeeze * scale,
    (north - lat) * scale,
  ];
  return { height, project, tolerance: DETAIL / scale };
}

// Sutherland-Hodgman against the frame, with a margin so strokes at the edge
// are not cut short.
function clipRing(ring: Point[], frame: Frame): Point[] {
  const [w, s, e, n] = frame;
  const edges: [(p: Point) => boolean, (a: Point, b: Point) => Point][] = [
    [
      p => p[0] >= w,
      (a, b) => [w, lerp(a[1], b[1], (w - a[0]) / (b[0] - a[0]))],
    ],
    [
      p => p[0] <= e,
      (a, b) => [e, lerp(a[1], b[1], (e - a[0]) / (b[0] - a[0]))],
    ],
    [
      p => p[1] >= s,
      (a, b) => [lerp(a[0], b[0], (s - a[1]) / (b[1] - a[1])), s],
    ],
    [
      p => p[1] <= n,
      (a, b) => [lerp(a[0], b[0], (n - a[1]) / (b[1] - a[1])), n],
    ],
  ];
  let output = ring;
  for (const [isInside, cross] of edges) {
    const input = output;
    output = [];
    for (let i = 0; i < input.length; i++) {
      const current = input[i];
      const previous = input[(i + input.length - 1) % input.length];
      if (isInside(current)) {
        if (!isInside(previous)) output.push(cross(previous, current));
        output.push(current);
      } else if (isInside(previous)) {
        output.push(cross(previous, current));
      }
    }
    if (output.length === 0) return [];
  }
  return output;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clipLine(line: Point[], frame: Frame): Point[][] {
  const [w, s, e, n] = frame;
  const pieces: Point[][] = [];
  let piece: Point[] = [];
  for (const p of line) {
    if (p[0] >= w && p[0] <= e && p[1] >= s && p[1] <= n) {
      piece.push(p);
    } else if (piece.length > 0) {
      pieces.push(piece);
      piece = [];
    }
  }
  pieces.push(piece);
  return pieces.filter(p => p.length > 1);
}

// Douglas-Peucker.
function simplify(points: Point[], tolerance: number): Point[] {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  for (let range = stack.pop(); range; range = stack.pop()) {
    const [first, last] = range;
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const length = Math.hypot(bx - ax, by - ay);
    let maxDistance = 0;
    let index = 0;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      const distance =
        length === 0
          ? Math.hypot(px - ax, py - ay)
          : Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) /
            length;
      if (distance > maxDistance) {
        maxDistance = distance;
        index = i;
      }
    }
    if (maxDistance > tolerance) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i] === 1);
}

const num = (value: number) => Math.round(value * 10) / 10;

export function pathFrom(points: readonly LonLat[], closed: boolean) {
  if (points.length < 2) return "";
  const [first, ...rest] = points;
  const tail = rest.map(([x, y]) => `${num(x)} ${num(y)}`).join("L");
  return `M${num(first[0])} ${num(first[1])}L${tail}${closed ? "Z" : ""}`;
}

/** Coastline, lake and river paths for one map, in SVG units. */
export function basemapPaths(frame: Frame) {
  const { project, tolerance } = createProjection(frame);
  const pad = (frame[2] - frame[0]) * 0.02;
  const clipFrame: Frame = [
    frame[0] - pad,
    frame[1] - pad,
    frame[2] + pad,
    frame[3] + pad,
  ];

  const area = (rings: number[][][]) =>
    rings
      .map(ring => clipRing(ring as Point[], clipFrame))
      .map(ring => simplify(ring, tolerance))
      .filter(ring => ring.length >= 4)
      .map(ring => pathFrom(ring.map(project), true))
      .join("");

  const rivers = basemap.rivers
    .flatMap(river => clipLine(river.points as Point[], clipFrame))
    .map(line => pathFrom(simplify(line, tolerance).map(project), false))
    .join("");

  return { land: area(basemap.land), lakes: area(basemap.lakes), rivers };
}
