---
number: 143
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): add brand-review gate at Stage 9 (Phase 3)"
aliases:
  - "feat(design): add brand-review gate at Stage 9 (Phase 3)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/143
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T14:27:48Z
updated_at: 2026-05-01T15:34:52Z
closed_at: 2026-05-01T15:34:50Z
comments_count: 7
events_count: 22
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:34:50Z
merge_commit_sha: 3ce68690c3ecbe32c6466d5057f161be6cc2d844
base_ref: main
head_ref: feat/brand-review-gate
review_count: 14
review_comments_count: 15
commit_count: 6
changed_files: 6
additions: 175
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/143

## Summary

Phase 3 of [`docs/integration-plan-design-system.md`](docs/integration-plan-design-system.md). Adds an **additive** Stage 9 gate that enforces the design system's invariants on PRs touching user-visible UI.

Builds on [ADR-0016](docs/adr/0016-design-system-as-skill.md) (specorator-design as canonical brand source) and benefits from [ADR-0018](docs/adr/0018-sites-consumes-tokens.md) (sites consumes tokens, PR [[142-feat-design-sites-consumes-design-system-tokens-adr-0018]]), though it does not strictly require Phase 2.

## What this PR does

1. **Adds [`.claude/agents/brand-reviewer.md`](.claude/agents/brand-reviewer.md)** — a Stage 9 reviewer that runs when the diff touches `sites/`, `.claude/skills/specorator-design/`, or any HTML/CSS/JSX producing rendered UI. 14 mechanical checks across:
   - **Tokens & values** — no literal hex outside `:root`, no token redefinition, page bg is `var(--paper)`, font stacks tokenized.
   - **Iconography & content** — zero emoji, zero icon library imports without ADR, sentence-case headlines ending with a period, em-dashes not en-dashes, highlighter as a pop not a wash.
   - **Lane coding** — Define = green, Build = blue, Ship = gold.
   - **Components** — buttons / cards follow the system, no gradients or textures.
2. **Adds [`templates/brand-review-checklist.md`](templates/brand-review-checklist.md)** — the same checks in author-facing form for self-check before requesting review.
3. **Edits [`docs/quality-framework.md`](docs/quality-framework.md)** — "Brand review" listed as a Stage 9 gate row.
4. **Edits [`docs/specorator.md`](docs/specorator.md)** — §3.9 Review describes the additive gate.

## Relationship to the existing `reviewer` agent

The brand-reviewer is **additive**, not a replacement. The existing `reviewer` agent still owns Stage 9 for traceability, requirements compliance, design compliance, constitution check, risks, and verdict. The brand-reviewer reports a single dimension — **brand consistency** — as input to the `reviewer`'s findings list.

A clean PR sees the brand-reviewer post a one-line "PASS" comment and exit. A PR that violates a non-negotiable (token literal, emoji, icon import, gradient) gets a structured findings comment with file:line citations and the named token or pattern to use instead.

## Severity model

- **Blocking** — token literal in changed code, emoji introduced, icon library added without ADR, gradient/texture introduced, page background set to white.
- **Warning** — single-instance pattern violations (title-case headline, missing trailing period, en-dash, highlighter as wash).
- **Nit** — minor drift (off-by-one hex, slightly wrong shadow). Surfaced; not blocking.

## Acceptance

- [x] `npm run verify` passes
- [x] `templates/brand-review-checklist.md` exists and matches the agent's checks
- [x] `docs/quality-framework.md` lists "Brand review" as a Stage 9 gate
- [x] `docs/specorator.md` §3.9 mentions the brand-reviewer
- [ ] **Pending validation:** a deliberately broken PR — `background: #fff` on a new section, or a Lucide import in `package.json` — triggers structured findings; a clean PR sees a single "PASS" line.

## What this PR does *not* do

- Does **not** ship a CI workflow that auto-invokes the brand-reviewer. Stage 9 dispatch goes through the `reviewer` agent / `/spec:review` command; the brand-reviewer runs alongside via the same path.
- Does **not** change any existing reviewer agent prompt or `/spec:review` slash command — the gate is additive.
- Does **not** modify `sites/` content. Phase 2 (PR [[142-feat-design-sites-consumes-design-system-tokens-adr-0018]]) handles that.

## Why this matters

ADR-0016 made the design system the canonical brand source; ADR-0018 (Phase 2) made `sites/styles.css` consume it. Without a gate, both contracts are honor-system. The brand-reviewer makes them grep-able: the rule "no literal hex outside `:root`" becomes a deterministic, blocking check on every PR.

## Follow-up

Phase 4 (`/design:start` track for ground-up design work) remains deferred until a second user-visible surface exists. The brand-reviewer is sufficient until then.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
