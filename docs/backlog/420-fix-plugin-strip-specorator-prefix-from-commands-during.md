---
number: 420
kind: pull-request
type: pull-request
type_locked: false
title: "fix(plugin): strip specorator/ prefix from commands during plugin build"
aliases:
  - "fix(plugin): strip specorator/ prefix from commands during plugin build"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/420
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T16:47:17Z
updated_at: 2026-05-09T17:25:18Z
closed_at: 2026-05-09T17:25:16Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T17:25:16Z
merge_commit_sha: f77f6a18fb6031816dab063e23d818a9c052cde3
base_ref: develop
head_ref: worktree-fix+plugin-double-namespace-417
review_count: null
review_comments_count: null
commit_count: null
changed_files: 7
additions: 39
deletions: 20
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/420

## Summary

- `build-claude-plugin.ts` was copying `.claude/commands/specorator/` as-is, so the plugin's namespace prefix turned `specorator/init.md` into `/specorator:specorator:init`
- Added `commandsRemapRel` function that strips the leading `specorator/` path segment at build time only (in-repo layout unchanged)
- Applied the same remapping in `mapSourceTargetToPlugin` to keep markdown link rewriting consistent
- All other command namespaces (`spec/`, `discovery/`, `adr/`, etc.) unaffected

Closes [[417-bug-plugin-install-produces-double-namespaced-commands]]

## Test plan

- [x] `npm run build:claude-plugin` succeeds
- [x] `claude-plugin/specorator/commands/specorator/` folder absent after build
- [x] `claude-plugin/specorator/commands/init.md` exists (remapped from `specorator/init.md`)
- [x] `claude-plugin/specorator/commands/spec/` and all other namespaces intact
- [x] `npm run check:claude-plugin` passes

🤖 Generated with [Claude Code](https://claude.com/claude-code)
