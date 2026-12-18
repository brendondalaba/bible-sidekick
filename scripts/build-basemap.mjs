/*
 * Builds src/data/maps/basemap.json, the coastlines, lakes and rivers that every
 * map in the Maps tab is drawn on.
 *
 * Source: Natural Earth 1:10m (public domain), https://www.naturalearthdata.com.
 * Download these three files from
 * https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
 * into one folder, then run:
 *
 *   node scripts/build-basemap.mjs <folder>
 *
 *   ne_10m_land.geojson
 *   ne_10m_lakes.geojson
 *   ne_10m_rivers_lake_centerlines.geojson
 *
 * The output is cropped to the Bible lands (Italy to Persia, Egypt to the Black
 * Sea), lightly simplified and rounded so it stays small. Each map then picks the
 * pieces inside its own frame at build time (src/lib/mapGeometry.ts).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [, , folder] = process.argv;
if (!folder) {
  console.error("Usage: node scripts/build-basemap.mjs <natural-earth-folder>");
  process.exit(1);
}

// [west, south, east, north] in degrees.
const BOUNDS = [6, 21, 54, 46];
// About 300 m; each map simplifies further for its own scale.
const TOLERANCE = 0.003;
const DECIMALS = 3;

// Ancient features only: modern reservoirs and canals are left out.
const LAKES = new Set([
  "Dead Sea",
  "Sea of Galilee",
  "Great Bitter Lake",
  "Lake Van",
  "Lake Urmia",
  "Lake Tuz",
  "Lake Sevan",
  "Beyşehir",
  "Eğirdir",
  "Lago di Bracciano",
  "Lake Hammar",
]);
const RIVERS = {
  Nile: "Nile",
  "Damietta Branch": "Nile",
  "Rosetta Branch": "Nile",
  Jordan: "Jordan",
  Euphrates: "Euphrates",
  "Al Furat": "Euphrates",
  Firat: "Euphrates",
  Tigris: "Tigris",
  Dicle: "Tigris",
  "Shatt al Arab": "Shatt al Arab",
  Tevere: "Tiber",
};

const read = name => JSON.parse(readFileSync(join(folder, name), "utf8"));

const [W, S, E, N] = BOUNDS;
const inside = {
  left: p => p[0] >= W,
  right: p => p[0] <= E,
  bottom: p => p[1] >= S,
  top: p => p[1] <= N,
};
const cross = {
  left: (a, b) => [W, a[1] + ((b[1] - a[1]) * (W - a[0])) / (b[0] - a[0])],
  right: (a, b) => [E, a[1] + ((b[1] - a[1]) * (E - a[0])) / (b[0] - a[0])],
  bottom: (a, b) => [a[0] + ((b[0] - a[0]) * (S - a[1])) / (b[1] - a[1]), S],
  top: (a, b) => [a[0] + ((b[0] - a[0]) * (N - a[1])) / (b[1] - a[1]), N],
};

// Sutherland-Hodgman: clips one closed ring to the bounds.
function clipRing(ring) {
  let output = ring;
  for (const edge of ["left", "right", "bottom", "top"]) {
    const input = output;
    output = [];
    for (let i = 0; i < input.length; i++) {
      const current = input[i];
      const previous = input[(i + input.length - 1) % input.length];
      const isIn = inside[edge](current);
      const wasIn = inside[edge](previous);
      if (isIn) {
        if (!wasIn) output.push(cross[edge](previous, current));
        output.push(current);
      } else if (wasIn) {
        output.push(cross[edge](previous, current));
      }
    }
    if (output.length === 0) return [];
  }
  return output;
}

// Splits a line where it leaves the bounds.
function clipLine(line) {
  const pieces = [];
  let piece = [];
  for (const p of line) {
    if (p[0] >= W && p[0] <= E && p[1] >= S && p[1] <= N) piece.push(p);
    else if (piece.length) {
      pieces.push(piece);
      piece = [];
    }
  }
  if (piece.length > 1) pieces.push(piece);
  return pieces.filter(p => p.length > 1);
}

function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const dx = bx - ax;
    const dy = by - ay;
    const length = Math.hypot(dx, dy) || 1;
    let maxDistance = 0;
    let index = 0;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      const distance =
        dx === 0 && dy === 0
          ? Math.hypot(px - ax, py - ay)
          : Math.abs(dy * px - dx * py + bx * ay - by * ax) / length;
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
  return points.filter((_, i) => keep[i]);
}

const round = points =>
  points.map(([x, y]) => [+x.toFixed(DECIMALS), +y.toFixed(DECIMALS)]);

function polygons(geometry) {
  if (geometry.type === "Polygon") return [geometry.coordinates];
  if (geometry.type === "MultiPolygon") return geometry.coordinates;
  return [];
}

function lines(geometry) {
  if (geometry.type === "LineString") return [geometry.coordinates];
  if (geometry.type === "MultiLineString") return geometry.coordinates;
  return [];
}

function ringsOf(features, accept = () => true) {
  const rings = [];
  for (const feature of features) {
    if (!accept(feature)) continue;
    for (const polygon of polygons(feature.geometry)) {
      for (const ring of polygon) {
        const clipped = clipRing(ring);
        if (clipped.length < 4) continue;
        const simple = round(simplify(clipped, TOLERANCE));
        if (simple.length >= 4) rings.push(simple);
      }
    }
  }
  return rings;
}

const land = ringsOf(read("ne_10m_land.geojson").features);
const lakes = ringsOf(read("ne_10m_lakes.geojson").features, feature =>
  LAKES.has(feature.properties.name)
);

const rivers = [];
for (const feature of read("ne_10m_rivers_lake_centerlines.geojson").features) {
  const name = RIVERS[feature.properties.name];
  if (!name) continue;
  for (const line of lines(feature.geometry)) {
    for (const piece of clipLine(line)) {
      rivers.push({ name, points: round(simplify(piece, TOLERANCE)) });
    }
  }
}

const out = {
  source: "Natural Earth 1:10m (public domain)",
  bounds: BOUNDS,
  land,
  lakes,
  rivers,
};
const target = new URL("../src/data/maps/basemap.json", import.meta.url);
writeFileSync(target, `${JSON.stringify(out)}\n`);
const points = [...land, ...lakes, ...rivers.map(r => r.points)].flat().length;
// biome-ignore lint/suspicious/noConsole: a CLI reports what it wrote
console.log(`Wrote ${target.pathname}: ${points} points`);
