// One Bold Line: Crypto and AI Predictions for 2027.
// Writes a single bold, checkable prediction to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Zero dependencies, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By September 2027, autonomous AI agents will make more on-chain payments than humans, and the first agent will close a $100M tokenized real-estate deal with no human signature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
