import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

const PRISON_DEBATE =
  "Paul doesn't name the city. Rome (shown) is the traditional view; some suggest Caesarea or an imprisonment in Ephesus.";

export const EPHESIANS: BookMap[] = [
  {
    title: "A letter from prison to Ephesus",
    covers: "Ephesians 3:1; 6:20–22",
    caption:
      'Paul spent nearly three years in Ephesus (Acts 19–20). Later, as "an ambassador in chains," he sent this letter with Tychicus, probably to be read in several churches of Asia.',
    frame: [11.0, 33.8, 30.6, 43.4],
    places: [
      place(
        "Rome",
        AT.rome,
        "3:1; 4:1; 6:20",
        "Paul wrote as a prisoner for the Lord.",
        { label: "e", debated: PRISON_DEBATE }
      ),
      place(
        "Ephesus",
        AT.ephesus,
        "1:1; 6:21–22",
        "Capital of the province of Asia and home of the temple of Artemis. Paul had seen God do extraordinary miracles here.",
        { label: "n" }
      ),
    ],
    routes: [
      {
        name: "Tychicus carries the letter",
        via: [
          "Rome",
          [13.6, 40.8],
          [15.0, 39.5],
          [15.65, 38.4],
          [17.5, 37.2],
          [21.0, 36.3],
          [23.2, 36.2],
          [25.5, 37.0],
          "Ephesus",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [19.5, 34.8]),
      land("Italy", [16.0, 40.6]),
      land("Achaia", [22.0, 38.6]),
      land("Asia", [29.0, 38.8]),
      land("Macedonia", [22.3, 41.3]),
    ],
  },
];
