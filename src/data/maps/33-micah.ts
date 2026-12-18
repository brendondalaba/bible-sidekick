import { FRAME_JUDAH, JUDAH_REGIONS, minor, place } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const MICAH: BookMap[] = [
  {
    title: "Micah's hometown and the coming ruler",
    covers: "Micah 1; 5",
    caption:
      'Micah came from the farming foothills southwest of Jerusalem. He lamented the towns of his region in the path of Assyria\'s armies, and foretold a ruler from little Bethlehem "whose origins are from of old" (5:2).',
    frame: FRAME_JUDAH,
    places: [
      place(
        "Moresheth Gath",
        [34.89, 31.61],
        "1:1, 14",
        "Micah's hometown in the Shephelah.",
        { label: "w" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "1:5–7",
        "Samaria would become a heap of rubble.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "3:9–12; 4:1–2",
        "Its leaders judged for a bribe, so Zion would be plowed like a field. Yet in the last days the nations would stream to the Lord's mountain.",
        { label: "e" }
      ),
      place(
        "Bethlehem",
        AT.bethlehem,
        "5:2",
        '"Though you are small among the clans of Judah, out of you will come for me one who will be ruler over Israel." Quoted in Matthew 2:6.',
        { label: "e" }
      ),
      minor("Gath", AT.gath, "1:10", '"Tell it not in Gath."', { label: "w" }),
      place(
        "Lachish",
        AT.lachish,
        "1:13",
        '"Harness fast horses to the chariot, you who live in Lachish."',
        { label: "w" }
      ),
      minor(
        "Mareshah",
        AT.mareshah,
        "1:15",
        "A conqueror would come against Mareshah.",
        { label: "e" }
      ),
      minor(
        "Adullam",
        AT.adullam,
        "1:15",
        "Israel's glory would flee to Adullam, as David once did.",
        { label: "e" }
      ),
    ],
    regions: JUDAH_REGIONS,
  },
];
