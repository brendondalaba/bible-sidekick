import {
  FRAME_JUDAH,
  FRAME_LAND,
  JUDAH_REGIONS,
  LAND_REGIONS,
  land,
  minor,
  place,
  water,
} from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

const RAMAH_DEBATE =
  "Samuel's hometown, Ramathaim, is usually identified with Ramah of Benjamin (shown); some place it further west at Rentis.";

export const FIRST_SAMUEL: BookMap[] = [
  {
    title: "Samuel and the journey of the ark",
    covers: "1 Samuel 1–7",
    caption:
      "Israel carried the ark into battle like a lucky charm and lost it to the Philistines. But the ark brought plagues on every Philistine city it entered, until they sent it back on a cart pulled by two cows.",
    frame: [34.45, 31.55, 35.45, 32.25],
    places: [
      place(
        "Shiloh",
        AT.shiloh,
        "1:1–4:4",
        "Hannah prayed for a son at the tabernacle here. God called young Samuel by name in the night.",
        { label: "e" }
      ),
      place(
        "Ramah",
        AT.ramah,
        "1:19; 7:15–17",
        "Samuel's home, from which he judged Israel.",
        { label: "e", debated: RAMAH_DEBATE }
      ),
      place(
        "Aphek (Ebenezer)",
        AT.aphek,
        "4:1–11",
        "The Philistines camped at Aphek, defeated Israel, captured the ark and killed Eli's sons.",
        { label: "w" }
      ),
      place(
        "Ashdod",
        AT.ashdod,
        "5:1–7",
        "The ark was put in Dagon's temple. The idol fell on its face, and the city was struck with tumors.",
        { label: "s" }
      ),
      minor(
        "Gath",
        AT.gath,
        "5:8–9",
        "The ark was moved here, and the plague followed it.",
        { label: "s" }
      ),
      place(
        "Ekron",
        AT.ekron,
        "5:10–6:12",
        "The people cried out to send the ark back to Israel.",
        { label: "w" }
      ),
      place(
        "Beth Shemesh",
        AT.bethShemesh,
        "6:12–20",
        "The cows went straight here. People rejoiced, but some looked into the ark and died.",
        { label: "s" }
      ),
      place(
        "Kiriath Jearim",
        AT.kiriathJearim,
        "6:21–7:2",
        "The ark stayed here for 20 years, until David brought it to Jerusalem.",
        { label: "n" }
      ),
      place(
        "Mizpah",
        AT.mizpah,
        "7:5–14",
        'Israel repented, and God thundered against the Philistines. Samuel set up a stone and named it Ebenezer, "thus far the Lord has helped us."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "The ark's journey",
        via: [
          "Shiloh",
          [35.1, 32.08],
          "Aphek (Ebenezer)",
          [34.75, 31.9],
          "Ashdod",
          "Gath",
          "Ekron",
          "Beth Shemesh",
          "Kiriath Jearim",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.55, 31.95]),
      land("Philistia", [34.65, 31.62]),
      land("Ephraim", [35.3, 32.12]),
    ],
  },
  {
    title: "Saul, Israel's first king",
    covers: "1 Samuel 9–15; 28–31",
    caption:
      "Saul began well, rescuing Jabesh Gilead, but disobeyed God at Gilgal. His reign ended in defeat on Mount Gilboa, where he and Jonathan died.",
    frame: FRAME_LAND,
    places: [
      place(
        "Gibeah",
        AT.gibeah,
        "10:26; 15:34",
        "Saul's hometown and capital.",
        { label: "w" }
      ),
      minor(
        "Ramah",
        AT.ramah,
        "9:1–10:1",
        "Saul went looking for his father's donkeys, and Samuel anointed him king.",
        { label: "e", debated: RAMAH_DEBATE }
      ),
      minor(
        "Mizpah",
        AT.mizpah,
        "10:17–25",
        "Saul was chosen by lot before all Israel, though he hid among the baggage.",
        { label: "w" }
      ),
      place(
        "Jabesh Gilead",
        AT.jabeshGilead,
        "11:1–11; 31:11–13",
        "Saul rescued the city from the Ammonites. Years later, its men risked their lives to recover his body.",
        { label: "e" }
      ),
      place(
        "Gilgal",
        AT.gilgal,
        "11:14–15; 13:8–14; 15:12–33",
        'Saul was confirmed king here, but later offered a sacrifice he had no right to and spared what God said to destroy: "To obey is better than sacrifice."',
        { label: "e" }
      ),
      minor(
        "Michmash",
        AT.michmash,
        "13:16–14:23",
        'Jonathan and his armor-bearer climbed the cliff and attacked a Philistine outpost, trusting that God could save "by many or by few."',
        { label: "e" }
      ),
      place(
        "Endor",
        AT.endor,
        "28:3–25",
        "On the eve of his last battle, Saul consulted a medium, and Samuel foretold his death.",
        { label: "w" }
      ),
      place(
        "Mount Gilboa",
        AT.gilboa,
        "31:1–6",
        "Saul and his sons died here in battle with the Philistines.",
        { label: "w" }
      ),
      minor(
        "Beth Shan",
        AT.bethShan,
        "31:10–12",
        "The Philistines hung Saul's body on the city wall.",
        { label: "e" }
      ),
    ],
    regions: LAND_REGIONS,
  },
  {
    title: "David on the run from Saul",
    covers: "1 Samuel 16–30",
    caption:
      "After he killed Goliath, David became a hero, and Saul's jealousy turned murderous. For years David hid in the caves and wilderness of Judah, twice sparing Saul's life.",
    frame: FRAME_JUDAH,
    places: [
      place(
        "Bethlehem",
        AT.bethlehem,
        "16:1–13",
        "Samuel anointed David, the youngest of Jesse's sons, as the next king.",
        { label: "e" }
      ),
      place(
        "Valley of Elah",
        AT.socoh,
        "17:1–54",
        'David killed Goliath with a sling and a stone, "in the name of the Lord Almighty."',
        { label: "w" }
      ),
      place(
        "Gibeah",
        AT.gibeah,
        "18–20",
        "David served in Saul's court and made a covenant of friendship with Jonathan, until he had to flee.",
        { label: "e" }
      ),
      minor(
        "Nob",
        AT.nob,
        "21:1–9; 22:6–19",
        "The priest gave David the consecrated bread and Goliath's sword. Saul later massacred the priests of Nob.",
        { label: "e" }
      ),
      place(
        "Gath",
        AT.gath,
        "21:10–15; 27:1–7",
        "David pretended to be insane before King Achish. Later he lived among the Philistines.",
        { label: "w" }
      ),
      place(
        "Adullam",
        AT.adullam,
        "22:1–2",
        "About 400 men in distress, debt or discontent gathered to David at the cave.",
        { label: "e" }
      ),
      minor(
        "Keilah",
        AT.keilah,
        "23:1–13",
        "David rescued the town from the Philistines, but its people would have handed him to Saul.",
        { label: "w" }
      ),
      minor(
        "Ziph",
        AT.ziph,
        "23:14–24",
        "The Ziphites betrayed David's hiding place to Saul.",
        { label: "w" }
      ),
      place(
        "En Gedi",
        AT.enGedi,
        "24:1–22",
        "David cut off a corner of Saul's robe in a cave but would not harm \"the Lord's anointed.\"",
        { label: "w" }
      ),
      place(
        "Ziklag",
        AT.ziklag,
        "27:6; 30:1–31",
        'The town Achish gave David. Raiders burned it, and David "found strength in the Lord his God" and recovered everything.',
        {
          label: "e",
          debated: "The site is uncertain; Tel Sera is one proposal (shown).",
        }
      ),
    ],
    regions: JUDAH_REGIONS,
  },
];
