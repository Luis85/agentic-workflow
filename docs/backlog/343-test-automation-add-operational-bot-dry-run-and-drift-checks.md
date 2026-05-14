---
number: 343
kind: issue
type: issue
type_locked: false
title: "test/chore(automation): add operational bot dry-run and drift checks"
aliases:
  - "test/chore(automation): add operational bot dry-run and drift checks"
  - "test(automation): add operational bot dry-run and drift checks"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/343
author: Luis85
labels:
  - area:scripts
  - P2
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-07T20:45:27Z
updated_at: 2026-05-10T09:54:10Z
closed_at: 2026-05-10T09:54:10Z
comments_count: 0
events_count: 3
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
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/343

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-009.

## Problem

Operational bot prompts document fail-closed and dry-run behavior, but project reviews need regression evidence that standalone prompts, interactive skills, and actual bot behavior stay aligned.

## Scope

- Add or document dry-run fixtures for operational bots where feasible.
- Check drift between `agents/operational/*/PROMPT.md`, related README files, skills, and workflow docs.
- Keep tests offline-safe and deterministic.

## Acceptance Criteria

- [ ] At least one operational bot dry-run path has repeatable evidence.
- [ ] Drift checks cover prompt/README/workflow contract mismatches or a documented subset.
- [ ] Project review guidance references the evidence to collect.

Parent: [[293-project-review-2026-05-repository-health-risks-and]].
