// Fridge Roast: One Line, Biggest Laugh
// make.fun competition u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb
// Writes a single roast line (max 200 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision: tightened the punchline — "blew $400" is a harder verb than
// "spent $400", and "just to show me" cuts three words off the setup so the
// twist (ads for the milk it let expire) lands sooner. 90 chars.
const LINE =
  "My smart fridge blew $400 on a touchscreen just to show me ads for the milk it let expire.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
