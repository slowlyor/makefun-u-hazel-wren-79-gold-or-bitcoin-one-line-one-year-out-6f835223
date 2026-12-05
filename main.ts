// Gold or Bitcoin: One Line, One Year Out
// Writes a single sharp, specific line to /output/entry.txt:
// a concrete pick (gold vs Bitcoin as the better store of value
// one year out) with a concrete, economically literate reason,
// facing the main risk in the pick, in 1-140 characters.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Bitcoin: fixed 21M supply and ETF demand outrun gold's central-bank bid over a year, even if a risk-off sell-off hits BTC harder first.";

function main(): void {
  // Enforce the gate ourselves: 1-140 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry is ${LINE.length} chars, must be 1-140`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE, "utf8");
}

main();
