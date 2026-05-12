---
number: 145
kind: issue
type: issue
type_locked: false
title: "feat: Product box feature"
aliases:
  - "feat: Product box feature"
  - v0.8.1 — Product box feature
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/145
author: Luis85
labels:
  - enhancement
  - roadmap
  - product-page
  - P3
  - roadmap:product-page
milestone: null
assignees: []
created_at: 2026-05-01T15:01:56Z
updated_at: 2026-05-09T12:00:29Z
closed_at: null
comments_count: 1
events_count: 11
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
  - roadmap
  - product-page
  - P3
  - roadmap:product-page
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/145

> **Release line:** v0.8.1 — patch release on top of v0.8 (Content-driven product page generator, [[106-v0-8-content-driven-product-page-generator]]).

## What

Implement the **product-box** feature: an early-stage, public visualization of the envisioned product, paired with the existing product page through a marker-slot contract. Ships as **v0.8.1** since it extends the v0.8 product-page surface without changing its content contract.

## Status

✅ Design PR [[144-feat-product-box-add-design-spec-and-implementation-plan]] merged.
✅ Prior ADR slot bump PR [[146-docs-product-box-bump-adr-slot-0017-0019]] merged.
🟡 ADR re-allocation correction opened: [[206-docs-product-box-reallocate-adr-slot-to-0023]] updates the tracked plan/spec from the occupied ADR-0019 slot to **ADR-0023**.

## Pick up here

This issue is the canonical entry point for executing the implementation plan after [[206-docs-product-box-reallocate-adr-slot-to-0023]] merges.

### 1. Read the design spec
[`docs/superpowers/specs/2026-05-01-product-box-design.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-01-product-box-design.md)

### 2. Read the implementation plan
[`docs/superpowers/plans/2026-05-01-product-box.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-product-box.md)

### 3. Kick off implementation

```bash
# from repo root, on main:
git pull
git worktree add -b feat/product-box .worktrees/product-box main
cd .worktrees/product-box
npm ci
```

Then follow the plan starting at **Chunk 1, Task 1.2** (Task 1.1's spec/plan presence-check is now a confirmation step — both files are tracked on main).

### 4. Use subagent-driven development
Invoke the `superpowers:subagent-driven-development` skill. The plan has 7 chunks, each gated by `plan-document-reviewer`. Fresh subagent per task. Two-stage review per chunk.

## Plan structure (7 chunks)

| Chunk | Scope |
|---|---|
| 1 | Foundation — branch, **ADR-0023**, methodology doc |
| 2 | `box.yml` schema + content libs (validate, derive-status, derive-stage, skill-hash, source resolver) |
| 3 | Pure renderer (HTML / CSS / SVG) + snapshot tests under `tests/scripts/product-box/` |
| 4 | Slot injector (idempotent, with append fallback) |
| 5 | Skill, agent, slash command, auto-hooks |
| 6 | Verify-gate check `check:product-box` (schema, tokens, slot integrity, drift) |
| 7 | Initial generation, indexes, end-to-end manual test, PR |

Each chunk ends with a commit and a reviewer dispatch.

## Acceptance criteria

- All 7 chunks committed to `feat/product-box`.
- `npm run verify` green on the branch (includes new `check:product-box`).
- All `tests/scripts/product-box/*.test.ts` pass.
- ADR-0023 filed and indexed.
- `sites/box/index.html` renders the 3D box, embedded card injected into `sites/index.html` at the marker slot.
- Manual one-shot before merge: open the box page, verify three viewport widths, toggle prefers-reduced-motion, check og-card.svg.
- PR opened, Codex review drained, CI green.
- Release notes tag this work as **v0.8.1** (patch on the v0.8 line).

## Reviewer verdicts (pre-execution)

- Spec — Approved (advisory tweaks applied; F3/F4 fixed in PR [[144-feat-product-box-add-design-spec-and-implementation-plan]] review).
- Plan — Approved (5 issues from writing-plans reviewer + 2 from Codex addressed: orchestrate file location, targeted-test runner, PowerShell-safe one-shot file, hash-placeholder warning, agent color, hardcoded path, copy/restore dance).

## Out of scope

- Feature-level boxes (one-per-spec) — explicitly deferred to a future ADR.
- Pixel-perfect 3D photorealism — CSS-only is sufficient.
- Visual regression / cross-browser matrix beyond modern evergreen.
- Pricing, integrations, customer logos, roadmap commitments on the box face.

## Tracking

- Release line: **v0.8.1** (under v0.8, [[106-v0-8-content-driven-product-page-generator]])
- Design PR (merged): [[144-feat-product-box-add-design-spec-and-implementation-plan]]
- ADR re-allocation correction: [[206-docs-product-box-reallocate-adr-slot-to-0023]]
- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`
- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`
- ADR (to file in Chunk 1): `docs/adr/0023-add-product-box-feature.md`
- Methodology (to file in Chunk 1): `docs/product-box.md`

🤖 Generated with [Claude Code](https://claude.com/claude-code)
