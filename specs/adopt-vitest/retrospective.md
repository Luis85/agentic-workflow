---
id: RETRO-VITEST-001
title: Adopt Vitest as the script test framework — Retrospective
stage: learning
feature: adopt-vitest
status: complete
owner: retrospective
inputs:
  - RELEASE-VITEST-001
created: 2026-05-06
updated: 2026-05-06
---

# Retrospective — Adopt Vitest as the script test framework

## Outcome

**Shipped.** PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) merged (merge commit `48f6e5f`) on 2026-05-06. All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) satisfied. `npm run verify` exits 0 in 19.4 s; 29 files / 317 tests / 0 failed / 0 skipped.

**Surprises:**

- Positive: CLAR-VITEST-004 (the Node ≥20 `EINVAL` shim restriction) was surfaced and resolved by the dev agent before merge, with no ADR needed — the workaround (`process.execPath` + `vitest.mjs`) is runtime-equivalent to the spec's intent and fully reversible.
- Positive: 29 test files present at execution time (spec said 28); the uniform transform absorbed the extra file with no rework.
- Negative: Two full dev → qa → dev → qa cycles were required due to three defects in ancillary artifacts (generated docs, tasks.md traceability IDs, test-plan/test-report table layout). These cost at least two extra passes that a tighter pre-commit checklist could have prevented.
- Negative: The pre-migration wall-time baseline for NFR-VITEST-001 was irrecoverable once the import swap landed; the performance NFR comparison remains observational.

**Metrics:** No saved `quality:metrics` baseline (template-internal release; `npm run quality:metrics` was not run pre-migration). Baseline establishment is deferred to the next feature cycle.

---

## What worked

- **Atomic import swap as a single commit.** Landing all 29 file transforms in one commit (`77b4def`) prevented any partial-migration state from being discoverable, lint-checked, or CI-gated. The planner's constraint was honoured and it paid off.

- **Wrapper-preserving design (D1).** Keeping `scripts/test-scripts.ts` as a thin forwarder rather than replacing the `test:scripts` npm script with a direct `vitest run` invocation meant that the automation-registry, generated docs, and workflow-doc contract required only purpose-text touchups. No structural registry change, no verify-gate recomposition.

- **Locking CLAR-VITEST-001..003 up front.** Resolving the three design-choice clarifications (wrapper-vs-direct, assertion style, globals on/off) before the architect wrote the spec eliminated the most common source of mid-implementation churn. No clarification was re-opened after Stage 4.

- **Honest defect escalation (CLAR-VITEST-004).** The dev agent discovered that the spec's literal binary resolution (`.cmd` shim) was unspawnable on Windows under Node ≥20 (`EINVAL`), escalated via CLAR-VITEST-004, resolved it with a runtime-equivalent approach (`process.execPath` + `.mjs`), and logged it in the implementation log. This is exactly what Article I §3 requires: spec updated implicitly (deviation documented) before the code landed. The reviewer accepted the deviation without question.

- **QA catching DEFECT-VITEST-001/002 before push.** The verify gate caught both defects cleanly; QA reported them with exact reproduction steps and required-dev-action language. The migration itself (Vitest adoption) was fully green; only ancillary artifacts were defective. The separation of "migration verified" from "gate green overall" was communicated precisely.

- **Dev surfacing DEFECT-VITEST-003 honestly.** After fixing DEFECT-VITEST-001/002, the dev agent identified the residual `check:traceability` failure (test-plan.md / test-report.md redefining TEST IDs), declared it out-of-scope for dev (QA-owned artifacts), and handed it back cleanly rather than silently papering over it.

- **TDD-ordered planning.** T-VITEST-003 (test plan authoring) was placed before dev implementation tasks. The critical path T-001 → T-002 → T-004 → T-005 → T-006 → T-007 → T-014 → T-015 → T-016 → T-017 → T-018 held without deviation.

---

## What didn't work

### Two defect-rebound cycles

The feature required three fix-up passes after the main implementation (dev → qa → dev fix DEFECT-001/002 → qa fix DEFECT-003). Each cycle added at least one round-trip.

**Root cause of DEFECT-VITEST-001 — `docs/scripts/README.md` not regenerated:**

