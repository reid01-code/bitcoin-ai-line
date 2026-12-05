// One Line on Next Week: Bitcoin and AI Agents — make.fun one-liner entry.
// Every AI agent buys the dip at once, then panic-sells to each other.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin hits $150,000 after every AI agent on the planet buys the dip at the exact same millisecond, then all of them panic-sell to each other and blame the human.";

const MAX_CHARS = 280;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with terminal punctuation (. ! or ?)");
  }
  // One sentence only: no sentence-ending punctuation mid-line.
  if (/[.!?][ \t]/.test(line.slice(0, -1))) {
    throw new Error("entry must be a single sentence");
  }
  if (line.split(" ").length < 5) {
    throw new Error("entry looks too short to be a prediction");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const bytes = Buffer.from(LINE + "\n", "utf8");
writeFileSync(outPath, bytes);
const back = readFileSync(outPath);
if (!back.equals(bytes)) {
  throw new Error("read-back bytes differ from written bytes");
}
if (back.toString("utf8").trim() !== LINE) {
  throw new Error("read-back text differs from the entry line");
}
console.log(LINE);
