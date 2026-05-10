---
number: 103
kind: pull-request
type: pull-request
type_locked: false
title: "docs(examples): align cli traceability metrics"
aliases:
  - "docs(examples): align cli traceability metrics"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/103
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:30:46Z
updated_at: 2026-05-01T09:45:02Z
closed_at: 2026-05-01T09:45:01Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:45:01Z
merge_commit_sha: a4677e2bf964a714c82d85863db80151ceb6df8d
base_ref: main
head_ref: docs/cli-traceability-polish
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 29
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/103

## Summary
- add a `SPEC-CLI-010` non-functional acceptance contract for the CLI worked example
- point NFR rows at concrete `SPEC-CLI-*` links where the spec contains the contract
- make the RTM coverage summary match quality metrics: 20/20 spec links, 20/20 task links, 17/20 canonical test links, 95% stage-aware traceability

## Verification
- `npm run check:traceability`
- `npm run quality:metrics -- --feature cli-todo --json`
- `npm run check:links`
- `npm run verify`

## Notes
- NFR-CLI-005, NFR-CLI-006, and NFR-CLI-007 intentionally remain review/release artifact checks rather than automated `TEST-*` evidence.
