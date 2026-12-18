import { land, minor, place } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const COLOSSIANS: BookMap[] = [
  {
    title: "The churches of the Lycus Valley",
    covers: "Colossians 1:7; 4:7–17",
    caption:
      "Paul had never visited Colossae. Epaphras, a Colossian who probably heard the gospel in Ephesus, planted churches in three neighboring towns of the Lycus Valley, about 120 miles inland.",
    frame: [26.9, 37.35, 29.7, 38.6],
    places: [
      place(
        "Colossae",
        AT.colossae,
        "1:2, 7; 4:9, 12",
        'Home of Epaphras, Philemon and Onesimus. "In Christ all the fullness of the Deity lives in bodily form."',
        { label: "e" }
      ),
      place(
        "Laodicea",
        AT.laodicea,
        "2:1; 4:13–16",
        'Paul asked that the letters be swapped: "read the letter from Laodicea."',
        { label: "w" }
      ),
      place(
        "Hierapolis",
        AT.hierapolis,
        "4:13",
        "Epaphras worked hard for the believers here too.",
        { label: "n" }
      ),
      place(
        "Ephesus",
        AT.ephesus,
        "Acts 19:10",
        'During Paul\'s years here, "all the Jews and Greeks who lived in the province of Asia heard the word of the Lord."',
        { label: "e" }
      ),
      minor("Miletus", AT.miletus, "Acts 20:15", "A port on the coast road.", {
        label: "e",
      }),
    ],
    routes: [
      {
        name: "Up the Maeander valley",
        via: [
          "Ephesus",
          [27.6, 37.85],
          [28.1, 37.85],
          [28.6, 37.88],
          "Laodicea",
          "Colossae",
        ],
        isSecondary: true,
      },
    ],
    regions: [land("Asia", [28.2, 38.35]), land("Phrygia", [29.4, 38.2])],
  },
];
