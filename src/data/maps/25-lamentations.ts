import { EXILE_ROUTE, land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const LAMENTATIONS: BookMap[] = [
  {
    title: "Jerusalem in ruins",
    covers: "Lamentations 1–5",
    caption:
      'Five poems grieve the fall of Jerusalem in 586 BC: the city burned, the temple gone, the people marched hundreds of miles into exile. Yet at the center stands hope: "His compassions never fail. They are new every morning" (3:22–23).',
    frame: [33.3, 29.5, 46.5, 37.2],
    places: [
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:1–2:22",
        '"How deserted lies the city, once so full of people!"',
        { label: "w" }
      ),
      place(
        "Babylon",
        AT.babylon,
        "1:3, 5",
        '"Judah has gone into exile… her children have gone into exile, captive before the foe."',
        { label: "w" }
      ),
      place(
        "Edom",
        AT.bozrah,
        "4:21–22",
        "Edom rejoiced at Jerusalem's fall, but its own punishment would come.",
        { label: "e" }
      ),
    ],
    routes: [
      { name: "Into exile", via: ["Jerusalem", ...EXILE_ROUTE, "Babylon"] },
    ],
    regions: [
      water("Mediterranean Sea", [34.0, 34.4]),
      land("Babylonia", [45.2, 31.2]),
      land("Arabian Desert", [40.0, 30.6]),
      land("Judah", [34.9, 31.1]),
    ],
  },
];
