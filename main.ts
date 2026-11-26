// Green Tests, Nothing Works: The Excuse Contest
// Writes one original, funny excuse line to /output/entry.txt.
// The joke: the suite is green because it still tests last Tuesday's build —
// the only build that ever worked — and nobody told it a new one shipped.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "All tests pass — they run against last Tuesday's build, ",
  "the only one that ever worked, and I never told them we shipped a new one.",
];
const LINE = PARTS.join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
