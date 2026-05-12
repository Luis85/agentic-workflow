---
number: 193
kind: issue
type: bug
type_locked: false
title: "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/"
aliases:
  - "bug(P2): sites/index.html agent count + skill count drift from .claude/agents/ and .claude/skills/"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/193
author: Luis85
labels:
  - bug
  - product-page
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:18Z
updated_at: 2026-05-02T13:57:18Z
closed_at: 2026-05-02T13:53:26Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - bug
  - product-page
  - P2
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/193

**Severity:** P2 — public surface drifts from `.claude/agents/` and `.claude/skills/`.

## Resolution

Resolved by PR [[208-fix-public-resolve-public-surface-drift]] (merge commit `0f7da6a`) on 2026-05-02.

Current source-derived counts at resolution time:

- 33 agents from `.claude/agents/*.md` excluding `README.md`.
- 32 skill directories with `SKILL.md` under `.claude/skills/`.

## Symptom

`sites/index.html:437` advertises "All 30 agents in the repo". Actual count is **33** agents (`.claude/agents/*.md` minus `README.md`).

Hero counts (`sites/index.html:51-61`) claim "11 stages, 10 conductor skills, 6+ AI tools". `.claude/skills/` ships **16 first-party skill directories** today.

The site roster groups agents into `Maintain the kit` / `Build a feature` / `Govern delivery` / `Stand up a new project` and never lists `brand-reviewer`, `design-lead`, etc.

## Impact

- New adopters quote stale figures ("30 agents") in their own docs.
- Counts diverge silently each PR that adds an agent or skill.
- Makes brand and onboarding harder to maintain.

## Proposed fix

Generate the agent count + skill count + roster sections in `sites/index.html` from `.claude/agents/` and `.claude/skills/` at build time. Hook into the v0.8 content-driven product page ([[106-v0-8-content-driven-product-page-generator]]) when that lands; in the meantime, ship a deterministic `check:site-counts` advisory check.

## Acceptance

- [x] Either: live-generate counts/listings in `sites/index.html` (preferred), OR add a `check:site-counts` advisory that fails when counts drift. Implemented as `check:public-surfaces`.
- [x] One-pass correction: bump current copy to `33 agents` + current source-derived skill count.
- [x] Roster groups updated to include `brand-reviewer`, `design-lead`, `product-page-designer`, `orchestrator` (or document why they're not listed).

## Pointers

- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html) — lines 51-61, 313, 435-525
- [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents) — 33 files (excluding README)
- [`.claude/skills/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/skills) — 32 directories with `SKILL.md` at resolution time

Relates to [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] (v0.7 automation hardening) and [[106-v0-8-content-driven-product-page-generator]] (v0.8 content-driven product page).
