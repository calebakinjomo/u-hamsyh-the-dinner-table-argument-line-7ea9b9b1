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
// Byte-length gate alongside the code-point gate: the tie-break favours
// fewer bytes, so the entry must also fit 1–180 UTF-8 bytes. For this
// ASCII entry the two counts agree; a multi-byte entry that passed the
// character gate but bloated the byte count would fail here instead.
const byteLength = Buffer.byteLength(ENTRY, "utf8");
if (byteLength < 1 || byteLength > 180) {
  throw new Error(`entry length ${byteLength} bytes is outside 1–180`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Reject leading or trailing whitespace explicitly: the scorer trims
// nothing, so a stray space would ship as part of the entry and change
// both its length and its byte count.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back round-trip verification: compare at the byte level, not the
// string level, so a silent encoding or newline change on disk can never
// ship a wrong text.
const back = readFileSync("/output/entry.txt");
if (!back.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("round-trip verification failed: entry.txt differs from entry");
}

console.log(
  `wrote /output/entry.txt (${length} chars, ${byteLength} bytes, ${ENTRY.split(" ").length} words)`,
);
