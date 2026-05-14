---
number: 280
kind: pull-request
type: pull-request
type_locked: false
title: "fix(process): guard template-self changes from superpowers brainstorm bypass"
aliases:
  - "fix(process): guard template-self changes from superpowers brainstorm bypass"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/280
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T19:18:37Z
updated_at: 2026-05-03T20:28:33Z
closed_at: 2026-05-03T20:28:31Z
comments_count: 0
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:28:31Z
merge_commit_sha: 7f5b82ed2fc885422e0df298d5bf84f88eed758c
base_ref: main
head_ref: fix/258-template-self-routing-guard
review_count: 9
review_comments_count: 9
commit_count: 9
changed_files: 5
additions: 115
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/280

## Summary

- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.
- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new "When to invoke" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.
- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.

## Test plan

- [x] `npm run check:agents` passes — SKILL.md frontmatter valid
- [x] `npm run check:specs` passes — workflow-state.md conforms
- [x] `npm run check:content` passes — all content checks green
- [x] `npm run check:workflow` passes — all workflow checks green
- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)
- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md "When to invoke" section appears in the loaded skill
- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message

Closes [[258-bug-process-superpowers-brainstorming-bypassed-specorator]]

🤖 Generated with [Claude Code](https://claude.com/claude-code)
