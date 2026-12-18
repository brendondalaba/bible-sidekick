import {
  EXILE_ROUTE,
  FRAME_JUDAH,
  JUDAH_REGIONS,
  land,
  minor,
  place,
  water,
} from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JEREMIAH: BookMap[] = [
  {
    title: "Jeremiah's Judah",
    covers: "Jeremiah 1–41",
    caption:
      "For 40 years Jeremiah warned Judah to repent, and suffered for it. He saw Babylon's armies take the fortified cities one by one, and stayed with the poor left in the land after Jerusalem fell.",
    frame: FRAME_JUDAH,
    places: [
      place(
        "Anathoth",
        AT.anathoth,
        "1:1; 11:21–23; 32:6–15",
        'Jeremiah\'s hometown. During the siege he bought a field here as a sign that "houses, fields and vineyards will again be bought in this land."',
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "7; 26; 37–39",
        "Jeremiah preached at the temple gate, was beaten, put in stocks, lowered into a muddy cistern, and saw the city fall.",
        { label: "w" }
      ),
      minor(
        "Shiloh",
        AT.shiloh,
        "7:12–14; 26:6",
        '"Go now to Shiloh… see what I did to it." The temple was no guarantee of safety.',
        { label: "e" }
      ),
      place(
        "Ramah",
        AT.ramah,
        "31:15; 40:1",
        '"Rachel weeping for her children." The exiles were gathered here in chains, and Jeremiah was released.',
        { label: "e" }
      ),
      place(
        "Mizpah",
        AT.mizpah,
        "40:6–41:10",
        "Gedaliah governed the remnant from here until he was murdered.",
        { label: "w" }
      ),
      place(
        "Lachish",
        AT.lachish,
        "34:7",
        "With Azekah, one of the last two fortified cities still holding out.",
        { label: "w" }
      ),
      minor(
        "Azekah",
        AT.azekah,
        "34:7",
        "Holding out with Lachish to the end.",
        { label: "w" }
      ),
      minor(
        "Tekoa",
        AT.tekoa,
        "6:1",
        '"Sound the trumpet in Tekoa!" A warning of disaster from the north.',
        { label: "e" }
      ),
    ],
    regions: JUDAH_REGIONS,
  },
  {
    title: "Babylon and the nations",
    covers: "Jeremiah 25; 46–51",
    caption:
      'Jeremiah was appointed "a prophet to the nations" (1:5). After Babylon defeated Egypt at Carchemish in 605 BC, he foretold that the nations would serve Babylon for 70 years, and that Babylon itself would then fall.',
    frame: [29.0, 26.5, 50.0, 38.2],
    places: [
      place(
        "Carchemish",
        AT.carchemish,
        "46:2–12",
        "Nebuchadnezzar crushed Pharaoh Necho's army here, ending Egypt's power in the region.",
        { label: "e" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "25:11–14; 50–51",
        '"Babylon will suddenly fall and be broken." Jeremiah\'s scroll of judgment was sunk in the Euphrates.',
        { label: "w" }
      ),
      place(
        "Egypt",
        AT.memphis,
        "46:13–26",
        "Babylon would invade Egypt too.",
        { label: "w" }
      ),
      minor(
        "Philistia",
        AT.gaza,
        "47",
        "Waters rising from the north would flood the Philistine cities.",
        { label: "w" }
      ),
      minor(
        "Moab",
        AT.kirHareseth,
        "48",
        "Moab's pride would be humbled, yet God would restore its fortunes.",
        { label: "e" }
      ),
      minor("Ammon", AT.rabbah, "49:1–6", "Rabbah would become a ruin.", {
        label: "e",
      }),
      minor(
        "Edom",
        AT.bozrah,
        "49:7–22",
        "Bozrah would become a horror like Sodom.",
        { label: "e" }
      ),
      minor(
        "Damascus",
        AT.damascus,
        "49:23–27",
        "Damascus would become feeble.",
        { label: "e" }
      ),
      minor(
        "Kedar",
        [38.6, 30.8],
        "49:28–33",
        "The desert tribes of Kedar would be plundered.",
        { label: "e" }
      ),
      place(
        "Elam",
        AT.susa,
        "49:34–39",
        "God would break Elam's bow, yet restore its fortunes in days to come.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "25:1–11",
        "Judah would serve the king of Babylon 70 years.",
        { label: "w" }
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
      water("Mediterranean Sea", [31.5, 33.6]),
      water("Persian Gulf", [49.3, 28.9]),
      land("Arabian Desert", [41.0, 29.0]),
      land("Babylonia", [45.3, 31.2]),
    ],
  },
  {
    title: "Taken to Egypt",
    covers: "Jeremiah 42–44",
    caption:
      "After Gedaliah's murder, the survivors asked Jeremiah for God's word, then refused it and fled to Egypt, taking the prophet with them. He kept preaching there.",
    frame: [30.4, 29.3, 35.6, 32.2],
    places: [
      place(
        "Mizpah",
        AT.mizpah,
        "41:1–18",
        "Ishmael murdered Gedaliah here, and the people feared Babylon's revenge.",
        { label: "e" }
      ),
      minor(
        "Geruth Kimham",
        [35.2, 31.69],
        "41:17–42:22",
        "Near Bethlehem, they asked Jeremiah to pray, and God told them to stay in the land.",
        { label: "e" }
      ),
      place(
        "Tahpanhes",
        AT.tahpanhes,
        "43:7–13",
        "Jeremiah buried large stones at Pharaoh's palace entrance: Nebuchadnezzar would set his throne over them.",
        { label: "n" }
      ),
      minor(
        "Migdol",
        [32.35, 30.95],
        "44:1",
        "One of the places Judeans settled in Egypt.",
        { label: "e" }
      ),
      place(
        "Memphis",
        AT.memphis,
        "44:1",
        'Jews were living here too, and Jeremiah warned them against worshiping the "Queen of Heaven."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Flight to Egypt",
        via: [
          "Mizpah",
          "Geruth Kimham",
          [34.6, 31.3],
          [33.4, 31.05],
          [32.6, 31.0],
          "Tahpanhes",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [32.6, 31.8]),
      land("Egypt", [30.9, 29.7]),
      land("Judah", [35.0, 31.35]),
      land("Sinai", [33.4, 30.2]),
      water("Nile", [30.85, 30.6]),
    ],
  },
];
