---
number: 283
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): ship Design Track integration bridge (ADR-0032)"
aliases:
  - "feat(design): ship Design Track integration bridge (ADR-0032)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/283
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T20:31:42Z
updated_at: 2026-05-03T20:38:08Z
closed_at: 2026-05-03T20:36:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:36:05Z
merge_commit_sha: 7a445f279497d581609665f5224115a6856afefa
base_ref: main
head_ref: feat/design-track-integration
review_count: 1
review_comments_count: 2
commit_count: 2
changed_files: 6
additions: 141
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/283

## Summary

- **Integration bridge**: `/spec:design` step 5.5 now scans `designs/*/design-handoff.md` for a `downstream` match against the current feature slug and passes the handoff to `ui-designer` as Part B canonical input. `ui-designer` writes only feature-level deltas — no rework of token/component/microcopy decisions already made in the Design Track.
- **sink.md**: adds the `designs/<slug>/` directory tree (brief, sketch, optional mock, handoff) — the canonical artifact location was previously undocumented.
- **design-track.md**: promoted from v0.1/Draft to v1.0/Stable — the track was fully shipped but still marked draft.
- **specorator.md**: removes the "future ADR" placeholder note; references ADR-0032.
- **ADR-0032**: codifies the scan-based discovery mechanism and the behavioural contract for Part B inheritance.

## Test plan

- [ ] Verify passes green locally (`npm run verify`) — confirmed before push.
- [ ] Read `/spec:design` step 5.5 and confirm the scan logic and warning text are unambiguous.
- [ ] Read `docs/sink.md` and confirm `designs/<slug>/` appears with correct artifact descriptions.
- [ ] Read `docs/design-track.md` and confirm v1.0/Stable header and ADR-0032 cross-reference.
- [ ] Read `docs/specorator.md` §4 Stage 4 pre-stage notes and confirm "future ADR" phrase is gone.
- [ ] Read ADR-0032 and confirm Option A rationale, behavioural contract, and Compliance section are consistent with the actual patches.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
