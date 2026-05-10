---
number: 216
kind: issue
type: issue
type_locked: false
title: "chore(P2): investigate release-tag-pending Stage 10 state"
aliases:
  - "chore(P2): investigate release-tag-pending Stage 10 state"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/216
author: Luis85
labels:
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T14:00:11Z
updated_at: 2026-05-02T15:43:58Z
closed_at: 2026-05-02T15:43:58Z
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
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/216

**Severity:** P2 — release workflow state ambiguity.

## Source

`specs/version-0-4-plan/retrospective.md` notes that Stage 10 cannot clearly represent "release-readiness complete, release tag pending" without leaving the stage generically in progress.

## Proposed action

- Investigate a Stage 10 `release-tag pending` sub-state or a `release_tag_cut: false` workflow-state field.
- Raise an ADR if the chosen option changes workflow schema.
- Include migration or compatibility notes for existing specs.

## Acceptance

- [ ] Proposed representation documented.
- [ ] ADR opened if schema changes are required.
- [ ] v0.4 retrospective action links to this issue.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
