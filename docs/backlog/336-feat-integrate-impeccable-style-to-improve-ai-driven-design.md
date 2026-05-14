---
number: 336
kind: issue
type: issue
type_locked: false
title: "feat: integrate impeccable.style to improve AI-driven design capabilities"
aliases:
  - "feat: integrate impeccable.style to improve AI-driven design capabilities"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/336
author: Luis85
labels:
  - enhancement
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-07T10:47:19Z
updated_at: 2026-05-10T11:28:32Z
closed_at: null
comments_count: 1
events_count: 1
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - enhancement
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/336

## Problem

Design decisions inside the Specorator workflow are currently governed only by the brand tokens in `.claude/skills/specorator-design/`. There is no structured mechanism to enforce design principles at the point of generation, detect anti-patterns in produced UI code, or give AI agents 23 actionable design commands covering typography, colour, motion, and layout.

As the product page migrates to Astro ([[335-migrate-product-page-to-astro-automated-repo-driven-content]]) and the framework's UI surface grows, the gap between "generates valid markup" and "generates well-designed markup" will widen without intentional tooling.

## Solution

Integrate [**Impeccable**](https://impeccable.style) — an open-source (Apache 2.0) design skill for AI coding assistants that provides:

- **23 design commands** — structured instructions covering typography, colour, motion, and layout that any AI coding agent (Claude Code, Cursor, Copilot, Gemini CLI) can invoke.
- **27 anti-pattern detection rules** — runnable via `npx impeccable detect` to catch common design mistakes in generated or hand-written code.
- **`PRODUCT.md` + `DESIGN.md` context files** — loaded by the AI agent to ground design decisions in product intent and visual conventions.
- **Native Tailwind + Astro support** — reads existing token files and Tailwind config; works with Astro out of the box.

## Integration Plan

### 1. Install the skill

```bash
npx skills add pbakaus/impeccable
```

This adds the Impeccable skill to `.claude/skills/` so Claude Code can invoke design commands during implementation tasks.

### 2. Wire `DESIGN.md` to Specorator brand tokens

Create `DESIGN.md` at repo root (or `sites/DESIGN.md` for the Astro site) that references the canonical brand tokens in `.claude/skills/specorator-design/`. Impeccable reads this file to ground its design commands in Specorator's visual identity rather than generic defaults.

### 3. Add `npx impeccable detect` to the verify gate

Add a `check:design` task to `scripts/lib/tasks.ts` that runs `npx impeccable detect` against changed files under `sites/`. This surfaces design anti-patterns as verify-gate failures before a PR is opened, consistent with the existing quality-gate pattern.

### 4. Document in design steering

Update `docs/specorator-product/ux.md` and `.claude/skills/specorator-design/` to reference Impeccable as the active design-command layer, so agents and contributors know which tool owns design enforcement.

## Requirements

- [ ] `npx skills add pbakaus/impeccable` executed and skill committed under `.claude/skills/impeccable/`.
- [ ] `DESIGN.md` (or `sites/DESIGN.md`) created, referencing Specorator brand tokens.
- [ ] `check:design` task added to `scripts/lib/tasks.ts`; `npx impeccable detect` runs against `sites/` in the verify gate.
- [ ] `docs/specorator-product/ux.md` updated to reference Impeccable.
- [ ] `.claude/skills/specorator-design/` updated to note Impeccable as the enforcement layer.
- [ ] ADR recorded for the Impeccable adoption decision.
- [ ] `npm run verify` passes after the change.

## Out of Scope

- Replacing existing brand tokens in `.claude/skills/specorator-design/` — Impeccable reads those tokens, it does not replace them.
- Chrome Extension or plugin setup — CLI + skill integration is sufficient.
- Enforcement on non-`sites/` files in the first iteration.

## References

- https://impeccable.style
- Current brand tokens: `.claude/skills/specorator-design/`
- Astro migration: [[335-migrate-product-page-to-astro-automated-repo-driven-content]]
- Design steering: `docs/specorator-product/ux.md`
- [`docs/sink.md`](docs/sink.md)
