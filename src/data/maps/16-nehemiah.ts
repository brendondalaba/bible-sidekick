import { land, minor, place, RETURN_ROUTE, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const NEHEMIAH: BookMap[] = [
  {
    title: "From the Persian court to Jerusalem",
    covers: "Nehemiah 1–2",
    caption:
      "Nehemiah, cupbearer to King Artaxerxes, wept when he heard Jerusalem's walls lay in ruins. After prayer, the king sent him with letters and an escort to rebuild them (445 BC).",
    frame: [33.0, 28.5, 50.5, 38.0],
    places: [
      place(
        "Susa",
        AT.susa,
        "1:1–2:8",
        "In the citadel of Susa, Nehemiah prayed, then asked the king for leave to go.",
        { label: "s" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:11–20",
        'Nehemiah inspected the broken walls by night, then rallied the people: "Let us start rebuilding."',
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Nehemiah's journey",
        via: ["Susa", [46.5, 33.0], [44.4, 32.6], ...RETURN_ROUTE, "Jerusalem"],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.5]),
      water("Persian Gulf", [49.6, 29.0]),
      land("Persia", [49.0, 33.8]),
      land("Beyond the River", [36.8, 33.0]),
      land("Babylonia", [44.8, 31.3]),
    ],
  },
  {
    title: "Rebuilding the walls under opposition",
    covers: "Nehemiah 2–6",
    caption:
      "The walls were finished in just 52 days (6:15), with half the workers on guard. Enemies on every side tried mockery, threats and plots to stop them.",
    frame: [34.55, 31.35, 36.15, 32.45],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "3:1–32; 6:15–16",
        "Families, priests, goldsmiths and merchants each repaired a section near their homes.",
        { label: "s" }
      ),
      place(
        "Samaria",
        AT.samaria,
        "2:10; 4:1–2",
        "Sanballat, governor of Samaria, ridiculed the work and plotted against it.",
        { label: "w" }
      ),
      place(
        "Ammon",
        AT.rabbah,
        "2:10, 19; 4:3",
        'Tobiah the Ammonite official: "Even a fox climbing up on it would break down their wall!"',
        { label: "w" }
      ),
      minor(
        "Ono",
        [34.86, 32.03],
        "6:2–4",
        'Nehemiah\'s enemies four times invited him to meet here, scheming to harm him. "I am carrying on a great project and cannot go down."',
        { label: "e" }
      ),
      minor(
        "Jericho",
        AT.jericho,
        "3:2",
        "Men of Jericho rebuilt a section of the wall.",
        { label: "e" }
      ),
      minor(
        "Tekoa",
        AT.tekoa,
        "3:5, 27",
        "The men of Tekoa worked, though their nobles would not.",
        { label: "w" }
      ),
    ],
    regions: [
      water("Dead Sea", [35.52, 31.55]),
      water("Mediterranean Sea", [34.62, 32.25]),
      land("Judah", [35.05, 31.5]),
    ],
  },
];
