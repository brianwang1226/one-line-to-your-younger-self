// One line to your younger self — a make.fun entry.
//
// The program writes one English line, addressed to the writer's younger
// self, into /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). It runs
// offline and always writes the same line, so the judged text is exactly
// the line below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 19, don't sell the guitar for rent money — at 41 you'll pay $3,000 for the same model and it still won't sound like yours.";

function checkLine(line: string): number {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} chars, the gate allows 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  const stops = line.match(/[.!?]/g) ?? [];
  if (stops.length !== 1) {
    throw new Error(`entry has ${stops.length} sentence ends, the gate wants exactly 1`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks allowed");
  }
  return chars.length;
}

const length = checkLine(LINE);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf8");
console.log(`Wrote ${length} characters to ${target}`);
