---
number: 354
kind: pull-request
type: pull-request
type_locked: false
title: "docs(adr): sweep proposed decision statuses"
aliases:
  - "docs(adr): sweep proposed decision statuses"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/354
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:59:01Z
updated_at: 2026-05-08T09:11:18Z
closed_at: 2026-05-08T09:11:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:11:16Z
merge_commit_sha: ec2234d9bce615e9800e95fcb042cbcc02832464
base_ref: develop
head_ref: docs/issue-340-adr-status-sweep
review_count: 2
review_comments_count: 2
commit_count: 4
changed_files: 4
additions: 19
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/354

## Summary

- Promotes implemented ADRs to accepted: ADR-0013 Obsidian UI layer, ADR-0022 issue-breakdown track, and ADR-0035 issue-draft track.
- Corrects ADR-0026's note now that issue-breakdown is accepted.
- Adds an ADR index disposition table for the intentionally still-proposed ADRs: ADR-0014, ADR-0025, and ADR-0030.
- Files follow-up [[353-test-adr-warn-on-stale-proposed-adrs]] for a possible stale-proposed ADR warning/check.

## Verification

- `npm ci`
- `npm run check:adr-index`
- `npm run check:frontmatter`
- `npm run check:links`
- `npm run verify:changed`

## Linked issue

Closes [[340-docs-governance-sweep-proposed-adr-statuses]]

## Known limitations

- This PR does not accept ADR-0014, ADR-0025, or ADR-0030 because their acceptance conditions are not met.
- Automation for stale proposed ADR warnings is deferred to [[353-test-adr-warn-on-stale-proposed-adrs]].
