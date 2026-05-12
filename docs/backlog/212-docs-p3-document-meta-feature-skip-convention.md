---
number: 212
kind: issue
type: issue
type_locked: false
title: "docs(P3): document meta-feature skip convention"
aliases:
  - "docs(P3): document meta-feature skip convention"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/212
author: Luis85
labels:
  - documentation
  - enhancement
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T13:59:40Z
updated_at: 2026-05-02T15:01:39Z
closed_at: 2026-05-02T15:01:39Z
comments_count: 1
events_count: 4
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
  - enhancement
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/212

**Severity:** P3 — repeated meta-feature workaround.

## Source

Both v0.3 and v0.4 retros carried the same action: plan-level meta-features sometimes ship as many sub-PRs, so Stage 7-9 canonical artifacts may be legitimately skipped when each sub-task carries its own implementation, test, review, and trace evidence.

## Proposed action

- Add `§Notes-on-meta-features` to `templates/workflow-state-template.md`.
- Update `docs/specorator.md` with the same convention.
- Require a `## Skips` rationale and per-PR trace evidence when Stage 7-9 artifacts are skipped.

## Acceptance

- [x] Workflow-state template includes the meta-feature guidance. Completed by PR [[228-docs-document-meta-feature-skip-convention]].
- [x] Specorator workflow docs describe the convention.
- [x] v0.3 and v0.4 retrospective actions link to this issue. See `specs/version-0-3-plan/retrospective.md` and `specs/version-0-4-plan/retrospective.md`.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
