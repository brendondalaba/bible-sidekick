import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const FIRST_THESSALONIANS: BookMap[] = [
  {
    title: "Paul, Thessalonica and Timothy's report",
    covers: "1 Thessalonians 2–3",
    caption:
      "Driven out of Thessalonica after only a few weeks (Acts 17), Paul worried about the young church. From Athens he sent Timothy back to check on them, and wrote this letter from Corinth when Timothy returned with good news.",
    frame: [21.5, 37.4, 25.3, 41.5],
    places: [
      place(
        "Philippi",
        AT.philippi,
        "2:2",
        '"We had previously suffered and been treated outrageously in Philippi."',
        { label: "e" }
      ),
      place(
        "Thessalonica",
        AT.thessalonica,
        "1:1–10; 2:1–16",
        'Capital of Macedonia. The believers turned "from idols to serve the living and true God," and their faith became known everywhere.',
        { label: "w" }
      ),
      place(
        "Athens",
        AT.athens,
        "3:1–2",
        "Paul chose to be left alone in Athens and sent Timothy back to strengthen them.",
        { label: "e" }
      ),
      place(
        "Corinth",
        AT.corinth,
        "3:6–10",
        "Timothy brought good news here of their faith and love, and Paul wrote this letter (Acts 18:5).",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Timothy's errand",
        via: [
          "Athens",
          [24.1, 37.7],
          [24.2, 38.3],
          [23.3, 39.1],
          [22.7, 40.2],
          "Thessalonica",
          [22.6, 40.2],
          [22.4, 39.0],
          [22.5, 38.3],
          "Corinth",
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
