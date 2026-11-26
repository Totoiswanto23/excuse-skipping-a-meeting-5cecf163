// The Funniest Excuse for Skipping a Meeting — make.fun bounty entry.
// Writes one razor-sharp, single-line excuse (at most 200 characters)
// to /output/entry.txt. No trailing newline: the gate counts characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The invite said 'optional,' so I treated it like a terms of service: scrolled past and agreed to nothing.";

// The harness runs the program with MAKEFUN_OUTPUT_DIR set; default to
// /output when it is absent so `node main.ts` also works on its own.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
