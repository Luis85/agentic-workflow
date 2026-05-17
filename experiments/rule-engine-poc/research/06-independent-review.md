---
title: Independent Review — Rule Engine POC
folder: experiments/rule-engine-poc/research
description: Stage-9-style independent review of the rule engine POC at HEAD of branch claude/rule-engine-poc-gO5yq, covering engine, loader, types, HTML reporter, docs, and scope alignment.
entry_point: false
---

# 06 — Independent Review

Scope: engine + loader + types + HTML reporter + docs as of HEAD of `claude/rule-engine-poc-gO5yq` (PR #525). Constitution and `docs/quality-framework.md` applied, scaled to "sandbox POC, not a tracked /spec:start feature." Codex's three prior rounds (verdict allow-list, non-array `when` groups, empty `when` groups, `exists` AND-chain, no-operator conditions, `exists: false` + value ops) are treated as resolved and not re-flagged.

## Verdict — **pass-with-findings**

The POC delivers what its docs promise: a pure, synchronous, content-hashed evaluator with a replayable audit trail and a sensible, narrow DSL. The reproducibility property is real, not aspirational. Findings below are mostly S3/S4 — none break the demo or the North Star contract, but several would mislead a reader who relied on the docs as a spec, and a few would bite the moment the POC met real LLM-extracted flags.

## Findings

### S2 — high (would mislead a reader treating docs as spec)

**S2-1 — `not` rule with a missing flag fires "by accident."** The engine inverts the inner condition result. A missing flag yields `matched: false`, so `not` flips it to `true` and the rule contributes. Confirmed by probe: `when.not: [{flag: x, eq: true}]` on `{}` returns `needs-attention`. `docs/dsl-reference.md` says "missing flags are not silent — surface with reason `flag missing in extraction`" but here the rule fires and the missing-flag reason is hidden by the inversion at `engine.ts:122`. Either document this asymmetry or require `not` clauses to gate on `exists: true` first. (Mirror of the "schema miss laundering" risk in `research/05-risks-critique.md` §2 bullet 1, made concrete inside Decide.)

**S2-2 — `gt`/`lt` against a non-number silently report `matched=false` with no reason.** Probe: `gt: 7` on `x: "8"` yields `observed: "8"`, `matched: false`, no `reason` field. The author has no signal that the flag was the wrong type vs. legitimately below threshold. Symmetrical with the missing-flag case, which does set a reason. Add `reason: "value not numeric"` (and an analogous reason for `regex` on a non-string flag, where the probe also shows a silent miss).

### S3 — medium (documentation drift / DSL gaps)

**S3-1 — `description` is not the only field excluded from the rule hash; `stage` and `tags` are too.** `loader.ts:39-44` hashes `{id, priority, when, then}`. `docs/architecture.md:81` and `docs/dsl-reference.md:30` say only "`description` and `tags`" are excluded. Verified by probe: two rules differing only in `stage` and `tags` produce identical hashes. Either include `stage` in the hash (it is semantically informational but a stage edit changes behaviour expectations) or extend the docs to enumerate the full exclude list `{description, stage, tags, sourceFile, sourceIndex}` so auditors know what an unchanged hash actually guarantees.

**S3-2 — Duplicate rule ids are accepted silently.** Confirmed by probe: two rules with `id: same` load, both appear in `evaluations`, and only the lexical id-asc tiebreak holds the order. `research/04-technical-design.md:248` explicitly calls "Duplicate rule ids: hard error at load" a design requirement; the implementation does not enforce it. The whole `(ruleId, ruleHash)` pair becomes ambiguous in audit diffing.

**S3-3 — DSL operator gap surfaced by the example rules.** `quality-gates.yaml` repeatedly encodes "applies once we've reached requirements stage" by listing every later stage in an `in:` array (e.g. `req-ears-mandatory`, `impl-lint-clean`, `spec-items-trace-to-requirements`). This is a workaround for a missing **stage-ordering** primitive. Without it, every new stage forces edits across N rules and the rules become a brittle copy-paste cluster. Either add a `gte` (over an ordered enum) operator or document a `current_stage_index` companion flag pattern in `extending.md`.

**S3-4 — `in: []` matches nothing but loads without complaint.** Probe: `in: []` produces a rule that can never fire — the same "vacuously false" pitfall the loader already rejects for `when.any: []`. Reject empty `in` arrays at load time for consistency.

**S3-5 — Empty `actions: []` is the only DoD escape hatch but is undocumented.** The two `impl-ready` and `idea-ready` rules contribute `verdict: ready-to-progress` with non-empty actions; a hypothetical rule with `actions: []` would still contribute to the tally but add nothing to the sorted action list. The semantics are fine but not stated. `docs/dsl-reference.md` should clarify that `actions` may be empty.

**S3-6 — `weight` documentation reality-check.** Both `architecture.md` and `dsl-reference.md` say "weight only informs action prioritisation within a tier." But the rendered audit trail and HTML report show `weightedTally` as a sum per tier, and actions are sorted **alphabetically** (`engine.ts:177`), not by contributing-rule weight. So weight currently affects *nothing observable* except the tally display. Either implement weight-based action ordering or note explicitly that weight is presently inert and reserved.

**S3-7 — Audit-trail completeness vs. EU-AI-Act mapping.** `docs/audit-trail.md:96-105` claims `flagsHash` covers "Decision envelope (input + output)." Strictly true for the hash, but the JSON `--json` output does **not** include the raw `flags` object, only `flagsHash` — making the replay procedure require both the result and the original fixture file. For sandbox POC fine, but the doc claim is stronger than the artifact. Suggest: include `flags` verbatim in `VerdictResult` (under `inputs.flags`) or soften the doc claim.

### S4 — low (polish / future-proofing)

**S4-1 — `ENGINE_VERSION` bumped from `"0.1.0"` (docs) to `"0.2.0"` (code) without changelog.** `docs/extending.md:104-113` requires a bump on shape changes and lists scenarios; the bump itself is recorded only as a string. Add a one-line `ENGINE_VERSION_HISTORY` array or a `CHANGELOG.md` so the auditor's "engine behaviour change" diagnosis in `audit-trail.md:81` is actionable.

**S4-2 — HTML report timestamp is in the body, not a footnote.** `cli.ts:55` injects `new Date().toISOString()`; `html-report.ts:273` renders it. The docs acknowledge this as the one source of variability ("modulo the HTML report's timestamp footer"). Consider making the timestamp opt-in (`--no-timestamp`) so HTML reports can themselves be byte-diffable for cache-key use.

**S4-3 — `deepEqual` in `engine.ts:30-37` is array-or-strict-equal only; objects are out of scope.** `FlagValue` excludes plain objects, so the current limitation is consistent with the type — but a future flag of shape `{count: 3, type: "x"}` would silently fall through to `===`. Add a `typeof value === "object" && !Array.isArray(value)` guard that throws "object flag values not supported" so the contract is enforced where it is used, not only at the type boundary.

**S4-4 — `condition.in` accepts a list but the type permits arrays-of-arrays.** `Condition.in?: FlagValue[]` and `FlagValue` includes `string[]`, so `in: [["a","b"], ["c","d"]]` is type-legal but never useful (deep-equal against an entire array). Minor — but a runtime check `Array.isArray(observed) && depth check` would prevent silent miscompare.

**S4-5 — Tests cover ~95% of documented surface but skip three things:** (1) the priority-tie + id-asc ordering that `research/04` lists as edge case #2; (2) the action-dedup-across-rules invariant (covered for alphabetical sort, not for "same action from two rules"); (3) the `not` + missing-flag behaviour (S2-1). Adding these as fixtures is cheaper than as unit tests and doubles as audit-trail regression cases per `docs/extending.md:88-92`.

## Constitution alignment

Article II (separation of concerns) and Article V (traceability) are honoured beautifully — the engine is the canonical example of a pure function with a fully self-describing return value, and the hash trio (`engineVersion`, `rulesetHash`, `flagsHash`) is exactly the "every artifact links to its inputs" pattern. Article IV (quality gates) is the area where the POC's own test/doc gaps matter most: claims in docs that aren't tested (S2-1, S2-2, S3-1) are themselves a small instance of "decision evaporation."

## Scope check — what *not* to do (keep POC standalone)

- **Do not** wire this into `/spec:review`, `/quality:status`, or any conductor skill. The promised follow-on workflow (plan + report commands, sidecar flag schema) belongs inside `experiments/rule-engine-poc/` until RAT-1/2/3 from `research/05` have run.
- **Do not** add `npm run quality:metrics` integration or import anything from the parent repo's `scripts/` — that would couple the experiment to a production surface.
- **Do not** promote the example `quality-gates.yaml` to a normative DoD source. It is a demo encoding, not a governance artifact; promoting it would create two competing sources of truth with `docs/quality-framework.md`.
- **Do not** swap in `json-rules-engine` yet (per `research/01` recommendation) — the in-house engine is small enough that the S2/S3 findings are cheaper to fix here than to re-discover behind a library adapter.

## Concrete hardening (POC-internal only)

1. Fix S2-1 and S2-2 — both are ~5 LOC in `engine.ts` and a fixture each. These are the only findings that could mislead a real run.
2. Promote S3-2 (duplicate-id rejection) to a loader hard error; one line in `loader.ts` plus a test.
3. Doc-only sweep for S3-1, S3-5, S3-6, S3-7 — bring `docs/` and the code into the same state without changing semantics.
4. Add a `CHANGELOG.md` next to `package.json` capturing the `0.1.0 → 0.2.0` bump and the rationale (S4-1). Future bumps then have a place to land.
5. Add the three missing-coverage fixtures from S4-5 — they are zero-cost regression assets.

None of this touches the parent repo. All of it lands inside `experiments/rule-engine-poc/` and is reversible by deleting the experiment folder.
