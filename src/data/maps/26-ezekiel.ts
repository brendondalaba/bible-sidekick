import { EXILE_ROUTE, land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const EZEKIEL: BookMap[] = [
  {
    title: "A prophet among the exiles",
    covers: "Ezekiel 1–24; 33",
    caption:
      "Ezekiel was taken to Babylonia in 597 BC, ten years before Jerusalem fell. By the Kebar River God gave him visions of His glory, and in a vision carried him back to Jerusalem to see the idolatry in the temple.",
    frame: [33.5, 29.6, 47.5, 37.6],
    places: [
      place(
        "Kebar River",
        [45.23, 32.13],
        "1:1–3; 3:15",
        "Ezekiel saw the heavens opened and the glory of the Lord among the exiles at Tel Abib, by the Kebar River.",
        {
          label: "s",
          debated:
            "Usually identified with a canal near Nippur (shown); Tel Abib's exact site is unknown.",
        }
      ),
      place(
        "Babylon",
        AT.babylon,
        "17:12; 24:2",
        "Nebuchadnezzar's capital, from which the final siege of Jerusalem was launched.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "8–11; 24; 33:21",
        'In visions Ezekiel saw God\'s glory leave the temple. A survivor later reached him with the news: "The city has fallen!"',
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Into exile",
        via: ["Jerusalem", ...EXILE_ROUTE, "Babylon", "Kebar River"],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.4]),
      land("Babylonia", [44.5, 31.0]),
      land("Arabian Desert", [40.0, 30.6]),
    ],
  },
  {
    title: "Messages to the nations",
    covers: "Ezekiel 25–32",
    caption:
      "Judah's neighbors gloated over Jerusalem's fall. Ezekiel announced that each would face God's judgment, \"then they will know that I am the Lord.\" The longest oracles were against Tyre and Egypt.",
    frame: [29.5, 25.2, 37.2, 34.6],
    places: [
      minor(
        "Ammon",
        AT.rabbah,
        "25:1–7",
        "Ammon clapped at the temple's desecration.",
        { label: "e" }
      ),
      minor(
        "Moab",
        AT.kirHareseth,
        "25:8–11",
        "Moab said Judah was just like other nations.",
        { label: "e" }
      ),
      minor("Edom", AT.bozrah, "25:12–14", "Edom took revenge on Judah.", {
        label: "e",
      }),
      minor(
        "Philistia",
        AT.gaza,
        "25:15–17",
        "The Philistines acted in ancient hostility.",
        { label: "w" }
      ),
      place(
        "Tyre",
        AT.tyre,
        "26–28",
        'The proud merchant city, pictured as a great ship that sinks. Its king claimed, "I am a god."',
        { label: "w" }
      ),
      minor("Sidon", AT.sidon, "28:20–24", "Sidon too would know the Lord.", {
        label: "e",
      }),
      place(
        "Egypt",
        AT.memphis,
        "29–32",
        "Pharaoh, the great monster of the Nile, would fall to Babylon.",
        { label: "w" }
      ),
      minor(
        "Thebes",
        AT.thebes,
        "30:14–16",
        "Ezekiel names Egypt's great southern city, No (Thebes), among those to be judged.",
        { label: "e" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [31.5, 33.3]),
      water("Red Sea", [34.6, 26.6]),
      land("Egypt", [30.6, 27.5]),
      land("Arabia", [36.6, 28.5]),
    ],
  },
  {
    title: "The river from the temple",
    covers: "Ezekiel 47",
    caption:
      "Ezekiel's final vision is of a restored temple, with a river flowing from under its threshold, growing deeper as it goes east, until it turns the Dead Sea fresh and full of life.",
    frame: [34.95, 31.35, 35.8, 31.95],
    places: [
      place(
        "The temple",
        AT.jerusalem,
        "47:1–5",
        "Water trickled from under the threshold, then rose ankle-deep, knee-deep, waist-deep, and became a river too deep to cross.",
        { label: "w" }
      ),
      place(
        "En Gedi",
        AT.enGedi,
        "47:10",
        "Fishermen would stand along the shore from En Gedi to En Eglaim, spreading their nets.",
        { label: "w" }
      ),
      minor(
        "En Eglaim",
        [35.45, 31.71],
        "47:10",
        "The other end of the fishermen's shore.",
        {
          label: "e",
          debated:
            "Its site is uncertain; Ein Feshkha on the northwest shore is one proposal (shown).",
        }
      ),
    ],
    routes: [
      {
        name: "The river",
        via: ["The temple", [35.3, 31.76], [35.4, 31.73], "En Eglaim"],
      },
    ],
    regions: [
      water("Dead Sea", [35.52, 31.55]),
      land("Wilderness of Judah", [35.2, 31.55]),
    ],
  },
];
