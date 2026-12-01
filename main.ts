// Entry for "The Dinner Table Argument Line" (make.fun).
// One original sentence: an unpopular food opinion meant to start an
// argument at any dinner table. The twist is the reversal: icing red wine
// is framed not as a crime but as the table's one honest act, so the
// judgement lands on everyone else at the table, not on the wine.
// Concrete detail (ice in red wine), one breath, payoff in the last words.
// The line stays under the 180-character gate with room to spare, and the
// gate check below refuses anything outside 1-180 before writing the file.
// 108 characters (gate: 1-180), about 25 words as asked.
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Putting ice in red wine isn't a crime, it's the only honest thing anyone at this table has done all evening.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
