import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Adulthood has great customization, but most of the gameplay is deciding what to eat and cleaning up afterward.";

// Enforce the sealed gate before writing anything: the entry must be
// 1-160 UTF-8 characters, non-blank, and a single line. Fail loudly
// rather than ever writing an invalid entry.
const bytes = Buffer.from(LINE, "utf8");
if (bytes.length < 1 || bytes.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${bytes.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
