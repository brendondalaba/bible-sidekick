import { FRAME_LAND, land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const FIRST_KINGS: BookMap[] = [
  {
    title: "Solomon's kingdom",
    covers: "1 Kings 3–10",
    caption:
      "Solomon asked God for wisdom and received riches and peace as well. He built the temple and fortified cities across a kingdom that traded by land and sea.",
    frame: [33.6, 28.9, 39.4, 35.8],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "6:1–8:66",
        "Solomon built the temple in seven years. At its dedication the glory of the Lord filled it like a cloud.",
        { label: "w" }
      ),
      minor(
        "Gibeon",
        AT.gibeon,
        "3:4–15",
        "God appeared to Solomon in a dream, and he asked for a discerning heart.",
        { label: "w" }
      ),
      minor(
        "Gezer",
        AT.gezer,
        "9:15–17",
        "Pharaoh captured Gezer and gave it to his daughter, Solomon's wife. Solomon rebuilt it.",
        { label: "w" }
      ),
      place(
        "Megiddo",
        AT.megiddo,
        "9:15",
        "One of the three great fortress cities Solomon built, with Hazor and Gezer.",
        { label: "w" }
      ),
      minor(
        "Hazor",
        AT.hazor,
        "9:15",
        "Fortified by Solomon to guard the north.",
        { label: "e" }
      ),
      place(
        "Tyre",
        AT.tyre,
        "5:1–18; 9:26–28",
        "King Hiram supplied cedar, pine and craftsmen for the temple, and sailors for Solomon's fleet.",
        { label: "w" }
      ),
      place(
        "Ezion Geber",
        AT.ezionGeber,
        "9:26–28; 10:22",
        "Solomon's fleet sailed from here to Ophir and came back with gold. The Queen of Sheba came from Arabia, far to the south, to test his wisdom (10:1–13).",
        { label: "w" }
      ),
      place(
        "Tadmor",
        [38.27, 34.56],
        "9:18",
        "A desert oasis city Solomon built.",
        {
          label: "w",
          debated:
            "Most identify it with Palmyra in Syria (shown); some texts read Tamar, a town in southern Judah.",
        }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.5, 33.6]),
      water("Gulf of Aqaba", [34.75, 29.15]),
      land("Israel", [35.15, 32.25]),
      land("Edom", [35.6, 30.4]),
      land("Aram", [37.0, 33.3]),
      land("Arabian Desert", [37.6, 31.0]),
    ],
  },
  {
    title: "The kingdom divides",
    covers: "1 Kings 11–16",
    caption:
      "When Rehoboam refused to lighten the people's load, ten tribes broke away under Jeroboam. Israel in the north and Judah in the south were never reunited.",
    frame: FRAME_LAND,
    places: [
      place(
        "Shechem",
        AT.shechem,
        "12:1–20, 25",
        "Rehoboam's harsh answer split the kingdom here. Jeroboam made it his first capital.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "12:21–24; 14:21–31",
        "Capital of Judah under David's line. Egypt's Shishak plundered the temple treasures (14:25–26).",
        { label: "w" }
      ),
      place(
        "Bethel",
        AT.bethel,
        "12:28–13:10",
        "Jeroboam set up a golden calf here so the people would not go to Jerusalem to worship.",
        { label: "e" }
      ),
      place(
        "Dan",
        AT.dan,
        "12:29–30",
        "The second golden calf, at the northern edge of the kingdom.",
        { label: "w" }
      ),
      minor(
        "Tirzah",
        AT.tirzah,
        "14:17; 15:33; 16:8–23",
        "Israel's capital for several kings, until Omri moved it.",
        { label: "e" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "16:23–33",
        "Omri bought this hill and built Samaria, the capital of Israel from then on. His son Ahab built a temple to Baal there.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.35, 32.75]),
      water("Dead Sea", [35.48, 31.45]),
      land("Israel", [35.5, 32.6]),
      land("Judah", [35.0, 31.4]),
      land("Moab", [35.85, 31.3]),
      land("Aram", [36.35, 33.1]),
    ],
  },
  {
    title: "Elijah's ministry",
    covers: "1 Kings 17–22",
    caption:
      "In the days of Ahab and Jezebel, Elijah announced a drought, defeated the prophets of Baal on Mount Carmel, then fled for his life all the way to Horeb, where God met him in a gentle whisper.",
    frame: [33.6, 28.25, 36.6, 33.75],
    places: [
      place("Tishbe", [35.68, 32.36], "17:1", "Elijah's hometown in Gilead.", {
        label: "e",
        debated: "The site is uncertain; some place it at Listib in Gilead.",
      }),
      place(
        "Zarephath",
        AT.zarephath,
        "17:8–24",
        "A widow fed Elijah, her flour and oil never ran out, and Elijah raised her son.",
        { label: "e" }
      ),
      place(
        "Mount Carmel",
        AT.carmel,
        "18:16–40",
        'Fire fell from heaven on Elijah\'s soaked sacrifice. "The Lord, He is God!"',
        { label: "w" }
      ),
      place(
        "Jezreel",
        AT.jezreel,
        "18:45–46; 21:1–29",
        "Elijah outran Ahab's chariot here in the power of the Lord. Later Ahab and Jezebel seized Naboth's vineyard here.",
        { label: "e" }
      ),
      minor("Samaria", AT.samaria, "16:29–33; 22:37", "Ahab's capital.", {
        label: "w",
      }),
      minor(
        "Ramoth Gilead",
        AT.ramothGilead,
        "22:1–40",
        "Ahab died in battle here, as the prophet Micaiah had warned.",
        { label: "e" }
      ),
      place(
        "Beersheba",
        AT.beersheba,
        "19:3–8",
        "Elijah fled Jezebel to here, then a day further into the desert, where an angel fed him.",
        { label: "w" }
      ),
      place(
        "Horeb",
        AT.sinai,
        "19:8–18",
        "After 40 days' journey, Elijah heard God not in the wind, earthquake or fire, but in a gentle whisper.",
        {
          label: "w",
          debated:
            "Horeb is another name for Sinai. Tradition places it at Jebel Musa (shown); other sites have been proposed.",
        }
      ),
    ],
    routes: [
      {
        name: "Elijah flees",
        via: [
          "Mount Carmel",
          "Jezreel",
          [35.25, 32.0],
          [35.1, 31.55],
          "Beersheba",
          [34.6, 30.4],
          [34.3, 29.4],
          "Horeb",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.3, 32.5]),
      water("Gulf of Aqaba", [34.75, 28.8]),
      land("Israel", [35.55, 32.55]),
      land("Judah", [35.0, 31.35]),
      land("Phoenicia", [35.55, 33.5]),
      land("Sinai", [33.9, 29.7]),
    ],
  },
];
