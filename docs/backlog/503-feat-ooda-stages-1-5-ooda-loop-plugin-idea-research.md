---
number: 503
kind: pull-request
type: pull-request
type_locked: false
title: "feat(ooda): Stages 1–5 — OODA Loop Plugin idea, research, requirements, design, spec"
aliases:
  - "feat(ooda): Stages 1–5 — OODA Loop Plugin idea, research, requirements, design, spec"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/503
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-13T21:13:07Z
updated_at: 2026-05-14T12:37:19Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: false
merged_at: null
merge_commit_sha: c71c2c2bf440e87457b2b455135b99b20277bc50
base_ref: develop
head_ref: claude/create-plugin-concept-issues-TeFk9
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/503

## Summary

- Stage 1 (Idea): `IDEA-OODA-001` — accepted
- Stage 2 (Research): `RESEARCH-OODA-001` — complete (5 parallel agents, 2 passes)
- Stage 3 (Requirements): `PRD-OODA-001` — accepted (32 EARS requirements, 4 OQs resolved)
- Stage 4 (Design): `DESIGN-OODA-001` — accepted (UX flows, UI patterns, full architecture)
- Stage 5 (Specification): `SPEC-OODA-001` — accepted (1,501 lines, 57 test scenarios)

## Spec lineage

| Stage | Artifact |
|---|---|
| Idea | `specs/ooda-loop-plugin/idea.md` |
| Research | `specs/ooda-loop-plugin/research.md` |
| Requirements | `specs/ooda-loop-plugin/requirements.md` |
| Design | `specs/ooda-loop-plugin/design.md` |
| Specification | `specs/ooda-loop-plugin/spec.md` |
| Tasks | *(pending)* |

## Specification highlights (SPEC-OODA-001)

11 SPECDOC-OODA interface items covering all 32 REQs + 7 NFRs:

| Item | Covers |
|---|---|
| SPECDOC-OODA-001 | `/ooda:brief` entry point — 15-step startup sequence, 5 error codes |
| SPECDOC-OODA-002 | First-run wizard — HTTPS/SSH URL parsing, placeholder fallback |
| SPECDOC-OODA-003 | Observe — parallel AgentDefinition dispatch, 30s timeout, on_failure semantics |
| SPECDOC-OODA-004 | Orient — belief decay (−0.2/7d), Pinned Constraints invariant, first-run init |
| SPECDOC-OODA-005 | Decide — tier1_operation/target/params schema, ranking priority order |
| SPECDOC-OODA-006 | Brief rendering — section order, empty-states, filename collision algorithm |
| SPECDOC-OODA-007 | Tier 1 Act — serial exec, 60s undo state machine, GitHub MCP tool↔reversal map |
| SPECDOC-OODA-008 | Feedback + JSONL — atomic `.tmp` rename, non-blocking failure path |
| SPECDOC-OODA-009 | Summariser — last-14 constraint, orient_priority adjustment from feedback |
| SPECDOC-OODA-010 | `ooda-sources.yaml` validation — field-level rules + exact error messages |
| SPECDOC-OODA-011 | `settings.json` fragment — allow/deny evaluation order, bypassPermissions blocked |

**4 state machines** (run lifecycle, summariser trigger, Act undo window, first-run wizard)  
**3 data schemas** with field-level constraints (`ooda-sources.yaml`, `state.md`, `events.jsonl`)  
**21 edge cases** (concurrent runs, malformed JSONL, zero enabled sources, 100% source failure, undo reversal failure…)  
**57 test scenarios** traced to REQ IDs (TEST-OODA-001 through TEST-OODA-057)  
All 7 quality gate items green ✓

## ADRs filed

- ADR-0046 — Plugin packaging as standalone group
- ADR-0047 — Two-file hybrid Orient memory

## Next step

`/spec:tasks` — decompose spec into ~½-day TDD-ordered tasks. Optional first: `/spec:analyze` to cross-check spec ↔ requirements ↔ design consistency.

## Related

- Tracks: [[502-idea-ooda-loop-plugin-observe-orient-decide-act]] (OODA Loop Plugin concept issue)
- Also created: [[501-idea-goal-oriented-orchestrator-plugin-research-design-plan]] (Goal-Oriented Orchestrator Plugin concept)

https://claude.ai/code/session_01Exinx6yb8wLnKxFth88xNs
