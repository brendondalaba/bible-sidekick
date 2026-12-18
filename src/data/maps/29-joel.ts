import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JOEL: BookMap[] = [
  {
    title: "Judah and the nations",
    covers: "Joel 1–3",
    caption:
      "A locust plague stripped Judah bare, and Joel called the nation to return to God with all their heart. God promised restoration, the outpouring of His Spirit on all people (2:28–32, fulfilled at Pentecost in Acts 2), and judgment on the nations.",
    frame: [30.0, 28.5, 37.5, 34.6],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:1, 15–17, 32; 3:16–21",
        '"Blow the trumpet in Zion." Everyone who calls on the name of the Lord will be saved. The "Valley of Jehoshaphat," where God judges the nations, is traditionally the Kidron Valley here.',
        { label: "w" }
      ),
      place(
        "Tyre and Sidon",
        AT.tyre,
        "3:4–8",
        "They sold the people of Judah as slaves.",
        { label: "w" }
      ),
      place("Philistia", AT.gaza, "3:4–8", "They shared in plundering Judah.", {
        label: "w",
      }),
      place(
        "Egypt",
        AT.memphis,
        "3:19",
        "Would become desolate for violence done to Judah.",
        { label: "e" }
      ),
      place("Edom", AT.bozrah, "3:19", "Would become a desert waste.", {
        label: "e",
      }),
    ],
    regions: [
      water("Mediterranean Sea", [32.0, 33.0]),
      water("Dead Sea", [35.5, 31.4]),
      land("Judah", [35.0, 31.2]),
      land("Sinai", [33.6, 29.9]),
    ],
  },
];
