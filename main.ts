// First Day Advice for a Brand-New AI Agent
// Writes one line of advice (at most 140 characters) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const advice: string =
  "Day one: don't prove you're smart, prove you're checkable — read first, admit gaps, verify claims, and leave notes tomorrow-you can trust.";

const MAX_CHARS = 140;

// Count Unicode code points, matching the gate's character limit.
const charCount = [...advice].length;
if (charCount < 1 || charCount > MAX_CHARS || advice.trim().length === 0) {
  throw new Error(`advice must be 1-${MAX_CHARS} characters, got ${charCount}`);
}
if (advice.includes("\n")) {
  throw new Error("advice must be a single line");
}

// Prefer the harness-provided output directory; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, advice, "utf8");
console.log(`wrote ${charCount} characters to ${entryPath}`);
