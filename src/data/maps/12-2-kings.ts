import {
  EXILE_ROUTE,
  FRAME_JUDAH,
  FRAME_LAND,
  JUDAH_REGIONS,
  land,
  minor,
  place,
  water,
} from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_KINGS: BookMap[] = [
  {
    title: "Elisha's ministry",
    covers: "2 Kings 2–8",
    caption:
      "Elijah was taken up to heaven in a whirlwind, and Elisha received a double portion of his spirit. His miracles reached widows, farmers, an Aramean general, and a whole besieged city.",
    frame: FRAME_LAND,
    places: [
      place(
        "Jordan River",
        [35.55, 31.84],
        "2:6–14",
        "Elijah parted the river with his cloak and was taken up to heaven. Elisha picked up the cloak and parted it again.",
        { label: "e" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "2:15–22",
        "Elisha healed the city's bad water with a bowl of salt.",
        { label: "w" }
      ),
      minor(
        "Bethel",
        AT.bethel,
        "2:23–25",
        "Youths jeered at Elisha on the road here.",
        { label: "w" }
      ),
      place(
        "Shunem",
        AT.shunem,
        "4:8–37",
        "A woman gave Elisha a room. God gave her a son, and when the boy died, Elisha raised him.",
        { label: "w" }
      ),
      minor(
        "Mount Carmel",
        AT.carmel,
        "2:25; 4:25",
        "Elisha's base for a time; the Shunammite woman rode here to find him.",
        { label: "w" }
      ),
      place(
        "Dothan",
        AT.dothan,
        "6:8–23",
        "Surrounded by Arameans, Elisha's servant saw the hills full of horses and chariots of fire.",
        { label: "w" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "5:1–27; 6:24–7:20",
        "Naaman came here for healing. During a terrible siege, God sent the Aramean army fleeing overnight.",
        { label: "e" }
      ),
      place(
        "Damascus",
        AT.damascus,
        "5:1, 12; 8:7–15",
        "Naaman's home, whose rivers he thought better than the Jordan. Elisha foretold Hazael's rise here.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Naaman's journey",
        via: [
          "Damascus",
          [35.95, 33.0],
          [35.6, 32.6],
          "Samaria",
          [35.35, 32.0],
          "Jordan River",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.35, 32.75]),
      water("Dead Sea", [35.48, 31.45]),
      land("Aram", [36.4, 33.0]),
      land("Moab", [35.85, 31.3]),
    ],
  },
  {
    title: "Assyria carries Israel away",
    covers: "2 Kings 15–17",
    caption:
      "Israel ignored the prophets for two centuries. In 722 BC Assyria captured Samaria and deported the people to the far side of its empire, resettling the land with foreigners (17:6, 24).",
    frame: [33.6, 30.6, 49.5, 38.6],
    places: [
      place(
        "Samaria",
        AT.samaria,
        "17:1–23",
        'Besieged for three years and captured. "All this took place because the Israelites had sinned against the Lord."',
        { label: "w" }
      ),
      minor(
        "Damascus",
        AT.damascus,
        "16:9",
        "Assyria took Damascus first, at King Ahaz of Judah's request.",
        { label: "e" }
      ),
      place(
        "Gozan",
        [40.03, 36.83],
        "17:6",
        "Many Israelites were settled by the Habor River in Gozan.",
        { label: "n" }
      ),
      place(
        "Nineveh",
        AT.nineveh,
        "19:36",
        "Assyria's great city, soon to be its capital.",
        { label: "e" }
      ),
      place(
        "Media",
        AT.ecbatana,
        "17:6",
        "Others were sent as far as the towns of the Medes.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Israel deported",
        via: [
          "Samaria",
          [35.6, 33.0],
          [36.4, 34.5],
          [37.3, 36.1],
          [38.6, 36.7],
          "Gozan",
          [42.0, 36.6],
          "Nineveh",
          [45.5, 35.9],
          "Media",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.1, 34.6]),
      land("Assyria", [43.4, 35.4]),
      land("Israel", [35.2, 32.0]),
      land("Aram", [37.3, 34.0]),
      land("Babylonia", [44.6, 32.1]),
    ],
  },
  {
    title: "Hezekiah and the Assyrian siege",
    covers: "2 Kings 18–20",
    caption:
      "Assyria's King Sennacherib swept through Judah's fortified cities and surrounded Jerusalem. Hezekiah took the threatening letter into the temple and prayed, and the angel of the Lord struck the Assyrian camp.",
    frame: FRAME_JUDAH,
    places: [
      place(
        "Lachish",
        AT.lachish,
        "18:14–17; 19:8",
        "Sennacherib's headquarters. His palace reliefs in Nineveh show the siege.",
        { label: "w" }
      ),
      minor(
        "Libnah",
        AT.libnah,
        "19:8",
        "The Assyrian king moved on to fight here.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "18:17–19:37; 20:20",
        'The field commander mocked God from the wall. God defended the city "for my sake and for the sake of David." Hezekiah\'s tunnel brought water inside the walls.',
        { label: "e" }
      ),
    ],
    regions: JUDAH_REGIONS,
  },
  {
    title: "Babylon conquers Judah",
    covers: "2 Kings 23–25",
    caption:
      "After good King Josiah fell at Megiddo, Judah became a pawn between Egypt and Babylon. Nebuchadnezzar took Jerusalem in 597 BC and destroyed it and the temple in 586 BC.",
    frame: [29.5, 27.8, 46.5, 38.2],
    places: [
      place(
        "Megiddo",
        AT.megiddo,
        "23:29–30",
        "Josiah was killed trying to stop Pharaoh Necho.",
        { label: "w" }
      ),
      place(
        "Riblah",
        AT.riblah,
        "23:33; 25:6–7, 20–21",
        "Nebuchadnezzar's field headquarters. Zedekiah watched his sons killed here before he was blinded.",
        { label: "e" }
      ),
      place(
        "Carchemish",
        AT.carchemish,
        "24:7",
        "Babylon crushed Egypt here in 605 BC (Jeremiah 46:2) and took control of the whole region.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "24:10–25:21",
        "Besieged, captured and burned. The temple was destroyed and its treasures carried off.",
        { label: "w" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "24:15–16; 25:27–30",
        "Kings, officials, craftsmen and people were taken here into exile. Years later King Jehoiachin was released from prison.",
        { label: "e" }
      ),
      place(
        "Egypt",
        AT.tahpanhes,
        "23:34; 25:26",
        "Jehoahaz died a prisoner here. After Gedaliah was murdered, many fled here too.",
        { label: "w" }
      ),
    ],
    routes: [
      { name: "Into exile", via: ["Jerusalem", ...EXILE_ROUTE, "Babylon"] },
      {
        name: "Flight to Egypt",
        via: ["Jerusalem", [34.6, 31.4], [33.4, 31.05], "Egypt"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [31.8, 33.2]),
      land("Babylonia", [45.2, 31.3]),
      land("Assyria", [43.0, 35.8]),
      land("Arabian Desert", [39.5, 30.8]),
      land("Egypt", [30.6, 29.0]),
    ],
  },
];
