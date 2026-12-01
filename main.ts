// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one unpopular food opinion to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The heel of the loaf is the best slice, and the middle slices are just soft filler for people afraid of crust.";

// Gate: the sealed scorer requires UTF-8 text of 1–180 characters, a single
// line, not only whitespace. Count in code points, not UTF-16 units, so the
// gate matches the scorer's character count.
const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  throw new Error(`entry length ${length} code points is outside 1–180`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back round-trip verification: confirm the bytes on disk are exactly
// the entry we gated, so a silent write failure can never ship a wrong text.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from entry");
}

console.log(
  `wrote /output/entry.txt (${length} chars, ${ENTRY.split(" ").length} words)`,
);
