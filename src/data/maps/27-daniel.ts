import { EXILE_ROUTE, land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const DANIEL: BookMap[] = [
  {
    title: "Daniel in Babylon and Persia",
    covers: "Daniel 1–6; 8–10",
    caption:
      "Taken to Babylon as a teenager in 605 BC, Daniel served kings for nearly 70 years, through the fall of Babylon to Persia, and stayed faithful to God the whole time.",
    frame: [33.5, 29.6, 50.0, 37.6],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:1–2; 6:10; 9:1–19",
        "Nebuchadnezzar besieged the city and took young nobles like Daniel. In exile, Daniel still prayed toward Jerusalem three times a day.",
        { label: "w" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "1–7",
        "Daniel interpreted Nebuchadnezzar's dreams, his friends survived the furnace, the writing appeared on the wall, and God shut the lions' mouths.",
        { label: "w" }
      ),
      minor(
        "Plain of Dura",
        [44.45, 32.3],
        "3:1",
        "Nebuchadnezzar set up his golden image here.",
        {
          label: "s",
          debated: "Its exact location near Babylon is unknown.",
        }
      ),
      place(
        "Susa",
        AT.susa,
        "8:1–2",
        "In a vision by the Ulai Canal at Susa, Daniel saw the ram and the goat.",
        { label: "w" }
      ),
      minor(
        "Tigris River",
        [44.7, 33.6],
        "10:4",
        "Daniel saw a vision of a man dressed in linen beside the great river.",
        { label: "e" }
      ),
    ],
    routes: [
      { name: "Into exile", via: ["Jerusalem", ...EXILE_ROUTE, "Babylon"] },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.4]),
      water("Persian Gulf", [49.4, 29.85]),
      land("Babylonia", [45.2, 31.2]),
      land("Persia", [48.5, 33.0]),
      land("Arabian Desert", [40.0, 30.6]),
    ],
  },
  {
    title: "The kingdoms of Daniel's visions",
    covers: "Daniel 2; 7–8; 11",
    caption:
      "Daniel saw empires rise and fall: Babylon, then Medo-Persia (the ram), then Greece (the goat), whose kingdom split into four. The kings of the north (Seleucids) and south (Ptolemies) fought over the land between them. Above them all, God's kingdom will never be destroyed (2:44).",
    frame: [19.5, 25.5, 54.0, 43.4],
    places: [
      place(
        "Babylon",
        AT.babylon,
        "2:37–38; 7:4",
        "The head of gold, the lion with eagle's wings.",
        { label: "s" }
      ),
      place(
        "Susa",
        AT.susa,
        "8:2–4, 20",
        "Persia: the ram with two horns, the kings of Media and Persia.",
        { label: "e" }
      ),
      place(
        "Macedonia",
        [22.52, 40.76],
        "8:5–8, 21",
        "The goat with a great horn: Alexander the Great, who swept east and conquered Persia.",
        { label: "e" }
      ),
      place(
        "Antioch",
        AT.antioch,
        "11:5–45",
        'Capital of the "king of the north," the Seleucid kings.',
        { label: "e" }
      ),
      place(
        "Alexandria",
        AT.alexandria,
        "11:5–45",
        'Capital of the "king of the south," the Ptolemies of Egypt.',
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "8:9–14; 11:31",
        'Caught between north and south. Antiochus IV desecrated the temple, "the abomination that causes desolation."',
        { label: "w" }
      ),
      minor(
        "Kittim",
        [33.63, 34.92],
        "11:30",
        "Ships from the western coastlands (Kittim, first Cyprus) would turn the king of the north back.",
        { label: "e" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [26.0, 33.8]),
      land("Greece", [22.0, 38.6]),
      land("Persia", [50.5, 31.5]),
      land("Egypt", [29.5, 27.5]),
      land("Asia Minor", [32.0, 39.0]),
    ],
  },
];
