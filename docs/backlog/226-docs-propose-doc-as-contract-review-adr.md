---
number: 226
kind: pull-request
type: pull-request
type_locked: false
title: "docs: propose doc-as-contract review ADR"
aliases:
  - "docs: propose doc-as-contract review ADR"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/226
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:46:27Z
updated_at: 2026-05-02T14:58:50Z
closed_at: 2026-05-02T14:58:48Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:58:48Z
merge_commit_sha: 1733ab0084ab60413e8a69f5cc0ca136b07b1180
base_ref: main
head_ref: docs/doc-contract-review-adr
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 133
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/226

## Summary

- Adds ADR-0025 as a proposed doc-as-contract review protocol for source-backed documentation.
- Defines the trigger, required source evidence, and fail-closed behavior for reviewing docs that describe scripts, generated data, diagnostic codes, workflow schemas, or CI semantics.
- Updates the generated ADR index.

## Verification

- `npm run check:content`
- `npm run verify`

## Links

- Addresses [[214-docs-p2-propose-doc-as-contract-review-protocol-adr]]

## Notes

This PR intentionally does not edit `.claude/agents/reviewer.md` or `.claude/commands/spec/review.md`; those workflow changes are scoped to happen only after ADR-0025 is accepted.
