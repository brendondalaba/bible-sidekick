import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const TITUS: BookMap[] = [
  {
    title: "Titus on Crete",
    covers: "Titus 1:5; 3:12",
    caption:
      "Paul left Titus on Crete to appoint elders in every town and set the churches in order, then asked him to come to Nicopolis, where Paul planned to spend the winter.",
    frame: [19.6, 34.4, 27.6, 40.4],
    places: [
      place(
        "Crete",
        AT.gortyn,
        "1:5–16",
        '"Appoint elders in every town." Gortyn was the island\'s Roman capital.',
        { label: "e" }
      ),
      place(
        "Nicopolis",
        AT.nicopolis,
        "3:12",
        '"Do your best to come to me at Nicopolis, because I have decided to winter there."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Titus joins Paul",
        via: [
          "Crete",
          [23.6, 35.8],
          [22.5, 36.3],
          [21.6, 36.8],
          [21.0, 38.2],
          "Nicopolis",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [23.5, 34.8]),
      water("Aegean Sea", [25.0, 38.4]),
      land("Achaia", [22.1, 37.6]),
      land("Macedonia", [22.0, 40.1]),
    ],
  },
];
