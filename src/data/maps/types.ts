import type { Frame, LonLat } from "@/lib/mapGeometry";

/** Where a place's name sits next to its pin. */
export type LabelSide = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export type Place = {
  name: string;
  /** [longitude, latitude] in degrees. */
  at: LonLat;
  /** Chapter references, e.g. "12:6; 33:18". */
  refs: string;
  /** One or two sentences on what happens here. */
  note: string;
  /** Minor places are a small dot whose name shows only on wide screens. */
  isMinor?: boolean;
  label?: LabelSide;
  /** For sites whose location is debated: the other proposals, briefly. */
  debated?: string;
};

export type Route = {
  name: string;
  /** Place names from the same map, or [lon, lat] waypoints between them. */
  via: (string | LonLat)[];
  /** Side trips and returns are drawn quieter than the main journey. */
  isSecondary?: boolean;
};

export type RegionLabel = {
  name: string;
  at: LonLat;
  kind: "land" | "water";
};

/** A shaded area, such as a city's walls or a kingdom's extent. */
export type Area = {
  name: string;
  points: LonLat[];
};

export type BookMap = {
  title: string;
  /** Chapters the map covers, e.g. "Genesis 11–12". */
  covers: string;
  caption: string;
  /** [west, south, east, north] in degrees. */
  frame: Frame;
  places: Place[];
  routes?: Route[];
  regions?: RegionLabel[];
  areas?: Area[];
};
