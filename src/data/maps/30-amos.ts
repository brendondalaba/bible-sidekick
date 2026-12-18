import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const AMOS: BookMap[] = [
  {
    title: "Judgment circles in on Israel",
    covers: "Amos 1–2; 7",
    caption:
      "Amos, a shepherd from Tekoa in Judah, went north to preach at Bethel. He began with Israel's neighbors, circling ever closer, before turning on Israel itself for crushing the poor.",
    frame: [34.0, 30.2, 37.0, 33.85],
    places: [
      place(
        "Tekoa",
        AT.tekoa,
        "1:1; 7:14–15",
        'Amos\'s home. "I was neither a prophet nor the son of a prophet… but the Lord took me from tending the flock."',
        { label: "w" }
      ),
      place(
        "Bethel",
        AT.bethel,
        "4:4; 5:5; 7:10–17",
        "The royal sanctuary of Israel. The priest Amaziah told Amos to go home.",
        { label: "w" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "3:9–15; 4:1; 6:1",
        '"You cows of Bashan on Mount Samaria, you women who oppress the poor."',
        { label: "w" }
      ),
      place(
        "Damascus",
        AT.damascus,
        "1:3–5",
        'First of the nations judged: "for three sins… even for four."',
        { label: "e" }
      ),
      place(
        "Gaza",
        AT.gaza,
        "1:6–8",
        "Philistia sold whole communities into slavery.",
        { label: "e" }
      ),
      place("Tyre", AT.tyre, "1:9–10", "Tyre broke a treaty of brotherhood.", {
        label: "w",
      }),
      place(
        "Edom",
        AT.bozrah,
        "1:11–12",
        "Edom pursued his brother with a sword.",
        { label: "e" }
      ),
      place(
        "Ammon",
        AT.rabbah,
        "1:13–15",
        "Ammon committed atrocities in Gilead.",
        { label: "e" }
      ),
      minor(
        "Moab",
        [35.83, 31.48],
        "2:1–3",
        "Moab desecrated the bones of Edom's king. Fire would consume Kerioth.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:4–5",
        "Judah rejected the law of the Lord.",
        { label: "e" }
      ),
      minor(
        "Dan",
        AT.dan,
        "8:14",
        "Those who swear by the god of Dan will fall.",
        { label: "w" }
      ),
      minor(
        "Beersheba",
        AT.beersheba,
        "5:5; 8:14",
        '"Do not journey to Beersheba."',
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.35, 32.6]),
      water("Dead Sea", [35.5, 31.4]),
      land("Israel", [35.4, 32.6]),
      land("Judah", [35.0, 31.3]),
    ],
  },
];
