---
number: 407
kind: issue
type: issue
type_locked: false
title: "chore(specs): backfill or formally retire the v0.7 release-line spec folder"
aliases:
  - "chore(specs): backfill or formally retire the v0.7 release-line spec folder"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/407
author: Luis85
labels:
  - P3
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-09T12:10:21Z
updated_at: 2026-05-09T19:11:36Z
closed_at: 2026-05-09T19:11:36Z
comments_count: 0
events_count: 0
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
  - P3
  - area:docs
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/407

## Source
Split from [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (automation hardening close-out).

## Scope
v0.7 automation hardening work landed direct (PRs [[104-feat-add-v0-7-automation-hardening-checks]], [[113-feat-scripts-scaffold-automation-registry-discovery]], token-budget chunk 10) without a `specs/version-0-7-plan/` folder. Decide: backfill a lean spec stub (idea + workflow-state with stage=retro) or formally note retirement in the release line tracker.

## Acceptance Criteria
- [ ] Decision recorded: stub created OR explicit note added to [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] close comment explaining why no spec folder is warranted.
- [ ] If stub created: workflow-state reflects shipped status.
