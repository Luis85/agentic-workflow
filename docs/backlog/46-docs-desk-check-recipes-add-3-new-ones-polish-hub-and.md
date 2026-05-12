---
number: 46
kind: pull-request
type: pull-request
type_locked: false
title: "docs: desk-check recipes, add 3 new ones, polish hub and tutorial"
aliases:
  - "docs: desk-check recipes, add 3 new ones, polish hub and tutorial"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/46
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:21:55Z
updated_at: 2026-04-28T20:34:29Z
closed_at: 2026-04-28T20:34:26Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:34:26Z
merge_commit_sha: 4ae5595ad51305449264623671d30ff4192ee6e6
base_ref: main
head_ref: docs/desk-check-recipes-and-polish
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 20
additions: 385
deletions: 57
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/46

## Summary

Desk-validate every Diátaxis user-doc against templates, `/spec:*` commands, agent definitions, and constitution at commit `81ef60a` — patch drift, fill gaps, stamp each recipe with a `Last desk-checked` footer. No live workflow run; pure desk validation.

**Stack:** A (desk-check 14 recipes) + B (3 new recipes) + C (tutorial samples) + D (hub polish) + E (EARS inline table) + F (constitution audit).

### Drift fixes (6 recipes)
- `add-adr.md` — list real ADR template sections (Considered options, not *Alternatives considered*; add Compliance and References).
- `write-ears-requirement.md` — match `prd-template`'s `### REQ-…` heading shape with the bullet block; add inline 5-row EARS pattern table.
- `trace-failing-test.md` — reference `test-report-template`'s structured Failure block (Severity / Suspected root cause), not a non-existent `Notes:` field.
- `run-retrospective.md` — name all seven retrospective sections, not three.
- `resume-paused-feature.md` — reference real `workflow-state` frontmatter (`current_stage`, `status`, `last_updated`, `last_agent`, `artifacts`), not legacy *Active stage / Last activity* labels.
- `authorize-destructive-release.md` — `release-notes-template` ships no Authorization section; prescribe adding `## Authorization` on demand with explicit Scope / Rollback / Decider / Approval / Execution / Outcome shape.

### New recipes (3)
- `add-glossary-term.md` — wraps `/glossary:new` per ADR-0010.
- `run-doctor.md` — `npm run doctor` preflight, ten checks listed.
- `open-pr.md` — worktree → push → PR with verify-gate gate.

### Hub polish (`docs/README.md`)
- Tutorial description now points at `docs/glossary/tracer-bullet.md` (was: README glossary).
- How-to section lists 17 recipes with four common starting points; full grouped list lives in the index.
- Dual-purpose Reference+How-to converted to a side-by-side table for clarity.
- Per-quadrant `Quadrant last reviewed: 2026-04-28` stamps added.

### Tutorial enrichment
Inline 3–5 line sample artifact excerpts at Stages 0, 1, 3, 6, 11 (`workflow-state.md`, `idea.md`, `requirements.md`, `tasks.md`, `retrospective.md`). Sample reader answers at the Stage 1 and Stage 11 conversational gates.

### Constitution audit (F)
Every recipe + tutorial article reference verified against `memory/constitution.md` (I–X). Article numbers spelled out in prose so anchor slug variants do not break the link.

## Test plan

- [x] `npm run verify` — green (8.4s, all checks pass).
- [x] Constitution article references match the live `memory/constitution.md`.
- [x] Recipe section references match live templates (`prd-template.md`, `adr-template.md`, `test-report-template.md`, `retrospective-template.md`, `workflow-state-template.md`, `release-notes-template.md`).
- [x] Slash commands referenced in recipes resolve to real files in `.claude/commands/`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
