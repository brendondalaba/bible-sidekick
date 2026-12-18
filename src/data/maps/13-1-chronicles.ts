import { FRAME_LAND, land, minor, place, TRIBE_REGIONS, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const FIRST_CHRONICLES: BookMap[] = [
  {
    title: "The tribes of Israel",
    covers: "1 Chronicles 1–9",
    caption:
      "The long genealogies trace every tribe from Adam to the return from exile, reminding a small, rebuilt Israel that they were still God's people with a place in His land.",
    frame: FRAME_LAND,
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "9:1–34",
        "The genealogies end with those who resettled Jerusalem after the exile, including priests, Levites and gatekeepers.",
        { label: "e" }
      ),
      place(
        "Hebron",
        AT.hebron,
        "3:1–4; 6:55",
        "David's first capital, and a Levitical city in Judah.",
        { label: "w" }
      ),
      minor(
        "Gibeon",
        AT.gibeon,
        "8:29–40; 9:35–44",
        "Home of Saul's ancestors in Benjamin.",
        { label: "w" }
      ),
      minor(
        "Beersheba",
        AT.beersheba,
        "4:28",
        "One of the towns of Simeon, in the far south.",
        { label: "w" }
      ),
      minor(
        "Dan",
        AT.dan,
        "21:2",
        '"From Beersheba to Dan": the whole land, south to north.',
        { label: "w" }
      ),
    ],
    regions: TRIBE_REGIONS,
  },
  {
    title: "David's reign",
    covers: "1 Chronicles 11–21",
    caption:
      "Chronicles tells David's story with a focus on worship: bringing the ark to Jerusalem, organizing the Levites, and preparing for the temple his son would build.",
    frame: [33.6, 29.5, 39.0, 35.8],
    places: [
      place(
        "Hebron",
        AT.hebron,
        "11:1–3; 12:23–40",
        "All Israel came to Hebron to make David king.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "11:4–9; 15:1–16:43; 21:18–22:1",
        "David took the city, brought up the ark with music and joy, and bought Araunah's threshing floor, the future temple site.",
        { label: "w" }
      ),
      minor(
        "Kiriath Jearim",
        AT.kiriathJearim,
        "13:1–14",
        "The first attempt to move the ark ended when Uzzah died.",
        { label: "w" }
      ),
      place(
        "Rabbah",
        AT.rabbah,
        "19:1–20:3",
        "David's army defeated the Ammonites and their Aramean allies.",
        { label: "e" }
      ),
      place(
        "Damascus",
        AT.damascus,
        "18:5–6",
        "David placed garrisons in Aram of Damascus.",
        { label: "e" }
      ),
      place(
        "Hamath",
        AT.hamath,
        "18:9–10",
        "King Tou of Hamath sent gifts after David defeated Hadadezer of Zobah.",
        { label: "e" }
      ),
      minor(
        "Gath",
        AT.gath,
        "18:1; 20:4–8",
        "David took Gath from the Philistines; his men killed the last of the giants.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.5, 33.6]),
      water("Dead Sea", [35.5, 31.4]),
      land("Edom", [35.6, 30.4]),
      land("Moab", [35.9, 31.25]),
      land("Zobah", [36.7, 34.2]),
      land("Israel", [35.2, 32.3]),
    ],
  },
];
