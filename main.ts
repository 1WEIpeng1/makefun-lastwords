// Last Words at One Percent
// Writes one original line, the last words of a phone battery at 1%, to
// /output/entry.txt. Gate (from competition.yaml): UTF-8 text of 1 to 200
// characters, not only whitespace. Guard keeps a 5-char safety margin
// (max 195) and enforces a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell the charger I loved it. Tell the photos I tried. And tell whoever's reading this over my shoulder — I died doing what I loved: ignoring you.";

const MAX_CHARS = 195; // gate 200 minus a 5-char safety margin

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} chars, must be 1-${MAX_CHARS}`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}
if (line !== line.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", {
  recursive: true,
});
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
console.log(line);
