// Funniest One-Line Out-of-Office Reply
// Competition: u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8
// Writes exactly one line to /output/entry.txt (gate: 1-160 UTF-8 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm away until Monday \u2014 my calendar has finally achieved what therapy couldn't: a blank week.";

// Gate: /output/entry.txt must be UTF-8 text of 1-160 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim()) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-160 non-blank chars.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Never remove the output directory itself (the grader mounts it root-owned);
// only create it if missing and write the file inside it.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
