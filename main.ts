// Entry for make.fun: "Your Job in 2027: The Sharpest Line"
// Writes one line — a prediction/roast about what AI will do to a
// specific job by 2027 — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, radiologists don't read scans \u2014 they read the AI's confidence scores and argue with a percentage.";

// Gate: the line must be one sentence of 1-140 characters,
// not whitespace-only.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-140 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
