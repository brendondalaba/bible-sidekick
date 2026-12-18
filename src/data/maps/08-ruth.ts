import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const RUTH: BookMap[] = [
  {
    title: "From Bethlehem to Moab and back",
    covers: "Ruth 1–4",
    caption:
      "A famine drove Naomi's family from Bethlehem to Moab, about 50 miles away across the Jordan. She came home a widow with her Moabite daughter-in-law, Ruth, who chose Israel's God as her own.",
    frame: [34.75, 30.9, 36.3, 32.15],
    places: [
      place(
        "Bethlehem",
        AT.bethlehem,
        "1:1–2, 19–22; 2–4",
        "Ruth gleaned in Boaz's fields here. Boaz redeemed the family land and married her, and their great-grandson was King David.",
        { label: "w" }
      ),
      place(
        "Moab",
        AT.kirHareseth,
        "1:1–18",
        'Naomi\'s husband and sons died here. Ruth told her, "Where you go I will go, and your God will be my God."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Naomi's journey",
        via: [
          "Bethlehem",
          [35.3, 31.82],
          [35.5, 31.84],
          [35.68, 31.8],
          [35.8, 31.5],
          "Moab",
        ],
      },
    ],
    regions: [
      water("Dead Sea", [35.48, 31.45]),
      land("Judah", [35.0, 31.45]),
      land("Moab", [35.9, 31.4]),
      land("Ammon", [36.0, 31.95]),
    ],
  },
];
