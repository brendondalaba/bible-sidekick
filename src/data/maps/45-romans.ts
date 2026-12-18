import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const ROMANS: BookMap[] = [
  {
    title: "From Corinth to Rome, and Paul's plans",
    covers: "Romans 1; 15–16",
    caption:
      "Paul wrote Romans from Corinth around AD 57, to a church he had never visited. He planned to take a gift to Jerusalem, then visit Rome on his way to Spain (15:23–28). He did reach Rome, but as a prisoner (Acts 28).",
    frame: [7.8, 30.8, 37.0, 45.0],
    places: [
      place(
        "Corinth",
        AT.corinth,
        "16:23",
        "Paul wrote from here while staying with Gaius, during his three months in Greece (Acts 20:2–3).",
        { label: "s" }
      ),
      minor(
        "Cenchreae",
        AT.cenchreae,
        "16:1–2",
        "Phoebe, a deacon of the church in Corinth's port, probably carried the letter to Rome.",
        { label: "e" }
      ),
      place(
        "Rome",
        AT.rome,
        "1:7–15; 16:3–16",
        '"Your faith is being reported all over the world." Paul greets 26 people by name.',
        { label: "n" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "15:25–31",
        "Paul was taking an offering from Macedonia and Achaia for the poor believers in Jerusalem.",
        { label: "w" }
      ),
      minor(
        "Illyricum",
        [19.8, 42.0],
        "15:19",
        '"From Jerusalem all the way around to Illyricum, I have fully proclaimed the gospel of Christ."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Phoebe carries the letter",
        via: [
          "Cenchreae",
          "Corinth",
          [22.6, 38.15],
          [21.3, 38.3],
          [20.5, 38.9],
          [19.4, 40.0],
          [17.94, 40.64],
          [16.6, 41.0],
          [15.0, 41.1],
          [13.6, 41.3],
          "Rome",
        ],
        isSecondary: true,
      },
      {
        name: "Paul's plan: Jerusalem, Rome, Spain",
        via: [
          "Corinth",
          [24.0, 37.4],
          [27.5, 36.5],
          [32.0, 34.4],
          [34.8, 32.3],
          "Jerusalem",
        ],
      },
      {
        name: "Toward Spain",
        via: ["Rome", [11.5, 41.6], [9.3, 41.4], [7.8, 41.1]],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [20.0, 34.5]),
      land("Italy", [16.0, 40.6]),
      land("Macedonia", [22.3, 41.2]),
      land("Achaia", [22.0, 38.6]),
      land("Asia", [29.5, 38.8]),
      land("Toward Spain", [9.0, 40.6]),
    ],
  },
];
