---
number: 215
kind: issue
type: issue
type_locked: false
title: "docs(P3): codify cross-version handoff convention"
aliases:
  - "docs(P3): codify cross-version handoff convention"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/215
author: Luis85
labels:
  - documentation
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T14:00:05Z
updated_at: 2026-05-02T15:01:38Z
closed_at: 2026-05-02T15:01:38Z
comments_count: 1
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

Source: https://github.com/Luis85/agentic-workflow/issues/215

**Severity:** P3 — cross-version handoff convention exists by precedent but is not documented.

## Source

`specs/version-0-4-plan/retrospective.md` records the convention that a release-quality signal consumed by the next cycle belongs in the consuming cycle's specs folder, cross-linked from the producing cycle's release notes.

## Proposed action

- Document the convention in `docs/specorator.md` or a focused `docs/cross-version-handoff.md`.
- Include location, naming, and cross-linking rules.
- Reference the v0.4-to-v0.5 handoff as the precedent.

## Acceptance

- [x] Cross-version handoff convention is documented. Completed by PR [[227-docs-codify-cross-version-handoff-convention]] in `docs/cross-version-handoff.md` and `docs/specorator.md`.
- [x] Example links point at the v0.4/v0.5 handoff precedent.
- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
