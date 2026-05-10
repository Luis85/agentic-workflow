---
number: 201
kind: pull-request
type: pull-request
type_locked: false
title: "fix(commands): use haiku for trivial bootstrap cmds"
aliases:
  - "fix(commands): use haiku for trivial bootstrap cmds"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/201
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T12:53:54Z
updated_at: 2026-05-02T12:56:27Z
closed_at: 2026-05-02T12:56:24Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T12:56:24Z
merge_commit_sha: 84a3d78d8733816b33e5eca14810436f1fe45ffd
base_ref: main
head_ref: feat/bootstrap-cmds-haiku-model
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 10
additions: 10
deletions: 10
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/201

## Summary

- Downgrade `model: sonnet` → `model: haiku` for 10 trivial bootstrap commands (`*/start.md`).
- Removes a hard failure for users without **1M-context tier** entitlement: harness was routing `sonnet` to a 1M-context model and emitting `API Error: Extra usage is required for 1M context`, which broke `/spec:start` and the other scaffolders end-to-end.
- Bootstrap procedures are mechanical (slug validation, `mkdir -p`, template copy, summary print). Haiku 4.5 handles them without quality loss; reasoning-heavy stages (`/spec:design`, `/spec:specify`, `/spec:implement`, `/spec:review`, etc.) keep their existing model.

## Files

- `.claude/commands/spec/start.md`
- `.claude/commands/discovery/start.md`
- `.claude/commands/design/start.md`
- `.claude/commands/sales/start.md`
- `.claude/commands/project/start.md`
- `.claude/commands/portfolio/start.md`
- `.claude/commands/scaffold/start.md`
- `.claude/commands/stock-taking/start.md`
- `.claude/commands/quality/start.md`
- `.claude/commands/roadmap/start.md`

## Why not bump session `/model` instead

Session `/model` toggle is a per-user workaround. This PR is the durable repo fix so adopters of the template don't trip the same failure on first contact.

## Test plan

- [x] Local `npm run verify` green (24.7 s).
- [ ] CI `verify` green on PR.
- [ ] Manual smoke: invoke `/spec:start <slug>` on a standard-context-tier session and confirm it scaffolds without API error.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
