---
number: 58
kind: pull-request
type: pull-request
type_locked: false
title: Plan v0.5 release workflow
aliases:
  - Plan v0.5 release workflow
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/58
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:40:50Z
updated_at: 2026-04-28T21:53:07Z
closed_at: 2026-04-28T21:53:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:53:05Z
merge_commit_sha: 17e6bf1b861f03631810d33c70131c546fdbdd3d
base_ref: main
head_ref: plan/v0-5
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 8
additions: 564
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/58

## Summary
- Add a canonical v0.5 planning spec under `specs/version-0-5-plan/` through Stage 6 tasks.
- Scope v0.5 around release branching strategy, GitHub Releases, GitHub Packages, package contract, and release operator workflow.
- Link the README roadmap v0.5 row to the new task plan.

## Verification
- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:links`
- `npm run verify`

## Notes
- This is a planning PR only. Implementation remains pending in `workflow-state.md`.
- Open clarifications remain on Shape A vs Shape B, first GitHub Package type/name/scope/visibility/contents, and whether the first publish should be draft/pre-release only.
- Research cites current GitHub docs for Releases, generated release notes, and publishing packages from GitHub Actions.
