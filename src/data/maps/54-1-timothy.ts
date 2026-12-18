import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const FIRST_TIMOTHY: BookMap[] = [
  {
    title: "Timothy left in Ephesus",
    covers: "1 Timothy 1:3; 3:14",
    caption:
      "After his release from his first Roman imprisonment, Paul left Timothy in Ephesus to set the church in order while he went on to Macedonia, and wrote to guide him.",
    frame: [21.6, 36.9, 28.6, 41.4],
    places: [
      place(
        "Ephesus",
        AT.ephesus,
        "1:3–7",
        '"Stay there in Ephesus so that you may command certain people not to teach false doctrines."',
        { label: "e" }
      ),
      place(
        "Macedonia",
        AT.philippi,
        "1:3",
        "Paul went on to Macedonia, hoping to come back soon (3:14).",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Paul goes to Macedonia",
        via: [
          "Ephesus",
          [27.0, 38.7],
          [26.16, 39.75],
          [25.55, 40.4],
          "Macedonia",
        ],
      },
    ],
    regions: [
      water("Aegean Sea", [25.2, 38.9]),
      land("Asia", [28.0, 38.6]),
      land("Achaia", [22.2, 38.5]),
    ],
  },
];
