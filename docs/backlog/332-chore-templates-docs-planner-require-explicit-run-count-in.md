---
number: 332
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)"
aliases:
  - "chore(templates,docs,planner): require explicit run-count in stability-loop task DoD (closes #326)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/332
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T19:05:06Z
updated_at: 2026-05-06T23:11:09Z
closed_at: 2026-05-06T23:11:07Z
comments_count: 0
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T23:11:07Z
merge_commit_sha: 26aa9640a427a0ccda85837aaa772b4937f0c96a
base_ref: develop
head_ref: chore/issue-326-stability-loop
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 3
additions: 16
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/332

## Summary

Closes [[326-chore-templates-specorator-require-explicit-run-count-in]]. When an NFR specifies "0 flakes across N consecutive runs" (or similar countable stability target), the corresponding task must encode N verbatim in both title and DoD. Without this, the loop gets cut short — R-VITEST-001 (adopt-vitest) only captured 5/10 runs before stage handoff.

- `templates/tasks-template.md` — worked stability-loop task example (title + DoD shape, escalation rule for unspecified N).
- `docs/specorator.md` — Stage 6 stability-loop rule, links to the template example.
- `.claude/agents/planner.md` — one-line addendum under Quality bar reminding planner to preserve N.

3 files, 16 lines added, no reorderings.

## Test plan

- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run check:links` — exit 0
- [x] `npm run verify` — exit 0 (19.0s, 317/317 tests)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
