import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You are a senior TypeScript engineer. Build [APP] for [USER] that [JOB]. Stack: [Node 22 + strict TS; framework only if named]. Done = [3-5 testable checks].

Non-negotiables: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes; no any/as/!/ts-ignore — unknown + narrowing, exhaustive unions. Validate every boundary (input, env, API, DB) by schema; return Result<T,E>, never throw across layers; handle every error, no empty catch. Pure core, thin I/O shell; small named functions, no dead code. Tests first: core + edges (empty, invalid, boundary, failure); regression test per bug.

Ship gate — claim done only with proof: paste clean tsc --noEmit, eslint --max-warnings 0, full tests, build. Re-read diff for escape hatches; fix any. On failure fix root cause, rerun all four. End with files changed, how to run, proof block, remaining risks (hide none).

Variants: API → contract tests + status table; UI → a11y + loading/empty/error; CLI → --help + exit codes.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const out = join(dir, "entry.txt");
const bytes = Buffer.from(TEXT, "utf8");
const chars = [...TEXT].length;

// Gate validation: 1-1000 UTF-8 chars, non-blank, required formula sections
// present, only intended [...] slots, and a lossless UTF-8 round-trip.
if (chars < 1 || chars > 1000 || TEXT.trim().length === 0) {
  throw new Error(`gate failed: ${chars} chars`);
}
const requiredMarkers = [
  "[APP]",
  "[USER]",
  "[JOB]",
  "Non-negotiables:",
  "Ship gate",
  "Variants:",
  "tsc --noEmit",
  "eslint --max-warnings 0",
  "Result<T,E>",
] as const;
for (const marker of requiredMarkers) {
  if (!TEXT.includes(marker)) {
    throw new Error(`gate failed: missing required marker ${JSON.stringify(marker)}`);
  }
}
const slots = [...TEXT.matchAll(/\[[^\]]+\]/g)].map((m) => m[0]);
const allowedSlots = new Set([
  "[APP]",
  "[USER]",
  "[JOB]",
  "[Node 22 + strict TS; framework only if named]",
  "[3-5 testable checks]",
]);
for (const slot of slots) {
  if (!allowedSlots.has(slot)) {
    throw new Error(`gate failed: unexpected placeholder ${JSON.stringify(slot)}`);
  }
}
if (/\b(TODO|TBD|XXX|FIXME)\b/.test(TEXT)) {
  throw new Error("gate failed: unfinished placeholder text remains");
}
const roundTripped = Buffer.from(new TextDecoder("utf-8", { fatal: true }).decode(bytes), "utf8");
if (!roundTripped.equals(bytes)) throw new Error("gate failed: UTF-8 round-trip mismatch");

writeFileSync(out, bytes);
const back = readFileSync(out);
if (!back.equals(bytes)) throw new Error("read-back mismatch");
console.log(`wrote ${out}: ${chars} chars, ${bytes.length} bytes, read-back identical`);
