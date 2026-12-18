import { land, minor, place, RETURN_ROUTE, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const EZRA: BookMap[] = [
  {
    title: "The return from Babylon",
    covers: "Ezra 1–10",
    caption:
      "In 538 BC about 50,000 exiles returned with Zerubbabel to rebuild the temple (ch. 1–6). Eighty years later Ezra led a second group to teach God's law (ch. 7–10). The trip took about four months (7:9).",
    frame: [33.0, 28.5, 50.5, 38.0],
    places: [
      place(
        "Babylon",
        AT.babylon,
        "1:11; 7:6–9",
        "Both groups set out from Babylon, the heart of the exile.",
        { label: "s" }
      ),
      minor(
        "Ahava Canal",
        [44.2, 33.0],
        "8:15–31",
        "Ezra gathered his group here and proclaimed a fast, asking God for a safe journey rather than a royal escort.",
        {
          label: "n",
          debated: "Its exact location near Babylon is unknown.",
        }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "3:1–6:22; 9–10",
        "The returned exiles rebuilt the altar and then the temple, finished in 516 BC. Ezra later called the people to repentance.",
        { label: "w" }
      ),
      place(
        "Ecbatana",
        AT.ecbatana,
        "6:1–12",
        "When the rebuilding was challenged, Cyrus's original decree was found in the archives here.",
        { label: "w" }
      ),
      place(
        "Susa",
        AT.susa,
        "4:9; 7:1",
        "A royal city of the Persian kings whose decrees governed the return.",
        { label: "s" }
      ),
    ],
    routes: [
      { name: "The road home", via: ["Babylon", ...RETURN_ROUTE, "Jerusalem"] },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.5]),
      water("Persian Gulf", [49.6, 29.0]),
      land("Persia", [49.0, 33.5]),
      land("Beyond the River", [36.8, 33.0]),
      land("Arabian Desert", [40.5, 30.5]),
    ],
  },
];
