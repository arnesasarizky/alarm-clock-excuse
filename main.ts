// The Alarm Clock's Funniest Excuse — entry program.
// One line, spoken by the clock itself, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You hit snooze 11 times, so I took it personally and called in sick.";

// The gate allows 1 to 100 characters; fail loudly instead of shipping
// an entry the scorer would refuse.
if (EXCUSE.length < 1 || EXCUSE.length > 100 || EXCUSE.includes("\n")) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-100 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
