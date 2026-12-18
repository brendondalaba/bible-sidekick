import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const FIRST_CORINTHIANS: BookMap[] = [
  {
    title: "Ephesus and Corinth",
    covers: "1 Corinthians 1; 16",
    caption:
      "Paul founded the church in Corinth (Acts 18) and wrote to it from Ephesus, across the Aegean, after reports of divisions reached him. He planned to come through Macedonia to visit them.",
    frame: [21.6, 36.9, 28.6, 41.4],
    places: [
      place(
        "Corinth",
        AT.corinth,
        "1:2; 2:1–5",
        'A busy port city known for its immorality. Paul came "in weakness," with a message of Christ crucified and a demonstration of the Spirit\'s power.',
        { label: "w" }
      ),
      place(
        "Ephesus",
        AT.ephesus,
        "16:8–9",
        'Paul wrote from here: "A great door for effective work has opened to me, and there are many who oppose me."',
        { label: "e" }
      ),
      place(
        "Macedonia",
        AT.philippi,
        "16:5–7",
        "Paul planned to pass through Macedonia, then spend the winter in Corinth.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Reports from Chloe's household",
        via: ["Corinth", [23.5, 37.6], [25.4, 37.4], [26.6, 37.7], "Ephesus"],
        isSecondary: true,
      },
      {
        name: "Paul's planned visit",
        via: [
          "Ephesus",
          [26.5, 39.2],
          [25.6, 40.4],
          "Macedonia",
          [23.0, 40.2],
          [22.6, 38.8],
          "Corinth",
        ],
      },
    ],
    regions: [
      water("Aegean Sea", [25.2, 38.9]),
      land("Achaia", [22.2, 38.5]),
      land("Asia", [28.0, 38.6]),
    ],
  },
];
