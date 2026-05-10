---
number: 428
kind: pull-request
type: pull-request
type_locked: false
title: "fix(quality): use specorator CLI in /quality:status command"
aliases:
  - "fix(quality): use specorator CLI in /quality:status command"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/428
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T18:35:09Z
updated_at: 2026-05-09T18:48:16Z
closed_at: 2026-05-09T18:48:14Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T18:48:14Z
merge_commit_sha: 7c017c774d41a6936f0f68561f0493096b2d2b43
base_ref: develop
head_ref: worktree-fix+issue-414-quality-status-cmd
review_count: null
review_comments_count: null
commit_count: null
changed_files: 2
additions: 2
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/428

## Summary

- Replace `npm run quality:metrics -- $ARGUMENTS` with `specorator quality:metrics $ARGUMENTS` in both `/quality:status` command files
- The `npm run` form fails in `specorator init` projects (no `package.json`); installed users must use the global CLI

## Files changed

| File | Change |
|---|---|
| `.claude/commands/quality/status.md` | `npm run quality:metrics -- $ARGUMENTS` → `specorator quality:metrics $ARGUMENTS` |
| `claude-plugin/specorator/commands/quality/status.md` | same |

Note: `tools/automation-registry.yml` keeps `npm run quality:metrics` — it documents the contributor context where `npm run` is valid.

## Test plan

- [ ] In a folder with no `package.json`, run `/specorator:init` then `/quality:status` — should invoke `specorator quality:metrics` without `npm error Missing script`
- [ ] Verify `claude-plugin/` file matches after `npm run build:claude-plugin`

Closes [[414-bug-quality-status-skill-invokes-npm-run-quality-metrics]]
