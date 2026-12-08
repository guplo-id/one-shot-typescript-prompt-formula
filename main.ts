// ONE-SHOT TYPESCRIPT PROMPT FORMULA — a reusable prompt a developer pastes
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one pass.
// The program is deterministic: every run writes the same formula text to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR when set, else
// /output). The text is 1-1000 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `ONE-SHOT TYPESCRIPT PROMPT — paste as-is, fill [BRACKETS].
ROLE: You are a senior TypeScript engineer. Build [APP] with [STACK] in one pass; no placeholders, no TODOs, no stubs.
RULES: strict TS, noImplicitAny on; no \`any\`, no \`as\` casts, no \`@ts-ignore\`, no non-null \`!\`. Every function typed; every error handled (Result/try-catch + user message), never silent. Validate all input at boundaries (zod).
VERIFY BEFORE SHIPPING: \`npm run build\` clean, \`npm run lint\` zero errors, \`npm test\` all green incl. edge cases [CASES]. Show build log, lint log, test report, plus a 3-step manual smoke test. Any gate fails: fix, re-run all three, never ship a failing gate.
ADAPT: swap [APP]/[STACK]/[CASES]; rules + gates stay identical.
STRUCTURE: src/ by feature, one responsibility per file, no file over 300 lines.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, FORMULA, { encoding: "utf-8" });
  console.log(`wrote ${FORMULA.length} chars to ${path}`);
}

main();
