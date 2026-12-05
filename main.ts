// bitcoin-ai-line: one bold sentence about Bitcoin and AI agents next week.
//
// The entry line lives in this file as a plain constant. The program checks
// the line's shape, drops it into entry.txt, reads the file back, and only
// then reports success. Node 22, standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Next week Bitcoin hits $150,000 after every AI agent on the planet buys the dip at the exact same millisecond, then all of them panic-sell to each other and blame the human.";

const CHAR_CAP = 280;

// Each rule is a small predicate plus the complaint to raise when it fails.
const RULES: Array<{ label: string; ok: (s: string) => boolean }> = [
  { label: "line must not be empty", ok: (s) => s.length > 0 },
  { label: "line must fit in 280 characters", ok: (s) => s.length <= CHAR_CAP },
  { label: "line must be a single line", ok: (s) => !/[\r\n]/.test(s) },
  {
    label: "line must not contain control characters",
    ok: (s) => ![...s].some((ch) => ch.codePointAt(0)! < 0x20),
  },
  {
    label: "line must not start or end with whitespace",
    ok: (s) => s === s.trim(),
  },
  { label: "line must not contain double spaces", ok: (s) => !s.includes("  ") },
  {
    label: "line must end with . ! or ?",
    ok: (s) => /[.!?]$/.test(s),
  },
  {
    label: "line must be exactly one sentence",
    ok: (s) => (s.match(/[.!?]/g) ?? []).length === 1,
  },
  {
    label: "line must name both Bitcoin and AI agents",
    ok: (s) => s.includes("Bitcoin") && s.includes("AI agent"),
  },
];

for (const rule of RULES) {
  if (!rule.ok(PREDICTION)) {
    throw new Error(`entry rejected: ${rule.label}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PREDICTION + "\n", "utf8");

// Read the file back and refuse to continue unless it is byte-identical.
const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== PREDICTION + "\n") {
  throw new Error("entry.txt on disk does not match the entry line");
}

console.log(PREDICTION);
