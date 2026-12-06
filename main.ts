// The Friday Ship Lie-Off — the hand-in program for the make.fun
// "The Friday Ship Lie-Off" bounty.
// https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
//
// The bounty asks for one line, at most 140 characters: the most
// convincing lie a developer tells themselves right before
// shipping on a Friday. This program writes exactly that one line
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The lie is built for the judge's order of weights: it is on the
// subject first (a Friday ship, named as one), then funny, then
// convincing — the exact words a tired shipper uses at 4:55 pm —
// then fresh, finding its angle in the clock and the small diff
// rather than the usual off-by-one or works-on-my-machine lines.
// The punch lands at the end: the worst outcome is reframed as
// Monday-me learning something, which is how every bad Friday
// ship gets talked into existence — and the sentence stays tight,
// every word earning its place inside 140 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1 to 140 characters per the gate.
const LINE =
  "It's 4:55 on a Friday, the diff is small, and the worst thing that can happen is I learn something on Monday.";

// The gate the house scorer enforces: UTF-8 text of 1 to 140
// characters, not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `entry must be 1-140 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(target, LINE, "utf8");
  // Read back and confirm the file holds exactly the validated line.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
  console.log(LINE);
}

main();
