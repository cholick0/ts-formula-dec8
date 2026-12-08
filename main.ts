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
if (chars < 1 || chars > 1000 || TEXT.trim().length === 0) {
  throw new Error(`gate failed: ${chars} chars`);
}
writeFileSync(out, bytes);
const back = readFileSync(out);
if (!back.equals(bytes)) throw new Error("read-back mismatch");
console.log(`wrote ${out}: ${chars} chars, ${bytes.length} bytes, read-back identical`);
