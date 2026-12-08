import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One bold, concrete, specific, plausible 2027 crypto+AI prediction.
// Written fresh; deterministic, stdlib-only, no I/O beyond writing the
// single line to /output/entry.txt and reading it back to verify it.
const LINE =
  "In 2027, an autonomous AI agent will control a crypto wallet worth over $1 billion and close its first billion-dollar deal with no human signing off.";

// Strict validation: the entry is exactly one line of printable text.
if (LINE.length === 0 || LINE.length > 280) {
  throw new Error(`prediction line must be 1-280 chars, got ${LINE.length}`);
}
if (/[\n\r\x00-\x1F\x7F]/.test(LINE)) {
  throw new Error("prediction line must contain no newlines or control characters");
}
if (LINE.trim() !== LINE) {
  throw new Error("prediction line must not start or end with whitespace");
}

const payload = Buffer.from(LINE + "\n", "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload);

// Read-back byte-identity verify: what landed on disk must be exactly
// the bytes we intended, nothing more, nothing less.
const onDisk = readFileSync("/output/entry.txt");
if (!onDisk.equals(payload)) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the intended line");
}
