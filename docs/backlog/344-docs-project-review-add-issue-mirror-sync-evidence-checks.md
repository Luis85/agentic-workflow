---
number: 344
kind: issue
type: issue
type_locked: false
title: "v0.6.2 — docs(project-review): add issue mirror sync evidence checks"
aliases:
  - "v0.6.2 — docs(project-review): add issue mirror sync evidence checks"
  - "docs(project-review): add issue mirror sync evidence checks"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/344
author: Luis85
labels:
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:28Z
updated_at: 2026-05-08T17:31:15Z
closed_at: 2026-05-08T17:31:15Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/344

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-010.

## Problem

The local `issues/` mirror is intentionally advisory and offline-safe, but broad project reviews should record whether issue sync and drift checks were run so traceability risk is explicit.

## Scope

- Update project-review guidance to include `sync:issues -- --dry-run --json` where appropriate and `check:issues` evidence.
- Preserve the decision that network-dependent issue checks do not belong in universal `npm run verify`.
- Clarify how stale or missing issue mirror data should be reported.

## Acceptance Criteria

- [ ] Project-review workflow names issue sync/drift evidence commands.
- [ ] The guidance distinguishes advisory review evidence from required local verify gates.
- [ ] Known limitations of the local issue mirror are documented.

Parent: [[293-project-review-2026-05-repository-health-risks-and]]. Related: ADR-0031 if applicable.
