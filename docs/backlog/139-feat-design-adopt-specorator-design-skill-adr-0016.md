---
number: 139
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): adopt specorator-design skill (ADR-0016)"
aliases:
  - "feat(design): adopt specorator-design skill (ADR-0016)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/139
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T13:41:19Z
updated_at: 2026-05-01T14:01:05Z
closed_at: 2026-05-01T13:58:10Z
comments_count: 1
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T13:58:10Z
merge_commit_sha: 85bfd636eb0d88576ca7d78c0d576e3a18cebfe0
base_ref: main
head_ref: feat/adapt-claude-design
review_count: 1
review_comments_count: 0
commit_count: 1
changed_files: 68
additions: 4909
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/139

## Summary

Phase 0 + Phase 1 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md) in a single, reviewable PR. **No visual changes to `sites/`** — Phase 2 is a follow-up.

- **Phase 0 — ratify the direction.** Adds [ADR-0016](docs/adr/0016-design-system-as-skill.md). Decides that `specorator-design` is the canonical brand source, ships under `.claude/skills/`, and that the `product-page-designer` agent depends on it.
- **Phase 1 — drop the skill in.** Adds `.claude/skills/specorator-design/` (SKILL.md, README, CHANGELOG, `colors_and_type.css` tokens, asset pack, 22 preview specimen cards, product-page UI kit, 6-slide deck system) and patches [`product-page-designer`](.claude/agents/product-page-designer.md) to invoke the skill before editing `sites/`.
- Registers the skill in [`tools/automation-registry.yml`](tools/automation-registry.yml) and refreshes [`docs/adr/README.md`](docs/adr/README.md) via `npm run fix`.

## What this PR explicitly does **not** do

- Does **not** modify `sites/index.html` or `sites/styles.css`. Visual output byte-identical to `main`.
- Does **not** flip `sites/styles.css` to import the tokens — Phase 2, separate PR.
- Does **not** add a brand-review gate — Phase 3, separate PR.
- Does **not** touch any other agent or skill. Only `product-page-designer` gains the brand dependency.

## Acceptance checks

- [x] `npm run verify` passes
- [x] `git diff main -- sites/` is empty
- [x] ADR-0016 renders in the ADR index
- [x] Skill registered in `tools/automation-registry.yml`
- [ ] Spot-check: ask `product-page-designer` to "regenerate the hero CTA" — response references tokens by name (`var(--ink)`, `var(--highlighter)`), not raw hex codes.

## Why this matters

Brand decisions for `sites/` currently live as raw values in `sites/styles.css` and as implicit conventions. New surfaces re-derive colors, type, and rules ad-hoc. The non-negotiable rules (no emoji, no icons, cream paper not white, chartreuse as a pop, sentence-case headlines, lane coding) live nowhere an agent can read. This PR fixes both: one source of truth for tokens, one place where the rules are written down, and one agent wired up to consume them. See [ADR-0016](docs/adr/0016-design-system-as-skill.md) for full rationale.

## Follow-up PRs

- **Phase 2** — flip `sites/styles.css` to `@import` the tokens; replace literal hex codes with `var(--token)`. Visual diff: 0 pixels.
- **Phase 3** — add a `brand-reviewer` agent + checklist as a Stage 9 gate.
- **Phase 4** *(deferred)* — promote design to a first-class `/design:start` track once a second user-visible surface exists.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
