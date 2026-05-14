---
number: 167
kind: pull-request
type: pull-request
type_locked: false
title: "feat(design): add Design Track as opt-in first-party workflow"
aliases:
  - "feat(design): add Design Track as opt-in first-party workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/167
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T19:32:52Z
updated_at: 2026-05-01T20:15:15Z
closed_at: 2026-05-01T20:15:14Z
comments_count: 6
events_count: 20
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T20:15:14Z
merge_commit_sha: f6d566e0c0541c0f7450ee1be335eb7bdac6ac52
base_ref: main
head_ref: design-system/phase-4-design-track
review_count: 15
review_comments_count: 17
commit_count: 6
changed_files: 19
additions: 1114
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/167

## Summary

Adds the **Design Track** as a first-party opt-in workflow at the same level as Discovery, Quality, and Roadmap — the creation-side complement to the brand-reviewer enforcement gate that landed in Phase 3.

Phase 4 of the Specorator Design System integration. See [ADR-0019](docs/adr/0019-add-design-track.md).

## What ships

**New**

- `docs/adr/0019-add-design-track.md` — rationale, options, consequences
- `docs/design-track.md` — full methodology (Frame → Sketch → Mock → Handoff)
- `.claude/agents/design-lead.md` — new orchestrating agent; mandatory `specorator-design` read
- `templates/design-brief-template.md` — Phase 1 gate artifact
- `templates/design-sketch-template.md` — Phase 2 gate artifact
- `templates/design-handoff-template.md` — Phase 4 gate artifact
- `templates/design-state-template.md` — state machine file

**Modified**

- `.claude/agents/ux-designer.md` — Design Track context (brand-aware Frame/Sketch consultation)
- `.claude/agents/ui-designer.md` — Design Track context (token-only, no hex literals)
- `docs/specorator.md` — TOC, workflow diagram, optional tracks prose, Stage 4 skills list, agent table, slash command map, new §13 Design Track, renumber §13→§14
- `docs/adr/README.md` — regenerated ADR index with row 0019

## Phase sequence

| Phase | Owner | Consulted | Gate artifact |
|---|---|---|---|
| Frame | design-lead | product-strategist, ux-designer | `design-brief.md` |
| Sketch | design-lead | ux-designer | `sketch.md` |
| Mock | design-lead | ui-designer, brand-reviewer (opt.) | token decisions; optional `mock.html` |
| Handoff | design-lead | ui-designer | `design-handoff.md` |

## What this PR does NOT do

- Does not create a `designs/` directory — created on first track invocation.
- Does not replace Stage 4 (`/spec:design`) — Design Track is for *surfaces*; Stage 4 is for *features*.
- Does not make `mock.html` mandatory.
- Slash commands `/design:*` are documented in `docs/specorator.md` map; command files are not added in this PR.

## Acceptance

- [x] ADR-0019 present and follows template
- [x] `docs/design-track.md` defines all four phases with quality gates
- [x] `design-lead.md` lists `specorator-design` as mandatory read
- [x] `ux-designer.md` + `ui-designer.md` carry Design Track brand-dependency note
- [x] Four templates present under `templates/`
- [x] `/design:*` rows present in slash command map
- [x] §13 added; old §13 renumbered to §14
- [x] ADR index carries row 0019 (Proposed) — regenerated via `npm run fix:adr-index`
- [x] `npm run verify` passes locally

## Test plan

- [ ] Reviewer confirms ADR-0019 status reads `Proposed`
- [ ] Reviewer scans `docs/specorator.md` for §13 placement and §14 anchor consistency
- [ ] CI verify gate green
- [ ] Brand-reviewer (if it runs against this diff) flags no token literals

## References

- ADR-0016 — `specorator-design` skill as canonical brand source
- ADR-0018 — `sites` consumes design-system tokens
- ADR-0019 — this PR's rationale
- `docs/integration-plan-design-system.md` — Phase 4 sketch
- `docs/discovery-track.md` — structural model

🤖 Generated with [Claude Code](https://claude.com/claude-code)
