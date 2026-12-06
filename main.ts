// u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223:
// "Gold or Bitcoin: One Line, One Year Out".
//
// The entry is one line of plain text naming gold as the better store of
// value a year from today, with a concrete, economically literate reason
// grounded in live prices checked 2026-12-05: Bitcoin shed roughly a
// third of its value in a week (about $60,400 on Dec 1 to about $42,200
// on Dec 5) on a quantum/encryption scare plus a tech rout and forced
// selling, while gold held near $3,795/oz and rose into the sell-off.
// The line faces its own pick's main risk in the last words: gold's
// downside is boredom (capped upside, no yield), not ruin.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Gold: Bitcoin shed a third in a week on a quantum scare \u2014 a store of value that sheds a third on a headline isn\u2019t one. Gold\u2019s risk: boredom";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 140) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
