---
number: 122
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): add local self-check review"
aliases:
  - "feat(scripts): add local self-check review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/122
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:24:33Z
updated_at: 2026-05-01T11:32:23Z
closed_at: 2026-05-01T11:32:21Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:32:21Z
merge_commit_sha: 2900fd0141f845747f467c0644bd9e9a6b5d5d91
base_ref: main
head_ref: feat/self-check
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 19
additions: 715
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/122

## Summary

- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.
- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.
- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.

## Verification

- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:automation-registry`
- `npm run check:agents`
- `npm run self-check -- --json`
- `npm run self-check -- --feature quality-metrics-reporting --json`
- `npm run verify:changed`
- `npm run verify`

## Notes

`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: "warn"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.

This is the next automation-hardening chunk focused on the requested long-term self-check workflow.
