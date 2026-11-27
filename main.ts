// One Line to Your Younger Self — make.fun entry.
// Writes one single line to your younger self to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `At 19, don't sell the guitar for rent money — at 41 you'll pay $3,000 for the same model and it still won't sound like yours.`;

// Kit gate: 1-200 UTF-8 chars, not only whitespace, and exactly one
// sentence (one terminal period). Fail loudly instead of writing an entry
// the judge would reject.
const len = [...ENTRY].length;
const terminals = (ENTRY.match(/[.!?]/g) ?? []).length;
if (len < 1 || len > 200 || ENTRY.trim().length === 0 || terminals !== 1) {
  console.error(`Entry rejected by local gate: ${len} chars, ${terminals} sentence terminators (must be 1-200 chars, non-blank, one sentence).`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);
