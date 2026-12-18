import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const PHILIPPIANS: BookMap[] = [
  {
    title: "From prison in Rome to Philippi",
    covers: "Philippians 1–4",
    caption:
      "The Philippian church, Paul's first in Europe, sent Epaphroditus with a gift to Paul in prison. He nearly died, and Paul sent him home with this letter of joy.",
    frame: [11.0, 33.8, 30.6, 43.4],
    places: [
      place(
        "Rome",
        AT.rome,
        "1:12–14; 4:22",
        "Paul's chains advanced the gospel; even some of Caesar's household believed.",
        {
          label: "e",
          debated:
            "Rome (shown) is the traditional view; some suggest Ephesus or Caesarea.",
        }
      ),
      place(
        "Philippi",
        AT.philippi,
        "1:1–11; 4:10–20",
        'A Roman colony where Lydia and the jailer had believed (Acts 16). "I thank my God every time I remember you."',
        { label: "e" }
      ),
      minor(
        "Thessalonica",
        AT.thessalonica,
        "4:16",
        "Even while Paul was in Thessalonica, the Philippians sent help again and again.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Epaphroditus's journey, by the Via Egnatia and Via Appia",
        via: [
          "Philippi",
          [23.85, 40.8],
          "Thessalonica",
          [21.4, 40.9],
          [20.3, 41.1],
          [19.45, 41.32],
          [17.94, 40.64],
          [16.6, 41.0],
          [15.0, 41.1],
          [13.6, 41.3],
          "Rome",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [19.5, 34.8]),
      land("Italy", [16.0, 40.6]),
      land("Macedonia", [22.0, 41.6]),
      land("Achaia", [22.0, 38.6]),
      land("Asia", [29.0, 38.8]),
    ],
  },
];
