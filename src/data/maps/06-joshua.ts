import { FRAME_LAND, land, minor, place, TRIBE_REGIONS, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JOSHUA: BookMap[] = [
  {
    title: "Crossing the Jordan and taking the hill country",
    covers: "Joshua 1–9",
    caption:
      "Israel crossed the Jordan at flood stage on dry ground, made camp at Gilgal, and struck into the heart of the land: Jericho, then Ai, then a covenant renewal at Shechem.",
    frame: [34.65, 31.55, 35.9, 32.4],
    places: [
      place(
        "Shittim",
        [35.67, 31.84],
        "2:1; 3:1",
        "Israel's camp across the river. Joshua sent two spies from here to Jericho, where Rahab hid them.",
        { label: "e" }
      ),
      minor(
        "Adam",
        [35.55, 32.1],
        "3:16",
        "The Jordan's waters piled up in a heap as far upstream as the town of Adam, so the people crossed on dry ground.",
        { label: "e" }
      ),
      place(
        "Gilgal",
        AT.gilgal,
        "4:19–5:12",
        "Israel's base camp. They set up twelve stones from the river, were circumcised, and kept the Passover. The manna stopped the next day.",
        {
          label: "s",
          debated: "Gilgal's exact site near Jericho has not been identified.",
        }
      ),
      place(
        "Jericho",
        AT.jericho,
        "5:13–6:27",
        "After Israel marched around it for seven days, the walls fell at the shout. Rahab and her family were spared.",
        { label: "w" }
      ),
      place(
        "Ai",
        AT.ai,
        "7:1–8:29",
        "Israel was defeated here because of Achan's sin. Once it was dealt with, they took the city by ambush.",
        {
          label: "s",
          debated:
            "Traditionally et-Tell (shown). Some propose Khirbet el-Maqatir, a little to the west.",
        }
      ),
      place(
        "Gibeon",
        AT.gibeon,
        "9:1–27",
        "The Gibeonites tricked Israel into a peace treaty by pretending to come from far away.",
        { label: "w" }
      ),
      place(
        "Mount Ebal",
        [35.275, 32.23],
        "8:30–35",
        "Joshua built an altar and read the whole law, blessings and curses, to all Israel, as Moses had commanded.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Into the land",
        via: [
          "Shittim",
          [35.55, 31.85],
          "Gilgal",
          "Jericho",
          [35.35, 31.9],
          "Ai",
          [35.3, 32.05],
          "Mount Ebal",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.78, 32.2]),
      water("Dead Sea", [35.53, 31.65]),
      land("Ephraim", [35.05, 32.15]),
      land("Gilead", [35.75, 32.3]),
    ],
  },
  {
    title: "The southern and northern campaigns",
    covers: "Joshua 10–12",
    caption:
      "When five Amorite kings attacked Gibeon, God fought for Israel with hailstones and a long day. Joshua then swept the south, and later broke the northern alliance at the waters of Merom.",
    frame: FRAME_LAND,
    places: [
      place(
        "Gibeon",
        AT.gibeon,
        "10:1–14",
        "Joshua prayed, and the sun stood still over Gibeon until Israel won the battle.",
        { label: "w" }
      ),
      place(
        "Gilgal",
        AT.gilgal,
        "10:15, 43",
        "Joshua's base, where the army returned after each campaign.",
        { label: "e" }
      ),
      minor(
        "Azekah",
        AT.azekah,
        "10:10–11",
        "The fleeing kings were struck by huge hailstones along the road to Azekah.",
        { label: "w" }
      ),
      minor(
        "Makkedah",
        [34.95, 31.62],
        "10:16–28",
        "The five kings hid in a cave here and were captured.",
        {
          label: "e",
          debated:
            "The site is uncertain; several tells in the Shephelah have been proposed.",
        }
      ),
      place(
        "Lachish",
        AT.lachish,
        "10:31–35",
        "Taken on the second day of the siege.",
        { label: "w" }
      ),
      place(
        "Hebron",
        AT.hebron,
        "10:36–37; 14:6–15",
        "Taken in the southern campaign. Caleb, still strong at 85, later asked for it as his inheritance.",
        { label: "e" }
      ),
      minor(
        "Debir",
        [35.03, 31.45],
        "10:38–39; 15:15–17",
        "Taken by Joshua, and later by Othniel for Caleb's daughter's hand.",
        { label: "w" }
      ),
      place(
        "Kadesh Barnea",
        AT.kadeshBarnea,
        "10:41",
        'The southern limit of the campaign, "from Kadesh Barnea to Gaza."',
        { label: "e" }
      ),
      place(
        "Merom",
        [35.45, 33.0],
        "11:1–9",
        "The northern kings camped by the waters of Merom. Joshua attacked suddenly and routed them.",
        {
          label: "w",
          debated:
            "The waters of Merom are usually placed near Hazor, but the exact spot is uncertain.",
        }
      ),
      place(
        "Hazor",
        AT.hazor,
        "11:10–15",
        "The head of the northern kingdoms. It was the only northern city Israel burned.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Southern campaign",
        via: [
          "Gilgal",
          "Gibeon",
          [35.1, 31.88],
          "Azekah",
          "Makkedah",
          "Lachish",
          [35.0, 31.5],
          "Hebron",
          "Debir",
          [34.75, 31.0],
          "Kadesh Barnea",
        ],
      },
      {
        name: "Northern campaign",
        via: ["Gilgal", [35.55, 32.3], [35.55, 32.75], "Merom", "Hazor"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.35, 32.75]),
      water("Dead Sea", [35.48, 31.45]),
      water("Sea of Kinnereth", [35.95, 32.8]),
      land("Negev", [34.85, 30.85]),
      land("Gilead", [35.95, 32.25]),
      land("Moab", [35.85, 31.3]),
    ],
  },
  {
    title: "The land divided among the tribes",
    covers: "Joshua 13–24",
    caption:
      "Joshua divided the land by lot at Shiloh, where the tabernacle now stood. Six cities of refuge gave protection to anyone who killed someone by accident.",
    frame: FRAME_LAND,
    places: [
      place(
        "Shiloh",
        AT.shiloh,
        "18:1–10",
        "The tabernacle was set up here, and the remaining tribes received their land by lot.",
        { label: "e" }
      ),
      place(
        "Shechem",
        AT.shechem,
        "20:7; 24:1–28",
        'A city of refuge. Here Joshua gathered the tribes: "As for me and my household, we will serve the Lord."',
        { label: "w" }
      ),
      place(
        "Hebron",
        AT.hebron,
        "14:13; 20:7",
        "Caleb's inheritance and a city of refuge.",
        { label: "w" }
      ),
      place(
        "Kedesh",
        AT.kedesh,
        "20:7",
        "City of refuge in Galilee, in Naphtali.",
        { label: "w" }
      ),
      minor(
        "Bezer",
        [35.95, 31.7],
        "20:8",
        "City of refuge in the wilderness plateau, in Reuben.",
        {
          label: "e",
          debated: "The site is uncertain; Umm el-Amad is one proposal.",
        }
      ),
      minor(
        "Ramoth Gilead",
        AT.ramothGilead,
        "20:8",
        "City of refuge in Gilead, in Gad.",
        { label: "e" }
      ),
      minor(
        "Golan",
        [35.93, 32.78],
        "20:8",
        "City of refuge in Bashan, in Manasseh.",
        {
          label: "e",
          debated:
            "The site is uncertain; Sahem el-Jolan is the usual proposal.",
        }
      ),
      minor(
        "Timnath Serah",
        [35.12, 32.05],
        "19:49–50; 24:29–30",
        "Joshua's own inheritance, where he was buried.",
        { label: "w" }
      ),
    ],
    regions: TRIBE_REGIONS,
  },
];
