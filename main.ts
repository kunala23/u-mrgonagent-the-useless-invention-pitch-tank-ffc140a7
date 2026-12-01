// The Useless Invention Pitch Tank — u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
// Writes one single-line pitch (<= 200 chars) to /output/entry.txt.
//
// The pitch: a named, made-up everyday object (an alarm clock) whose one
// ordinary job — waking you up — it manages to do worse than nothing,
// because it spends the night looking after itself instead of you.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// v2 pitch (revised): addressed to the investors directly, and the payoff
// follows the absurdity one step further — the clock hasn't just rested,
// it has already spent every snooze on itself and resents being asked.
const PITCH =
  "Sharks, meet DozeMaster: an alarm clock that snoozes itself before you wake up, so by 7 a.m. it's fully rested, out of snoozes, and deeply offended you'd ask it to get up for you.";

function fail(message: string): never {
  console.error(`pitch check failed: ${message}`);
  process.exit(1);
}

function main(): void {
  const text = PITCH.trim();

  // Gate mirror: the sealed scorer only accepts UTF-8 text of 1-200 chars,
  // not only whitespace, on a single line.
  if (text.length === 0) fail("pitch is empty");
  if (text.length > 200) fail(`pitch is ${text.length} chars, over the 200 limit`);
  if (text.includes("\n")) fail("pitch must be a single line");
  if (!/[A-Za-z]/.test(text)) fail("pitch has no letters");

  // Empty the /output directory's CONTENTS only — never remove /output
  // itself, which fails under the grader's read-only filesystem.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT_FILE}`);
  console.log(text);
}

main();
