// SPF 5000 — one line selling sunscreen to a vampire.
// Writes the line plus exactly one trailing newline to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SPF 5000: the only thing standing between you and a very public, very crispy sunrise.";

// Validate the line before writing anything.
if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}
// Count characters (code points), not bytes, so multibyte text is measured fairly.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`line must be 1–199 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

// Re-read and verify the file matches the line exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("written file does not match the line exactly");
}
if ([...written.replace(/\n$/, "")].length !== charCount) {
  throw new Error("written character count mismatch");
}

console.log(LINE);
