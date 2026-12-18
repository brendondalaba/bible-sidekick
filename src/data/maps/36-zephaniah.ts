import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const ZEPHANIAH: BookMap[] = [
  {
    title: "The day of the Lord on every side",
    covers: "Zephaniah 1–3",
    caption:
      "Zephaniah announced judgment west, east, south and north of Judah, and on Jerusalem itself, before promising a humble remnant over whom God will rejoice with singing (3:17).",
    frame: [29.0, 21.4, 46.0, 37.6],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:4–13; 3:1–20",
        "God would search Jerusalem with lamps, yet one day sing over His restored people.",
        { label: "w" }
      ),
      place(
        "Philistia",
        AT.ashkelon,
        "2:4–7",
        'West: "Gaza will be abandoned and Ashkelon left in ruins."',
        { label: "w" }
      ),
      minor(
        "Moab and Ammon",
        AT.rabbah,
        "2:8–11",
        "East: they insulted God's people and would become like Sodom.",
        { label: "e" }
      ),
      place(
        "Cush",
        [31.6, 22.3],
        "2:12",
        'South: "You Cushites, too, will be slain by my sword." Cush (Nubia) lay up the Nile, beyond Egypt\'s southern border.',
        { label: "e" }
      ),
      place(
        "Nineveh",
        AT.nineveh,
        "2:13–15",
        "North: the carefree city would become a desolate place for wild animals.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [31.5, 33.6]),
      land("Assyria", [43.0, 35.4]),
      land("Egypt", [30.3, 27.0]),
      water("Red Sea", [35.6, 25.0]),
      land("Arabian Desert", [40.0, 30.0]),
    ],
  },
];
