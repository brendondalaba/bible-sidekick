import { EXILE_ROUTE, land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const HABAKKUK: BookMap[] = [
  {
    title: "The Babylonians are coming",
    covers: "Habakkuk 1–3",
    caption:
      'Habakkuk asked why God allowed injustice in Judah, and was shocked by the answer: God was raising up the Babylonians. He learned to wait in faith: "The righteous person will live by his faithfulness" (2:4).',
    frame: [33.2, 28.8, 46.5, 37.0],
    places: [
      place(
        "Babylon",
        AT.babylon,
        "1:6–11; 2:6–20",
        '"I am raising up the Babylonians, that ruthless and impetuous people." Five woes declare their own judgment.',
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:2–4; 2:1–4",
        "Habakkuk stood watch on the ramparts for God's answer.",
        { label: "w" }
      ),
      place(
        "Teman",
        AT.teman,
        "3:3",
        '"God came from Teman, the Holy One from Mount Paran," recalling His march from Sinai.',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Babylon's armies",
        via: ["Babylon", ...[...EXILE_ROUTE].reverse(), "Jerusalem"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.4]),
      land("Babylonia", [45.2, 31.2]),
      land("Paran", [34.4, 30.1]),
      land("Arabian Desert", [40.0, 30.6]),
    ],
  },
];