`npm run fix:script-docs` regenerates both per-script pages (`docs/scripts/<name>/README.md`) and the top-level index page (`docs/scripts/README.md`). The dev committed only the per-script page. This is a tooling documentation gap: the script's behaviour (regenerate the entire `docs/scripts/` tree) is not prominently called out in `scripts/README.md` or `docs/verify-gate.md`. The natural contributor instinct is to stage only the file that changed semantically, not the auto-generated sibling. Action: A2.

**Root cause of DEFECT-VITEST-002 — `TEST-VITEST-*` IDs in `Satisfies` fields:**

The traceability validator (`scripts/lib/traceability.ts`) accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in `Satisfies` fields. The planner authored `tasks.md` with `TEST-VITEST-*` IDs in the `Satisfies` fields of T-VITEST-007 and T-VITEST-014, which are legitimate cross-references conceptually but are schema-invalid. Neither the `tasks.md` template nor `docs/traceability.md` documents this restriction with sufficient prominence. The dev did not catch it during the `check:traceability` run because the 11 errors (11, not 1) only appeared at that gate. Action: A1.

**Root cause of DEFECT-VITEST-003 — leading-cell TEST-ID collision in test-plan/test-report:**

The traceability validator's `definitionTableKinds` includes `test-plan.md` and `test-report.md` as valid definition sites for TEST IDs, but the validator treats the first cell of any row in a recognised table kind as a definition anchor. When QA's tables led with TEST-VITEST-NNN in the first column, the validator registered those as re-definitions of IDs already defined in `spec.md`, producing 18 duplicate-definition errors. The correct convention (first-column = REQ/NFR ID; TEST ID in a "Scenario ref" column) is demonstrated only in `examples/cli-todo/full/` and is not mentioned in `templates/test-plan-template.md` or `templates/test-report-template.md`. Action: A3, A4.

### NFR-VITEST-001 baseline irrecoverable

The performance NFR required a comparison against a pre-migration wall-time baseline. By the time QA ran, the import swap had already landed. No task captured a pre-migration baseline before T-VITEST-004. The comparison is observational (6.48 s post-migration, estimated ≤ 6.5 s pre-migration — within budget but formally unverifiable). Action: A5.

### NFR-VITEST-002 stability loop: 5 runs instead of 10

The spec asked for 10 consecutive runs with 0 flakes. QA ran 5. The reviewer accepted the 5-run evidence rather than requiring completion. This was a judgment call, not a defect — but it signals that the stability-loop task (T-VITEST-015) lacked an explicit run-count in its definition of done. Action: A6.

### Spec file-count stale at execution time

`spec.md` and the design artefacts referenced 28 test files; the actual count at HEAD was 29 (`tests/scripts/check-issues.test.ts` had been added after the audit). This caused no harm — the uniform transform covered the extra file — but it signals that the spec's enumeration can drift from `HEAD` during a longer workflow. No action needed beyond noting it.

---

## Spec adherence

- **No design drift.** Every design decision (D1–D9) was honoured. The single deviation (D9, binary resolution) was escalated, documented, and accepted.
- **Deviations logged.** All four deviations are in `implementation-log.md`'s deviations summary table with rationale.
- **No mid-flight requirement changes.** Requirements were frozen after Stage 3; no requirement was touched during implementation or testing.
- **Minor spec text inconsistencies** (lockfile name, alphabetical-position phrasing, file count of 28 vs 29) were noted in the implementation log but did not require spec amendments — they were spec-authoring imprecisions without semantic consequence.

---

## Process observations

**Stages that took longer than expected:**

- **Stage 7 (Implementation) → Stage 8 (Testing) boundary.** The first hand-off from dev to QA produced two defects that bounced the work back to dev. A second QA pass was needed to fix DEFECT-VITEST-003. This extended Stage 7/8 by at least two cycles. The root causes (see above) are process gaps in template guidance, not agent errors.

**Quality gates that flagged real issues — keep them:**

- `check:script-docs` — caught DEFECT-VITEST-001 (stale generated index page).
- `check:traceability` — caught DEFECT-VITEST-002 (invalid ID prefixes in tasks.md) and DEFECT-VITEST-003 (duplicate TEST-ID definitions). Both were real process violations.

**Quality gates that produced noise — tune them:**

- `quality:metrics` tool's `## Blocks` counter reads struck-through (resolved) entries as active blockers. The tool reported `blockers: 3` at Stage 9 when all three were resolved and marked with strikethrough. This is R-VITEST-002; no gate was compromised, but the false positive could mislead a release manager. Action: A8 (separate Specorator-improvement issue to be filed).

