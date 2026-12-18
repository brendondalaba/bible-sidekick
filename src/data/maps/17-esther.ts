import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const ESTHER: BookMap[] = [
  {
    title: "The Persian Empire of Xerxes",
    covers: "Esther 1–10",
    caption:
      'Xerxes (Ahasuerus) ruled 127 provinces from India to Cush (1:1). When Haman\'s decree threatened every Jew in that vast empire, God placed Esther in the palace "for such a time as this" (4:14).',
    frame: [29.0, 25.5, 54.0, 39.5],
    places: [
      place(
        "Susa",
        AT.susa,
        "1:2–10:3",
        "The whole story takes place in the citadel of Susa: Esther's rise, Haman's plot, and the Jews' deliverance celebrated at Purim.",
        { label: "w" }
      ),
      place(
        "Persepolis",
        AT.persepolis,
        "1:1–4",
        "Another royal capital, built by Xerxes' father Darius and finished by Xerxes.",
        { label: "w" }
      ),
      place(
        "Ecbatana",
        AT.ecbatana,
        "1:1",
        "The kings' summer capital in the mountains.",
        { label: "w" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "2:5–6",
        "Mordecai's family had been carried into exile from Jerusalem to Babylon.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:6",
        "Mordecai's ancestors came from here. By this time some Jews had returned, but most still lived across the empire.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [32.0, 34.0]),
      water("Persian Gulf", [51.2, 27.3]),
      land("Persia", [50.0, 31.5]),
      land("Media", [48.0, 36.0]),
      land("Egypt", [30.5, 27.0]),
      land("Arabian Desert", [40.5, 29.5]),
    ],
  },
];
