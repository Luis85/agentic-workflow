---
title: 12 — Re-review at HEAD (post-validate-gate, post-prompt-hash)
folder: experiments/rule-engine-poc/research
description: Second independent reviewer pass at HEAD of claude/rule-engine-poc-gO5yq (PR #525) after the validate gate, prompt-extraction binding, and Codex round-7 polish landed. Focused on the new modules and what slipped.
entry_point: false
---

# 12 — Re-review at HEAD

Scope: HEAD of `claude/rule-engine-poc-gO5yq` after `cc00478` (Codex round 7 + 06-review S2/S3 fixes), `a9b1db9` (prompt-extraction binding), and `3dc1034` (validate gate). All 88 tests across 10 files pass locally in ~1.4s. The 06-review S2/S3 findings (`not` + missing flag, `gt/lt` reasons, duplicate ids, `description`/`stage`/`tags` hash docs, `in: []`) are verified resolved at HEAD and are not re-flagged. This pass focuses on the new validate + prompt-hash code, integration seams, and documentation drift.

## Verdict — **pass-with-findings**

The new defensive layer is the right shape: forbidden-fields list, type-checking, hash-binding-as-magic-field, and an early refusal in `report.ts` before any HTML is rendered. The engine is materially stronger than it was at the 06-review. What remains is (a) a real **bypass surface** around the hash sidecar that defeats the staleness guard, (b) substantial **documentation drift** — the workflow doc still tells the reader the validate gate and stale-extraction guard *do not exist* — and (c) a few **integration seams** that no test exercises end-to-end. None of these defeats the demo; all of them would mislead the first external user.

## Findings

### S2 — high (would mislead a user or undermine the guard the critic asked for)

**S2-1 — `docs/workflow.md` still advertises the validate gate and stale-extraction check as not-yet-implemented.** `docs/workflow.md:138-142` "What's not yet here" lists `npm run validate`, the schema-validate gate, and stale-extraction detection as future work. All three are present at HEAD (`src/validate-cli.ts`, the gate inside `src/report.ts:93-115`, the prompt-hash binding in `src/prompt-hash.ts` + `src/plan.ts:80` + `src/report.ts:87-91`). A reader following `docs/workflow.md` will not run `npm run validate`, will not know `--skip-validate` exists, and will not understand why their pasted JSON is rejected. This is the single largest user-facing defect at HEAD.

**S2-2 — Deleting the hash sidecar silently disables the staleness guard.** `src/report.ts:87-91` and `src/validate-cli.ts:65-68` both guard the hash check with `if (existsSync(sidecar))`. Comment says "missing sidecar = backwards-compat path." The threat model from research/07 §2 ("Stale extractions … no content-hash check … the silent-failure mode that kills the audit-trail claim") is defeated by `rm prompts/<id>.hash.txt`. A bad-faith user does not need to hand-edit `__prompt_hash`; they just delete the sidecar. Both layers (`validate-cli` and `report`) accept the unguarded extraction. The forcing function should be the reverse: refuse to validate/report when the sidecar is missing **and** the extraction was produced by `npm run plan` (i.e. when prompt exists), and only fall through silently when *neither* the prompt nor the sidecar exists (single-shot fixture path). Today there is no way to tell those two cases apart in `report.ts`.

**S2-3 — `--skip-validate` is undocumented, has no warning at use, and lands in no place a future user will discover.** The flag exists in `src/report.ts:39` and is mentioned exactly once — in the error message printed *after* a validation failure (line 105). It is not in `README.md`, not in `docs/workflow.md`, and has no `--help` / usage banner. The constitution's intent (Article IX — reversibility, ask before bypassing) is partly honoured because the user has to opt in, but the affordance is exactly the "fix this JSON for me" anti-pattern research/07 §6 warns against once it becomes habitual. Minimum bar: document the flag explicitly, surface a one-line warning on stderr each time `--skip-validate` runs (so the bypass is visible in CI logs), and refuse to combine it with the upcoming staleness path. Better still: rename to `--allow-stale-extraction` (or similar) so the flag self-describes the trade-off.

### S3 — medium (drift, gaps, friction)

**S3-1 — `README.md` claims 60 tests; vitest reports 88.** `README.md:50` ("60 tests in <1s") and `README.md:113` ("60 tests across …") are stale; the actual count is 88 across 10 files. Cosmetic, but the README is the front door.

**S3-2 — `docs/README.md` claims "five briefs" of research; there are 11 (plus 13-16).** `docs/README.md:20` undersells the work and points the reader at an outdated framing. Adopters who follow the doc map will miss the entire workflow-risks / extraction-prompts / adoption-revisit thread.

**S3-3 — No integration test for the `plan -> validate -> report` pipeline.** The 88 tests cover every leaf module (validate, prompt-hash, loader, engine, context, config, prompt-builder, html-report indirectly). Zero tests exercise `plan.ts`, `validate-cli.ts`, or `report.ts` end-to-end. The seams are exactly where the bugs in S2-1 and S2-2 live, and no regression test would have caught either. A single fixture-based integration test (tmpdir, write rules + schema + tiny target file, run plan, hand-write a clean extraction, run validate, run report, assert exit codes + sidecar presence + report contents) would close a real coverage hole.

**S3-4 — HTML report does not surface the prompt-hash or staleness state.** `src/html-report.ts:261-270` lists `engineVersion`, `rulesetHash`, `flagsHash`, rules path, flags path — but not the prompt hash the extraction was validated against. Research/07 §3 ("verdict tile must surface staleness signal at same visual weight as the verdict") is unmet. Even a successful validation produces a report indistinguishable from one rendered with `--skip-validate` against a stale extraction. Minimum: a "Validated against prompt `<hash12>`" row in Provenance; better: a green/amber banner near the verdict.

**S3-5 — `validate-cli` exit-code mapping is asymmetric with `report`.** `validate-cli.ts` returns `2` for missing/malformed JSON and `1` for any errors. `report.ts` returns `2` for missing extraction *or* failed validation, and `1` only for an actual `blocked` verdict. A CI gate that runs `npm run validate && npm run report` is consistent, but a user who runs only `report` cannot tell from the exit code alone whether the failure was structural (`2`) or semantic (`1`). The error stream distinguishes them; the exit code does not. Document the contract in `docs/workflow.md`'s exit-code table (which today only covers `report`).

**S3-6 — `validate-cli` warnings on unknown flags do not affect exit code, but the user gets no flag to escalate warnings to errors.** A typo in an extraction (`ci_passingx: true` instead of `ci_passing: true`) produces an `unknown-flag` warning and exits 0. The engine then sees no `ci_passing` flag and the rule does not fire — a silent miss in the verdict that the validator *did* notice but chose not to block on. Add an opt-in `--strict` flag or change the default; otherwise the validator is advisory in exactly the case it should be load-bearing.

**S3-7 — Type-mismatch error messages are clear for primitives but terse for the failing path.** `src/validate.ts:112` `Flag 'X' expected 'boolean', got string.` Fine for a developer; for the LLM-paste user the more useful payload is the observed *value*. Compare `disallowed-value` (line 122) which renders `JSON.stringify(value)`. Symmetry: include `got ${typeof value} (value: ${JSON.stringify(value)})` so the user can see what came back from the LLM.

**S3-8 — `validate.ts:131` accepts `null` as "unknown" for any type, including `string[]`.** Documented in the test (`accepts null as 'unknown' for any type`) and the test passes for `ci_passing: null` and `approvals_count: null`. But the prompt template tells the LLM to **omit** a flag it cannot determine (`prompt-builder.ts:75`, rule #4). `null` and "missing" should mean the same thing to the engine; today they do not — `null` is present-but-typed-as-unknown, `missing` triggers `flag missing in extraction` in the engine's `evaluateCondition`. Either reject `null` in the validator (consistent with "omit it") or document that `null` is the explicit-unknown sentinel and update the engine's missing-flag handling to treat `null === missing`.

### S4 — low (polish)

**S4-1 — `prompt-hash.ts` hashes `rule.hash` strings rather than the rule content directly.** Functionally identical (rule.hash is itself a sha256 of canonicalJson), but a reader auditing the prompt-extraction binding has to chase one indirection to satisfy themselves the hash actually covers what the docstring claims. A one-line comment in `prompt-hash.ts:28` ("`r.hash` is the rule-level canonical-content hash from loader.ts; see types.ts LoadedRule") would close the gap.

**S4-2 — `hashSidecarPath` uses string replace, not path-aware swap.** `src/prompt-hash.ts:35` does `replace(/\.md$/, ".hash.txt")`. A target id containing `.md` in a stem segment (e.g. `prompts/foo.md.bak.md`) would still work, but a misnamed input like `prompts/notes.md.md` would produce `prompts/notes.md.hash.txt`, leaving the second `.md` intact. Edge case; harmless given the call site always passes `<id>.md`, but switching to `path.join(dirname, basename(p, '.md') + '.hash.txt')` makes the invariant explicit.

**S4-3 — `validate-cli` does not check that the sidecar's hash is well-formed.** `readFileSync(sidecar, 'utf8').trim()` is passed straight to `validateExtraction`. A garbled or zero-byte sidecar produces a `stale-extraction` error rather than a "your sidecar is corrupt" error. Loud-fail is acceptable; just note the case so a future user does not chase the wrong tail.

**S4-4 — `engine.ts:30-37` `deepEqual` still does not handle plain objects, and `FlagValue` still excludes them.** Carry-over from 06-review S4-3; same recommendation: throw an explicit "object flag values not supported" at the type boundary, or extend `FlagValue` once the OPA-style nested-fact case arrives. Low priority while extractions stay flat.

**S4-5 — `validate.test.ts` is 12 tests, 100% of the validator's surface, but no test for the `expectedPromptHash: ""` edge case** (empty-string hash). Likely impossible to produce in practice (sha256 always returns 64 hex), but the type permits it and the `=== options.expectedPromptHash` check would pass on `{ __prompt_hash: "" }` against `expectedPromptHash: ""`. Either reject empty strings explicitly or accept the existing trust on the producer.

## Integration check — does plan → paste → validate → report hang together?

Manual trace, no fixture run (the workflow involves a real LLM paste):

1. `npm run plan` writes `prompts/<id>.md` **and** `prompts/<id>.hash.txt`. Pass.
2. User pastes prompt into AI tool. Prompt embeds `__prompt_hash` in three places (`<!-- prompt-hash -->`, the rules section, the response template's first key). LLM-conformance odds are reasonable.
3. User saves JSON to `extractions/<id>.json`. The `__prompt_hash` field is the LLM's responsibility to copy; the design is correct and the forbidden-fields list explicitly excludes `__prompt_hash` from the "you shall not emit" list.
4. `npm run validate` reads sidecar, validates extraction, returns 0/1/2. Pass.
5. `npm run report` re-reads sidecar, re-validates (so validate is advisory, not mandatory — `report` is self-defending). Pass.

The seams are clean *except* the S2-2 sidecar-delete bypass and the S2-1 doc gap. The architecture is right.

## What this re-review does not cover

- The 06-review's S3-3 (stage-ordering DSL primitive) is unaddressed at HEAD. Out of scope for this pass; revisit when rules are calibrated.
- The 06-review's S3-7 (`flags` not included verbatim in `VerdictResult`) is unaddressed; still a doc-vs-artifact mismatch in `docs/audit-trail.md:96-105`.
- The 06-review's S4-1 (`ENGINE_VERSION` bumped without changelog) — still no `CHANGELOG.md`.

These are not new findings; they are simply not the focus of this pass.

## Recommendation

Two fixes are pre-merge: S2-1 (rewrite `docs/workflow.md`'s "What's not yet here" section and add a `## 2. Validate the extraction` section between paste and report) and S2-2 (refuse to operate when the prompt exists but the sidecar is missing; allow the no-sidecar path only when no prompt exists). S2-3, S3-1, S3-2, S3-4 are doc/UX fixes that should ride the same PR — they are all one-line edits. The S3 and S4 set is a one-afternoon polish pass that does not block.
