import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const REVELATION: BookMap[] = [
  {
    title: "Patmos and the seven churches",
    covers: "Revelation 1–3",
    caption:
      "John received the Revelation in exile on Patmos. The seven churches lie on a circular road, in the order a messenger from Patmos would reach them, starting at Ephesus.",
    frame: [25.6, 36.9, 30.0, 39.7],
    places: [
      place(
        "Patmos",
        AT.patmos,
        "1:9–11",
        '"I was in the Spirit on the Lord\'s Day, and I heard behind me a loud voice like a trumpet."',
        { label: "s" }
      ),
      place(
        "Ephesus",
        AT.ephesus,
        "2:1–7",
        '"You have forsaken the love you had at first."',
        { label: "w" }
      ),
      place(
        "Smyrna",
        AT.smyrna,
        "2:8–11",
        '"Be faithful, even to the point of death, and I will give you life as your victor\'s crown."',
        { label: "w" }
      ),
      place(
        "Pergamum",
        AT.pergamum,
        "2:12–17",
        '"Where Satan has his throne," yet they remained true to Jesus\' name.',
        { label: "w" }
      ),
      place(
        "Thyatira",
        AT.thyatira,
        "2:18–29",
        'Their love and faith were growing, but they tolerated the false prophetess "Jezebel."',
        { label: "e" }
      ),
      place(
        "Sardis",
        AT.sardis,
        "3:1–6",
        '"You have a reputation of being alive, but you are dead. Wake up!"',
        { label: "e" }
      ),
      place(
        "Philadelphia",
        AT.philadelphia,
        "3:7–13",
        '"I have placed before you an open door that no one can shut."',
        { label: "e" }
      ),
      place(
        "Laodicea",
        AT.laodicea,
        "3:14–22",
        '"Because you are lukewarm… I am about to spit you out." "Here I am! I stand at the door and knock."',
        { label: "s" }
      ),
    ],
    routes: [
      {
        name: "The messenger's circuit",
        via: [
          "Patmos",
          [26.9, 37.6],
          "Ephesus",
          "Smyrna",
          "Pergamum",
          "Thyatira",
          "Sardis",
          "Philadelphia",
          "Laodicea",
        ],
        isSecondary: true,
      },
    ],
    regions: [water("Aegean Sea", [25.75, 38.0]), land("Asia", [28.6, 39.15])],
  },
];
