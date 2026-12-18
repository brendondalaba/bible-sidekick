/*
 * Maps for each book's Maps tab, keyed by book id. A book without an entry has
 * no Maps tab: poetry, wisdom and letters that aren't tied to places.
 *
 * Coordinates are [longitude, latitude]. Where a site is debated, the map shows
 * the traditional location and the place's `debated` note names the others.
 */
import { GENESIS } from "./01-genesis";
import { EXODUS } from "./02-exodus";
import { LEVITICUS } from "./03-leviticus";
import { NUMBERS } from "./04-numbers";
import { DEUTERONOMY } from "./05-deuteronomy";
import { JOSHUA } from "./06-joshua";
import { JUDGES } from "./07-judges";
import { RUTH } from "./08-ruth";
import { FIRST_SAMUEL } from "./09-1-samuel";
import { SECOND_SAMUEL } from "./10-2-samuel";
import { FIRST_KINGS } from "./11-1-kings";
import { SECOND_KINGS } from "./12-2-kings";
import { FIRST_CHRONICLES } from "./13-1-chronicles";
import { SECOND_CHRONICLES } from "./14-2-chronicles";
import { EZRA } from "./15-ezra";
import { NEHEMIAH } from "./16-nehemiah";
import { ESTHER } from "./17-esther";
import { ACTS } from "./44-acts";
import type { BookMap } from "./types";

export const MAPS: Record<string, BookMap[]> = {
  "01-genesis": GENESIS,
  "02-exodus": EXODUS,
  "03-leviticus": LEVITICUS,
  "04-numbers": NUMBERS,
  "05-deuteronomy": DEUTERONOMY,
  "06-joshua": JOSHUA,
  "07-judges": JUDGES,
  "08-ruth": RUTH,
  "09-1-samuel": FIRST_SAMUEL,
  "10-2-samuel": SECOND_SAMUEL,
  "11-1-kings": FIRST_KINGS,
  "12-2-kings": SECOND_KINGS,
  "13-1-chronicles": FIRST_CHRONICLES,
  "14-2-chronicles": SECOND_CHRONICLES,
  "15-ezra": EZRA,
  "16-nehemiah": NEHEMIAH,
  "17-esther": ESTHER,
  "44-acts": ACTS,
};
