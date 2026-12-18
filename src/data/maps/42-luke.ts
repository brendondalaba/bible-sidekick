import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const LUKE: BookMap[] = [
  {
    title: "The births of John and Jesus",
    covers: "Luke 1–2",
    caption:
      "Mary traveled from Nazareth to visit Elizabeth in the hill country of Judea. Months later, Caesar's census took Joseph and Mary about 90 miles south to Bethlehem, where Jesus was born.",
    frame: [34.6, 31.4, 35.95, 32.9],
    places: [
      place(
        "Nazareth",
        AT.nazareth,
        "1:26–38; 2:39–40, 51",
        "Gabriel announced to Mary that she would bear the Son of God. Jesus grew up here.",
        { label: "w" }
      ),
      minor(
        "Hill country of Judea",
        AT.einKarem,
        "1:39–80",
        "Elizabeth was filled with the Holy Spirit when Mary greeted her. John the Baptist was born here.",
        {
          label: "w",
          debated:
            "Luke names no town; tradition since early centuries points to Ein Karem (shown).",
        }
      ),
      place(
        "Bethlehem",
        AT.bethlehem,
        "2:1–20",
        "Jesus was born and laid in a manger. Angels announced the good news to shepherds in the nearby fields.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:22–50",
        'Simeon and Anna recognized the baby in the temple. At 12, Jesus stayed behind in "my Father\'s house."',
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Nazareth to Bethlehem",
        via: [
          "Nazareth",
          [35.4, 32.5],
          [35.55, 32.2],
          [35.5, 31.9],
          [35.35, 31.8],
          "Jerusalem",
          "Bethlehem",
        ],
      },
    ],
    regions: [
      water("Mediterranean Sea", [34.75, 32.4]),
      water("Dead Sea", [35.52, 31.55]),
      land("Galilee", [35.25, 32.82]),
      land("Samaria", [35.1, 32.25]),
      land("Judea", [35.0, 31.6]),
    ],
  },
  {
    title: "Ministry in Galilee",
    covers: "Luke 4–9",
    caption:
      'Jesus returned to Galilee "in the power of the Spirit" (4:14). He announced His mission in Nazareth\'s synagogue, then healed, taught and called disciples around the lake.',
    frame: [34.9, 32.45, 36.0, 33.4],
    places: [
      place(
        "Nazareth",
        AT.nazareth,
        "4:16–30",
        '"The Spirit of the Lord is on me." His hometown tried to throw Him off a cliff.',
        { label: "w" }
      ),
      place(
        "Capernaum",
        AT.capernaum,
        "4:31–44; 7:1–10",
        "Jesus drove out demons and healed the centurion's servant.",
        { label: "e" }
      ),
      place(
        "Lake of Gennesaret",
        AT.magdala,
        "5:1–11",
        "After a miraculous catch of fish, Peter, James and John left everything to follow Jesus.",
        { label: "w" }
      ),
      place(
        "Nain",
        AT.nain,
        "7:11–17",
        "Jesus raised a widow's only son from his funeral bier.",
        { label: "w" }
      ),
      place(
        "Region of the Gerasenes",
        AT.kursi,
        "8:26–39",
        "Jesus freed a man from a legion of demons.",
        {
          label: "e",
          debated: "Usually placed at Kursi on the east shore (shown).",
        }
      ),
      place(
        "Bethsaida",
        AT.bethsaida,
        "9:10–17",
        "Jesus fed 5,000 men with five loaves and two fish.",
        { label: "e" }
      ),
    ],
    regions: [
      water("Sea of Galilee", [35.6, 32.78]),
      land("Galilee", [35.3, 32.95]),
      land("Decapolis", [35.8, 32.55]),
    ],
  },
  {
    title: "The journey to Jerusalem",
    covers: "Luke 9:51–19:44",
    caption:
      '"Jesus resolutely set out for Jerusalem" (9:51). Ten chapters follow Him on the way, through Samaria and Judea, with many of His best-known parables.',
    frame: [34.7, 31.6, 35.95, 32.95],
    places: [
      minor(
        "Samaritan village",
        [35.3, 32.55],
        "9:51–56",
        "A Samaritan village refused Him. James and John wanted to call down fire; Jesus rebuked them.",
        {
          label: "w",
          debated: "Luke doesn't name the village.",
        }
      ),
      minor(
        "Between Samaria and Galilee",
        [35.45, 32.52],
        "17:11–19",
        "Ten lepers were healed, and only the Samaritan came back to thank Him.",
        { label: "e" }
      ),
      place(
        "Jericho",
        AT.jericho,
        "18:35–19:10",
        'A blind beggar received his sight, and Zacchaeus climbed a sycamore tree. "Today salvation has come to this house."',
        { label: "e" }
      ),
      place(
        "Bethany",
        AT.bethany,
        "10:38–42; 19:29",
        "Mary sat at Jesus' feet while Martha worked.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "19:41–44",
        "As He approached the city, Jesus wept over it.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "On the way to Jerusalem",
        via: [
          [35.4, 32.75],
          "Samaritan village",
          "Between Samaria and Galilee",
          [35.55, 32.2],
          [35.55, 31.95],
          "Jericho",
          [35.35, 31.8],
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
    title: "Jerusalem and the road to Emmaus",
    covers: "Luke 22–24",
    caption:
      "After the cross and the empty tomb, the risen Jesus walked unrecognized with two disciples to Emmaus, opening the Scriptures to them, then appeared to the Eleven and ascended near Bethany.",
    frame: [35.08, 31.74, 35.3, 31.86],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "22–23",
        "The Last Supper, Gethsemane, the trials, and the crucifixion.",
        { label: "s" }
      ),
      place(
        "Emmaus",
        AT.emmaus,
        "24:13–35",
        'About seven miles from Jerusalem. "Were not our hearts burning within us?" They recognized Him as He broke the bread.',
        {
          label: "s",
          debated:
            "Several sites are proposed: el-Qubeibeh (shown), Abu Ghosh, Motza, and Emmaus Nicopolis further west.",
        }
      ),
      place(
        "Bethany",
        AT.bethany,
        "24:50–53",
        "Jesus led the disciples out near Bethany, blessed them, and was taken up into heaven.",
        { label: "e" }
      ),
    ],
    routes: [
      { name: "The Emmaus road", via: ["Jerusalem", [35.2, 31.8], "Emmaus"] },
    ],
    regions: [land("Judea", [35.16, 31.76])],
  },
];
