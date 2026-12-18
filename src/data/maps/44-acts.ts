import type { BookMap, Place } from "./types";

type At = [number, number];

const JERUSALEM: At = [35.235, 31.778];
const CAESAREA: At = [34.89, 32.5];
const ANTIOCH: At = [36.16, 36.2];
const SELEUCIA: At = [35.93, 36.12];
const DERBE: At = [33.37, 37.35];
const LYSTRA: At = [32.36, 37.6];
const ICONIUM: At = [32.49, 37.87];
const PISIDIAN_ANTIOCH: At = [31.19, 38.31];
const TROAS: At = [26.16, 39.75];
const NEAPOLIS: At = [24.41, 40.94];
const PHILIPPI: At = [24.29, 41.01];
const THESSALONICA: At = [22.95, 40.64];
const BEREA: At = [22.2, 40.52];
const ATHENS: At = [23.73, 37.97];
const CORINTH: At = [22.88, 37.91];
const EPHESUS: At = [27.34, 37.94];

// The same cities appear on the second and third journey maps.
const place = (
  name: string,
  at: At,
  refs: string,
  note: string,
  extra: Partial<Place> = {}
): Place => ({ name, at, refs, note, ...extra });

const JOURNEY_FRAME: [number, number, number, number] = [
  19.6, 31.3, 36.9, 42.0,
];
const JOURNEY_REGIONS = [
  { name: "Mediterranean Sea", at: [27.5, 34.2] as At, kind: "water" as const },
  { name: "Aegean Sea", at: [25.1, 38.9] as At, kind: "water" as const },
  { name: "Black Sea", at: [31.5, 41.75] as At, kind: "water" as const },
  { name: "Macedonia", at: [21.2, 41.25] as At, kind: "land" as const },
  { name: "Achaia", at: [22.0, 38.5] as At, kind: "land" as const },
  { name: "Asia", at: [28.7, 38.8] as At, kind: "land" as const },
  { name: "Galatia", at: [32.6, 39.3] as At, kind: "land" as const },
  { name: "Syria", at: [36.45, 34.6] as At, kind: "land" as const },
  { name: "Cyprus", at: [33.2, 35.05] as At, kind: "land" as const },
];

