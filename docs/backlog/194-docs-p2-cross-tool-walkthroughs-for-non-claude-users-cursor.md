---
number: 194
kind: issue
type: issue
type_locked: false
title: "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)"
aliases:
  - "docs(P2): Cross-tool walkthroughs for non-Claude users (Cursor/Aider/Codex/Copilot/Gemini)"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/194
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-02T11:41:19Z
updated_at: 2026-05-05T18:49:48Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - documentation
  - enhancement
  - P2
  - roadmap:cross-tool-adapters
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/194

**Severity:** P2 — README hero claims unsupported reality.

## Problem

`README.md` and `sites/index.html` claim Specorator works with 6+ AI tools (Claude Code, Codex, Cursor, Aider, Copilot, Gemini). Reality:

- Conductor skills (`/orchestrate`, `/discovery:start`, etc.) are Claude Code slash commands.
- Subagents (`.claude/agents/*.md`) are Claude Code-specific; tool restriction lists are CC schema.
- Skills (`.claude/skills/*/SKILL.md`) load via Claude Code's Skill tool.
- `AGENTS.md` is the cross-tool root context, but it points at Claude-specific surfaces for the actual workflow execution.
- `.codex/README.md` exists but documents only the review-loop pattern, not stage execution.
- No Cursor/Aider/Gemini-specific walkthrough.

A new adopter on Cursor lands on the README, sees "works with 6+ tools", finds no concrete entry path, and bounces.

## Impact

- Trust erosion — claimed support without a walkthrough.
- v0.6 ([[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]) adds cross-tool adapters (T-V06-005..007) — pre-supposes the docs problem is solved.
- v1.0 ([[92-v1-0-release-readiness-checklist]]) freezes tool surface — needs each claimed tool documented end-to-end.

## Acceptance

- [ ] Per claimed tool (Cursor, Aider, Codex, Copilot, Gemini), one stepwise guide under `docs/cross-tool/<tool>.md`.
- [ ] Each guide covers: Stage 1–3 entry, how to invoke specialist roles, where artifacts land, how to run `verify`.
- [ ] `README.md` hero reduces tool list to those with a real walkthrough; remaining are "experimental".
- [ ] `sites/index.html` matches.
- [ ] Coordinated with v0.6 PR-C ([[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]) cross-tool adapter work.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) lines 140-145, 418-425
- [`AGENTS.md`](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [`.codex/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/.codex/README.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Relates to [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] (v0.6 PR-C cross-tool adapters) and [[92-v1-0-release-readiness-checklist]] (v1.0 doc polish).
