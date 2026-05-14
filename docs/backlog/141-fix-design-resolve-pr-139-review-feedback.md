---
number: 141
kind: pull-request
type: pull-request
type_locked: false
title: "fix(design): resolve PR #139 review feedback"
aliases:
  - "fix(design): resolve PR #139 review feedback"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/141
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T14:11:01Z
updated_at: 2026-05-01T14:18:56Z
closed_at: 2026-05-01T14:18:54Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T14:18:54Z
merge_commit_sha: 5f93405331a2894c96a175d961c20841c1df7f63
base_ref: main
head_ref: fix/design-system-review
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 15
additions: 28
deletions: 397
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/141

## Summary

Addresses the review findings from PR [[139-feat-design-adopt-specorator-design-skill-adr-0016]] on the `specorator-design` skill (ADR-0016 Phase 1).

- **🔴 Bug:** replaced `✅` emoji with plain numerals in the Phase-3 brand-review checklist (`docs/integration-plan-design-system.md`). The same PR codifies "no emoji" as load-bearing — the example must obey it.
- **🟡 Risk:** deduped assets and tokens. Deleted byte-identical `slides/colors_and_type.css`, `slides/assets/*.svg`, `ui_kits/product-page/assets/*.svg`. Repointed imports and `<img>` refs at `../colors_and_type.css`, `../assets/`, `../../assets/`. ADR-0016 promises one source of truth.
- **🟡 Risk:** fixed Inter weight import. Tokens declare load-bearing 650/760/850 but the `@import` requested 600/800/900; browsers fell back to the nearest weight, so buttons, audience numerals, and nav links rendered wrong. Now `400;500;650;700;760;800;850` in `colors_and_type.css` and the ui_kits/product-page preview HTML.
- **🟡 Risk:** dropped non-standard `user-invocable: true` SKILL.md frontmatter — no other skill in the repo uses it, and skills are user-invocable via `/<skill-name>` by default.
- **🟡 Risk:** `<deck-stage>` now removes its `<style id="deck-stage-print-page">` tag in `disconnectedCallback`, so the global `* { print-color-adjust: exact }` declaration no longer leaks to host pages that mount the component transiently.
- **Gap:** wired the skill into `docs/specorator.md` under "Optional pre-design skills" (Phase-1 step 7 missed in PR [[139-feat-design-adopt-specorator-design-skill-adr-0016]]).
- **Nits:** removed `sites/` rows from skill README.md and SKILL.md indexes (directory intentionally not imported); tightened SKILL.md description; fixed "9-slide" → "6-slide" in the integration plan.

## What this PR explicitly does **not** do

- Does **not** change `sites/`. Visual output byte-identical to `main`.
- Does **not** flip ADR-0016 status from Proposed (open question — repo norm appears to be "stay Proposed").
- Does **not** touch the deferred `kit.css` `:root` duplication — that block is intentionally lifted from `sites/styles.css` per the kit's own README, and Phase 2 is the right place to flip that direction.

## Acceptance checks

- [x] `npm run verify` passes locally
- [x] No emoji in `docs/integration-plan-design-system.md`
- [x] `git ls-files | grep slides/colors_and_type` returns empty
- [x] `slides/deck.css` `@import`s `../colors_and_type.css`
- [x] Inter weights in CSS @import include 650, 760, 850
- [x] `docs/specorator.md` mentions `specorator-design` skill

## References

- Originating review: [[139-feat-design-adopt-specorator-design-skill-adr-0016]]#pullrequestreview
- ADR-0016 — `docs/adr/0016-design-system-as-skill.md`

🤖 Generated with [Claude Code](https://claude.com/claude-code)
