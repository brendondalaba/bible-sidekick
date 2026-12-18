import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const PHILEMON: BookMap[] = [
  {
    title: "Onesimus goes home",
    covers: "Philemon 1–25",
    caption:
      'Onesimus, a slave who had run away from Philemon in Colossae, met Paul in prison and became a believer. Paul sent him home, about 1,200 miles, with this letter: welcome him "no longer as a slave, but… as a dear brother."',
    frame: [11.0, 33.8, 30.6, 43.4],
    places: [
      place(
        "Rome",
        AT.rome,
        "1, 9–10",
        'Paul, "an old man and now also a prisoner of Christ Jesus," became Onesimus\'s spiritual father here.',
        {
          label: "e",
          debated:
            "Rome (shown) is the traditional view; some suggest Ephesus, much closer to Colossae.",
        }
      ),
      place(
        "Colossae",
        AT.colossae,
        "1–2; Colossians 4:9",
        "Philemon's house church met here.",
        { label: "n" }
      ),
    ],
    routes: [
      {
        name: "Onesimus and Tychicus",
        via: [
          "Rome",
          [13.6, 40.8],
          [15.0, 39.5],
          [15.65, 38.4],
          [17.5, 37.2],
          [21.0, 36.3],
          [23.2, 36.2],
          [25.5, 37.0],
          [27.3, 37.9],
          [28.6, 37.88],
          "Colossae",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [19.5, 34.8]),
      land("Italy", [16.0, 40.6]),
      land("Achaia", [22.0, 38.6]),
      land("Asia", [28.6, 39.0]),
    ],
  },
];
