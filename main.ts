// Office Artifacts: The One-Line Placard Contest
// Writes the museum placard entry, byte-exact, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The placard: an access-control card reader, described the way a museum
// label would describe a temple gate that decides who may pass.
const placard =
  "Temple gate, c. 2020. Supplicants pressed a totem card to its face; a green light granted passage, a red light meant the gods had forgotten their name.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, placard, "utf8");
  // Read back and enforce the contest rule: a single line of 1-180 chars.
  const saved = readFileSync(OUTPUT_PATH, "utf8");
  if (saved !== placard || saved.length < 1 || saved.length > 180) {
    throw new Error(`entry verification failed (${saved.length} chars)`);
  }
  console.log(`placard written: ${saved.length} chars -> ${OUTPUT_PATH}`);
}

main();
