---
number: 67
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add evidence collector"
aliases:
  - "feat(roadmap): add evidence collector"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/67
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:17:01Z
updated_at: 2026-04-28T22:43:56Z
closed_at: 2026-04-28T22:43:54Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:43:54Z
merge_commit_sha: 496f46c9b306b6a4da3d82ca14d4e9d94bdce087
base_ref: main
head_ref: feat/roadmap-evidence
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 16
additions: 568
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/67

## Summary
- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.
- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.
- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run verify`

## Notes
- The tool is read-only.
- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.
