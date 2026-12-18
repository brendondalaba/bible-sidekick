import { FRAME_JUDAH, land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_SAMUEL: BookMap[] = [
  {
    title: "David becomes king",
    covers: "2 Samuel 1–6",
    caption:
      "David reigned over Judah from Hebron for seven and a half years while Saul's son ruled the north from Mahanaim. Once all Israel made him king, he captured Jerusalem and brought the ark there.",
    frame: FRAME_JUDAH,
    places: [
      minor(
        "Ziklag",
        AT.ziklag,
        "1:1–16",
        "David heard of Saul's and Jonathan's deaths here, and mourned: \"How the mighty have fallen!\"",
        { label: "e" }
      ),
      place(
        "Hebron",
        AT.hebron,
        "2:1–4; 5:1–5",
        "David was anointed king over Judah here, and later over all Israel.",
        { label: "w" }
      ),
      place(
        "Mahanaim",
        AT.mahanaim,
        "2:8–10",
        "Abner made Saul's son Ish-Bosheth king of the northern tribes, ruling from here.",
        { label: "w" }
      ),
      place(
        "Gibeon",
        AT.gibeon,
        "2:12–32",
        "The two sides met at the pool of Gibeon, and a long war between Saul's house and David's began.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "5:6–12; 6:12–19",
        "David captured the Jebusite stronghold, made it his capital, the City of David, and danced before the Lord as the ark arrived.",
        { label: "e" }
      ),
      minor(
        "Valley of Rephaim",
        [35.2, 31.75],
        "5:17–25",
        "David asked God before each battle and twice defeated the Philistines here.",
        { label: "w" }
      ),
      minor(
        "Kiriath Jearim",
        AT.kiriathJearim,
        "6:1–11",
        "David set out to bring the ark from here. Uzzah died when he touched it.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.55, 32.05]),
      water("Dead Sea", [35.5, 31.45]),
      land("Gilead", [35.72, 32.05]),
    ],
  },
  {
    title: "David's kingdom at its height",
    covers: "2 Samuel 8–12",
    caption:
      "God gave David victory wherever he went (8:6). His rule reached from Edom in the south to the Euphrates region in the north, just as God had promised Abraham.",
    frame: [33.6, 29.5, 39.0, 35.8],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "7:1–17; 11:1–27",
        "God promised David a dynasty that would last forever. David also sinned here with Bathsheba and arranged Uriah's death.",
        { label: "w" }
      ),
      place(
        "Rabbah",
        AT.rabbah,
        "10:1–14; 11:1, 14–17; 12:26–31",
        "The Ammonite capital. Uriah was sent to die at its walls. Joab and David finally captured it.",
        { label: "e" }
      ),
      place(
        "Damascus",
        AT.damascus,
        "8:5–6",
        "David defeated the Arameans of Damascus and stationed garrisons there.",
        { label: "e" }
      ),
      place(
        "Hamath",
        AT.hamath,
        "8:9–10",
        "King Tou of Hamath sent gifts to congratulate David on defeating Hadadezer.",
        { label: "e" }
      ),
      minor(
        "Tyre",
        AT.tyre,
        "5:11",
        "Hiram king of Tyre sent cedar and builders for David's palace.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.5, 33.5]),
      water("Dead Sea", [35.5, 31.4]),
      land("Philistia", [34.5, 31.3]),
      land("Edom", [35.6, 30.4]),
      land("Moab", [35.9, 31.25]),
      land("Ammon", [36.4, 31.75]),
      land("Zobah", [36.7, 34.2]),
      land("Aram", [37.4, 33.4]),
      land("Israel", [35.2, 32.3]),
    ],
  },
  {
    title: "Absalom's rebellion",
    covers: "2 Samuel 15–19",
    caption:
      "David's son Absalom stole the people's hearts and declared himself king. David fled Jerusalem barefoot and weeping, crossed the Jordan, and regrouped at Mahanaim.",
    frame: [34.8, 31.35, 36.1, 32.45],
    places: [
      place(
        "Hebron",
        AT.hebron,
        "15:7–12",
        "Absalom had himself proclaimed king here.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "15:13–30; 19:15–40",
        "David fled up the Mount of Olives, weeping. After the revolt he returned to the city.",
        { label: "w" }
      ),
      place(
        "Mahanaim",
        AT.mahanaim,
        "17:24–29; 19:32",
        "David's refuge across the Jordan, where friends brought food for his people.",
        { label: "e" }
      ),
      place(
        "Forest of Ephraim",
        [35.72, 32.3],
        "18:1–18",
        'Absalom\'s army was defeated. His hair caught in an oak, and Joab killed him. David mourned, "O Absalom, my son, my son!"',
        {
          label: "e",
          debated:
            "The forest lay in Gilead, east of the Jordan; its exact location is unknown.",
        }
      ),
    ],
    routes: [
      {
        name: "David flees",
        via: [
          "Jerusalem",
          [35.35, 31.82],
          [35.53, 31.86],
          [35.58, 32.05],
          "Mahanaim",
        ],
      },
      {
        name: "Absalom's march",
        via: ["Hebron", [35.18, 31.65], "Jerusalem"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Dead Sea", [35.5, 31.55]),
      land("Gilead", [35.85, 32.05]),
      land("Judah", [35.0, 31.45]),
      land("Ephraim", [35.15, 32.15]),
    ],
  },
];
