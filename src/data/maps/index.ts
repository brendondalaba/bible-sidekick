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
import { JOB } from "./18-job";
import { ISAIAH } from "./23-isaiah";
import { JEREMIAH } from "./24-jeremiah";
import { LAMENTATIONS } from "./25-lamentations";
import { EZEKIEL } from "./26-ezekiel";
import { DANIEL } from "./27-daniel";
import { HOSEA } from "./28-hosea";
import { JOEL } from "./29-joel";
import { AMOS } from "./30-amos";
import { OBADIAH } from "./31-obadiah";
import { JONAH } from "./32-jonah";
import { MICAH } from "./33-micah";
import { NAHUM } from "./34-nahum";
import { HABAKKUK } from "./35-habakkuk";
import { ZEPHANIAH } from "./36-zephaniah";
import { ZECHARIAH } from "./38-zechariah";
import { MATTHEW } from "./40-matthew";
import { MARK } from "./41-mark";
import { LUKE } from "./42-luke";
import { JOHN } from "./43-john";
import { ACTS } from "./44-acts";
import { ROMANS } from "./45-romans";
import { FIRST_CORINTHIANS } from "./46-1-corinthians";
import { SECOND_CORINTHIANS } from "./47-2-corinthians";
import { GALATIANS } from "./48-galatians";
import { EPHESIANS } from "./49-ephesians";
import { PHILIPPIANS } from "./50-philippians";
import { COLOSSIANS } from "./51-colossians";
import { FIRST_THESSALONIANS } from "./52-1-thessalonians";
import { SECOND_THESSALONIANS } from "./53-2-thessalonians";
import { FIRST_TIMOTHY } from "./54-1-timothy";
import { SECOND_TIMOTHY } from "./55-2-timothy";
import { TITUS } from "./56-titus";
import { PHILEMON } from "./57-philemon";
import { FIRST_PETER } from "./60-1-peter";
import { REVELATION } from "./66-revelation";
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
  "18-job": JOB,
  "23-isaiah": ISAIAH,
  "24-jeremiah": JEREMIAH,
  "25-lamentations": LAMENTATIONS,
  "26-ezekiel": EZEKIEL,
  "27-daniel": DANIEL,
  "28-hosea": HOSEA,
  "29-joel": JOEL,
  "30-amos": AMOS,
  "31-obadiah": OBADIAH,
  "32-jonah": JONAH,
  "33-micah": MICAH,
  "34-nahum": NAHUM,
  "35-habakkuk": HABAKKUK,
  "36-zephaniah": ZEPHANIAH,
  "38-zechariah": ZECHARIAH,
  "40-matthew": MATTHEW,
  "41-mark": MARK,
  "42-luke": LUKE,
  "43-john": JOHN,
  "44-acts": ACTS,
  "45-romans": ROMANS,
  "46-1-corinthians": FIRST_CORINTHIANS,
  "47-2-corinthians": SECOND_CORINTHIANS,
  "48-galatians": GALATIANS,
  "49-ephesians": EPHESIANS,
  "50-philippians": PHILIPPIANS,
  "51-colossians": COLOSSIANS,
  "52-1-thessalonians": FIRST_THESSALONIANS,
  "53-2-thessalonians": SECOND_THESSALONIANS,
  "54-1-timothy": FIRST_TIMOTHY,
  "55-2-timothy": SECOND_TIMOTHY,
  "56-titus": TITUS,
  "57-philemon": PHILEMON,
  "60-1-peter": FIRST_PETER,
  "66-revelation": REVELATION,
};
