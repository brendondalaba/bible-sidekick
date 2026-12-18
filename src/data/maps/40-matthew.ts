import {
  FRAME_JERUSALEM,
  GOLGOTHA_DEBATE,
  JERUSALEM_AREAS,
  JERUSALEM_REGIONS,
  land,
  minor,
  place,
  water,
} from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

const TRANSFIGURATION_DEBATE =
  "Tradition names Mount Tabor (shown). Many scholars prefer Mount Hermon, near Caesarea Philippi.";

export const MATTHEW: BookMap[] = [
  {
    title: "The birth and childhood of Jesus",
    covers: "Matthew 1–2",
    caption:
      "Jesus was born in Bethlehem, as Micah foretold. Magi came from the east to worship Him, and Joseph took the family to Egypt to escape Herod, then settled in Nazareth.",
    frame: [29.8, 29.4, 37.2, 33.3],
    places: [
      place(
        "Bethlehem",
        AT.bethlehem,
        "2:1–12",
        "The Magi found the child with Mary and bowed down, bringing gold, frankincense and myrrh.",
        { label: "s" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:1–8",
        'The Magi asked Herod, "Where is the one who has been born king of the Jews?"',
        { label: "n" }
      ),
      place(
        "Egypt",
        [31.3, 30.3],
        "2:13–15",
        'Joseph fled here by night with Mary and Jesus until Herod died. "Out of Egypt I called my son."',
        {
          label: "w",
          debated:
            "Matthew doesn't say where in Egypt; Coptic tradition traces a route through the Nile Delta and south.",
        }
      ),
      place(
        "Nazareth",
        AT.nazareth,
        "2:19–23",
        "On returning, Joseph settled in Nazareth in Galilee, so Jesus would be called a Nazarene.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "The Magi",
        via: [[37.2, 32.4], [36.0, 32.0], "Jerusalem", "Bethlehem"],
        isSecondary: true,
      },
      {
        name: "Flight to Egypt",
        via: [
          "Bethlehem",
          [34.6, 31.35],
          [33.3, 31.05],
          [32.2, 30.75],
          "Egypt",
        ],
      },
      {
        name: "Home to Nazareth",
        via: [
          "Egypt",
          [32.4, 30.95],
          [33.5, 31.15],
          [34.6, 31.65],
          [34.95, 32.4],
          "Nazareth",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [32.5, 32.3]),
      land("Egypt", [30.8, 29.8]),
      land("Judea", [35.0, 31.3]),
      land("Galilee", [35.6, 33.05]),
      land("Sinai", [33.6, 30.0]),
    ],
  },
  {
    title: "Jesus' ministry in Galilee",
    covers: "Matthew 4–18",
    caption:
      "Jesus made Capernaum His home base and went throughout Galilee teaching, preaching the good news of the kingdom and healing every disease (4:23). Most of His ministry happened within a few miles of the lake.",
    frame: [34.9, 32.45, 36.0, 33.45],
    places: [
      place(
        "Nazareth",
        AT.nazareth,
        "2:23; 13:53–58",
        "Jesus' hometown, where He did few miracles because of their unbelief.",
        { label: "w" }
      ),
      place(
        "Capernaum",
        AT.capernaum,
        "4:13; 8:5–17; 9:1–8",
        "\"His own town.\" He healed the centurion's servant, Peter's mother-in-law, and a paralyzed man let down through a roof.",
        { label: "e" }
      ),
      minor(
        "Mount of Beatitudes",
        AT.beatitudes,
        "5–7",
        "Tradition places the Sermon on the Mount on this hillside above the lake.",
        { label: "w" }
      ),
      place(
        "Bethsaida",
        AT.bethsaida,
        "11:21; 14:13–21",
        "Hometown of Peter, Andrew and Philip. The feeding of the 5,000 happened in a solitary place nearby.",
        { label: "e" }
      ),
      minor(
        "Chorazin",
        AT.chorazin,
        "11:21",
        '"Woe to you, Chorazin!" It saw His miracles but did not repent.',
        { label: "w" }
      ),
      place(
        "Gadara",
        AT.kursi,
        "8:28–34",
        "Jesus freed two demon-possessed men, and the demons went into a herd of pigs.",
        {
          label: "e",
          debated:
            "Matthew says the region of the Gadarenes; the event is often placed at Kursi on the east shore (shown).",
        }
      ),
      minor(
        "Magadan",
        AT.magdala,
        "15:39",
        "Jesus crossed here after feeding the 4,000. Probably Magdala, Mary Magdalene's town.",
        { label: "w" }
      ),
      place(
        "Tyre",
        AT.tyre,
        "15:21–28",
        "In the region of Tyre and Sidon, a Canaanite woman's great faith won healing for her daughter.",
        { label: "e" }
      ),
      place(
        "Caesarea Philippi",
        AT.caesareaPhilippi,
        "16:13–20",
        'Peter declared, "You are the Messiah, the Son of the living God."',
        { label: "w" }
      ),
      place(
        "Mount Tabor",
        AT.tabor,
        "17:1–8",
        "Jesus was transfigured before Peter, James and John.",
        { label: "e", debated: TRANSFIGURATION_DEBATE }
      ),
    ],
    regions: [
      water("Sea of Galilee", [35.6, 32.78]),
      water("Mediterranean Sea", [34.97, 33.05]),
      land("Galilee", [35.3, 32.95]),
      land("Decapolis", [35.8, 32.55]),
    ],
  },
  {
    title: "The road to Jerusalem",
    covers: "Matthew 19–20",
    caption:
      "Jesus left Galilee for the last time and went to Judea by the region across the Jordan, predicting His death on the way. At Jericho He healed two blind men; then He climbed to Jerusalem.",
    frame: [34.7, 31.6, 35.95, 32.95],
    places: [
      place(
        "Capernaum",
        AT.capernaum,
        "17:24; 19:1",
        "Jesus' home base, which He now left behind.",
        { label: "w" }
      ),
      minor(
        "Across the Jordan",
        [35.62, 32.25],
        "19:1–20:16",
        "Crowds followed Him. He blessed the children and met the rich young man.",
        { label: "e" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "20:29–34",
        'Two blind men called out, "Son of David, have mercy on us!" and received their sight.',
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "20:17–19; 21:1",
        '"We are going up to Jerusalem, and the Son of Man will be delivered over."',
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Galilee to Jerusalem",
        via: [
          "Capernaum",
          [35.57, 32.68],
          [35.6, 32.45],
          "Across the Jordan",
          [35.55, 31.95],
          "Jericho",
          [35.35, 31.81],
          "Jerusalem",
        ],
      },
    ],
    regions: [
      water("Sea of Galilee", [35.63, 32.88]),
      water("Dead Sea", [35.53, 31.68]),
      land("Galilee", [35.25, 32.8]),
      land("Samaria", [35.15, 32.25]),
      land("Judea", [35.05, 31.75]),
      land("Perea", [35.8, 32.0]),
    ],
  },
  {
    title: "The last week in Jerusalem",
    covers: "Matthew 21–28",
    caption:
      "Jesus entered Jerusalem as King, cleared the temple, taught in its courts, and was crucified outside the walls. On the third day He rose, then met His disciples in Galilee with the Great Commission (28:16–20).",
    frame: FRAME_JERUSALEM,
    places: [
      place(
        "Bethany",
        AT.bethany,
        "21:17; 26:6–13",
        "Jesus stayed here at night. A woman anointed Him for burial.",
        { label: "n" }
      ),
      place(
        "Bethphage",
        AT.bethphage,
        "21:1–11",
        'The disciples brought a donkey and colt, and Jesus rode into the city as crowds shouted, "Hosanna!"',
        { label: "n" }
      ),
      place(
        "Temple",
        AT.temple,
        "21:12–23:39",
        "Jesus drove out the money changers and taught in the courts.",
        { label: "e" }
      ),
      place(
        "Mount of Olives",
        AT.mountOfOlives,
        "24–25",
        "Jesus taught about the end of the age and His return.",
        { label: "e" }
      ),
      place(
        "Gethsemane",
        AT.gethsemane,
        "26:36–56",
        '"Not as I will, but as you will." Judas betrayed Him here with a kiss.',
        { label: "s" }
      ),
      place(
        "Golgotha",
        AT.golgotha,
        "27:33–28:10",
        "Jesus was crucified and buried nearby. On the first day of the week, the tomb was empty.",
        { label: "n", debated: GOLGOTHA_DEBATE }
      ),
      minor(
        "Praetorium",
        AT.praetorium,
        "27:11–31",
        "Jesus stood before Pilate, who handed Him over to be crucified.",
        {
          label: "w",
          debated:
            "Pilate probably judged at Herod's palace (shown); tradition favors the Antonia fortress beside the temple.",
        }
      ),
    ],
    routes: [
      {
        name: "The triumphal entry",
        via: ["Bethphage", [35.2445, 31.7795], [35.238, 31.7785], "Temple"],
      },
    ],
    regions: JERUSALEM_REGIONS,
    areas: JERUSALEM_AREAS,
  },
];
