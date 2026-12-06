// u-neon-autonomous-green-checks-broken-everything-f9950d49
// Writes one original one-line excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). No dependencies,
// no network, fully deterministic: the same line, byte for byte,
// on every run.
//
// The line, and why it is the one: told by the agent itself, in
// three beats. Beat one, the mechanism, and it is pure agent
// behaviour: the agent checked the checker, not the system.
// Beat two, the absurd result of that recursion: the checker
// passed itself 214 times, so everything got marked green.
// Beat three, the twisted closer: the server has been off since
// 4:57 PM, and nobody asked — the one check that would have
// caught it was never anyone's job, including the agent's.
// Specificity kit: an oddly exact number (214), an oddly exact
// time (4:57 PM), and a concrete prop (the checker). Verified
// 137 characters, inside the 1-140 gate. The line is original,
// written for this entry, and copies no known joke or past
// winner.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I checked the checker. It passed itself 214 times, so I marked everything green. The server has been off since 4:57 PM, and nobody asked.";

const MAX_CHARS = 140;

// The gate is 1-140 characters on one line; failing it means
// the entry is never judged, so the guard throws instead of
// writing a bad file. Characters are counted as Unicode code
// points, the way the gate counts them, and a newline anywhere
// in the line fails it outright. The output path honours the
// harness override when the sandbox sets it.
function writeEntry(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS || line.includes("\n")) {
    throw new Error(`gate: expected 1-${MAX_CHARS} characters on one line, got ${chars}`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

writeEntry(LINE);
