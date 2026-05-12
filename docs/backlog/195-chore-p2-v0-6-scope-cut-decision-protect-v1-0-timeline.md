---
number: 195
kind: issue
type: issue
type_locked: false
title: "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline"
aliases:
  - "chore(P2): v0.6 scope-cut decision — protect v1.0 timeline"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/195
author: Luis85
labels:
  - enhancement
  - roadmap
  - P2
  - roadmap:productization-v06
milestone: null
assignees: []
created_at: 2026-05-02T11:41:20Z
updated_at: 2026-05-05T18:49:58Z
closed_at: 2026-05-02T20:19:28Z
comments_count: 1
events_count: 6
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
  - P2
  - roadmap:productization-v06
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/195

**Severity:** P2 — protect v1.0 timeline.

## Problem

v0.6 ([[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]) carries 14 tasks across 7 parallel Wave-1 PRs ([[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]]–[[181-chore-v06-pr-g-iso-9001-2026-watch-item-t-v06-013]]), plus 2 Wave-2 PRs (PR-H public positioning, PR-I release readiness). PR [[235-docs-resolve-clar-decision-slate]] resolved the three blocking CLAR items, but each remaining Wave-1 PR still needs an explicit ship/slip/defer verdict before the scope-cut issue is complete.

Scope:

- T-V06-001/002 — steering profile (✅ done, PR [[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]])
- T-V06-003/004 — golden-path proof
- T-V06-005/006/007 — cross-tool adapter inventory + first adapters + drift checks
- T-V06-008/009 — opt-in hook packs
- T-V06-010 — agentic security review path
- T-V06-011 — adoption profiles
- T-V06-013 — ISO 9001:2026 watch
- T-V06-012/014 — public positioning + release readiness

Multiple tasks each individually expand the surface area pre-v1.0. v1.0 ([[92-v1-0-release-readiness-checklist]]) lists v0.6 as a hard prerequisite.

## Decisions already recorded

- `CLAR-V06-001`: v0.6 does **not** implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation.
- `CLAR-V06-002`: agentic security is a QA/reviewer extension, not a new optional track; see ADR-0026.
- `CLAR-V06-003`: start with maintainer-run golden-path evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable.

## Remaining decision needed

Resolved by [[238-docs-v06-record-scope-cut-verdicts]] and reflected in [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]:

- [[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]] PR-B golden-path proof — ships in v0.6 with the CLAR-V06-003 maintainer-run evidence constraint.
- [[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]] PR-C cross-tool adapters — ships in v0.6 as the thin first-class set from CLAR-V06-001; fuller native adapters/generation deferred beyond v0.6.
- [[178-feat-v06-pr-d-hook-packs-t-v06-008-t-v06-009]] PR-D hook packs — slips to v0.7 as optional automation hardening.
- [[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]] PR-E agentic security review path — ships in v0.6 as a QA/reviewer extension only.
- [[180-feat-v06-pr-f-adoption-profiles-t-v06-011]] PR-F adoption profiles — ships in v0.6 as lightweight routing to existing surfaces.
- [[181-chore-v06-pr-g-iso-9001-2026-watch-item-t-v06-013]] PR-G ISO 9001:2026 watch — ships in v0.6 as a watch item and follow-up trigger only.

## Recommended scope-cut candidates (for human decision)

- Cross-tool adapters (PR-C / T-V06-005..007): narrow to the thin v0.6 set recorded above; fuller native adapters/generation can slip.
- Hook packs (PR-D / T-V06-008/009): opt-in mechanism; could ride v0.7 automation hardening.
- Agentic security path (PR-E / T-V06-010): in-scope only as QA/reviewer extension, not a new track.

## Acceptance

- [x] Decision recorded in `specs/version-0-6-plan/workflow-state.md` hand-off notes.
- [x] Each Wave-1 PR has explicit "ships in v0.6 / slips to v0.7 / deferred" verdict.
- [x] CLAR-V06-001..003 resolved.
- [x] v0.6 issue ([[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]) Wave 1 table reflects scope-cut decisions.

## Pointers

- Issue [#91]([[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]) — v0.6 tracker
- PR [[235-docs-resolve-clar-decision-slate]] — clarification slate closure
- PR [[238-docs-v06-record-scope-cut-verdicts]] — scope-cut verdict record
- [`specs/version-0-6-plan/`](https://github.com/Luis85/agentic-workflow/tree/main/specs/version-0-6-plan)
- Issue [#92]([[92-v1-0-release-readiness-checklist]]) — v1.0 readiness
