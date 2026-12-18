import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_TIMOTHY: BookMap[] = [
  {
    title: "Paul's last letter, and where his friends were",
    covers: "2 Timothy 1; 4",
    caption:
      'Chained in Rome and facing death, Paul wrote: "I have fought the good fight, I have finished the race" (4:7). He names where his coworkers had gone, and asks Timothy to come before winter.',
    frame: [11.0, 34.3, 34.5, 44.9],
    places: [
      place(
        "Rome",
        AT.rome,
        "1:16–17; 4:6–18",
        'Onesiphorus searched hard for Paul here. At his first defense no one stood with him, "but the Lord stood at my side."',
        { label: "n" }
      ),
      place(
        "Ephesus",
        AT.ephesus,
        "1:18; 4:12",
        "Timothy was probably here. Paul sent Tychicus to Ephesus.",
        { label: "s" }
      ),
      minor(
        "Troas",
        AT.troas,
        "4:13",
        '"Bring the cloak that I left with Carpus at Troas, and my scrolls."',
        { label: "e" }
      ),
      minor("Miletus", AT.miletus, "4:20", "Paul left Trophimus sick here.", {
        label: "e",
      }),
      minor("Corinth", AT.corinth, "4:20", "Erastus stayed in Corinth.", {
        label: "w",
      }),
      place(
        "Thessalonica",
        AT.thessalonica,
        "4:10",
        'Demas, "because he loved this world," deserted Paul and went here.',
        { label: "e" }
      ),
      place("Dalmatia", [16.5, 43.56], "4:10", "Titus went to Dalmatia.", {
        label: "e",
      }),
      place("Galatia", [32.85, 39.93], "4:10", "Crescens went to Galatia.", {
        label: "e",
      }),
    ],
    regions: [
      water("Mediterranean Sea", [20.5, 35.2]),
      water("Adriatic Sea", [16.0, 42.5]),
      land("Italy", [15.4, 41.0]),
      land("Macedonia", [21.5, 41.4]),
      land("Asia", [29.0, 38.4]),
    ],
  },
];
