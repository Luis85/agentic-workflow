---
number: 265
kind: pull-request
type: pull-request
type_locked: false
title: "feat(adoption): Repo Adoption Track — Stages 1-4 (idea → design + ADR-0030)"
aliases:
  - "feat(adoption): Repo Adoption Track — Stages 1-4 (idea → design + ADR-0030)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/265
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T13:28:57Z
updated_at: 2026-05-03T16:40:02Z
closed_at: 2026-05-03T16:39:59Z
comments_count: 0
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T16:39:59Z
merge_commit_sha: ef85097ce33b5aa424c4a02d5a80b8b222f3c6d7
base_ref: main
head_ref: feat/repo-adoption-track
review_count: 10
review_comments_count: 16
commit_count: 21
changed_files: 8
additions: 3390
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/265

## Summary

Stages 1–4 of the Repo Adoption Track feature (Specorator Improvement Track). Produces a fully designed new opt-in companion track that installs the Specorator scaffold into a foreign git repository via a four-phase gated pipeline.

- **Stage 1 (Idea):** `specs/repo-adoption-track/idea.md` — problem framing, 10 open questions
- **Stage 2 (Research):** `specs/repo-adoption-track/research.md` — all 10 Qs answered; Alternative A (agent-orchestrated) recommended
- **Stage 3 (Requirements):** `specs/repo-adoption-track/requirements.md` — 32 EARS requirements (REQ-ADOPT-001..032), 14 NFRs; `/spec:clarify` audit ran (23 clarifications surfaced, 16 resolved before design)
- **Stage 4 (Design):** `specs/repo-adoption-track/design.md` — Parts A (UX flows + IA + terminal states), B (terminal output format + microcopy), C (architecture: components, data models, Phase 2+4 sequence diagrams, TS script CLI sketches, 14 key decisions, 8 risks); quality gate green
- **ADR-0030:** `docs/adr/0030-add-repo-adoption-track.md` — adds Repo Adoption Track as v1.1 opt-in companion track, supersedes ADR-0026

## Architecture chosen

`repo-adopter` specialist agent + `adopt-cycle` conductor skill + 3 TypeScript scripts (`parity-check.ts`, `enrich-generate.ts`, `push-adopt.ts`). State under `adoptions/<slug>/`; foreign clone at `adoptions/<slug>/repo/` (gitignored).

## What is NOT in this PR

- Stage 5 (spec.md), Stage 6 (tasks.md), implementation, tests — pending
- ADR-0030 is `proposed`; becomes `accepted` when the predecessor ADR PR merges (per REQ-ADOPT-031)
- 7 open clarifications carried into Stage 5 (CLAR-ADOPT-008, 010, 011, 015, 023, 025, 026)

## Related issues

- Closes [[257-feat-workflow-add-repo-adoption-track-v1-1-clone-foreign]] (tracking issue for repo-adoption-track stages 1–4)
- Relates to [[258-bug-process-superpowers-brainstorming-bypassed-specorator]] (process compliance bug — wrong workflow path, corrected)
- Relates to [[261-bug-staged-files-bleed-across-branches-when-main-worktree]] (branch file bleed bug surfaced during this session)

## Test plan

- [ ] `specs/repo-adoption-track/` directory structure correct (idea, research, requirements, design, workflow-state all present)
- [ ] `design.md` quality gate: all 7 boxes checked
- [ ] `docs/adr/0030-add-repo-adoption-track.md` present with `status: proposed` and `supersedes: [ADR-0026]`
- [ ] `docs/adr/0026-freeze-v1-workflow-track-taxonomy.md` frontmatter updated (`status: superseded`, `superseded-by: [ADR-0030]`); body unchanged
- [ ] `docs/adr/README.md` index includes ADR-0030 row
- [ ] `requirements.md` contains REQ-ADOPT-001..032 (32 requirements); REQ-ADOPT-009 acceptance criterion narrowed for CLAR-ADOPT-018 resolution

🤖 Generated with [Claude Code](https://claude.com/claude-code)
