---
number: 35
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add user-facing Diátaxis documentation layer"
aliases:
  - "docs: add user-facing Diátaxis documentation layer"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/35
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:08:04Z
updated_at: 2026-04-28T19:22:39Z
closed_at: 2026-04-28T19:22:36Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:22:36Z
merge_commit_sha: c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9
base_ref: main
head_ref: feat/user-docs-diataxis
review_count: 2
review_comments_count: 2
commit_count: 4
changed_files: 23
additions: 1114
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/35

## Summary

Adds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:

- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.
- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.
- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).
- **Top-level README** gains a Documentation section between the role-targeted "Start here" and "Common starting points."
- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.
- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.
- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.

Per the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.

## Test plan

- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).
- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.
- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.
- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).
- [x] Top-level "Start here — pick your role" sections unchanged; new section sits before "Common starting points."
- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.
- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.

## Follow-ups

- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.
- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