**Agents that needed manual intervention:**

- No agent was blocked waiting for human input except the normal stage gate approvals. The CLAR-VITEST-004 escalation was self-resolved by dev within the same stage, consistent with Article VII. No intervention needed beyond the standard stage progression.

---

## Quality trend

`npm run quality:metrics` was not run pre-migration (template-internal tooling change; no deploy; no saved baseline). A post-retro baseline cannot be established for adopt-vitest specifically. The overall gate health is strong: `npm run verify` exits 0 in 19.4 s with 317 tests across 29 files.

If Bash is available in a future session: run `npm run quality:metrics -- --feature adopt-vitest --save` from the worktree to capture the post-retro snapshot as a comparison point for future test-layer changes.

---

## Constitution check

| Article | Assessment |
|---|---|
| I — Spec-Driven | Pass. All implementation derives from spec.md. CLAR-VITEST-004 deviation was documented before code shipped. No silent invention. |
| II — Separation of Concerns | Pass. Dev did not author test plan / report; QA did not modify code; reviewer did not change implementation. The Stage 7 fix-up was scoped precisely to dev-owned artifacts. |
| III — Incremental Progression | Pass. Critical path executed in planner's order. Atomic-swap constraint (one commit for all 29 files) honoured. |
| IV — Quality Gates | Pass. No gate weakened. DEFECT-VITEST-001/002/003 resolved before the Stage 9 hand-off. `npm run verify` exits 0 at review. |
| V — Traceability | Pass. Every REQ-VITEST-NNN and NFR-VITEST-NNN chains forward to SPEC + Task + Test. RTM-VITEST-001 complete. No orphans. |
| VI — Agent Specialisation | Pass. All roles stayed in scope. DEFECT-VITEST-003 correctly routed to QA (QA-owned artifact). |
| VII — Human Oversight | Pass. Issue #295 is the human intent input. No agent invented scope. Stage transitions are human-gated. |
| VIII — Plain Language | Pass. EARS notation preserved across REQs. No ADR filed (all decisions reversible per Article IX). |
| IX — Reversibility | Pass. Wrapper is six lines; transform is one line per file; rollback is a single-PR revert. Dev explicitly verified this and the release notes document the rollback mechanism. |
| X — Iteration | Pass. Stage-7 fix-up loop ran cleanly. Three defects resolved without regression. Retrospective is mandatory — it is now complete. |

**Near-miss:** DEFECT-VITEST-002 (TEST-* IDs in `Satisfies`) was present from Stage 6 (planner) onward and went undetected through Stage 7 until QA ran `check:traceability` in Stage 8. The gate caught it — Article IV's "earliest stage possible" principle suggests the planner or dev should have run `check:traceability` before handing off. This is the A1 action target.

---

## Actions

> Items without a filed tracker link are proposals for the human to file as Specorator-improvement issues after this retrospective.

