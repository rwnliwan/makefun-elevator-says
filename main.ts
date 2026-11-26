// What the Elevator Would Say — make.fun entry
// Writes the entry line to /output/entry.txt (or $ENTRY_OUTPUT).
// Node 22 stdlib only. No network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "I skip the basement. It never tips.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
