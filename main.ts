import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one quantum one-liner, spoken by a quantum annealer.
// Two beats: twelve hours of annealing, then a postdoc unplugs the
// machine to charge a phone. "Grounded." lands twice — the ground
// state it chased, and the machine getting grounded.
const LINE =
  "I annealed twelve hours to find the ground state, then a postdoc unplugged the machine to charge his phone. Grounded.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
