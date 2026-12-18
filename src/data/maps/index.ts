/*
 * Maps for each book's Maps tab, keyed by book id. A book without an entry has
 * no Maps tab (mostly poetry and teaching that isn't tied to places).
 *
 * Coordinates are [longitude, latitude]. Where a site is debated, the map shows
 * the traditional location and the place's `debated` note names the others.
 */
import { GENESIS } from "./01-genesis";
import { EXODUS } from "./02-exodus";
import { ACTS } from "./44-acts";
import type { BookMap } from "./types";

export const MAPS: Record<string, BookMap[]> = {
  "01-genesis": GENESIS,
  "02-exodus": EXODUS,
  "44-acts": ACTS,
};
