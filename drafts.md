# Drafts — One-Shot TypeScript Prompt Formula

Judge criteria (in order): (1) reusable one-shot formula, (2) concrete constraints
(strict typing/no escape hatches, explicit errors, tests, build+lint gate),
(3) verification loop + proof before "shipped", (4) placeholders/variants,
(5) paste-ready clarity/economy. Gate: 1–1000 chars UTF-8.

## Candidate A — checklist
"Write a TypeScript app. Use strict mode. Don't use any. Handle errors. Write tests. Run tsc and eslint. Show me the results when done."
Verdict: paste-ready but vague — no role, no placeholders, no proof format, "handle errors" unenforceable. Loses on 2–4.

## Candidate B — long contract
A 1,400-char contract with full tsconfig dump, folder tree, and naming rules.
Verdict: specific but over gate limit and tied to one stack layout; trimming it
for the gate would cut the verification loop. Loses on 4–5.

## Candidate C — sprint card (chosen)
Role line + [APP]/[USER]/[JOB]/[STACK]/Done placeholders; non-negotiables block
(strict flags, banned escape hatches named one by one, schema boundaries,
Result<T,E>, no empty catch, pure core/thin shell, tests-first with named edge
classes); ship gate requiring pasted clean outputs of tsc/eslint/tests/build
plus a diff re-read and a rerun-all-four loop; API/UI/CLI one-line variants.
Verdict: only candidate hitting all five criteria inside 1,000 chars with
every line earning its place. Final text lives in main.ts.

## Revision log
- v1 (948 chars): tested twice, byte-identical.
- v2: added exactOptionalPropertyTypes to the strict flags (closes the
  optional-vs-undefined hole senior reviewers flag most) — re-tested.
