import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const OBADIAH: BookMap[] = [
  {
    title: "Edom and Mount Zion",
    covers: "Obadiah 1–21",
    caption:
      "Edom, descended from Jacob's brother Esau, lived in a rock fortress south of the Dead Sea and cheered when Jerusalem fell. Obadiah declared that its pride would bring it down, and \"the kingdom will be the Lord's.\"",
    frame: [34.3, 29.4, 36.6, 32.1],
    places: [
      place(
        "Sela",
        AT.sela,
        "3–4",
        '"You who live in the clefts of the rocks… though you soar like the eagle, from there I will bring you down." Usually identified with Petra.',
        { label: "e" }
      ),
      place("Bozrah", AT.bozrah, "1", "Edom's capital.", { label: "e" }),
      place(
        "Teman",
        AT.teman,
        "8–9",
        "Edom's region famous for wise men and warriors.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "10–17, 21",
        "Edom stood aloof, then looted the city and cut down fugitives. Yet on Mount Zion there will be deliverance.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Dead Sea", [35.5, 31.4]),
      land("Edom", [35.75, 30.2]),
      land("Judah", [34.95, 31.3]),
      land("Negev", [34.8, 30.7]),
    ],
  },
];
