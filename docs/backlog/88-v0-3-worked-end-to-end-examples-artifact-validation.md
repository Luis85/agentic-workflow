---
number: 88
kind: issue
type: issue
type_locked: false
title: v0.3 — Worked end-to-end examples + artifact validation
aliases:
  - v0.3 — Worked end-to-end examples + artifact validation
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/88
author: Luis85
labels:
  - enhancement
  - roadmap
  - roadmap:golden-path-proof
milestone: v0.3
assignees: []
created_at: 2026-04-30T17:18:16Z
updated_at: 2026-05-05T18:50:02Z
closed_at: 2026-05-01T17:21:13Z
comments_count: 1
events_count: 8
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
  - roadmap:golden-path-proof
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.3
---

Source: https://github.com/Luis85/agentic-workflow/issues/88

**v0.3 — Worked end-to-end examples + artifact validation**

Stage: **complete**. `specs/version-0-3-plan/workflow-state.md` → `current_stage: retrospective`, `status: done` (2026-05-01). All T-V03 tasks shipped; retrospective filed; `release-notes.md` finalized.

## Spec artifacts

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/requirements.md)
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/design.md)
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/spec.md)
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/tasks.md)
- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/release-notes.md)
- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/retrospective.md)
- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-3-plan/workflow-state.md)

Stage 7–9 artifacts are intentionally `skipped` — v0.3 is a meta-feature where each sub-task shipped as its own PR with its own implementation, tests, review, and trace evidence. See `workflow-state.md` §Skips.

## Tasks (final)

- [x] **T-V03-001** — Complete the CLI todo worked example ([#68]([[68-docs-complete-cli-todo-worked-example]]))
- [x] **T-V03-002** — Add example reading guidance ([`examples/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/examples/README.md))
- [x] **T-V03-003** — Harden artifact state validation
  - [x] Slice 1 — skipped artifacts must be documented under `## Skips` ([#95]([[95-feat-scripts-require-skips-section-to-document-skipped]]))
  - [x] Slice 2 — every direct child folder of `examples/` must contain `workflow-state.md` ([#101]([[101-feat-scripts-require-examples-subdirs-to-ship-workflow]]))
  - [x] Slice 3 — every `TEST-*` references back to a `REQ-*`/`NFR-*` ([#107]([[107-feat-scripts-require-every-test-to-reference-a-req-or-nfr-t]]); also fixed 14 pre-existing trace gaps in `examples/cli-todo/spec.md`)
- [x] **T-V03-004** — Harden traceability validation (folded into T-V03-003 slice 3 + characterization tests in [#94]([[94-test-scripts-add-traceability-validator-regression-tests-t]]))
- [x] **T-V03-005** — Add validator regression tests
  - [x] T-V03-005a — `scripts/lib/spec-state.ts` extracted with 20 characterization tests ([#93]([[93-test-scripts-add-spec-state-validator-regression-tests-t]]))
  - [x] T-V03-005b — `scripts/lib/traceability.ts` extracted with 18 characterization tests, plus Codex P1 fix threading errors through `collectDocumentDefinition` ([#94]([[94-test-scripts-add-traceability-validator-regression-tests-t]]))
- [x] **T-V03-006** — Update release documentation (`release-notes.md` finalized; PR [[112-feat-specs-verify-v0-3-release-readiness-t-v03-008-t-v03-009]])
- [x] **T-V03-007** — Review product page positioning ([`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) now references `examples/cli-todo/`; PR [#108]([[108-feat-sites-switch-product-page-example-to-cli-todo-t-v03-007]]))
- [x] **T-V03-008** — Verify v0.3 release readiness — `npm run check:links`, `check:specs`, `check:traceability`, `test:scripts` (131 tests), and `npm run verify` all green on `origin/main` at `ef015d3`
- [x] **T-V03-009** — Record v0.4 validation handoff — captured in-place in `release-notes.md` §Validation baseline for v0.4

## Clarifications

- [x] **CLAR-V03-001** — Confirm `examples/cli-todo` is the v0.3 example. Resolved: yes, retained.
- [x] **CLAR-V03-002** — Hard-fail vs. advisory checks for v0.3 verify. Resolved: skipped-artifact docs, `examples/<feature>/workflow-state.md` presence, and TEST → REQ/NFR coverage are hard-fail; REQ/NFR → TEST coverage is deferred to v0.4.

## Done when

- [x] All T-V03-* tasks complete
- [x] CLAR-V03-002 resolved
- [x] `/spec:retro` filed (RETRO-V03-001 with 5 v0.4-cycle actions)
- [x] `workflow-state.md` → `current_stage: retrospective`, `status: done`
- [x] README §Roadmap row v0.3 → "Done" (links to `release-notes.md`)
- [ ] v0.3.0 git tag — deferred; the full release workflow lands in v0.5

Blocks [[92-v1-0-release-readiness-checklist]].
