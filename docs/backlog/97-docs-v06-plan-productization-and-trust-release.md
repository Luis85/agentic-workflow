---
number: 97
kind: pull-request
type: pull-request
type_locked: false
title: "docs(v06): plan productization and trust release"
aliases:
  - "docs(v06): plan productization and trust release"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/97
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:16:23Z
updated_at: 2026-05-01T09:23:03Z
closed_at: 2026-05-01T09:23:01Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:23:01Z
merge_commit_sha: e9f347e7a1bff1567762011f54cbd11fa80a97e6
base_ref: main
head_ref: docs/v0-6-productization-spec
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 665
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/97

## Summary

- Adds the v0.6 lifecycle planning artifacts through Stage 6 under `specs/version-0-6-plan/`.
- Frames v0.6 as the productization and trust release: steering profile, golden-path proof, cross-tool adapters, opt-in hooks, agentic security review, adoption profiles, evidence-first public positioning, and ISO 9001:2026 watch item.
- Adds the v0.6 row to the README roadmap.

## Linked issue

- Updates [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] from placeholder scope to concrete v0.6 planning scope.

## Verification

- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:frontmatter`
- `npm run check:links`
- `npm run quality:metrics -- --feature version-0-6-plan`
- `npm run verify`

## Notes

- `npm run verify` initially failed in the fresh worktree because `typedoc` was not installed there; `npm ci` fixed the worktree dependencies and the full verify gate then passed.
- v0.6 remains an active implementation-stage plan with three open clarifications recorded in `workflow-state.md`.
