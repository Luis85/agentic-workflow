---
number: 120
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): document Glob/Grep worktree exclusion"
aliases:
  - "chore(tokens): document Glob/Grep worktree exclusion"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/120
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:13:07Z
updated_at: 2026-05-01T11:16:29Z
closed_at: 2026-05-01T11:16:27Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:16:27Z
merge_commit_sha: 71711e1b5d05deaac0dcad497183aead01751985
base_ref: chore/skill-descriptions
head_ref: chore/worktree-pollution
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 11
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/120

## Summary

Chunk 5 of token-budget cleanup. Stacks on [[119-chore-tokens-compress-skill-catalog-descriptions]].

Adds explicit Glob/Grep guidance:
- AGENTS.md "Repo conventions" — short rule + cross-link
- `docs/worktrees.md` — new "Search hygiene" subsection with examples for Glob, Grep, and bash `find`

Each `.worktrees/<slug>/` is a full repo copy — searching them inflates results, slows the search, and burns tokens. Repo currently has 7-10 active worktrees totalling ~9.4 MB of `.md`.

Pruning dormant worktrees is intentionally **not automated** — that's a destructive action requiring human judgment per constitution Article IX.

## Plan

[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 5.

## Test plan

- [x] `npm run verify` green
- [x] `check:links` green
- [ ] Reviewer agrees pruning should remain manual

🤖 Generated with [Claude Code](https://claude.com/claude-code)
