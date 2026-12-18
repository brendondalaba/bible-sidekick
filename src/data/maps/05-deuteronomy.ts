import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const DEUTERONOMY: BookMap[] = [
  {
    title: "Looking back from Horeb to Moab",
    covers: "Deuteronomy 1–3",
    caption:
      "Moses' farewell sermons begin by retelling the journey: an 11-day trip from Horeb to Kadesh (1:2) that unbelief turned into 40 years.",
    frame: [32.4, 27.9, 37.0, 32.6],
    places: [
      place(
        "Horeb (Sinai)",
        AT.sinai,
        "1:2, 6; 5:2",
        "Where God made His covenant with Israel. Deuteronomy calls Sinai by its other name, Horeb.",
        {
          label: "w",
          debated:
            "Tradition places it at Jebel Musa (shown). Others suggest Jebel Serbal, Har Karkom, or Jebel al-Lawz in Arabia.",
        }
      ),
      place(
        "Kadesh Barnea",
        AT.kadeshBarnea,
        "1:19–46",
        "Israel refused to enter the land here, and that generation died in the wilderness.",
        { label: "w" }
      ),
      place(
        "Heshbon",
        AT.heshbon,
        "2:24–37",
        "God gave Sihon's kingdom into Israel's hands.",
        { label: "e" }
      ),
      place(
        "Plains of Moab",
        [35.62, 31.84],
        "1:1–5; 29:1",
        "Where Moses preached these sermons, renewing the covenant before Israel crossed the Jordan.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Horeb to Kadesh",
        via: [
          "Horeb (Sinai)",
          [34.2, 28.8],
          [34.6, 29.6],
          [34.5, 30.2],
          "Kadesh Barnea",
        ],
      },
      {
        name: "Around Edom to Moab",
        via: [
          "Kadesh Barnea",
          [35.2, 29.9],
          [34.98, 29.55],
          [35.3, 29.75],
          [35.75, 30.2],
          [36.05, 30.9],
          [35.95, 31.45],
          "Heshbon",
          "Plains of Moab",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [33.4, 32.0]),
      water("Gulf of Aqaba", [34.75, 28.7]),
      land("Edom", [35.65, 30.6]),
      land("Moab", [35.95, 31.2]),
      land("Canaan", [35.0, 32.15]),
      land("Sinai", [33.4, 29.4]),
    ],
  },
  {
    title: "What Moses saw from Mount Nebo",
    covers: "Deuteronomy 32–34",
    caption:
      "From the top of Pisgah, God showed Moses the whole land He had promised, from Dan to the Negev. Moses died there, and God Himself buried him (34:1–6).",
    frame: [34.1, 30.6, 36.3, 33.45],
    places: [
      place(
        "Mount Nebo",
        AT.nebo,
        "32:49; 34:1–6",
        "Moses climbed Pisgah's peak, saw the land, and died at 120, his eyes not weak nor his strength gone.",
        { label: "e" }
      ),
      place(
        "Dan",
        AT.dan,
        "34:1",
        'The far north of the view: "all of Gilead as far as Dan."',
        { label: "w" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "34:1, 3",
        "Directly across the Jordan, the City of Palms that Israel would take first.",
        { label: "w" }
      ),
      minor(
        "Zoar",
        [35.5, 31.03],
        "34:3",
        "The southern end of the view, past the valley of Jericho.",
        { label: "e" }
      ),
      minor(
        "Mount Ebal and Gerizim",
        [35.275, 32.21],
        "11:29; 27:1–26",
        "Moses commanded that blessings and curses be proclaimed from these two mountains once Israel entered the land (fulfilled in Joshua 8:30–35).",
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.45, 32.6]),
      water("Dead Sea", [35.5, 31.45]),
      land("Negev", [34.85, 30.9]),
      land("Gilead", [35.95, 32.25]),
      land("Moab", [35.85, 31.3]),
      land("Naphtali", [35.4, 33.05]),
    ],
  },
];
