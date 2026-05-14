---
number: 429
kind: pull-request
type: pull-request
type_locked: false
title: "fix(agents): remove hardcoded opus model from architect, dev, reviewer"
aliases:
  - "fix(agents): remove hardcoded opus model from architect, dev, reviewer"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/429
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T18:36:55Z
updated_at: 2026-05-09T18:53:52Z
closed_at: 2026-05-09T18:53:50Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T18:53:49Z
merge_commit_sha: 32d72779519cdc2297ec86ae8e1c8498d797fe43
base_ref: develop
head_ref: worktree-fix+issue-425-subagent-model-cap
review_count: null
review_comments_count: null
commit_count: null
changed_files: 14
additions: 57
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/429

Fixes [[425-bug-agents-opus-model-subagents-hard-fail-on-subscription]].

## Summary

- Removed `model: opus` from `architect`, `dev`, and `reviewer` agent frontmatter — they now inherit the parent session model
- Regenerated `claude-plugin/specorator/agents/` artifacts to match
- Added `docs/how-to/configure-subagent-model.md` documenting model inheritance and how to choose a tier

## How it works

Without a `model:` pin, Claude Code subagents inherit the session model. A Sonnet session → Sonnet subagents (no hard error). An Opus session → Opus subagents (existing behavior preserved). No config changes, no env vars, no manual file edits required.

## Test plan

- [x] `check:agents` passes — agent frontmatter still valid (name, description, tools, ## Scope present)
- [x] `check:frontmatter` passes
- [x] `check:content` passes — plugin artifacts regenerated and match source
- [ ] Manual: start a Sonnet session and run `/spec:specify` → architect agent completes without model-access error
- [ ] Manual: start an Opus session and run `/spec:implement` → dev agent uses Opus

🤖 Generated with [Claude Code](https://claude.com/claude-code)
