import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const LEVITICUS: BookMap[] = [
  {
    title: "A year at Mount Sinai",
    covers: "Leviticus 1–27",
    caption:
      "Leviticus never moves: every law in it was given while Israel camped at Sinai, between leaving Egypt and setting out for Canaan (Exodus 19:1; Numbers 10:11).",
    frame: [30.7, 27.75, 35.75, 31.75],
    places: [
      place(
        "Mount Sinai",
        AT.sinai,
        "1:1; 7:38; 25:1; 27:34",
        "God spoke these laws to Moses from the tabernacle at the foot of the mountain, teaching a redeemed people how to live near a holy God.",
        {
          label: "s",
          debated:
            "Tradition places Sinai at Jebel Musa (shown). Others suggest Jebel Serbal, Har Karkom, or Jebel al-Lawz in Arabia.",
        }
      ),
      place(
        "Egypt",
        AT.rameses,
        "11:45; 18:3",
        'The land God had just brought them out of. "You must not do as they do in Egypt, where you used to live."',
        { label: "n" }
      ),
      place(
        "Canaan",
        [34.95, 31.45],
        "14:34; 18:3; 25:38",
        "The land they were going to. Many laws look ahead to life there, from harvests to the Year of Jubilee.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Out of Egypt to Sinai",
        via: [
          "Egypt",
          [32.1, 30.55],
          [32.56, 29.98],
          [32.95, 29.45],
          [33.25, 28.95],
          [33.65, 28.7],
          "Mount Sinai",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [32.6, 31.55]),
      water("Gulf of Suez", [33.4, 28.3]),
      water("Gulf of Aqaba", [34.72, 28.75]),
      land("Sinai", [33.6, 29.85]),
      land("Egypt", [31.35, 29.1]),
    ],
  },
];
