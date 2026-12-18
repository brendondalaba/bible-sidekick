import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_CORINTHIANS: BookMap[] = [
  {
    title: "Waiting for Titus",
    covers: "2 Corinthians 1–2; 7",
    caption:
      "After crushing troubles in Asia, Paul went to Troas, but was so anxious for news of Corinth that he pressed on to Macedonia. There Titus finally arrived with good news, and Paul wrote this letter.",
    frame: [21.6, 36.9, 28.6, 41.4],
    places: [
      place(
        "Ephesus",
        AT.ephesus,
        "1:8–11",
        '"We were under great pressure, far beyond our ability to endure… But this happened that we might not rely on ourselves but on God."',
        { label: "e" }
      ),
      place(
        "Troas",
        AT.troas,
        "2:12–13",
        "The Lord opened a door for the gospel, but Paul had no peace without Titus.",
        { label: "e" }
      ),
      place(
        "Macedonia",
        AT.philippi,
        "7:5–7; 8:1–5",
        "God comforted Paul by Titus's arrival. The poor Macedonian churches gave generously beyond their means.",
        { label: "e" }
      ),
      place(
        "Corinth",
        AT.corinth,
        "12:14; 13:1",
        "Paul was ready to visit a third time.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Paul's journey",
        via: ["Ephesus", [27.0, 38.7], "Troas", [25.55, 40.4], "Macedonia"],
      },
      {
        name: "Titus brings news",
        via: ["Corinth", [22.6, 38.8], [23.0, 40.2], "Macedonia"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Aegean Sea", [25.2, 38.9]),
      land("Achaia", [22.2, 38.5]),
      land("Asia", [28.0, 38.6]),
    ],
  },
];
