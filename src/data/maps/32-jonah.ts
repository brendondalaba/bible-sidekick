import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JONAH: BookMap[] = [
  {
    title: "Running from God, sent to Nineveh",
    covers: "Jonah 1–4",
    caption:
      "God sent Jonah east to Nineveh, Israel's enemy. Jonah boarded a ship heading west for Tarshish instead, the opposite direction, until a storm and a great fish turned him around.",
    frame: [30.0, 29.8, 45.0, 38.3],
    places: [
      place(
        "Gath Hepher",
        AT.gathHepher,
        "2 Kings 14:25",
        "Jonah's hometown in Galilee.",
        { label: "e" }
      ),
      place(
        "Joppa",
        AT.joppa,
        "1:3",
        "Jonah paid the fare for a ship to Tarshish.",
        {
          label: "s",
          debated:
            "Tarshish is usually identified with Tartessus in Spain, at the far end of the Mediterranean; some suggest Sardinia or Tarsus.",
        }
      ),
      place(
        "Nineveh",
        AT.nineveh,
        "3–4",
        "When Jonah finally preached, the whole city repented, from the king down. God relented, and Jonah sulked.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Toward Tarshish",
        via: ["Joppa", [33.5, 32.6], [30.0, 33.5]],
        isSecondary: true,
      },
      {
        name: "To Nineveh",
        via: [
          "Gath Hepher",
          "Joppa",
          [35.6, 33.2],
          [36.4, 34.6],
          [37.4, 36.0],
          [39.4, 36.9],
          [41.6, 36.6],
          "Nineveh",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [32.0, 34.4]),
      land("Assyria", [43.2, 35.4]),
      land("Israel", [35.2, 31.9]),
      land("Arabian Desert", [40.0, 31.5]),
    ],
  },
];
