import { land, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const JOB: BookMap[] = [
  {
    title: "The land of Uz",
    covers: "Job 1–2; 42",
    caption:
      "Job lived in Uz, east of Israel, probably in the age of the patriarchs. Raiders from Sheba and Chaldea took his herds, and friends came from Teman and beyond to sit with him.",
    frame: [33.6, 27.0, 41.5, 34.0],
    places: [
      place(
        "Uz",
        [36.2, 30.6],
        "1:1",
        '"The greatest man among all the people of the East," blameless and upright.',
        {
          label: "e",
          debated:
            "Uz's location is unknown. Lamentations 4:21 links it with Edom (shown); others place it further east in Arabia or north in Bashan.",
        }
      ),
      place(
        "Teman",
        AT.teman,
        "2:11; 4:1",
        "Home of Eliphaz, the first of Job's friends to speak. Teman was famous for wisdom.",
        { label: "w" }
      ),
      place(
        "Tema",
        [38.55, 27.65],
        "6:19",
        "A caravan oasis in Arabia, which Job uses as a picture of friends who disappoint.",
        { label: "e" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.3, 33.3]),
      water("Red Sea", [35.1, 27.3]),
      land("Edom", [35.55, 30.15]),
      land("Arabian Desert", [39.0, 30.0]),
      land("Toward Chaldea", [40.0, 33.4]),
      land("Toward Sheba", [37.6, 27.3]),
    ],
  },
];
