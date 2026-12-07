import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quantum annealer, first person: twelve hours of annealing,
// then a postdoc unplugs the machine to charge a phone.
const LINE =
  "I annealed twelve hours to find the ground state, then a postdoc unplugged the machine to charge his phone. Grounded.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
