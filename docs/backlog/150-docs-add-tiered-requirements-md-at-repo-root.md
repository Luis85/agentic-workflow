---
number: 150
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add tiered REQUIREMENTS.md at repo root"
aliases:
  - "docs: add tiered REQUIREMENTS.md at repo root"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/150
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T16:13:16Z
updated_at: 2026-05-01T16:30:53Z
closed_at: 2026-05-01T16:30:52Z
comments_count: 0
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T16:30:52Z
merge_commit_sha: 0698ad35e22731b5824392458f15f22434df4eaa
base_ref: main
head_ref: docs/requirements-doc
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 1
additions: 158
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/150

## Summary

- Adds `REQUIREMENTS.md` at repo root explaining what users need to run the template, organised by capability tier.
- **T0 (read-only)**: browser/editor + optional git.
- **T1 (minimum, drive workflow)**: git + AI agent (Claude Code first-class; Cursor/Aider/Copilot/Codex/Gemini also supported) + Markdown editor.
- **T2 (recommended, local verify gate)**: T1 + Node >= 20 + npm; unlocks `verify`, `doctor`, `self-check`, all `check:*` / `fix:*` scripts.
- **T3 (full capacity)**: T2 + GitHub account + Actions + Pages + `gh` CLI; unlocks CI mirror, security workflows (gitleaks, typos, actionlint, zizmor), product page deploy, operational bots.
- Capability matrix table; platform notes for Windows/macOS/Linux/CI; explicit "what this template does NOT require" (no Python/Ruby/Go/Rust, no DB, no paid tools).
- ADR-gating note for adding new runtime/language deps.

## Why

Adopters currently have to reverse-engineer requirements from `package.json#engines`, `README.md`'s "What you need" snippet, scattered docs, and CI workflows. A single root-level `REQUIREMENTS.md` makes the minimum install footprint explicit and lets users pick the smallest tier that covers their use case.

## Test plan

- [x] `npm run verify` green in worktree (16s, all checks passed including `check:links`, `check:frontmatter`, `check:product-page`)
- [x] Branch follows `docs/` prefix convention (allowlisted by `.claude/settings.json`)
- [x] Topic branch lives in `.worktrees/requirements-doc/` per worktree policy
- [x] Single concern; no other files touched
- [x] No frontmatter required (root-level file, exempt per `check:frontmatter`)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
