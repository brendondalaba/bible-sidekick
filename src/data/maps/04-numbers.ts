import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

const SINAI_DEBATE =
  "Tradition places Sinai at Jebel Musa (shown). Others suggest Jebel Serbal, Har Karkom, or Jebel al-Lawz in Arabia.";

export const NUMBERS: BookMap[] = [
  {
    title: "From Sinai to Kadesh and the spies",
    covers: "Numbers 10–14",
    caption:
      "Israel set out from Sinai and reached Kadesh, at the edge of the promised land, in a matter of weeks. But after the spies' report the people refused to go in, and God sent them back into the wilderness for 40 years.",
    frame: [32.6, 28.2, 36.6, 33.5],
    places: [
      place(
        "Mount Sinai",
        AT.sinai,
        "10:11–13",
        "After nearly a year at Sinai, the cloud lifted and Israel set out by tribes.",
        { label: "w", debated: SINAI_DEBATE }
      ),
      minor(
        "Hazeroth",
        [34.42, 28.98],
        "11:35–12:16",
        "Miriam and Aaron spoke against Moses, and Miriam was struck with leprosy for seven days.",
        { label: "e" }
      ),
      place(
        "Kadesh",
        AT.kadeshBarnea,
        "13:26; 14:1–45; 20:1",
        "The spies reported back here. Only Joshua and Caleb urged the people to trust God, so that generation was sentenced to wander until it died out.",
        { label: "w" }
      ),
      place(
        "Hebron",
        AT.hebron,
        "13:22–24",
        "The spies saw the giant descendants of Anak here, and cut a cluster of grapes so big it took two men to carry it from the nearby Valley of Eshcol.",
        { label: "w" }
      ),
      place(
        "Rehob",
        [35.6, 33.15],
        "13:21",
        "The spies explored the whole land, as far north as Rehob, toward Lebo Hamath.",
        {
          label: "w",
          debated:
            "Rehob's exact site is unknown; it lay in the far north near Dan.",
        }
      ),
    ],
    routes: [
      {
        name: "Sinai to Kadesh",
        via: [
          "Mount Sinai",
          [34.2, 28.8],
          "Hazeroth",
          [34.6, 29.6],
          [34.5, 30.2],
          "Kadesh",
        ],
      },
      {
        name: "The twelve spies",
        via: [
          "Kadesh",
          [34.85, 31.0],
          "Hebron",
          [35.25, 32.0],
          [35.35, 32.6],
          "Rehob",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [33.6, 32.0]),
      water("Gulf of Aqaba", [34.75, 28.6]),
      water("Gulf of Suez", [33.0, 28.5]),
      land("Wilderness of Paran", [34.1, 30.0]),
      land("Canaan", [35.1, 32.3]),
      land("Sinai", [33.4, 29.3]),
    ],
  },
  {
    title: "Around Edom to the plains of Moab",
    covers: "Numbers 20–36",
    caption:
      "Forty years later, a new generation left Kadesh. Edom refused them passage, so they went the long way around and camped on the plains of Moab, across the Jordan from Jericho.",
    frame: [33.8, 29.25, 36.85, 32.85],
    places: [
      place(
        "Kadesh",
        AT.kadeshBarnea,
        "20:1–21",
        "Miriam died here. Moses struck the rock in anger instead of speaking to it, and so was barred from entering Canaan.",
        { label: "w" }
      ),
      place(
        "Mount Hor",
        [35.4, 30.32],
        "20:22–29",
        "Aaron died on the mountain, and his priestly garments passed to his son Eleazar.",
        {
          label: "w",
          debated:
            "Tradition places it at Jebel Harun near Petra (shown). Some prefer a hill closer to Kadesh, such as Jebel Madurah.",
        }
      ),
      minor(
        "Arad",
        AT.arad,
        "21:1–3",
        "The king of Arad attacked Israel, and God gave them victory.",
        { label: "w" }
      ),
      place(
        "Ezion Geber",
        AT.ezionGeber,
        "21:4; 33:35",
        "The route around Edom went down toward the Red Sea. When the people grumbled, God sent venomous snakes, and all who looked at the bronze snake lived (21:4–9; John 3:14).",
        { label: "w" }
      ),
      place(
        "Heshbon",
        AT.heshbon,
        "21:21–31",
        "Sihon, king of the Amorites, would not let Israel pass and was defeated. Israel took his capital.",
        { label: "e" }
      ),
      place(
        "Edrei",
        AT.edrei,
        "21:33–35",
        "Og, king of Bashan, came out to fight and was defeated here.",
        { label: "w" }
      ),
      place(
        "Plains of Moab",
        [35.62, 31.84],
        "22:1; 26:3; 33:48–50",
        "Israel's last camp, by the Jordan across from Jericho. Here the second census was taken, Joshua was commissioned, and Reuben, Gad and half of Manasseh were given land east of the Jordan (ch. 32).",
        { label: "w" }
      ),
      minor(
        "Peor",
        [35.73, 31.76],
        "22–25",
        "From the heights here, Balaam was hired to curse Israel but could only bless them. Later, at Baal Peor, Israel fell into idolatry with Moab.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Around Edom",
        via: [
          "Kadesh",
          [34.9, 30.5],
          "Mount Hor",
          [35.2, 29.9],
          "Ezion Geber",
          [35.3, 29.75],
          [35.75, 30.2],
          [36.05, 30.9],
          [35.95, 31.45],
          "Heshbon",
          "Plains of Moab",
        ],
      },
      {
        name: "Against Og of Bashan",
        via: ["Heshbon", [35.95, 32.2], "Edrei"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.25, 32.4]),
      water("Dead Sea", [35.5, 31.45]),
      water("Gulf of Aqaba", [34.8, 29.35]),
      land("Edom", [35.65, 30.6]),
      land("Moab", [35.9, 31.25]),
      land("Ammon", [36.35, 31.95]),
      land("Bashan", [36.3, 32.75]),
      land("Canaan", [35.0, 31.75]),
      land("Negev", [34.75, 30.9]),
    ],
  },
];
