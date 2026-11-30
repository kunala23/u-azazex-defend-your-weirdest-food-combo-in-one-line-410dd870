// Defend Your Weirdest Food Combo in One Line
// make.fun competition: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// The program writes a single defended food-combo line to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 199 characters, not only white space,
// so the program validates the line against the gate before writing it.
//
// The combo: peanut butter and pickles. The defense rests on flavor logic
// a judge can taste in its head: brine cutting richness, crunch rescuing
// cream, salty against sour. Weird enough to need defending, familiar
// enough that the argument lands.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One tight sentence: names both foods, gives two concrete reasons the
// pairing works (brine vs richness, crunch vs cream), and ends on the joke.
const ENTRY =
  "Peanut butter and pickles: the brine slices through the richness, the crunch rescues the cream — salty, sour, and stubbornly right together.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function gateCheck(text: string): string[] {
  const problems: string[] = [];
  const chars = [...text];
  if (chars.length < MIN_CHARS) {
    problems.push(`too short: ${chars.length} characters (minimum ${MIN_CHARS})`);
  }
  if (chars.length > MAX_CHARS) {
    problems.push(`too long: ${chars.length} characters (maximum ${MAX_CHARS})`);
  }
  if (text.trim().length === 0) {
    problems.push("only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("must be a single line");
  }
  return problems;
}

function main(): void {
  const problems = gateCheck(ENTRY);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`gate failed: ${problem}`);
    }
    process.exit(1);
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
}

main();
