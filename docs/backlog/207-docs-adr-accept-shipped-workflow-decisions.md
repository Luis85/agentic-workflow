---
number: 207
kind: pull-request
type: pull-request
type_locked: false
title: "docs(adr): accept shipped workflow decisions"
aliases:
  - "docs(adr): accept shipped workflow decisions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/207
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:16:48Z
updated_at: 2026-05-02T13:35:54Z
closed_at: 2026-05-02T13:35:52Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:35:52Z
merge_commit_sha: 912657ebfa8cc86d8af2cc94b094cc2e25117c53
base_ref: main
head_ref: docs/adr-status-triage
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 9
additions: 24
deletions: 24
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/207

## Summary

- Mark shipped ADRs 0010, 0011, 0012, 0015, 0016, 0017, 0018, and 0019 as accepted.
- Regenerate the ADR index so the status table matches the files.
- Leave ADR-0013 and ADR-0014 proposed because [[190-chore-p2-triage-10-adrs-in-proposed-status-flip-shipped]] identifies them as speculative and needing explicit product decisions.

Partially closes [[190-chore-p2-triage-10-adrs-in-proposed-status-flip-shipped]]; remaining decision items are ADR-0013 and ADR-0014.

## Verification

- `npm run check:adr-index`
- `npm run verify`

## Known limitations

- This PR intentionally does not decide the Obsidian UI layer or log-sharding ADRs. Those need a human direction: defer, close, accept, or supersede.
