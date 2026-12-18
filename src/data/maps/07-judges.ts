import { FRAME_LAND, LAND_REGIONS, minor, place } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JUDGES: BookMap[] = [
  {
    title: "Judges across the land",
    covers: "Judges 3–16",
    caption:
      "Again and again Israel turned from God, was oppressed by a neighbor, cried out, and was rescued by a judge God raised up. Each judge faced a different enemy in a different part of the land.",
    frame: FRAME_LAND,
    places: [
      minor(
        "Debir",
        [35.03, 31.45],
        "1:11–15; 3:7–11",
        "Othniel, Caleb's nephew, the first judge, rescued Israel from a king of Aram.",
        { label: "w" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "3:12–30",
        "Ehud killed Eglon, the king of Moab, who had taken over the City of Palms.",
        { label: "w" }
      ),
      place(
        "Mount Tabor",
        AT.tabor,
        "4:1–24",
        "Deborah sent Barak with 10,000 men from Tabor. God routed Sisera's chariots at the Kishon, and Jael killed Sisera.",
        { label: "w" }
      ),
      place(
        "Hazor",
        AT.hazor,
        "4:2",
        "Jabin, the Canaanite king who oppressed Israel for 20 years, ruled from Hazor.",
        { label: "e" }
      ),
      place(
        "Spring of Harod",
        [35.38, 32.55],
        "6:33–7:25",
        "God whittled Gideon's army down to 300, and they routed the Midianites with trumpets, jars and torches.",
        { label: "e" }
      ),
      minor(
        "Shechem",
        AT.shechem,
        "9:1–57",
        "Gideon's son Abimelek made himself king here by murdering his brothers, and his reign ended in ruin.",
        { label: "w" }
      ),
      place(
        "Mizpah in Gilead",
        [35.8, 32.35],
        "10:17–11:40",
        "Jephthah defeated the Ammonites, but his rash vow cost him his daughter.",
        {
          label: "e",
          debated: "The site in Gilead is uncertain.",
        }
      ),
      place(
        "Zorah",
        AT.zorah,
        "13:1–25; 16:31",
        "Samson's hometown, where an angel announced his birth. He was buried nearby.",
        { label: "e" }
      ),
      minor(
        "Timnah",
        AT.timnah,
        "14:1–20",
        "Samson killed a lion on the way here and married a Philistine woman.",
        { label: "w" }
      ),
      place(
        "Gaza",
        AT.gaza,
        "16:1–3, 21–31",
        "Samson carried off the city gates. Later, blinded and captive, he pulled down the temple of Dagon here.",
        { label: "e" }
      ),
    ],
    regions: LAND_REGIONS,
  },
  {
    title: "Dan moves north and war with Benjamin",
    covers: "Judges 17–21",
    caption:
      '"In those days Israel had no king; everyone did as they saw fit" (21:25). The book ends with two stories of how far the nation fell.',
    frame: FRAME_LAND,
    places: [
      place(
        "Zorah",
        AT.zorah,
        "18:1–2, 11",
        "Unable to take their own land, the Danites sent out scouts and then 600 armed men to find a new home.",
        { label: "w" }
      ),
      minor(
        "Micah's house",
        [35.2, 32.0],
        "17:1–18:26",
        "In the hill country of Ephraim, a man named Micah set up his own idols and priest. The Danites took both.",
        { label: "w" }
      ),
      place(
        "Dan (Laish)",
        AT.dan,
        "18:27–31",
        "The Danites destroyed peaceful Laish, renamed it Dan, and set up Micah's idol there.",
        { label: "w" }
      ),
      place(
        "Gibeah",
        AT.gibeah,
        "19:1–30",
        "The men of Gibeah, in Benjamin, committed a horrific crime against a Levite's concubine.",
        { label: "w" }
      ),
      place(
        "Mizpah",
        AT.mizpah,
        "20:1–11",
        "All Israel gathered here and went to war against Benjamin.",
        { label: "e" }
      ),
      place(
        "Shiloh",
        AT.shiloh,
        "21:12–24",
        "The surviving Benjamites took wives from the young women dancing at the festival here.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "The Danites migrate",
        via: [
          "Zorah",
          [35.1, 31.95],
          "Micah's house",
          [35.3, 32.4],
          [35.5, 32.9],
          "Dan (Laish)",
        ],
      },
    ],
    regions: LAND_REGIONS,
  },
];
