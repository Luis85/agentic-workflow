---
number: 117
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): mechanical caveman:compress pass on hot files"
aliases:
  - "chore(tokens): mechanical caveman:compress pass on hot files"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/117
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:02:31Z
updated_at: 2026-05-01T11:12:05Z
closed_at: 2026-05-01T11:12:03Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:12:03Z
merge_commit_sha: c2b9e79eb752df345ea23b22fade55e2580e052e
base_ref: main
head_ref: chore/token-compress-pass
review_count: 0
review_comments_count: 0
commit_count: 4
changed_files: 13
additions: 1803
deletions: 1030
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/117

## Summary

Chunk 0 of token-budget cleanup. Applies `caveman:compress` to the heaviest natural-language artifacts that weigh on every session or stage invocation:

- `CLAUDE.md`, `AGENTS.md`, `.claude/memory/MEMORY.md` (always-loaded chain)
- `.claude/skills/orchestrate/{SKILL,PHASES,RESUME}.md`
- `.claude/skills/{discovery-sprint,sales-cycle,stock-taking,arc42-baseline}/SKILL.md`
- `.claude/skills/README.md`

Code blocks, URLs, links, frontmatter, IDs, and table structure preserved (skill behavior; spot-checked via diff). Backups kept locally as `*.original.md` (gitignored — see [[116-docs-plan-token-budget-cleanup-plan]]).

Net: 97.5 KB -> 90.6 KB across these 11 files (-7%). Modest because files were already concise; larger structural wins land in Chunks 1-9 (subsequent PRs).

Depends on [[116-docs-plan-token-budget-cleanup-plan]] for the gitignore rule + plan doc context. Merge [[116-docs-plan-token-budget-cleanup-plan]] first.

## Plan

See [`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 0.

## Test plan

- [x] `npm run verify` green
- [x] Frontmatter intact in all skill SKILL.md files
- [x] `@import` lines intact in CLAUDE.md
- [x] Code-fence parity verified
- [x] Spot-checked MEMORY.md diff — all `feedback_*.md` references and bullet structure preserved

🤖 Generated with [Claude Code](https://claude.com/claude-code)
