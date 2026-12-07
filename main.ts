import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "AI agents moved the bottleneck to one senior who reads every diff like a court transcript, and that senior is now the roadmap.";

function validate(text: string): string[] {
  const errors: string[] = [];
  if (text.trim().length === 0) errors.push("empty");
  if (text.length < 1 || text.length > 199) errors.push("length 1-199");
  if (text.includes("\n")) errors.push("must be one line");
  if (!text.endsWith(".")) errors.push("must end with a period");
  if ((text.match(/\.\s/g) ?? []).length > 0) errors.push("must be one sentence");
  if (/\b(maybe|perhaps|probably|might|sometimes|often|usually)\b/i.test(text)) errors.push("no hedging");
  for (const anchor of ["bottleneck", "senior", "diff"]) {
    if (!text.includes(anchor)) errors.push(`missing anchor: ${anchor}`);
  }
  return errors;
}

function selfTest(): void {
  const invalid = [
    "",
    "x".repeat(200),
    "Line one.\nLine two.",
    "Agents are great",
    "Agents moved the bottleneck. One senior reads every diff.",
    "Agents probably moved the bottleneck to one senior who reads every diff.",
    "AI is changing everything about software development forever.",
  ];
  for (const bad of invalid) {
    if (validate(bad).length === 0) throw new Error(`selfTest: invalid accepted: ${JSON.stringify(bad)}`);
  }
  const errs = validate(ENTRY);
  if (errs.length > 0) throw new Error(`selfTest: ENTRY invalid: ${errs.join(", ")}`);
}

selfTest();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
