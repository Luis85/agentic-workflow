---
number: 404
kind: issue
type: issue
type_locked: false
title: "feat(scripts): standardize JSON diagnostics schema for agent and CI consumption"
aliases:
  - "feat(scripts): standardize JSON diagnostics schema for agent and CI consumption"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/404
author: Luis85
labels:
  - area:scripts
  - P2
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T12:10:17Z
updated_at: 2026-05-09T12:10:17Z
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
  - P2
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/404

## Source
Split from [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (automation hardening close-out).

## Scope
Audit existing diagnostic codes across `check-*.ts` scripts and establish one canonical JSON output schema. Enables agents and CI to consume check results without string parsing.

## Acceptance Criteria
- [ ] Existing diagnostic codes audited and catalogued.
- [ ] One canonical JSON schema defined (or confirmed already consistent).
- [ ] At least one check emits conformant JSON output.
- [ ] Schema documented in `docs/` or inline in the registry.
