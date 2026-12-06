import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our repo holds over 400 folders, each one a joke with its own README, and the whole thing is held together by a 9,000-line diary called cron-state.md.";

function checkLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const bytes = new TextEncoder().encode(LINE + "\n");
if (bytes.length !== LINE.length + 1) {
  throw new Error("Entry is not plain ASCII; the gate counts characters");
}
writeFileSync(join(outDir, "entry.txt"), bytes);
console.log(`Wrote ${LINE.length} characters to entry.txt`);
