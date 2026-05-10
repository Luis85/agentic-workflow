---
number: 331
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)"
aliases:
  - "chore(templates,docs): require perf-NFR baseline-capture task before impl (closes #325)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/331
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T19:01:55Z
updated_at: 2026-05-06T23:14:54Z
closed_at: 2026-05-06T23:14:53Z
comments_count: 3
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T23:14:53Z
merge_commit_sha: e714929ab3dab40374c52e6d1b230d7d28106ec8
base_ref: develop
head_ref: chore/issue-325-perf-baseline
review_count: 3
review_comments_count: 3
commit_count: 6
changed_files: 3
additions: 6
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/331

## Summary

Closes [[325-chore-templates-specorator-require-baseline-capture-task]]. When an NFR target is relative to "current performance" (≤ baseline + X%), the planner must sequence a baseline-capture task on the integration branch BEFORE implementation tasks. Codifies the rule across PRD/tasks templates and Stage 6/8 docs so the gap that produced R-VITEST-003 (adopt-vitest) doesn't recur.

- `templates/prd-template.md` — NFR section gains a "Baseline-relative targets" callout.
- `templates/tasks-template.md` — task-list intro gains a "Baseline-capture before implementation" callout.
- `docs/specorator.md` — §3.6 (Tasks) and §3.8 (Testing) each get a baseline-capture rule citing R-VITEST-003.

No new `baseline.md` template — `test-plan.md` is the canonical sink.

## Test plan

- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run check:links` — exit 0
- [x] `npm run verify` — exit 0

🤖 Generated with [Claude Code](https://claude.com/claude-code)
