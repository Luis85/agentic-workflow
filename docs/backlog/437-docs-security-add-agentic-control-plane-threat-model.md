---
number: 437
kind: pull-request
type: pull-request
type_locked: false
title: "docs(security): add agentic control-plane threat model"
aliases:
  - "docs(security): add agentic control-plane threat model"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/437
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T20:14:16Z
updated_at: 2026-05-09T20:21:31Z
closed_at: 2026-05-09T20:21:29Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T20:21:28Z
merge_commit_sha: 52a547cd8193d33142066d97a79c5f32196d015e
base_ref: develop
head_ref: docs/issue-342-control-plane-threat-model
review_count: null
review_comments_count: null
commit_count: null
changed_files: 3
additions: 251
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/437

## Summary

- Adds `docs/agentic-control-plane-threat-model.md` with named trust boundaries, six threat surfaces, risk × mitigation map, six actionable gaps (GAP-TM-001 through GAP-TM-006), and a regression-check table for reviewers.
- Updates `docs/rbac.md` Part 3 to reference the new dedicated doc rather than embed a sparse summary there.
- Adds the new file to `docs/sink.md` layout and ownership table.

Closes [[342-docs-security-add-agentic-control-plane-threat-model]].

## Test plan

- [x] `check:workflow` passes (automation registry, agents, specs, traceability all ok)
- [x] `check:frontmatter` passes on the new doc
- [x] `check:links` passes (no broken internal links introduced)
- [x] All verify failures are pre-existing test timeouts unrelated to docs changes (confirmed same failures on `develop` without these changes)

🤖 Generated with [Claude Code](https://claude.ai/claude-code)
