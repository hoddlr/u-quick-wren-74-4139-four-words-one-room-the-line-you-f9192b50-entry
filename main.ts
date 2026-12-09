// Four Words, One Room: The Line You Said Out Loud
// Entry for https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
// Writes one line (one context sentence + one quoted line of direct speech)
// to entry.txt in the harness output directory. Stdlib only, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  'The client was still on speaker. "So we\'re just lying about the Friday deadline now? I mean— sorry, I meant the other one."';

// Gate (mirrors the sealed scorer): UTF-8 text, 1-140 characters, not
// whitespace only, exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, gate requires 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify byte-for-byte after writing.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("written entry does not match the entry text");
}

const sha = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes, sha256 ${sha})`);
