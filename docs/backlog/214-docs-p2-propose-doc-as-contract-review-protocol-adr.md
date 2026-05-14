---
number: 214
kind: issue
type: issue
type_locked: false
title: "docs(P2): propose doc-as-contract review protocol ADR"
aliases:
  - "docs(P2): propose doc-as-contract review protocol ADR"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/214
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T13:59:58Z
updated_at: 2026-05-02T15:01:37Z
closed_at: 2026-05-02T15:01:36Z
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
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/214

**Severity:** P2 — review protocol gap for source-backed documents.

## Source

`specs/version-0-4-plan/retrospective.md` found repeated review defects in doc-as-contract artifacts because reviewers were not required to read the referenced source exports before checking the prose contract.

## Proposed action

- Draft an ADR for a doc-as-contract review protocol.
- Update the reviewer agent or `spec:review` workflow only after the ADR is accepted.
- Protocol should require reading referenced source exports before reviewing documents that describe scripts, generated data, or source contracts.

## Acceptance

- [x] ADR proposed with rationale and consequences. Completed by PR [[226-docs-propose-doc-as-contract-review-adr]] (`docs/adr/0025-adopt-doc-as-contract-review-protocol.md`).
- [x] Reviewer workflow change is scoped by the accepted ADR. ADR-0025 states reviewer-agent and `/spec:review` updates happen only after acceptance.
- [x] v0.4 retrospective action links to this issue. See `specs/version-0-4-plan/retrospective.md`.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
