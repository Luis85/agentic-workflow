---
number: 217
kind: issue
type: issue
type_locked: false
title: "docs(P3): add may-slice guidance to task planning"
aliases:
  - "docs(P3): add may-slice guidance to task planning"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/217
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T14:00:19Z
updated_at: 2026-05-02T14:37:10Z
closed_at: 2026-05-02T14:37:10Z
comments_count: 0
events_count: 3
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
  - documentation
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/217

**Severity:** P3 — task planning template does not flag likely PR slicing early enough.

## Source

`specs/version-0-3-plan/retrospective.md` notes that several tasks were planned as single-line tasks but shipped as multiple independent PR slices. The mismatch surfaced in PR descriptions and release notes instead of the task list.

## Proposed action

- Update task-template guidance so tasks touching multiple independent code paths or artifacts may be marked `may slice` during planning.
- Define the expected handoff behavior when a single task becomes multiple PRs.

## Acceptance

- [ ] Task template guidance describes the `may slice` marker or equivalent convention.
- [ ] Guidance states how PR planners preserve traceability for task slices.
- [ ] v0.3 retrospective action links to this issue.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
