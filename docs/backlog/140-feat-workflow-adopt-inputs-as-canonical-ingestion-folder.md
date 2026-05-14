---
number: 140
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)"
aliases:
  - "feat(workflow): adopt inputs/ as canonical ingestion folder (ADR-0017)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/140
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T13:49:15Z
updated_at: 2026-05-01T14:23:10Z
closed_at: 2026-05-01T14:23:08Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T14:23:08Z
merge_commit_sha: 56d19a5a089491e9554aead53014249a05d2733e
base_ref: main
head_ref: feat/inputs-ingestion
review_count: 1
review_comments_count: 0
commit_count: 2
changed_files: 14
additions: 345
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/140

## Summary

Codifies a **cross-track convention**: every conductor consults `inputs/` at the start of its scope phase before asking the user for source material. Adopts [ADR-0017](docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md).

- **Single canonical location** for new work packages — briefs, RFPs, design system zips, reference architectures, exported research, etc.
- **Tracked, not gitignored.** Items committed alongside the work that consumes them.
- **No auto-extract.** Archives are unpacked only after explicit human approval.
- **Every conductor asks.** All 10 conversational entry points (`orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track`, `project-scaffolding`, `roadmap-management`, `quality-assurance`, `specorator-improvement`) honour the same intake protocol.
- **Retention is per-track**, the user always decides.

## What changed

| File | Why |
|---|---|
| `docs/adr/0017-adopt-inputs-folder-as-canonical-ingestion-zone.md` | Decision rationale, alternatives, consequences. |
| `docs/inputs-ingestion.md` | Cross-track methodology contract (intake protocol, retention table, do / don't). |
| `inputs/README.md` | Folder purpose, quick rules, what does / does not belong. |
| `.claude/skills/_shared/conductor-pattern.md` | New "Intake gate" section — covers `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `portfolio-track` by linkage. |
| `.claude/skills/{project-run,project-scaffolding,quality-assurance,roadmap-management,specorator-improvement}/SKILL.md` | Inline intake-gate reference — the 5 conductors that don't link the shared file. |
| `AGENTS.md` | Operating rule: "Consult `inputs/` at intake." |
| `CLAUDE.md` | Convention bullet pointing at the methodology doc. |
| `.claude/memory/MEMORY.md` | Indexed (Case B per `feedback_memory_edits.md` — codifies a new convention). |
| `docs/sink.md` | Layout entry + Inputs sub-tree section. |

## Why this matters

Before this PR, each track handled intake differently. Material dropped into ad-hoc folders (`./docs/`, `./scratch/`, the user's Downloads) went unconsulted. Conductors re-asked the user for context they thought they had already provided. The recent `inputs/Specorator Design System.zip` work package made the gap concrete — the assistant had to invent the convention on the spot.

This PR makes the convention canonical: one folder, every conductor honours it, no automatic extraction.

## Acceptance checks

- [x] `npm run verify` passes
- [x] ADR-0017 renders in the ADR index
- [x] Every conductor SKILL.md mentions the intake gate (5 inline + 5 via shared file)
- [x] `inputs/README.md` exists, has frontmatter, and documents retention
- [x] `docs/sink.md` lists the new sub-tree

## What this PR does *not* do

- Does **not** ship a `check:` script that verifies every conductor mentions the intake gate (that's a follow-up tooling change).
- Does **not** modify any existing conductor's *flow* beyond inserting the intake-gate step at scope-phase start.
- Does **not** change `.gitignore` — `inputs/` is intentionally tracked.
- Does **not** auto-extract or read any zip currently in `inputs/`. Extraction remains a human-approved step every time.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
