---
number: 218
kind: pull-request
type: pull-request
type_locked: false
title: "docs(retro): link carry-forward actions"
aliases:
  - "docs(retro): link carry-forward actions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/218
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:02:23Z
updated_at: 2026-05-02T14:18:58Z
closed_at: 2026-05-02T14:18:56Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:18:56Z
merge_commit_sha: 94d973a3408be8ee513eb0be5b98582dcd25af50
base_ref: main
head_ref: docs/retro-action-issues
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 3
additions: 21
deletions: 20
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/218

## Summary

- Files missing v0.3/v0.4 retrospective carry-forward trackers as GitHub issues.
- Links each retrospective action to its issue, PR, or roadmap tracker.
- Updates the retrospective template so future carry-forward actions require a tracker link.

## Verification

- `npm run verify:changed`
- `npm run verify` (after `npm ci` in the fresh worktree)

## Linked Issues

- Addresses [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]]
- Created follow-up trackers [[211-chore-p3-add-npm-test-alias-for-script-tests]], [[212-docs-p3-document-meta-feature-skip-convention]], [[213-docs-p3-warn-on-implementation-log-task-heading-pattern]], [[214-docs-p2-propose-doc-as-contract-review-protocol-adr]], [[215-docs-p3-codify-cross-version-handoff-convention]], [[216-chore-p2-investigate-release-tag-pending-stage-10-state]], [[217-docs-p3-add-may-slice-guidance-to-task-planning]]
- References already-covered trackers [[89-v0-4-ci-quality-gates-metrics-maturity-model]], [[189-bug-p2-npm-run-quality-metrics-feature-slug-silently-no-ops]], [[199-chore-p3-doctor-stale-worktrees-worktree-prune-suggested]]

## Known limitations

- This PR records trackers; it does not implement the newly filed follow-up issues.
