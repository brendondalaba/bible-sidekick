import {
  EXILE_ROUTE,
  FRAME_LAND,
  LAND_REGIONS,
  land,
  minor,
  place,
  water,
} from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const SECOND_CHRONICLES: BookMap[] = [
  {
    title: "Solomon's kingdom and temple",
    covers: "2 Chronicles 1–9",
    caption:
      "Solomon's reign was the high point of Israel's history: a temple filled with God's glory, peace on every side, and trade that reached far beyond the land.",
    frame: [33.6, 28.9, 39.4, 35.8],
    places: [
      minor(
        "Gibeon",
        AT.gibeon,
        "1:3–13",
        "At the tabernacle here, Solomon asked God for wisdom and knowledge.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "3:1–7:22",
        "Solomon built the temple on Mount Moriah. When he prayed, fire fell from heaven and the glory of the Lord filled the house (7:1).",
        { label: "w" }
      ),
      place(
        "Tyre",
        AT.tyre,
        "2:3–16",
        "Hiram sent cedar and a master craftsman for the temple.",
        { label: "w" }
      ),
      place(
        "Hamath",
        AT.hamath,
        "8:3–4",
        "Solomon captured Hamath Zobah and built store cities in Hamath.",
        { label: "e" }
      ),
      place(
        "Tadmor",
        [38.27, 34.56],
        "8:4",
        "A desert city Solomon built, usually identified with Palmyra.",
        { label: "w" }
      ),
      place(
        "Ezion Geber",
        AT.ezionGeber,
        "8:17–18; 9:1–12",
        "Solomon's port on the Red Sea. The Queen of Sheba came from Arabia, far to the south, to hear his wisdom.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.5, 33.6]),
      water("Gulf of Aqaba", [34.75, 29.15]),
      land("Israel", [35.15, 32.25]),
      land("Edom", [35.6, 30.4]),
      land("Arabian Desert", [37.6, 31.0]),
    ],
  },
  {
    title: "The kings of Judah",
    covers: "2 Chronicles 10–35",
    caption:
      "Chronicles follows David's line in Judah. Kings who sought God saw remarkable deliverance; kings who forsook Him saw defeat.",
    frame: FRAME_LAND,
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "10–35",
        "Capital of Judah for all 20 kings. Hezekiah and Josiah cleansed the temple and celebrated great Passovers (30; 35).",
        { label: "w" }
      ),
      place(
        "Mareshah",
        AT.mareshah,
        "14:9–15",
        'Asa cried out, "Help us, Lord our God, for we rely on you," and a huge Cushite army was routed.',
        { label: "w" }
      ),
      place(
        "Valley of Beracah",
        [35.17, 31.6],
        "20:1–30",
        "Jehoshaphat sent singers ahead of the army. As they praised, God set ambushes, and the invaders destroyed each other.",
        { label: "e" }
      ),
      minor(
        "En Gedi",
        AT.enGedi,
        "20:2",
        "The invading Moabites, Ammonites and Edomites had reached En Gedi.",
        { label: "e" }
      ),
      minor(
        "Beth Shemesh",
        AT.bethShemesh,
        "25:17–24",
        "Proud Amaziah challenged Israel and was captured here.",
        { label: "w" }
      ),
      place(
        "Megiddo",
        AT.megiddo,
        "35:20–24",
        "Josiah went out against Pharaoh Necho and was fatally wounded.",
        { label: "w" }
      ),
    ],
    regions: LAND_REGIONS,
  },
  {
    title: "Exile and the decree of Cyrus",
    covers: "2 Chronicles 36",
    caption:
      "Babylon burned the temple and carried the survivors away for 70 years, as Jeremiah had said. The book ends with hope: Persia's King Cyrus decreed that God's people could go home and rebuild.",
    frame: [33.0, 27.5, 52.0, 38.5],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "36:15–21",
        '"They mocked God\'s messengers" until there was no remedy. The city and temple were burned.',
        { label: "w" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "36:6–7, 20",
        "The exiles served Nebuchadnezzar and his sons until Persia rose.",
        { label: "w" }
      ),
      place(
        "Persia",
        AT.susa,
        "36:20–23",
        'Cyrus proclaimed: "The Lord … has appointed me to build a temple for Him at Jerusalem." Susa was one of Persia\'s royal cities.',
        { label: "e" }
      ),
    ],
    routes: [
      { name: "Into exile", via: ["Jerusalem", ...EXILE_ROUTE, "Babylon"] },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.5]),
      water("Persian Gulf", [50.0, 28.4]),
      land("Babylonia", [45.3, 31.0]),
      land("Arabian Desert", [40.0, 30.5]),
    ],
  },
];
