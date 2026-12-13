// AI Coworker One-Liner Sprint — entry program.
//
// Writes exactly one line (the tournament-winning one-liner, revised for
// brevity — see TOURNAMENT.md) to <output>/entry.txt. The grader runs this
// with MAKEFUN_OUTPUT_DIR set; outside the grader it defaults to /output.
// Node 22, standard library only, no network, no secrets, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: a performance-review mirror — the AI coworker is praised,
// the human is blamed for prompting badly. 80 characters, one line.
const LINE =
  "My AI coworker's review: 'exceeds expectations.' Mine: 'needs to prompt better.'";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
