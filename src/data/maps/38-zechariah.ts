import { land, minor, place, water } from "./build";
import { AT } from "./places";
import type { BookMap } from "./types";

export const ZECHARIAH: BookMap[] = [
  {
    title: "The coming King",
    covers: "Zechariah 9; 14",
    caption:
      "Zechariah encouraged the returned exiles to finish the temple. He saw judgment sweep down from Syria through Phoenicia and Philistia, and then Jerusalem's King arriving, humble and riding on a donkey (9:9).",
    frame: [33.9, 30.9, 37.4, 35.6],
    places: [
      place(
        "Damascus",
        AT.damascus,
        "9:1",
        "The word of the Lord would rest on Hadrach and Damascus.",
        { label: "e" }
      ),
      place("Hamath", AT.hamath, "9:2", "Hamath too, on their border.", {
        label: "e",
      }),
      place(
        "Tyre and Sidon",
        AT.tyre,
        "9:2–4",
        "Tyre heaped up silver, but would be consumed by fire.",
        { label: "w" }
      ),
      minor(
        "Philistia",
        AT.ashkelon,
        "9:5–7",
        "Ashkelon, Gaza, Ekron and Ashdod would be humbled, and a remnant would belong to God.",
        { label: "w" }
      ),
      place(
        "Jerusalem",
        AT.jerusalem,
        "9:9; 12:10; 14:4",
        '"See, your king comes to you… lowly and riding on a donkey" (fulfilled in Matthew 21). One day His feet will stand on the Mount of Olives, just east of the city.',
        { label: "w" }
      ),
    ],
    regions: [
      water("Mediterranean Sea", [34.3, 33.5]),
      water("Dead Sea", [35.5, 31.4]),
      land("Aram", [37.0, 34.2]),
      land("Phoenicia", [35.75, 33.75]),
      land("Judah", [35.0, 31.3]),
    ],
  },
];
