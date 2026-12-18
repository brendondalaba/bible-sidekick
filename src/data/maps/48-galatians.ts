import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

const GALATIA_DEBATE =
  "Scholars debate whether Paul wrote to the southern Galatian churches he founded in Acts 13–14 or to ethnic Galatians in the north, around Ancyra and Pessinus.";

export const GALATIANS: BookMap[] = [
  {
    title: "The churches of Galatia",
    covers: "Galatians 1:2",
    caption:
      'Galatia was a Roman province in central Asia Minor. False teachers had told its believers they must keep the law of Moses to be saved, and Paul wrote urgently: "It is for freedom that Christ has set us free" (5:1).',
    frame: [29.6, 36.5, 34.4, 40.6],
    places: [
      place(
        "Pisidian Antioch",
        AT.pisidianAntioch,
        "Acts 13:14–52",
        "A church founded on Paul's first journey.",
        { label: "n", debated: GALATIA_DEBATE }
      ),
      place(
        "Iconium",
        AT.iconium,
        "Acts 14:1–6",
        "Founded on the first journey.",
        { label: "e", debated: GALATIA_DEBATE }
      ),
      place(
        "Lystra",
        AT.lystra,
        "Acts 14:8–20; Galatians 4:13–15",
        'Where Paul was stoned. He reminds the Galatians how they welcomed him "as if I were an angel of God" despite his illness.',
        { label: "w", debated: GALATIA_DEBATE }
      ),
      place(
        "Derbe",
        AT.derbe,
        "Acts 14:20–21",
        "Founded on the first journey.",
        { label: "e", debated: GALATIA_DEBATE }
      ),
      minor(
        "Ancyra",
        [32.85, 39.93],
        "1:2",
        "Capital of the province and center of the northern Galatian tribes.",
        { label: "e", debated: GALATIA_DEBATE }
      ),
      minor(
        "Pessinus",
        [31.58, 39.33],
        "1:2",
        "Another city of the northern Galatians.",
        { label: "w", debated: GALATIA_DEBATE }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [31.3, 36.65]),
      land("Galatia", [32.3, 39.0]),
      land("Pamphylia", [31.0, 37.1]),
      land("Cilicia", [34.0, 36.9]),
      land("Phrygia", [30.4, 38.9]),
    ],
  },
  {
    title: "Paul's early years as a believer",
    covers: "Galatians 1:13–2:14",
    caption:
      "Paul's gospel came from Christ, not from other apostles. After his conversion he went to Arabia, then back to Damascus, waited three years before visiting Jerusalem, and spent years in Syria and Cilicia before the clash with Peter at Antioch.",
    frame: [33.4, 29.2, 38.4, 37.5],
    places: [
      place(
        "Damascus",
        AT.damascus,
        "1:15–17",
        "Where God revealed His Son to Paul (Acts 9).",
        { label: "e" }
      ),
      place(
        "Arabia",
        [36.3, 30.6],
        "1:17; 4:25",
        "Paul went away into Arabia, likely the Nabataean kingdom east and south of the Dead Sea.",
        {
          label: "e",
          debated:
            'Probably Nabataea (shown). Some link it with Mount Sinai, which Paul places "in Arabia" (4:25).',
        }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:18–19; 2:1–10",
        "Paul stayed 15 days with Peter. Fourteen years later, the apostles recognized his calling to the Gentiles.",
        { label: "w" }
      ),
      place(
        "Tarsus",
        AT.tarsus,
        "1:21",
        "Paul's hometown in Cilicia (Acts 9:30; 11:25).",
        { label: "w" }
      ),
      place(
        "Antioch",
        AT.antioch,
        "2:11–14",
        "Paul opposed Peter to his face for drawing back from eating with Gentile believers.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "The early years",
        via: [
          "Damascus",
          [36.3, 32.2],
          "Arabia",
          [36.6, 32.0],
          "Damascus",
          [35.6, 32.6],
          "Jerusalem",
          [34.89, 32.5],
          [34.6, 33.5],
          [35.3, 35.3],
          [35.0, 36.2],
          "Tarsus",
          [35.5, 36.7],
          [36.0, 36.6],
          "Antioch",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.2, 34.3]),
      water("Dead Sea", [35.5, 31.4]),
      land("Syria", [37.0, 35.0]),
      land("Cilicia", [34.6, 37.2]),
      land("Judea", [34.9, 31.3]),
    ],
  },
];
