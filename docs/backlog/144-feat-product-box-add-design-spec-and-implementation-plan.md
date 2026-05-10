---
number: 144
kind: pull-request
type: pull-request
type_locked: false
title: "feat(product-box): add design spec and implementation plan"
aliases:
  - "feat(product-box): add design spec and implementation plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/144
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T15:01:27Z
updated_at: 2026-05-01T15:25:36Z
closed_at: 2026-05-01T15:25:34Z
comments_count: 4
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:25:34Z
merge_commit_sha: 14c58b560a3696b8c2ce249f850d03d2fcd88a98
base_ref: main
head_ref: feat/product-box-design
review_count: 3
review_comments_count: 5
commit_count: 5
changed_files: 2
additions: 2631
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/144

## Summary

Add the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.

This PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.

**Tracking issue:** [[145-v0-8-1-product-box-feature]] (canonical entry point for picking up the implementation).

## What this delivers

- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.
- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.

## Design decisions (locked during brainstorming)

- **Standalone page** at `sites/box/` (own URL).
- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.
- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.
- **Minimal content:** name, tagline, three features, target user.
- **Project-level scope** (one box per repo). Feature-level boxes deferred.
- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.
- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.
- **Status pill + footer date+stage** signal "envisioned vs shipping".
- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).

## Reviewer verdicts

- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).
- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).

## Verify gate

`npm run verify` is green locally on this branch.

## Out of scope (defers to implementation PR)

- ADR-0017 itself.
- `docs/product-box.md` methodology doc.
- All code, agents, skills, slash commands, tests, sites/box/ artifacts.
- Index updates (README, MEMORY, CLAUDE, sink).

The plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.

## Test plan

- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.
- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).
- [ ] Confirm tracking issue [[145-v0-8-1-product-box-feature]] references this PR.
- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.

Closes nothing on its own. Implementation work tracked in [[145-v0-8-1-product-box-feature]].

🤖 Generated with [Claude Code](https://claude.com/claude-code)
