---
number: 118
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): dedupe always-loaded context"
aliases:
  - "chore(tokens): dedupe always-loaded context"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/118
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:05:39Z
updated_at: 2026-05-01T11:11:41Z
closed_at: 2026-05-01T11:11:39Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:11:39Z
merge_commit_sha: dc4ba561ae6a500f506635cf3dd0e0d653b54bfa
base_ref: chore/token-compress-pass
head_ref: chore/dedupe-always-loaded
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 149
deletions: 178
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/118

## Summary

Chunk 1 of token-budget cleanup. Stacks on [[117-chore-tokens-mechanical-caveman-compress-pass-on-hot-files]].

Cuts the always-loaded chain (CLAUDE.md + AGENTS.md + MEMORY.md, loaded on every Claude Code session):
- **CLAUDE.md**: 8.2 KB → 4.7 KB (-43%). Five prose track sections collapsed into one table; agent-class detail moved to AGENTS.md.
- **AGENTS.md**: 9.8 KB → 7.8 KB (-20%). "Four classes of agent" prose blurbs collapsed into one table.
- **MEMORY.md**: 4.8 KB → 2.3 KB (-52%). Each rule now a true one-line hook per the file's own contract.

**Combined chain: 28 KB → 18.8 KB (-33%).** Constitution untouched.

## Plan

[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 1.

## Test plan

- [x] `npm run verify` green
- [x] `check:links` confirms no broken links
- [x] All `feedback_*.md` references intact in MEMORY.md
- [x] All ADR refs preserved in AGENTS.md table
- [ ] Reviewer confirms acceptable detail-loss in MEMORY.md (each rule still discoverable)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
