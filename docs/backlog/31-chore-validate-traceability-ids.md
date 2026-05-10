---
number: 31
kind: pull-request
type: pull-request
type_locked: false
title: "chore: validate traceability ids"
aliases:
  - "chore: validate traceability ids"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/31
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T18:08:19Z
updated_at: 2026-04-28T18:12:39Z
closed_at: 2026-04-28T18:12:37Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:12:37Z
merge_commit_sha: a235be722b78a9daba5a4e88e3664843acf4fd08
base_ref: main
head_ref: chore/traceability-check
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 250
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/31

## Summary

- Add `npm run check:traceability` for lifecycle artifacts under `specs/` and `examples/`.
- Validate document/frontmatter feature identity, traceability ID area consistency, duplicate item definitions, and local `Satisfies` / `Depends on` / `Requirement` references.
- Keep the check stage-aware by validating artifacts that already exist without requiring future tasks, tests, or RTM rows before the workflow reaches those stages.
- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.

## Verification

- `npm run check:traceability`
- `npm run verify`
- `git diff --check`

## Notes

- This is not a full RTM generator. It establishes the mechanical ID/reference guardrails needed before generation is added.
- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.
