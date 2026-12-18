import { place, water } from "./build";
import type { BookMap } from "./types";

export const FIRST_PETER: BookMap[] = [
  {
    title: "To God's people scattered across Asia Minor",
    covers: "1 Peter 1:1; 5:12–13",
    caption:
      'Peter wrote to believers suffering for their faith in five Roman provinces of what is now Turkey. The order he names them may trace the route of Silas, who carried the letter. Peter sent greetings from "Babylon," probably a code name for Rome.',
    frame: [25.6, 35.6, 39.0, 42.8],
    places: [
      place(
        "Pontus",
        [36.33, 41.29],
        "1:1",
        "A province on the Black Sea coast; Amisus was a leading port.",
        { label: "s" }
      ),
      place("Galatia", [32.85, 39.93], "1:1", "Its capital was Ancyra.", {
        label: "e",
      }),
      place(
        "Cappadocia",
        [35.48, 38.72],
        "1:1; Acts 2:9",
        "Jews from Cappadocia heard the gospel at Pentecost.",
        { label: "e" }
      ),
      place(
        "Asia",
        [27.34, 37.94],
        "1:1",
        "The province where Ephesus stood.",
        { label: "e" }
      ),
      place(
        "Bithynia",
        [29.92, 40.77],
        "1:1; Acts 16:7",
        "The Spirit once kept Paul from entering Bithynia; the gospel reached it anyway.",
        { label: "n" }
      ),
    ],
    routes: [
      {
        name: "A possible route for the letter",
        via: [
          "Pontus",
          [34.8, 40.7],
          "Galatia",
          "Cappadocia",
          [33.5, 38.0],
          [30.5, 37.9],
          "Asia",
          [27.6, 39.0],
          [29.3, 40.2],
          "Bithynia",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Black Sea", [33.0, 42.3]),
      water("Mediterranean Sea", [30.5, 35.9]),
      water("Aegean Sea", [26.0, 38.9]),
    ],
  },
];
