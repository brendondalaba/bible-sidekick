import { land, minor, place, RETURN_ROUTE, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const ISAIAH: BookMap[] = [
  {
    title: "The Assyrian threat",
    covers: "Isaiah 7–10; 36–39",
    caption:
      "Isaiah prophesied in Jerusalem while Assyria swallowed one kingdom after another. He urged Judah's kings to trust God rather than alliances, and God delivered Jerusalem from Sennacherib (37:36).",
    frame: [33.6, 30.6, 45.0, 37.6],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "7:1–14; 36–37",
        "Isaiah told Ahaz of the sign of Immanuel. Later Hezekiah spread Sennacherib's letter before the Lord and prayed.",
        { label: "w" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "7:1–9; 9:8–10:11",
        "Capital of Israel, allied with Damascus against Judah. Isaiah foretold its fall.",
        { label: "w" }
      ),
      place(
        "Damascus",
        AT.damascus,
        "7:1–8; 17:1–3",
        "Aram's capital. Isaiah said it would become a heap of ruins.",
        { label: "e" }
      ),
      minor(
        "Lachish",
        AT.lachish,
        "36:2; 37:8",
        "The Assyrian field commander came from Lachish to demand Jerusalem's surrender.",
        { label: "w" }
      ),
      minor(
        "Hamath",
        AT.hamath,
        "10:9; 36:19",
        "Assyria boasted that Hamath's gods had not saved it.",
        { label: "e" }
      ),
      minor(
        "Arpad",
        [37.1, 36.47],
        "10:9; 36:19",
        "Another city Assyria boasted of conquering.",
        { label: "e" }
      ),
      minor(
        "Carchemish",
        AT.carchemish,
        "10:9",
        '"Is not Calno like Carchemish?"',
        { label: "e" }
      ),
      place(
        "Nineveh",
        AT.nineveh,
        "37:37–38",
        "Sennacherib went home to Nineveh, where his own sons killed him.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.2, 34.5]),
      land("Assyria", [43.4, 35.2]),
      land("Aram", [37.2, 34.2]),
      land("Judah", [35.0, 31.2]),
    ],
  },
  {
    title: "Messages to the nations",
    covers: "Isaiah 13–23",
    caption:
      "God is not only Israel's God. Isaiah announced His judgment on every nation around Judah, from mighty Babylon to Egypt, and even promised that Egypt and Assyria would one day worship with Israel (19:23–25).",
    frame: [29.0, 26.5, 46.5, 36.3],
    places: [
      place(
        "Babylon",
        AT.babylon,
        "13–14; 21:1–10",
        '"Babylon has fallen!" Its proud king is pictured as the morning star cast down (14:12).',
        { label: "w" }
      ),
      minor(
        "Philistia",
        AT.gaza,
        "14:28–32",
        "Warned not to rejoice that Assyria's rod was broken.",
        { label: "w" }
      ),
      place("Moab", AT.kirHareseth, "15–16", "Isaiah weeps over Moab's ruin.", {
        label: "e",
      }),
      place("Damascus", AT.damascus, "17", "To become a heap of ruins.", {
        label: "e",
      }),
      place(
        "Egypt",
        AT.memphis,
        "19–20",
        "Its wisdom would fail, yet one day there would be an altar to the Lord in Egypt.",
        { label: "w" }
      ),
      minor(
        "Dumah",
        [39.87, 29.81],
        "21:11–12",
        '"Watchman, what is left of the night?"',
        { label: "e" }
      ),
      minor(
        "Tema",
        [38.55, 27.65],
        "21:13–17",
        "The Arabian tribes of Dedan, Tema and Kedar would fall.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "22",
        'The "Valley of Vision": even Jerusalem was rebuked for trusting its defenses instead of God.',
        { label: "w" }
      ),
      place("Tyre", AT.tyre, "23", "The great trading port would be humbled.", {
        label: "w",
      }),
    ],
    regions: [
      water("Mediterranean Sea", [31.5, 33.6]),
      land("Arabia", [41.5, 29.0]),
      land("Edom", [35.6, 30.2]),
      land("Assyria", [43.0, 35.6]),
    ],
  },
  {
    title: "Cyrus and the highway home",
    covers: "Isaiah 40–48",
    caption:
      "Writing of a day still far off, Isaiah named Cyrus as the one God would raise up to free the exiles (44:28–45:1), and pictured a highway through the desert for God's people to come home.",
    frame: [33.0, 28.3, 52.0, 38.0],
    places: [
      place(
        "Babylon",
        AT.babylon,
        "43:14; 47; 48:20",
        '"Leave Babylon, flee from the Babylonians!" Its idols could not save it.',
        { label: "s" }
      ),
      place(
        "Persia",
        AT.susa,
        "41:2, 25; 44:28–45:13",
        'Cyrus, "my shepherd," came from the east, from Persia, to conquer Babylon.',
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "40:1–11; 44:26–28",
        '"Comfort, comfort my people… prepare the way for the Lord; make straight in the desert a highway for our God."',
        { label: "w" }
      ),
    ],
    routes: [
      { name: "The road home", via: ["Babylon", ...RETURN_ROUTE, "Jerusalem"] },
      {
        name: "A highway in the desert",
        via: ["Babylon", [40.5, 31.6], [37.5, 31.5], "Jerusalem"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.5]),
      water("Persian Gulf", [50.2, 28.6]),
      land("Arabian Desert", [40.0, 30.4]),
      land("Babylonia", [45.0, 31.0]),
    ],
  },
];