export const ACTS: BookMap[] = [
  {
    title: "Witnesses in Judea and Samaria",
    covers: "Acts 1–12",
    caption:
      'Jesus said, "You will be my witnesses in Jerusalem, and in all Judea and Samaria" (1:8). After Pentecost, persecution scattered the believers and the gospel went with them.',
    frame: [33.95, 30.95, 36.65, 33.85],
    places: [
      place(
        "Jerusalem",
        JERUSALEM,
        "1–7; 15",
        "The Holy Spirit was poured out at Pentecost, 3,000 were saved, and the church was born. Stephen was martyred here.",
        { label: "e" }
      ),
      place(
        "Samaria",
        [35.19, 32.28],
        "8:4–25",
        "Philip preached Christ here with signs and wonders. When Peter and John laid hands on the new believers, they received the Holy Spirit.",
        { label: "e" }
      ),
      place(
        "Gaza road",
        [34.46, 31.5],
        "8:26–39",
        "On the desert road to Gaza, Philip explained Isaiah to an Ethiopian official and baptized him.",
        { label: "s" }
      ),
      place(
        "Azotus",
        [34.65, 31.75],
        "8:40",
        "Philip was carried away by the Spirit and found himself here, then preached in every town up to Caesarea.",
        { isMinor: true, label: "w" }
      ),
      place(
        "Lydda",
        [34.89, 31.95],
        "9:32–35",
        "Peter healed Aeneas, paralyzed for eight years, and the whole region turned to the Lord.",
        { isMinor: true, label: "e" }
      ),
      place(
        "Joppa",
        [34.75, 32.05],
        "9:36–10:23",
        "Peter raised Tabitha (Dorcas) from the dead. On a rooftop here, God showed him the vision of the sheet.",
        { label: "w" }
      ),
      place(
        "Caesarea",
        CAESAREA,
        "10:1–48; 12:19–23",
        "The Spirit fell on the Gentile Cornelius and his household while Peter was still preaching. Herod Agrippa I died here.",
        { label: "w" }
      ),
      place(
        "Damascus",
        [36.29, 33.51],
        "9:1–25",
        "On the road here, the risen Jesus met Saul. Ananias laid hands on him, he was filled with the Spirit, and he began preaching Jesus.",
        { label: "s" }
      ),
    ],
    routes: [
      {
        name: "Saul on the Damascus road",
        via: [
          "Jerusalem",
          [35.38, 32.3],
          [35.55, 32.75],
          [35.72, 33.05],
          "Damascus",
        ],
      },
      {
        name: "Peter's travels",
        via: ["Jerusalem", "Lydda", "Joppa", [34.82, 32.3], "Caesarea"],
        isSecondary: true,
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [34.3, 32.75], kind: "water" },
      { name: "Dead Sea", at: [35.48, 31.45], kind: "water" },
      { name: "Sea of Galilee", at: [35.25, 32.82], kind: "water" },
      { name: "Judea", at: [34.95, 31.4], kind: "land" },
      { name: "Galilee", at: [35.3, 33.05], kind: "land" },
      { name: "Phoenicia", at: [35.55, 33.55], kind: "land" },
    ],
  },
  {
    title: "Paul's first missionary journey",
    covers: "Acts 13–14",
    caption:
      "Sent out by the Spirit from Antioch, Barnabas and Saul (Paul) took the gospel to Cyprus and the cities of southern Galatia, then retraced their steps to strengthen the new churches.",
    frame: [29.6, 33.9, 37.0, 39.1],
    places: [
      place(
        "Antioch",
        ANTIOCH,
        "13:1–3; 14:26–28",
        'While the church worshiped and fasted, the Holy Spirit said, "Set apart for me Barnabas and Saul." They returned here to report what God had done.',
        { label: "e" }
      ),
      place(
        "Seleucia",
        SELEUCIA,
        "13:4",
        "Antioch's port, where they set sail for Cyprus.",
        { isMinor: true, label: "sw" }
      ),
      place(
        "Salamis",
        [33.9, 35.18],
        "13:5",
        "They preached in the synagogues, with John Mark helping them.",
        { label: "e" }
      ),
      place(
        "Paphos",
        [32.43, 34.78],
        "13:6–12",
        "Filled with the Spirit, Paul rebuked the sorcerer Elymas, and the governor Sergius Paulus believed.",
        { label: "w" }
      ),
      place(
        "Perga",
        [30.85, 36.96],
        "13:13; 14:25",
        "John Mark left them here and went back to Jerusalem.",
        { label: "w" }
      ),
      place(
        "Pisidian Antioch",
        PISIDIAN_ANTIOCH,
        "13:14–52",
        "Paul's sermon in the synagogue. When many Jews rejected it, they turned to the Gentiles, who rejoiced.",
        { label: "n" }
      ),
      place(
        "Iconium",
        ICONIUM,
        "14:1–6",
        "Many believed, and God confirmed the message with signs and wonders, until a plot to stone them drove them on.",
        { label: "e" }
      ),
      place(
        "Lystra",
        LYSTRA,
        "14:8–20",
        "Paul healed a man lame from birth. The crowd called them gods, then stoned Paul and left him for dead, but he got up.",
        { label: "w" }
      ),
      place(
        "Derbe",
        DERBE,
        "14:20–21",
        "The furthest point of the journey, where they made many disciples.",
        { label: "e" }
      ),
      place(
        "Attalia",
        [30.7, 36.89],
        "14:25–26",
        "The port where they sailed home to Antioch.",
        { isMinor: true, label: "sw" }
      ),
    ],
    routes: [
      {
        name: "Outward",
        via: [
          "Antioch",
          "Seleucia",
          [35.0, 35.6],
          "Salamis",
          [33.3, 35.0],
          "Paphos",
          [31.6, 35.6],
          "Perga",
          [31.0, 37.6],
          "Pisidian Antioch",
          "Iconium",
          "Lystra",
          "Derbe",
        ],
      },
      {
        name: "Return",
        via: [
          "Derbe",
          [33.0, 37.1],
          [32.0, 37.35],
          [31.2, 37.4],
          "Attalia",
          [32.5, 36.0],
          [34.2, 36.05],
          [35.6, 35.95],
          "Antioch",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [31.3, 35.0], kind: "water" },
      { name: "Cyprus", at: [33.2, 35.05], kind: "land" },
      { name: "Galatia", at: [32.8, 38.65], kind: "land" },
      { name: "Pamphylia", at: [31.75, 36.95], kind: "land" },
      { name: "Cilicia", at: [34.9, 37.2], kind: "land" },
      { name: "Syria", at: [36.6, 35.3], kind: "land" },
    ],
  },
  {
    title: "Paul's second missionary journey",
    covers: "Acts 15:36–18:22",
    caption:
      "Paul and Silas revisited the churches, then the Spirit closed doors in Asia and a vision called them to Macedonia. The gospel crossed into Europe.",
    frame: JOURNEY_FRAME,
    places: [
      place(
        "Antioch",
        ANTIOCH,
        "15:36–41; 18:22",
        "Paul chose Silas and set out. He returned here at the end of the journey.",
        { label: "e" }
      ),
      place("Lystra", LYSTRA, "16:1–5", "Timothy joined Paul and Silas here.", {
        label: "w",
      }),
      place(
        "Troas",
        TROAS,
        "16:8–10",
        'Paul saw a vision of a man of Macedonia begging, "Come over and help us."',
        { label: "s" }
      ),
      place(
        "Philippi",
        PHILIPPI,
        "16:11–40",
        "Paul landed at nearby Neapolis, his first step into Europe. Lydia believed by the river. Paul and Silas were beaten and jailed, sang hymns at midnight, and the jailer's household was saved.",
        { label: "e" }
      ),
      place(
        "Thessalonica",
        THESSALONICA,
        "17:1–9",
        "Paul reasoned from the Scriptures for three Sabbaths. Many believed, and a mob accused them of turning the world upside down.",
        { label: "n" }
      ),
      place(
        "Berea",
        BEREA,
        "17:10–14",
        "The Bereans received the word eagerly and examined the Scriptures daily to see if it was true.",
        { label: "s" }
      ),
      place(
        "Athens",
        ATHENS,
        "17:15–34",
        'Paul preached about the "unknown god" to philosophers on the Areopagus.',
        { label: "e" }
      ),
      place(
        "Corinth",
        CORINTH,
        "18:1–18",
        'Paul made tents with Aquila and Priscilla and stayed 18 months after the Lord told him in a vision, "I have many people in this city."',
        { label: "w" }
      ),
      place(
        "Ephesus",
        EPHESUS,
        "18:19–21",
        "A short visit. Paul promised to return if God willed.",
        { label: "e" }
      ),
      place(
        "Caesarea",
        CAESAREA,
        "18:22",
        "Paul landed here, then went up to greet the church in Jerusalem before returning to Antioch.",
        { label: "w" }
      ),
    ],
    routes: [
      {
        name: "Second journey",
        via: [
          "Antioch",
          [36.1, 36.9],
          [34.9, 37.15],
          [33.6, 37.3],
          "Lystra",
          [31.5, 38.5],
          [29.5, 39.4],
          [27.5, 39.6],
          "Troas",
          [25.55, 40.4],
          NEAPOLIS,
          "Philippi",
          [23.85, 40.8],
          "Thessalonica",
          "Berea",
          [22.6, 40.2],
          [23.25, 39.1],
          [24.2, 38.3],
          [24.0, 37.65],
          "Athens",
          "Corinth",
          [23.5, 37.55],
          [25.4, 37.35],
          [26.6, 37.65],
          "Ephesus",
          [27.6, 36.6],
          [29.5, 35.9],
          [32.5, 34.4],
          "Caesarea",
          [35.2, 33.4],
          [35.75, 34.8],
          "Antioch",
        ],
      },
    ],
    regions: JOURNEY_REGIONS,
  },
  {
    title: "Paul's third missionary journey",
    covers: "Acts 18:23–21:17",
    caption:
      "Paul spent nearly three years in Ephesus, revisited the churches of Macedonia and Greece, and then pressed on to Jerusalem, knowing that chains awaited him (20:22–24).",
    frame: JOURNEY_FRAME,
    places: [
      place(
        "Antioch",
        ANTIOCH,
        "18:22–23",
        "Paul set out from here through Galatia and Phrygia, strengthening the disciples.",
        { label: "e" }
      ),
      place(
        "Ephesus",
        EPHESUS,
        "19:1–41",
        "Twelve disciples received the Holy Spirit and spoke in tongues. Extraordinary miracles followed, and a riot broke out over the goddess Artemis.",
        { label: "ne" }
      ),
      place(
        "Troas",
        TROAS,
        "20:6–12",
        "Eutychus fell from a window during Paul's long sermon, and Paul raised him to life.",
        { label: "w" }
      ),
      place(
        "Philippi",
        PHILIPPI,
        "20:1–6",
        "Paul passed through Macedonia encouraging the churches, and celebrated the Feast of Unleavened Bread here.",
        { label: "e" }
      ),
      place(
        "Corinth",
        CORINTH,
        "20:2–3",
        "Paul spent three months in Greece, where he likely wrote Romans.",
        { label: "w" }
      ),
      place(
        "Assos",
        [26.34, 39.49],
        "20:13–14",
        "Paul walked here from Troas and rejoined the ship.",
        { isMinor: true, label: "e" }
      ),
      place(
        "Miletus",
        [27.28, 37.53],
        "20:15–38",
        'Paul\'s tearful farewell to the Ephesian elders: "Keep watch over the flock."',
        { label: "se" }
      ),
      place("Rhodes", [28.22, 36.44], "21:1", "A stop on the voyage south.", {
        isMinor: true,
        label: "s",
      }),
      place(
        "Tyre",
        [35.2, 33.27],
        "21:3–6",
        "The disciples, through the Spirit, urged Paul not to go to Jerusalem.",
        { isMinor: true, label: "w" }
      ),
      place(
        "Caesarea",
        CAESAREA,
        "21:8–14",
        "Paul stayed with Philip the evangelist, whose four daughters prophesied. Agabus warned him of chains in Jerusalem.",
        { isMinor: true, label: "w" }
      ),
      place(
        "Jerusalem",
        JERUSALEM,
        "21:17",
        "The believers welcomed Paul warmly, but within days he was arrested in the temple.",
        { label: "s" }
      ),
    ],
    routes: [
      {
        name: "Third journey",
        via: [
          "Antioch",
          [36.1, 36.9],
          [34.9, 37.15],
          [33.4, 37.5],
          [31.5, 38.4],
          [29.5, 38.3],
          "Ephesus",
          [27.0, 38.7],
          "Troas",
          [25.55, 40.4],
          "Philippi",
          [23.0, 40.0],
          [22.7, 38.9],
          "Corinth",
          [22.3, 39.5],
          [22.9, 40.7],
          [24.3, 40.95],
          [25.55, 40.3],
          "Troas",
          "Assos",
          [26.55, 39.1],
          [26.15, 38.4],
          [26.9, 37.65],
          "Miletus",
          [27.3, 36.9],
          "Rhodes",
          [29.3, 36.2],
          [32.0, 34.3],
          "Tyre",
          "Caesarea",
          "Jerusalem",
        ],
      },
    ],
    regions: JOURNEY_REGIONS,
  },
  {
    title: "Paul's voyage to Rome",
    covers: "Acts 27–28",
    caption:
      "Sent to Rome as a prisoner, Paul sailed late in the season. A two-week storm wrecked the ship on Malta, but God kept every one of the 276 on board alive, as He had promised.",
    frame: [11.4, 30.6, 36.4, 43.6],
    places: [
      place(
        "Caesarea",
        CAESAREA,
        "23:23–26:32; 27:1",
        "Paul was held here for two years and made his defense before Felix, Festus and Agrippa, then appealed to Caesar.",
        { label: "s" }
      ),
      place(
        "Sidon",
        [35.37, 33.56],
        "27:3",
        "The centurion let Paul visit his friends.",
        { isMinor: true, label: "e" }
      ),
      place(
        "Myra",
        [29.98, 36.26],
        "27:5–6",
        "They changed to an Alexandrian grain ship bound for Italy.",
        { label: "n" }
      ),
      place(
        "Fair Havens",
        [24.79, 34.95],
        "27:8–13",
        "Paul warned that sailing on would bring disaster, but the captain decided to push on.",
        { label: "s" }
      ),
      place(
        "Malta",
        [14.4, 35.95],
        "27:39–28:10",
        "The ship ran aground and broke apart, but all reached shore. Paul survived a viper bite and healed the island's chief official and many others.",
        {
          label: "s",
          debated:
            "Tradition places the wreck at St. Paul's Bay in northern Malta (shown); other bays on the island have been suggested.",
        }
      ),
      place("Syracuse", [15.29, 37.07], "28:12", "Three days in port.", {
        isMinor: true,
        label: "e",
      }),
      place(
        "Rhegium",
        [15.65, 38.11],
        "28:13",
        "Across from Sicily, on the toe of Italy.",
        { isMinor: true, label: "e" }
      ),
      place(
        "Puteoli",
        [14.13, 40.835],
        "28:13–14",
        "They landed here and found believers who hosted them for a week.",
        { label: "e" }
      ),
      place(
        "Rome",
        [12.48, 41.89],
        "28:14–31",
        "Believers walked out to meet Paul. Under house arrest for two years, he boldly preached the kingdom of God without hindrance.",
        { label: "n" }
      ),
    ],
    routes: [
      {
        name: "Voyage to Rome",
        via: [
          "Caesarea",
          "Sidon",
          [34.6, 35.75],
          [32.5, 36.2],
          "Myra",
          [27.6, 36.35],
          [26.3, 35.2],
          "Fair Havens",
          [23.6, 34.75],
          [21.0, 35.0],
          [17.5, 35.5],
          "Malta",
          "Syracuse",
          "Rhegium",
          [15.3, 39.5],
          "Puteoli",
          [13.4, 41.3],
          "Rome",
        ],
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [28.5, 33.5], kind: "water" },
      { name: "Sea of Adria", at: [19.2, 37.2], kind: "water" },
      { name: "Syrtis", at: [18.4, 31.6], kind: "water" },
      { name: "Italy", at: [16.0, 40.6], kind: "land" },
      { name: "Crete", at: [24.85, 35.2], kind: "land" },
      { name: "Achaia", at: [22.0, 38.9], kind: "land" },
      { name: "Asia", at: [29.0, 38.6], kind: "land" },
      { name: "Africa", at: [22.0, 31.6], kind: "land" },
    ],
  },
];
