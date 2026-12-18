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

export const MARK: BookMap[] = [
  {
    title: "Around the Sea of Galilee and beyond",
    covers: "Mark 1–9",
    caption:
      'Mark\'s fast-moving Gospel follows Jesus "immediately" from place to place: around the lake, into Gentile lands north and east, and up to Caesarea Philippi, where Peter confessed Him as the Messiah.',
    frame: [34.95, 32.4, 36.2, 33.7],
    places: [
      place(
        "Capernaum",
        AT.capernaum,
        "1:21–2:12",
        "Jesus taught with authority in the synagogue, healed many, and forgave a paralyzed man's sins.",
        { label: "w" }
      ),
      place(
        "Nazareth",
        AT.nazareth,
        "1:9; 6:1–6",
        '"Isn\'t this the carpenter?" His hometown took offense at Him.',
        { label: "w" }
      ),
      place(
        "Region of the Gerasenes",
        AT.kursi,
        "5:1–20",
        "Jesus freed a man possessed by a legion of demons, who then told the Decapolis what Jesus had done.",
        {
          label: "e",
          debated:
            "Usually placed at Kursi on the east shore (shown); manuscripts also read Gadarenes or Gergesenes.",
        }
      ),
      place(
        "Bethsaida",
        AT.bethsaida,
        "6:45; 8:22–26",
        "Jesus healed a blind man in two stages.",
        { label: "e" }
      ),
      place(
        "Tyre",
        AT.tyre,
        "7:24–30",
        'A Syrophoenician woman: "Even the dogs under the table eat the children\'s crumbs."',
        { label: "e" }
      ),
      minor(
        "Sidon",
        AT.sidon,
        "7:31",
        "Jesus went north through Sidon, then back down to the Decapolis.",
        { label: "e" }
      ),
      minor(
        "Decapolis",
        [35.85, 32.6],
        "7:31–37",
        'Jesus healed a deaf man: "Ephphatha!" ("Be opened!").',
        { label: "e" }
      ),
      place(
        "Caesarea Philippi",
        AT.caesareaPhilippi,
        "8:27–9:13",
        "Peter's confession, and soon after, the transfiguration on a high mountain.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Through Gentile lands",
        via: [
          "Capernaum",
          [35.4, 33.0],
          "Tyre",
          "Sidon",
          [35.75, 33.3],
          [35.8, 32.95],
          "Decapolis",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      water("Sea of Galilee", [35.6, 32.78]),
      water("Mediterranean Sea", [35.0, 33.05]),
      land("Galilee", [35.3, 32.9]),
      land("Phoenicia", [35.45, 33.45]),
    ],
  },
  {
    title: "To Jerusalem by way of Jericho",
    covers: "Mark 10",
    caption:
      '"The Son of Man did not come to be served, but to serve, and to give His life as a ransom for many" (10:45). Jesus said this on the road up to Jerusalem.',
    frame: [34.7, 31.6, 35.95, 32.95],
    places: [
      place(
        "Capernaum",
        AT.capernaum,
        "9:33; 10:1",
        "Jesus left Galilee for Judea and the region across the Jordan.",
        { label: "w" }
      ),
      minor(
        "Across the Jordan",
        [35.62, 32.25],
        "10:1–31",
        "He taught on marriage, blessed children, and met the rich young man.",
        { label: "e" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "10:46–52",
        "Blind Bartimaeus threw off his cloak, received his sight, and followed Jesus.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "10:32–34",
        "Jesus walked ahead of the disciples, telling them what would happen there.",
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
    ],
  },
  {
    title: "The last week in Jerusalem",
    covers: "Mark 11–16",
    caption:
      "Mark gives nearly half his Gospel to Jesus' last week: the entry into Jerusalem, the cursed fig tree and cleared temple, the Last Supper, the cross and the empty tomb.",
    frame: FRAME_JERUSALEM,
    places: [
      place(
        "Bethany",
        AT.bethany,
        "11:11–12; 14:3–9",
        "Jesus stayed here. A woman poured costly perfume on His head.",
        { label: "n" }
      ),
      place(
        "Bethphage",
        AT.bethphage,
        "11:1–11",
        'Jesus sent for a colt and rode into the city to shouts of "Hosanna!"',
        { label: "n" }
      ),
      place(
        "Temple",
        AT.temple,
        "11:15–12:44",
        '"My house will be called a house of prayer for all nations." A poor widow gave all she had.',
        { label: "e" }
      ),
      place(
        "Mount of Olives",
        AT.mountOfOlives,
        "13",
        "Sitting opposite the temple, Jesus foretold its destruction and His return.",
        { label: "e" }
      ),
      minor(
        "Upper room",
        AT.upperRoom,
        "14:12–26",
        "Jesus ate the Passover with His disciples and gave them the bread and cup.",
        {
          label: "w",
          debated:
            "Tradition places the room on Mount Zion (shown); the Gospels give no location.",
        }
      ),
      place(
        "Gethsemane",
        AT.gethsemane,
        "14:32–52",
        '"Abba, Father… take this cup from me. Yet not what I will."',
        { label: "s" }
      ),
      place(
        "Golgotha",
        AT.golgotha,
        "15:22–16:8",
        '"The place of the skull." Jesus was crucified, and three days later the angel said, "He has risen!"',
        { label: "n", debated: GOLGOTHA_DEBATE }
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
