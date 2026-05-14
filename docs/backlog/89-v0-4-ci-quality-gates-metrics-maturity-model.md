---
number: 89
kind: issue
type: issue
type_locked: false
title: v0.4 — CI quality gates, metrics, maturity model
aliases:
  - v0.4 — CI quality gates, metrics, maturity model
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/89
author: Luis85
labels:
  - enhancement
  - roadmap
  - roadmap:automation-hardening
milestone: v0.4
assignees: []
created_at: 2026-04-30T17:18:26Z
updated_at: 2026-05-05T18:50:04Z
closed_at: 2026-05-01T21:50:48Z
comments_count: 3
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - roadmap
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.4
---

Source: https://github.com/Luis85/agentic-workflow/issues/89

**v0.4 — CI quality gates, metrics, maturity model**

Stage: **release-tag PR open ([[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]])**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]]. Issue closes when the `v0.4.0` git tag is pushed.

## Spec artifacts

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)
- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)
- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] merges)*
- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in [[171-feat-v04-t-v04-retro-stage-11-retrospective]])*
- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] merges)*
- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*

## Tasks

- [x] **T-V04-001** — Confirm v0.3 validation baseline ([[137-feat-specs-record-t-v04-001-v0-3-baseline-confirmation]]; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)
- [x] **T-V04-002** — Define CI gate contract ([[138-feat-docs-record-t-v04-002-pr-ci-gate-contract]]; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)
- [x] **T-V04-003** — Implement PR CI quality gate ([[148-feat-v04-close-t-v04-003-pr-ci-quality-gate]]; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)
- [x] **T-V04-004** — Extend CI readiness checks ([[149-feat-v04-close-t-v04-004-ci-readiness-for-verify-yml]]; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)
- [x] **T-V04-005** — Add workflow metrics report ([[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]]; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)
- [x] **T-V04-006** — Test CI readiness and metrics behavior ([[166-feat-v04-close-t-v04-006-focused-tests-for-ci-readiness]]; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)
- [x] **T-V04-007** — Document metrics interpretation ([[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]]; `docs/quality-metrics.md` shipped + cross-links)
- [x] **T-V04-008** — Add maturity model documentation ([[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]]; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)
- [x] **T-V04-009** — Update public release documentation ([[163-feat-v04-add-t-v04-009-release-notes-md-starter]] starter draft + [[168-feat-v04-t-v04-010-product-page-v0-4-positioning]] substantive editing + [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)
- [x] **T-V04-010** — Review product page positioning ([[168-feat-v04-t-v04-010-product-page-v0-4-positioning]]; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)
- [x] **T-V04-011** — Verify v0.4 release readiness ([[169-feat-v04-t-v04-011-release-readiness-verification]]; verdict **go**; verification suite green end-to-end; three release-time conditions documented)
- [x] **T-V04-012** — Record v0.5 release-quality handoff ([[170-feat-v04-t-v04-012-v0-5-release-quality-handoff]]; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)
- [x] **T-V04-retro** — Stage 11 (Learning) retrospective ([[171-feat-v04-t-v04-retro-stage-11-retrospective]]; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)

## Recently merged

- [[137-feat-specs-record-t-v04-001-v0-3-baseline-confirmation]] — `feat/v04-ci-gate-baseline` (T-V04-001)
- [[138-feat-docs-record-t-v04-002-pr-ci-gate-contract]] — `feat/v04-ci-gate-contract` (T-V04-002)
- [[148-feat-v04-close-t-v04-003-pr-ci-quality-gate]] — `feat/v04-impl-pr-ci-gate` (T-V04-003)
- [[149-feat-v04-close-t-v04-004-ci-readiness-for-verify-yml]] — `feat/v04-impl-doctor-verify-yml` (T-V04-004)
- [[152-docs-v04-close-t-v04-005-007-008-in-workflow-state]] — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)
- [[153-feat-scripts-add-npm-test-alias-for-test-scripts]] — `feat/retro-test-alias` (inherited retro: `npm test` alias)
- [[154-docs-templates-add-meta-feature-guidance-to-skips]] — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)
- [[155-docs-templates-add-may-slice-annotation-to-tasks-template]] — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` "may slice" labelling)
- [[163-feat-v04-add-t-v04-009-release-notes-md-starter]] — `feat/v04-t009-release-notes` (T-V04-009 starter draft)
- [[165-feat-v04-t-v04-009-substantive-pickup-of-release-notes]] / [[166-feat-v04-close-t-v04-006-focused-tests-for-ci-readiness]] — T-V04-006 tests
- [[168-feat-v04-t-v04-010-product-page-v0-4-positioning]] — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)
- [[169-feat-v04-t-v04-011-release-readiness-verification]] — `feat/v04-t011-release-readiness` (T-V04-011)
- [[170-feat-v04-t-v04-012-v0-5-release-quality-handoff]] — `feat/v04-t012-v05-handoff` (T-V04-012)
- [[171-feat-v04-t-v04-retro-stage-11-retrospective]] — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)

## Open

- [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).

*[[164-feat-v04-add-t-v04-009-release-notes-md-starter]] was an accidental duplicate of [[163-feat-v04-add-t-v04-009-release-notes-md-starter]] closed without merging.*

## Clarifications

- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.
- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.

## Inherited v0.3 retrospective actions

- [x] **Add `test` alias to `package.json`** ([[153-feat-scripts-add-npm-test-alias-for-test-scripts]] merged).
- [x] **Meta-feature §Skips template guidance** ([[154-docs-templates-add-meta-feature-guidance-to-skips]] merged).
- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via [[137-feat-specs-record-t-v04-001-v0-3-baseline-confirmation]] / [[138-feat-docs-record-t-v04-002-pr-ci-gate-contract]] / [[148-feat-v04-close-t-v04-003-pr-ci-quality-gate]] / [[149-feat-v04-close-t-v04-004-ci-readiness-for-verify-yml]]. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] merges).
- [ ] **Decide deferred CLAR-V03-002 advisory check** — "every `REQ-*`/`NFR-*` has at least one covering `TEST-*`". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.
- [x] **`tasks.md` "may slice" labelling guidance** ([[155-docs-templates-add-may-slice-annotation-to-tasks-template]] merged).

## v0.4 retrospective actions (filed in RETRO-V04-001)

| Owner | Action | Due |
|---|---|---|
| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |
| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |
| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]]** |
| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |
| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |

## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] branch)

- `npm ci` exit 0
- `npm test` exit 0 (165/165 pass)
- `npm run verify` exit 0 (`verify: ok` in 17.1s on [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] branch)
- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**
- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**
- `npm run doctor` exit 0

## Done when

- [x] All T-V04-* tasks substantively complete
- [x] Remaining inherited retro actions complete or explicitly deferred
- [x] `/spec:retro` filed ([[171-feat-v04-t-v04-retro-stage-11-retrospective]] merged)
- [x] Release-tag PR open ([[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]])
- [ ] [[172-feat-v04-t-v04-009-final-close-stage-10-release-tag-prep]] merged with green CI
- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)

Blocks [[92-v1-0-release-readiness-checklist]]. Depends on [[88-v0-3-worked-end-to-end-examples-artifact-validation]] (closed 2026-05-01).
