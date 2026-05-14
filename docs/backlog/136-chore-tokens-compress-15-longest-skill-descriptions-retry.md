---
number: 136
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): compress 15 longest skill descriptions (retry of #119)"
aliases:
  - "chore(tokens): compress 15 longest skill descriptions (retry of #119)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/136
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:30:25Z
updated_at: 2026-05-01T12:32:39Z
closed_at: 2026-05-01T12:32:37Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:32:37Z
merge_commit_sha: 207ac4dfa340ce83d69a58a27cf57b522304a9fd
base_ref: main
head_ref: chore/skill-descriptions-v2
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 15
additions: 15
deletions: 15
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/136

## Summary

Retry of [#119]([[119-chore-tokens-compress-skill-catalog-descriptions]]), which was closed unmerged on 2026-05-01 due to CRLF churn from a Python text-mode write on Windows.

This pass:
- Uses **Edit tool only** — no Python writes. `git diff` shows pure 1-line replacements (15 +, 15 -). No whole-file CRLF normalisation noise.
- Compresses YAML frontmatter `description:` of the 15 longest single-line skill descriptions (was 211-461 chars; now 130-285 chars).
- Each compressed description preserves: (a) one-sentence purpose, (b) primary trigger phrases in quotes, (c) primary slash command where relevant.

**Net: 5962 → 3198 bytes across 15 files (-2764 bytes / -46%)** in the skill catalog the harness lists on every Claude Code session.

## Skipped

- `caveman`, `caveman-commit`, `caveman-review` — multi-line YAML scalar (`>-`) format makes edits fragile and per-skill gain is small. All under the 700-char Chunk 9 cap already.

## Plan

Token-budget cleanup [continuation doc](docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md) — Chunk 2 retry.

## Test plan

- [x] `npm run verify` green (incl. `check:token-budget`)
- [x] All 15 `name:` fields untouched
- [x] Longest description after pass ≤ 700 chars (Chunk 9 cap)
- [x] Diff shows clean LF (no CRLF churn)
- [ ] Reviewer confirms compressed descriptions still trigger reliably for primary use cases

🤖 Generated with [Claude Code](https://claude.com/claude-code)
