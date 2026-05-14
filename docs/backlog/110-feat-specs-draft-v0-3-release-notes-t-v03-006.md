---
number: 110
kind: pull-request
type: pull-request
type_locked: false
title: "feat(specs): draft v0.3 release notes (T-V03-006)"
aliases:
  - "feat(specs): draft v0.3 release notes (T-V03-006)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/110
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:11:08Z
updated_at: 2026-05-01T10:25:55Z
closed_at: 2026-05-01T10:25:53Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:25:53Z
merge_commit_sha: ef015d349d864fd2ea2d6dd5e34f36e289648055
base_ref: main
head_ref: feat/v03-release-notes
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 2
additions: 132
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/110

## Summary

Drafts `specs/version-0-3-plan/release-notes.md` covering everything v0.3 has shipped through this branch:

- **Examples:** T-V03-001 (cli-todo end-to-end, PR [[68-docs-complete-cli-todo-worked-example]]), T-V03-002 (reading guidance).
- **Validation hardening (T-V03-003):** skipped-stage docs ([[95-feat-scripts-require-skips-section-to-document-skipped]]), examples coverage ([[101-feat-scripts-require-examples-subdirs-to-ship-workflow]]), TEST → REQ/NFR coverage ([[107-feat-scripts-require-every-test-to-reference-a-req-or-nfr-t]]).
- **Characterization tests (T-V03-005):** spec-state lib + tests ([[93-test-scripts-add-spec-state-validator-regression-tests-t]]), traceability lib + tests + Codex P1 fix ([[94-test-scripts-add-traceability-validator-regression-tests-t]]).
- **Product page (T-V03-007):** password-reset → cli-todo swap ([[108-feat-sites-switch-product-page-example-to-cli-todo-t-v03-007]]).

The notes are written for readers / contributors, not engineers. They explain what changed, who is affected, what action is needed (mostly: nothing — the rules are stricter, so existing valid specs continue to pass), what known limitations remain, and how to verify the release locally.

The \`Validation baseline for v0.4\` section feeds T-V03-009 directly — it lists hard-fail checks suitable for CI promotion, the deferred advisory check (every REQ/NFR has at least one covering TEST), and known false-positive risks.

\`workflow-state.md\` bumped: \`release-notes.md\` pending → in-progress; \`last_updated\` → 2026-05-01; \`last_agent\` → release-manager; new hand-off note summarising shipped vs remaining.

## Trace

- Refs: \`specs/version-0-3-plan/tasks.md\` (T-V03-006), \`requirements.md\` (REQ-V03-005, REQ-V03-007), \`spec.md\` (SPEC-V03-005, SPEC-V03-006).
- T-V03-006 dep: T-V03-001 ✅, T-V03-003 ✅ (3 slices), T-V03-004 satisfied by existing checks + T-V03-003 slice 3.
- Does not flip the README §Roadmap row from "Planned" to "Done" — that lands in T-V03-008 (release readiness).
- Does not mark \`release-notes.md\` \`complete\` — also T-V03-008.

## Test plan

- [x] \`npm run verify\` green locally (release-notes.md frontmatter parses; workflow-state still valid; traceability still clean).
- [x] Manual reading pass: every PR / task / clarification cross-referenced in the notes resolves.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
