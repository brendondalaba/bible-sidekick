import type { BookMap } from "./types";

const UR: [number, number] = [46.103, 30.962];
const HARRAN: [number, number] = [39.031, 36.865];
const SHECHEM: [number, number] = [35.282, 32.213];
const BETHEL: [number, number] = [35.226, 31.93];
const HEBRON: [number, number] = [35.105, 31.53];
const BEERSHEBA: [number, number] = [34.84, 31.245];
const DOTHAN: [number, number] = [35.238, 32.41];

export const GENESIS: BookMap[] = [
  {
    title: "Abraham's journey of faith",
    covers: "Genesis 8–12",
    caption:
      "God called Abram out of Ur, and he followed by faith to a land he had never seen, about 1,000 miles by the river roads of the Fertile Crescent.",
    frame: [29.5, 28.6, 49.6, 41.1],
    places: [
      {
        name: "Mountains of Ararat",
        at: [44.298, 39.702],
        refs: "8:4",
        note: "After the flood, the ark came to rest on the mountains of Ararat, and Noah's family began again.",
        label: "w",
        debated:
          "Genesis names a region (ancient Urartu), not one peak. Tradition points to Mount Ararat in Turkey; other peaks in the region have also been proposed.",
      },
      {
        name: "Babel",
        at: [44.421, 32.536],
        refs: "11:1–9",
        note: "In the plain of Shinar, people built a tower to make a name for themselves. God confused their language and scattered them over the earth.",
        isMinor: true,
        label: "w",
      },
      {
        name: "Ur",
        at: UR,
        refs: "11:28–31",
        note: "Abram's home city, a wealthy center of moon-god worship. His father Terah set out from here with the family.",
        label: "s",
        debated:
          "Most scholars place Ur of the Chaldeans at Tell el-Muqayyar in southern Iraq. Some propose a northern Ur near Harran (modern Şanlıurfa).",
      },
      {
        name: "Harran",
        at: HARRAN,
        refs: "11:31–12:5",
        note: "The family settled here, and Terah died here. At 75, Abram obeyed God's call to leave for Canaan.",
        label: "n",
      },
      {
        name: "Shechem",
        at: SHECHEM,
        refs: "12:6–7",
        note: 'Abram\'s first stop in Canaan. God promised, "To your offspring I will give this land," and Abram built an altar.',
        label: "e",
      },
      {
        name: "Egypt",
        at: [31.25, 30.05],
        refs: "12:10–20",
        note: "During a famine Abram went down to Egypt and passed Sarai off as his sister. God protected her anyway.",
        label: "s",
      },
    ],
    routes: [
      {
        name: "Terah and Abram, Ur to Harran",
        via: [
          "Ur",
          [45.4, 31.5],
          [44.4, 32.6],
          [43.3, 33.6],
          [41.9, 34.5],
          [40.4, 35.3],
          [39.6, 36.1],
          "Harran",
        ],
      },
      {
        name: "Abram, Harran to Canaan",
        via: [
          "Harran",
          [37.4, 36.3],
          [36.8, 35.2],
          [36.6, 34.0],
          [36.0, 33.2],
          "Shechem",
        ],
      },
      {
        name: "Down to Egypt in the famine",
        via: [
          "Shechem",
          [35.05, 31.6],
          [34.6, 31.1],
          [33.4, 30.95],
          [32.2, 30.7],
          "Egypt",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [32.0, 33.4], kind: "water" },
      { name: "Persian Gulf", at: [49.0, 28.95], kind: "water" },
      { name: "Mesopotamia", at: [42.6, 35.6], kind: "land" },
      { name: "Shinar", at: [44.9, 31.75], kind: "land" },
      { name: "Canaan", at: [34.95, 31.35], kind: "land" },
      { name: "Arabian Desert", at: [41.0, 31.2], kind: "land" },
    ],
  },
  {
    title: "The patriarchs in Canaan",
    covers: "Genesis 12–35",
    caption:
      "Abraham, Isaac and Jacob lived as wanderers in the land God promised them, moving between wells and pastures in the hill country and the Negev.",
    frame: [33.95, 30.55, 36.15, 33.05],
    places: [
      {
        name: "Shechem",
        at: SHECHEM,
        refs: "12:6; 33:18–34:31",
        note: "Where God first promised Abram the land. Jacob later bought land and built an altar here.",
        label: "w",
      },
      {
        name: "Bethel",
        at: BETHEL,
        refs: "12:8; 28:10–22; 35:1–15",
        note: 'Abram worshiped here. Jacob dreamed of a stairway to heaven here and named the place Bethel, "house of God."',
        label: "w",
      },
      {
        name: "Salem (Jerusalem)",
        at: [35.235, 31.778],
        refs: "14:18–20; 22:2",
        note: "Melchizedek, king of Salem and priest of God Most High, blessed Abram. Mount Moriah, where Abraham offered Isaac, is traditionally this same hill.",
        label: "e",
      },
      {
        name: "Bethlehem",
        at: [35.202, 31.705],
        refs: "35:16–20",
        note: "Rachel died giving birth to Benjamin on the way to Ephrath (Bethlehem).",
        isMinor: true,
        label: "w",
      },
      {
        name: "Hebron (Mamre)",
        at: HEBRON,
        refs: "13:18; 18:1–15; 23:1–20",
        note: "Abraham's main home. Here three visitors promised a son, and Abraham bought the cave of Machpelah to bury Sarah, where the patriarchs were later buried too.",
        label: "w",
      },
      {
        name: "Sodom",
        at: [35.4, 31.05],
        refs: "13:10–13; 19:1–29",
        note: "Lot settled near Sodom. Abraham pleaded for the city, but God destroyed Sodom and Gomorrah for their wickedness and rescued Lot.",
        label: "e",
        debated:
          "Traditionally placed near the south end of the Dead Sea. Some recent scholars propose Tall el-Hammam, northeast of the sea.",
      },
      {
        name: "Gerar",
        at: [34.6, 31.38],
        refs: "20:1–18; 26:1–33",
        note: "Abraham, and later Isaac, lived here among the Philistines and dug wells.",
        isMinor: true,
        label: "w",
      },
      {
        name: "Beersheba",
        at: BEERSHEBA,
        refs: "21:22–33; 26:23–33; 28:10",
        note: "Abraham dug a well and made a treaty here. Isaac met God here, and Jacob set out from here for Harran.",
        label: "s",
      },
      {
        name: "Peniel",
        at: [35.676, 32.19],
        refs: "32:22–32",
        note: "By the Jabbok river, Jacob wrestled with God all night and was renamed Israel.",
        label: "e",
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [34.35, 32.6], kind: "water" },
      { name: "Salt Sea", at: [35.48, 31.5], kind: "water" },
      { name: "Sea of Kinnereth", at: [35.59, 32.97], kind: "water" },
      { name: "Jordan River", at: [35.75, 32.5], kind: "water" },
      { name: "Negev", at: [34.85, 30.85], kind: "land" },
      { name: "Gilead", at: [35.85, 32.4], kind: "land" },
    ],
  },
  {
    title: "Joseph and Jacob go down to Egypt",
    covers: "Genesis 37–50",
    caption:
      "Sold by his brothers to traders on the coast road, Joseph rose to rule Egypt. Years later, Jacob's whole family followed him and settled in Goshen.",
    frame: [30.4, 29.4, 35.9, 32.75],
    places: [
      {
        name: "Hebron",
        at: HEBRON,
        refs: "37:14; 50:13",
        note: "Jacob's home when he sent Joseph to check on his brothers. Jacob was later carried back here for burial.",
        label: "e",
      },
      {
        name: "Shechem",
        at: SHECHEM,
        refs: "37:12–14",
        note: "Joseph looked for his brothers here, but they had moved on with the flocks.",
        isMinor: true,
        label: "e",
      },
      {
        name: "Dothan",
        at: DOTHAN,
        refs: "37:17–28",
        note: "Joseph's brothers threw him into a pit and sold him to Ishmaelite traders headed for Egypt.",
        label: "w",
      },
      {
        name: "Beersheba",
        at: BEERSHEBA,
        refs: "46:1–4",
        note: "On the way to Egypt, Jacob offered sacrifices here, and God told him not to be afraid to go down.",
        label: "s",
      },
      {
        name: "Goshen",
        at: [31.85, 30.62],
        refs: "45:10; 46:28–47:6",
        note: "The fertile land in the eastern Nile Delta that Pharaoh gave Jacob's family. Here Joseph wept on his father's neck.",
        label: "n",
      },
      {
        name: "On (Heliopolis)",
        at: [31.307, 30.129],
        refs: "41:45, 50",
        note: "City of the sun god. Pharaoh gave Joseph Asenath, daughter of the priest of On, as his wife.",
        label: "e",
      },
    ],
    routes: [
      {
        name: "Joseph sold into Egypt",
        via: [
          "Hebron",
          "Shechem",
          "Dothan",
          [34.95, 32.4],
          [34.55, 31.65],
          [34.25, 31.3],
          [33.1, 31.1],
          [32.3, 30.85],
          "Goshen",
        ],
      },
      {
        name: "Jacob's family goes down",
        via: [
          "Hebron",
          "Beersheba",
          [34.2, 31.0],
          [33.1, 30.85],
          [32.3, 30.65],
          "Goshen",
        ],
        isSecondary: true,
      },
    ],
    regions: [
      { name: "Mediterranean Sea", at: [32.4, 32.05], kind: "water" },
      { name: "Egypt", at: [30.95, 29.7], kind: "land" },
      { name: "Canaan", at: [35.55, 31.15], kind: "land" },
      { name: "Sinai", at: [33.6, 29.9], kind: "land" },
      { name: "Nile", at: [31.12, 29.6], kind: "water" },
    ],
  },
];
