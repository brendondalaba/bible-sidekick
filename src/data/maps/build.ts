/*
 * Shorthand for writing map data, plus frames and labels that many maps share.
 */
import type { Frame, LonLat } from "@/lib/mapGeometry";
import type { Area, Place, RegionLabel } from "./types";

/** A place: name, [lon, lat], chapter refs, note, and any extras. */
export function place(
  name: string,
  at: LonLat,
  refs: string,
  note: string,
  extra: Partial<Place> = {}
): Place {
  return { name, at, refs, note, ...extra };
}

/** A minor place: a dot whose name shows when there is room. */
export function minor(
  name: string,
  at: LonLat,
  refs: string,
  note: string,
  extra: Partial<Place> = {}
): Place {
  return { name, at, refs, note, isMinor: true, ...extra };
}

export const land = (name: string, at: LonLat): RegionLabel => ({
  name,
  at,
  kind: "land",
});

export const water = (name: string, at: LonLat): RegionLabel => ({
  name,
  at,
  kind: "water",
});

/** The whole land of Israel, Dan to Beersheba, with the Transjordan. */
export const FRAME_LAND: Frame = [33.95, 30.45, 36.75, 33.8];
/** Judah, Benjamin and the coastal plain. */
export const FRAME_JUDAH: Frame = [34.35, 31.15, 35.85, 32.42];
/** Galilee and the Sea of Galilee. */
export const FRAME_GALILEE: Frame = [34.9, 32.45, 36.0, 33.4];
/** Egypt to Mesopotamia. */
export const FRAME_NEAR_EAST: Frame = [29.0, 26.5, 50.5, 39.0];
/** The Persian Empire's heartland and the west. */
export const FRAME_PERSIA: Frame = [29.0, 25.5, 54.0, 39.5];
/** Greece, Asia Minor and the eastern Mediterranean. */
export const FRAME_AEGEAN: Frame = [19.6, 34.3, 31.0, 42.3];

export const LAND_REGIONS: RegionLabel[] = [
  water("Mediterranean Sea", [34.35, 32.75]),
  water("Dead Sea", [35.48, 31.45]),
  land("Negev", [34.85, 30.85]),
  land("Gilead", [35.95, 32.25]),
  land("Moab", [35.85, 31.3]),
  land("Galilee", [35.35, 32.98]),
];

export const JUDAH_REGIONS: RegionLabel[] = [
  water("Mediterranean Sea", [34.55, 32.05]),
  water("Dead Sea", [35.5, 31.45]),
  land("Shephelah", [34.85, 31.45]),
];

export const NEAR_EAST_REGIONS: RegionLabel[] = [
  water("Mediterranean Sea", [31.0, 33.6]),
  water("Persian Gulf", [49.3, 28.9]),
  water("Red Sea", [35.0, 26.9]),
  land("Egypt", [30.6, 28.0]),
  land("Mesopotamia", [42.6, 35.6]),
  land("Arabian Desert", [40.5, 30.5]),
];

/** Tribal territories after Joshua divided the land. */
export const TRIBE_REGIONS: RegionLabel[] = [
  water("Mediterranean Sea", [34.3, 32.4]),
  water("Dead Sea", [35.48, 31.45]),
  land("Asher", [35.2, 33.0]),
  land("Naphtali", [35.55, 33.25]),
  land("Zebulun", [35.25, 32.78]),
  land("Issachar", [35.45, 32.6]),
  land("Manasseh", [35.15, 32.4]),
  land("Ephraim", [35.05, 32.1]),
  land("Benjamin", [35.35, 31.82]),
  land("Dan", [34.82, 31.9]),
  land("Judah", [35.0, 31.35]),
  land("Simeon", [34.7, 31.15]),
  land("Reuben", [35.82, 31.55]),
  land("Gad", [35.85, 32.1]),
  land("E. Manasseh", [36.2, 32.6]),
];

/** Waypoints of the road from Judah to Babylon, up the Fertile Crescent. */
export const EXILE_ROUTE: LonLat[] = [
  [35.6, 33.2],
  [36.2, 34.0],
  [36.55, 34.45],
  [37.4, 35.6],
  [38.3, 36.2],
  [39.6, 35.6],
  [40.8, 34.6],
  [42.2, 33.7],
  [43.6, 32.9],
];

/** The same road home. */
export const RETURN_ROUTE: LonLat[] = [...EXILE_ROUTE].reverse();

/** Jerusalem and the Mount of Olives in Jesus' day. */
export const FRAME_JERUSALEM: Frame = [35.222, 31.7672, 35.2665, 31.7842];

/** Approximate city walls and temple courts in Jesus' time (before Agrippa's third wall). */
export const JERUSALEM_AREAS: Area[] = [
  {
    name: "City walls",
    points: [
      [35.2275, 31.7765],
      [35.2305, 31.778],
      [35.2318, 31.78],
      [35.2335, 31.7808],
      [35.2368, 31.78],
      [35.2367, 31.7765],
      [35.2358, 31.7712],
      [35.2348, 31.77],
      [35.2318, 31.7702],
      [35.2287, 31.7718],
      [35.2275, 31.774],
    ],
  },
  {
    name: "Temple courts",
    points: [
      [35.2338, 31.7807],
      [35.2367, 31.78],
      [35.2366, 31.7766],
      [35.2345, 31.7762],
    ],
  },
];

export const JERUSALEM_REGIONS: RegionLabel[] = [
  land("Kidron Valley", [35.2388, 31.774]),
  land("Mount of Olives", [35.2468, 31.776]),
  land("Upper City", [35.2305, 31.7745]),
];

export const GOLGOTHA_DEBATE =
  "The Church of the Holy Sepulchre (shown) has marked the site since the 4th century. Some prefer the Garden Tomb, a little to the north.";