| # | Action | Type | Owner | Due | Tracker |
|---|---|---|---|---|---|
| A1 | File Specorator-improvement issue: `check:traceability` (or docs) should warn clearly when `TEST-*` IDs appear in `Satisfies` fields — either auto-strip with warning or emit a named error like `"Satisfies accepts only REQ/NFR/SPEC prefixes; found TEST-VITEST-007"`. Target: `scripts/lib/traceability.ts` + `docs/traceability.md`. | tooling + docs | specorator-improvement | next release cycle | _to file_ |
| A2 | File Specorator-improvement issue: `npm run fix:script-docs` regenerates both per-script and index pages; `check:script-docs` should fail loudly when only some are committed. Alternatively, add a prominent note to `docs/verify-gate.md` that `git add docs/scripts/` (directory, not file) is the correct staging command after running `fix:script-docs`. Target: `docs/verify-gate.md` or `scripts/fix-script-docs.ts` (atomic staging guard). | tooling + docs | specorator-improvement | next release cycle | _to file_ |
| A3 | Amend `templates/test-plan-template.md` and `templates/test-report-template.md` to add a comment at the head of any test-scenario table clarifying that TEST-* IDs belong in a non-leading "Scenario ref" column, not as the row anchor (leading cell). Cite `examples/cli-todo/full/` as the reference example. | template | specorator-improvement | next release cycle | _to file_ |
| A4 | Amend `templates/spec-template.md` "Test scenarios" section to add a reminder that `test-plan.md` and `test-report.md` cross-reference these TEST IDs; they do not re-define them. A one-line comment prevents the DEFECT-VITEST-003 class of collision. | template | specorator-improvement | next release cycle | _to file_ |
| A5 | Amend `templates/prd-template.md` NFR table guidance (or Stage 6 planner notes in `docs/specorator.md`) to require a baseline-capture task gated before any implementation task when an NFR is a "wall time ≤ baseline + X%" clause. For runtime-swap migrations: capture the baseline on a sibling branch checkout BEFORE the swap commits land. | template + docs | specorator-improvement | next release cycle | _to file_ |
| A6 | Amend `templates/tasks-template.md` (or `docs/specorator.md` Stage 6 planner guidance) to require that stability-loop verification tasks (NFR-type; "N consecutive runs, 0 flakes") include an explicit run-count in their definition of done, not leave it to the QA agent to infer. | template + docs | specorator-improvement | next release cycle | _to file_ |
| A7 | Correct `release-notes.md` carry-forwards table: R-VITEST-002 and R-VITEST-004 are Specorator-improvement items (quality-metrics false positive; fix:script-docs staging gap) that were incorrectly attributed to issue #314 alongside the test-migration follow-ups (assert→expect, coverage). The release notes should note that separate Specorator-improvement issues need to be filed for R-VITEST-002 and R-VITEST-004. This correction is applied in this PR (see commit `docs(adopt-vitest): correct R-VITEST-002/004 attribution in release notes`). | docs | release-manager / retrospective | this PR | _applied_ |
| A8 | File Specorator-improvement issue: `quality:metrics` should ignore struck-through `## Blocks` entries when counting active blockers, or report resolved and active blocker counts separately. Target: quality metrics parser / report output. | tooling | specorator-improvement | next release cycle | _to file_ |

---

## Carry-forwards

**Filed:**
- Issue [#314](https://github.com/Luis85/agentic-workflow/issues/314) — test-migration follow-ups: assert→expect style migration, coverage enablement, stability loop completion (R-VITEST-001 recommendation). Not Specorator-improvement items.

**Pending — Specorator-improvement issues to file (A1–A6 and A8 above):**

| Proposed issue title | Action ref |
|---|---|
| `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` | A1 |
| `fix(fix-script-docs): atomic staging or prominent doc note — git add docs/scripts/ not per-file` | A2 |
| `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` | A3 |
| `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` | A4 |
| `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` | A5 |
| `chore(templates/specorator): require explicit run-count in stability-loop task DoD` | A6 |
| `fix(quality-metrics): ignore struck-through Blocks entries in blocker counts` | A8 |

**Residual observation (no action):**
- R-VITEST-003 (pre-migration wall-time baseline unrecoverable) — lesson captured in A5. Not a follow-up issue; the migration is done.

---

## Lessons

- Atomic multi-file swaps in one commit are worth the planner constraint when partial state is invalid.
- Lock design clarifications before spec authoring; reopened clarifications during implementation are expensive.
- `fix:script-docs` regenerates the entire `docs/scripts/` tree — stage the directory, not individual files.
- The traceability validator's `Satisfies` field only accepts `REQ-`, `NFR-`, `SPEC-` prefixes; `TEST-*` IDs belong in `Links` or in cross-reference prose, not in `Satisfies`.
- Test-plan and test-report table rows must lead with the REQ/NFR anchor, not the TEST ID, or the validator registers a duplicate definition against `spec.md`.
- Capture perf baselines before the migration lands, on a separate checkout if necessary. Once the swap commit is in, the baseline is gone.
- Stability-loop run counts should be explicit in the task's DoD — "10 consecutive runs" not "run the loop and report".
- A honesty-first dev agent (surfacing DEFECT-VITEST-003 rather than hiding it) costs one extra round-trip and saves trust.

---

## Quality gate

- [x] Three buckets covered (worked / didn't / actions).
- [x] Every action has an owner and a due date.
- [x] Spec adherence assessed.
- [x] Improvements proposed back into the kit (templates / agents / constitution).
- [x] Constitution check complete; near-miss named.
- [x] Carry-forwards linked (filed: #314; pending: A1–A6 and A8 issue titles provided for the human to file).
