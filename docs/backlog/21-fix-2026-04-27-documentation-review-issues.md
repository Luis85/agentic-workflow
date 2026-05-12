---
number: 21
kind: pull-request
type: pull-request
type_locked: false
title: Fix 2026-04-27 documentation review issues
aliases:
  - Fix 2026-04-27 documentation review issues
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/21
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T22:09:51Z
updated_at: 2026-04-27T22:19:48Z
closed_at: 2026-04-27T22:19:46Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T22:19:46Z
merge_commit_sha: 8066af1a3cc68d7169eb3c3b088a25a86582a726
base_ref: main
head_ref: fix/doc-review-issues
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 17
additions: 52
deletions: 32
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/21

## Summary
- Fix broken static Markdown links and convert placeholder example paths to code spans
- Preserve destination-relative template links where generated artifacts need different relative paths
- Align ADR references, project initiation deliverable count, and Specorator v0.2 status text
- Update daily review issue frontmatter contract and mark the six local issue records resolved

## Verification
- Changed static-file local Markdown links resolve
- Generated `discovery/<slug>/frame.md` method link resolves from its generated location
- ADR label/path consistency scan: no mismatches found

Refs docs/issues/2026-04-27-001 through 006.
