---
number: 119
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): compress skill catalog descriptions"
aliases:
  - "chore(tokens): compress skill catalog descriptions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/119
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:11:29Z
updated_at: 2026-05-01T11:12:04Z
closed_at: 2026-05-01T11:12:04Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: false
merged_at: null
merge_commit_sha: e6252ac183b98a8a6e763d140c8c331782c05152
base_ref: main
head_ref: chore/skill-descriptions
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 20
additions: 248
deletions: 248
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/119

## Summary

Chunk 2 of token-budget cleanup. Stacks on [[118-chore-tokens-dedupe-always-loaded-context]].

Compresses the YAML frontmatter `description:` field of the 20 longest skills (range was 211-650 chars). New range is 104-146 chars (mostly under the 120-char target — a few slightly over due to unicode arrows).

Each compressed description preserves: (a) one-sentence purpose, (b) primary trigger phrases (in quotes), (c) primary slash command. Drops redundant trigger lists and elaboration.

**Net: 8.5 KB → 2.6 KB across 20 files (-5.9 KB / -69%)** in the part of the system prompt that lists all available skills. Compounds across every Claude Code session.

Second commit normalizes line endings (CRLF → LF) — Python text-mode write on Windows accidentally introduced CRLF; this restores LF to match the rest of the repo.

## Plan

[`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`](docs/superpowers/plans/2026-05-01-token-budget-cleanup.md) — Chunk 2.

## Test plan

- [x] `npm run verify` green
- [x] All 20 skills retain a single-line `description:` field
- [x] No frontmatter `name:` field altered
- [x] Line endings normalized to LF
- [ ] Reviewer confirms compressed descriptions still trigger reliably for primary use cases

🤖 Generated with [Claude Code](https://claude.com/claude-code)
