---
number: 405
kind: issue
type: issue
type_locked: false
title: "feat(scripts): expand safe auto-fix commands for mechanical/generated surfaces"
aliases:
  - "feat(scripts): expand safe auto-fix commands for mechanical/generated surfaces"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/405
author: Luis85
labels:
  - area:scripts
  - P3
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T12:10:18Z
updated_at: 2026-05-09T12:10:18Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/405

## Source
Split from [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (automation hardening close-out).

## Scope
Identify additional mechanical/generated surfaces suitable for `fix:*` auto-commands (beyond script-docs and registry inventory blocks already shipped). Do not add fixers for judgment-required surfaces.

## Acceptance Criteria
- [ ] Candidate surfaces listed and evaluated.
- [ ] At least one new `fix:*` command added for a confirmed mechanical surface.
- [ ] Auto-fix is idempotent and tested.
