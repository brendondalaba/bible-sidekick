import { FRAME_LAND, LAND_REGIONS, minor, place } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const HOSEA: BookMap[] = [
  {
    title: "Israel's last years",
    covers: "Hosea 1–14",
    caption:
      'Hosea preached to the northern kingdom in its final decades before Assyria destroyed it. He named the places where Israel had turned to idols, yet God\'s love called them back: "How can I give you up, Ephraim?" (11:8).',
    frame: FRAME_LAND,
    places: [
      place(
        "Samaria",
        AT.samaria,
        "7:1; 8:5–6; 13:16",
        "Israel's capital. \"Samaria's calf\" would be broken to pieces.",
        { label: "w" }
      ),
      place(
        "Jezreel",
        AT.jezreel,
        "1:4–5, 11",
        "Hosea's first son was named Jezreel for the bloodshed of Jehu's dynasty there. Yet \"great will be the day of Jezreel.\"",
        { label: "e" }
      ),
      place(
        "Bethel",
        AT.bethel,
        "4:15; 10:5; 12:4",
        'Hosea mockingly calls it Beth Aven, "house of wickedness," for its golden calf. It was also where God met Jacob.',
        { label: "w" }
      ),
      minor(
        "Gilgal",
        AT.gilgal,
        "4:15; 9:15; 12:11",
        '"All their wickedness is in Gilgal."',
        { label: "e" }
      ),
      minor(
        "Mizpah",
        [35.8, 32.35],
        "5:1",
        "A snare set at Mizpah in Gilead.",
        { label: "e" }
      ),
      minor("Mount Tabor", AT.tabor, "5:1", "A net spread out on Tabor.", {
        label: "w",
      }),
      minor(
        "Gibeah and Ramah",
        AT.gibeah,
        "5:8; 9:9; 10:9",
        '"Sound the trumpet in Gibeah, the horn in Ramah," as in the dark days of Judges.',
        { label: "w" }
      ),
      minor(
        "Shechem",
        AT.shechem,
        "6:9",
        "Bands of priests murdered on the road to Shechem.",
        { label: "e" }
      ),
    ],
    regions: LAND_REGIONS,
  },
];
