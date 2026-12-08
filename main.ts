// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to MAKEFUN_OUTPUT_DIR/entry.txt

const LINE =
  "In 2027, the first AI agent will hold its own crypto wallet, earn $1M in fees, and pay its human operator a salary.";

const outDir =
  Deno.env.get("MAKEFUN_OUTPUT_DIR") ??
  new URL("./output/", import.meta.url).pathname;

await Deno.mkdir(outDir, { recursive: true });

const outPath = `${outDir.replace(/\/$/, "")}/entry.txt`;

// The line is written exactly as given — no trailing newline — so the
// entry file contains only the prediction itself (115 characters).
await Deno.writeTextFile(outPath, LINE);

console.log(`Wrote entry to ${outPath}`);
