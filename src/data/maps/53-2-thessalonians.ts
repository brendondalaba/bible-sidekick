import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_THESSALONIANS: BookMap[] = [
  {
    title: "A second letter to Thessalonica",
    covers: "2 Thessalonians 1–3",
    caption:
      "Paul probably wrote again from Corinth a few months later. Some in Thessalonica thought the day of the Lord had already come, and some had stopped working. Paul steadied them.",
    frame: [21.5, 37.4, 25.3, 41.5],
    places: [
      place(
        "Thessalonica",
        AT.thessalonica,
        "1:1–12; 3:6–13",
        "Still persecuted, yet growing in faith and love.",
        { label: "w" }
      ),
      place(
        "Corinth",
        AT.corinth,
        "3:1–2",
        "Paul asked for prayer that the message would spread rapidly here, as it had in Thessalonica.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "The letter's road",
        via: [
          "Corinth",
          [22.5, 38.3],
          [22.4, 39.0],
          [22.6, 40.2],
          "Thessalonica",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Aegean Sea", [24.6, 39.2]),
      land("Macedonia", [22.3, 41.1]),
      land("Achaia", [22.2, 38.6]),
    ],
  },
];
