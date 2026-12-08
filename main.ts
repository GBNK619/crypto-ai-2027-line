// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to MAKEFUN_OUTPUT_DIR/entry.txt
// Node.js only — no Deno APIs, so it runs under `node main.ts`.

import { fileURLToPath } from "node:url";
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "In 2027, the first AI agent will hold its own crypto wallet, earn $1M in fees, and pay its human operator a salary.";

// Gate: the entry must be 1 to 200 characters. Throw before writing anything.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(
    `Entry line must be 1 to 200 characters, got ${LINE.length}.`,
  );
}

// Node ESM has no built-in __dirname, so derive it from import.meta.url.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? path.join(__dirname, "output");

fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");

// The line is written exactly as given — no trailing newline — so the
// entry file contains only the prediction itself (115 characters).
fs.writeFileSync(outPath, LINE, "utf8");

console.log(`Wrote entry to ${outPath}`);
