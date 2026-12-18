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

export const JOHN: BookMap[] = [
  {
    title: "Back and forth between Galilee and Judea",
    covers: "John 1–11; 21",
    caption:
      'John follows Jesus to Jerusalem for the feasts and back to Galilee again, through Samaria on the way. Seven signs show who He is, "that you may believe" (20:31).',
    frame: [34.75, 31.6, 35.95, 33.0],
    places: [
      place(
        "Bethany beyond the Jordan",
        AT.bethanyBeyondJordan,
        "1:28–42",
        'John the Baptist pointed to Jesus: "Look, the Lamb of God!" Andrew and another disciple followed Him.',
        {
          label: "e",
          debated:
            "Usually placed at al-Maghtas on the east bank near Jericho (shown); some place it further north, in Batanea.",
        }
      ),
      place(
        "Cana",
        AT.cana,
        "2:1–11; 4:46–54",
        "His first sign: water into wine. Later, from Cana, He healed an official's son in Capernaum.",
        {
          label: "w",
          debated:
            "Kafr Kanna (shown) is the traditional site; Khirbet Qana, a few miles north, is a strong alternative.",
        }
      ),
      place(
        "Capernaum",
        AT.capernaum,
        "2:12; 6:24–59",
        'Jesus taught, "I am the bread of life."',
        { label: "e" }
      ),
      place(
        "Sychar",
        AT.sychar,
        "4:1–42",
        "At Jacob's well, Jesus offered a Samaritan woman living water, and many in her town believed.",
        { label: "w" }
      ),
      minor(
        "Aenon near Salim",
        [35.55, 32.42],
        "3:22–36",
        'John the Baptist baptized here: "He must become greater; I must become less."',
        {
          label: "e",
          debated:
            "The site is uncertain; one proposal is near Salim east of Shechem, another south of Beth Shan (shown).",
        }
      ),
      place(
        "Tiberias",
        AT.tiberias,
        "6:1, 23; 21:1–23",
        "John calls the lake the Sea of Tiberias. After rising, Jesus cooked breakfast for the disciples on its shore and restored Peter.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "2:13–25; 5; 7–10",
        "Jesus came for Passover and other feasts, and healed at Bethesda and Siloam.",
        { label: "w" }
      ),
      place(
        "Bethany",
        AT.bethany,
        "11:1–44; 12:1–8",
        'Jesus raised Lazarus: "I am the resurrection and the life."',
        { label: "e" }
      ),
      minor(
        "Ephraim",
        AT.ephraim,
        "11:54",
        "Jesus withdrew to this village near the wilderness before His last Passover.",
        { label: "e" }
      ),
    ],
    routes: [
      {
        name: "Through Samaria to Galilee",
        via: ["Jerusalem", [35.25, 31.95], "Sychar", [35.3, 32.5], "Cana"],
        isSecondary: true,
      },
    ],
    regions: [
      water("Sea of Galilee", [35.59, 32.8]),
      water("Dead Sea", [35.53, 31.68]),
      land("Galilee", [35.25, 32.85]),
      land("Samaria", [35.1, 32.35]),
      land("Judea", [35.0, 31.75]),
    ],
  },
  {
    title: "Jesus in Jerusalem",
    covers: "John 5; 9; 12–20",
    caption:
      "Much of John's Gospel happens in Jerusalem. The last chapters slow down to a single week: the Last Supper teaching, the arrest, the cross, and the garden tomb where Mary met the risen Lord.",
    frame: FRAME_JERUSALEM,
    places: [
      place(
        "Pool of Bethesda",
        AT.bethesda,
        "5:1–15",
        'Jesus healed a man who had been an invalid for 38 years: "Get up! Pick up your mat and walk."',
        { label: "w" }
      ),
      place(
        "Pool of Siloam",
        AT.siloam,
        "9:1–41",
        'A man born blind washed here and came home seeing. "I was blind but now I see!"',
        { label: "w" }
      ),
      place(
        "Temple",
        AT.temple,
        "2:13–22; 7–10",
        '"I am the light of the world." At the Feast of Dedication, Jesus said, "I and the Father are one."',
        { label: "e" }
      ),
      place(
        "Bethany",
        AT.bethany,
        "11:1–44; 12:1–11",
        "Lazarus raised; Mary anointed Jesus' feet.",
        { label: "n" }
      ),
      place(
        "Garden across the Kidron",
        AT.gethsemane,
        "18:1–11",
        'Soldiers came to arrest Jesus. "I am He," He said, and they fell to the ground.',
        { label: "s" }
      ),
      place(
        "Golgotha",
        AT.golgotha,
        "19:17–20:18",
        '"It is finished." In a nearby garden tomb, Mary Magdalene saw the risen Jesus.',
        { label: "n", debated: GOLGOTHA_DEBATE }
      ),
    ],
    regions: JERUSALEM_REGIONS,
    areas: JERUSALEM_AREAS,
  },
];
