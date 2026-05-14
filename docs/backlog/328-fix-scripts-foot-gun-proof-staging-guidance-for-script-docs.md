---
number: 328
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)"
aliases:
  - "fix(scripts): foot-gun-proof staging guidance for script-docs (closes #322)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/328
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:53:27Z
updated_at: 2026-05-06T19:57:17Z
closed_at: 2026-05-06T19:57:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T19:57:16Z
merge_commit_sha: a491cfbc7c49081f0a9970c1ec03a7c51cda1551
base_ref: develop
head_ref: fix/issue-322-fix-script-docs
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 4
additions: 27
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/328

## Summary

Closes [[322-fix-fix-script-docs-atomic-staging-or-prominent-doc-note]]. Adds explicit folder-level staging guidance to both `fix:script-docs` (success path) and `check:script-docs` (failure path) so contributors don't half-stage regenerated docs.

- After `fix:script-docs` runs successfully: prints regenerated paths + `Staging hint: git add docs/scripts/` with a one-line rationale.
- When `check:script-docs` detects drift: stderr leads with the same hint before the per-file error list.
- `scripts/README.md` documents the convention under Script Documentation.
- `docs/scripts/README.md` regenerated in this PR (dogfooding the rule).

## Test plan

- [x] `npm run typecheck:scripts` — exit 0
- [x] `npm run test:scripts` — 29 files / 317 tests passing
- [x] `npm run check:script-docs` — exit 0
- [x] `npm run verify` — exit 0
- [x] Manual: induced drift → check fail message includes new staging hint

## Notes

- No new `npm run stage:script-docs` helper (per issue scope).
- No tests added — change is stdout-only strings; verify gate exercises both paths.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
