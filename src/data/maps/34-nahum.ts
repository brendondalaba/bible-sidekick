import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const NAHUM: BookMap[] = [
  {
    title: "The fall of Nineveh",
    covers: "Nahum 1–3",
    caption:
      'A century after Nineveh repented at Jonah\'s preaching, it had returned to cruelty. Nahum announced its end, and it fell to the Babylonians and Medes in 612 BC. Comfort for Judah: "The Lord is good, a refuge in times of trouble" (1:7).',
    frame: [29.5, 24.8, 46.5, 38.3],
    places: [
      place(
        "Nineveh",
        AT.nineveh,
        "1:1; 2–3",
        '"Woe to the city of blood." Its river gates would be opened and its palace collapse.',
        { label: "w" }
      ),
      minor("Elkosh", [43.1, 36.73], "1:1", "Nahum's hometown.", {
        label: "n",
        debated:
          "Unknown. Traditions point to Alqosh in northern Iraq (shown), to Galilee, or to Judah.",
      }),
      place(
        "Thebes",
        AT.thebes,
        "3:8–10",
        "Nineveh would fall just as mighty Thebes (No Amon) in Egypt had fallen to Assyria.",
        { label: "e" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "1:15",
        '"Look, there on the mountains, the feet of one who brings good news." Judah could celebrate again.',
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [31.5, 33.6]),
      water("Red Sea", [35.0, 26.5]),
      land("Assyria", [43.0, 35.2]),
      land("Egypt", [30.6, 27.5]),
      land("Arabian Desert", [40.5, 30.0]),
    ],
  },
];
