---
number: 213
kind: issue
type: issue
type_locked: false
title: "docs(P3): warn on implementation-log task heading pattern"
aliases:
  - "docs(P3): warn on implementation-log task heading pattern"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/213
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T13:59:48Z
updated_at: 2026-05-02T14:36:39Z
closed_at: 2026-05-02T14:36:39Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/213

**Severity:** P3 — contributor guidance gap in traceability validation.

## Source

`specs/version-0-4-plan/retrospective.md` notes that `validateIdAreas` correctly flags top-level `### T-AREA-NNN` headings inside implementation logs, but contributors do not get guidance before hitting the validator.

## Proposed action

- Add guidance to `templates/implementation-log-template.md` warning against `### T-AREA-NNN` headings at column 0 inside implementation-log subsections.
- Recommend `#### Task: T-AREA-NNN` or another non-definition heading form.

## Acceptance

- [ ] Implementation-log template includes the heading-pattern warning.
- [ ] The warning explains why the pattern trips duplicate-definition or area-validation checks.
- [ ] The v0.4 retrospective action links to this issue.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
