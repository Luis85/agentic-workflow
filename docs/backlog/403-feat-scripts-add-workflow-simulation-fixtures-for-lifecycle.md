---
number: 403
kind: issue
type: issue
type_locked: false
title: "feat(scripts): add workflow simulation fixtures for lifecycle and traceability failures"
aliases:
  - "feat(scripts): add workflow simulation fixtures for lifecycle and traceability failures"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/403
author: Luis85
labels:
  - area:scripts
  - P3
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T12:09:59Z
updated_at: 2026-05-09T12:09:59Z
closed_at: null
comments_count: 0
events_count: 0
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
  - P3
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/403

## Source
Split from [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (automation hardening close-out).

## Scope
Add fixture-driven simulation for common lifecycle and traceability failure modes so `check:*` scripts and `verify` can be exercised against known-bad inputs without running full workflow sessions.

## Acceptance Criteria
- [ ] At least 3 representative failure modes covered (e.g. missing REQ link, broken traceability chain, stale workflow-state stage).
- [ ] Fixtures used in focused tests (not integration runs).
- [ ] No new runtime dependency added.
