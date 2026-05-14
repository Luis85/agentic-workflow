---
number: 142
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): sites consumes design-system tokens (ADR-0018)"
aliases:
  - "feat(design): sites consumes design-system tokens (ADR-0018)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/142
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T14:25:34Z
updated_at: 2026-05-01T15:11:09Z
closed_at: 2026-05-01T15:11:06Z
comments_count: 0
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:11:06Z
merge_commit_sha: 96b4f26bf4ce4c0fc18849f8a6b4be8aaebf6982
base_ref: main
head_ref: feat/sites-consumes-tokens
review_count: 6
review_comments_count: 6
commit_count: 4
changed_files: 13
additions: 545
deletions: 68
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/142

## Summary

Phase 2 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Implements [ADR-0018](docs/adr/0018-sites-consumes-tokens.md).

Flips the relationship between `sites/styles.css` and the `specorator-design` skill: tokens are now consumed via `@import`, not duplicated. Visual output **byte-identical** to `main` — pure refactor.

> ADR was renumbered from staged `0017` to `0018` because [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md) (inputs ingestion, PR [[140-feat-workflow-adopt-inputs-as-canonical-ingestion-folder]]) landed first.

## What this PR does

1. **Extends `colors_and_type.css`** with tokens the page used as raw literals:
   - `--lane-define-text`, `--lane-build-text`, `--lane-ship-text` — readable text on lane-soft pill backgrounds.
   - `--diff-add-text` — annotation orange in the artifact source viewer.
   - `--macos-red`, `--macos-yellow`, `--macos-green` — terminal traffic-light dots.
2. **Prepends `@import`** to `sites/styles.css`:
   ```css
   @import url("../.claude/skills/specorator-design/colors_and_type.css");
   ```
3. **Replaces every literal** in `sites/styles.css` with `var(--token)`: 23 color hex codes, 4 compound shadows, 1 `rgba(216, 222, 211, 0.72)`, Inter / `ui-monospace` font stacks.
4. **Leaves the existing `:root { … }` block intact.** Now a no-op duplication — removing it is a trivial follow-up cleanup commit.

## Mechanical acceptance (verified)

- [x] `grep -E "#[0-9a-f]{6}" sites/styles.css | grep -vE "^\s*--" | wc -l` → `0`
- [x] `grep -c "ui-monospace" sites/styles.css` → `0`
- [x] `grep -c "Inter, ui-sans-serif" sites/styles.css` → `0`
- [x] `npm run verify` passes

## Visual-diff acceptance

**Required before merge:** zero pixel changes against `main`. Verify by:
- Pages preview from this branch vs `main` — open both and eyeball each section.
- Reduced-motion mode walkthrough.

## What this PR does *not* do

- Does **not** delete the duplicate `:root` block in `sites/styles.css` — separate cleanup PR.
- Does **not** introduce dark mode, theming, or any new visual capability.
- Does **not** add the brand-review gate — that's Phase 3, separate PR.

## Risk

The single risk is the relative `@import` path crossing folder boundaries (`sites/` → `.claude/skills/`). Both folders are static and served from the repo root locally and on GitHub Pages, so the path resolves at build time and at serve time. Confirm the Pages deploy preview before merging.

## Follow-ups

- **Cleanup commit** (separate trivial PR) — delete the redundant `:root` block from `sites/styles.css`.
- **Phase 3** — `brand-reviewer` agent + checklist as a Stage 9 gate (queued; will reference ADR-0018).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
