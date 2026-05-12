---
number: 175
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)"
aliases:
  - "feat(v06): PR-A steering profile (T-V06-001 + T-V06-002)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/175
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T09:34:06Z
updated_at: 2026-05-02T11:16:48Z
closed_at: 2026-05-02T11:16:46Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T11:16:46Z
merge_commit_sha: d5c50716ad479d18d63632ce91f71e0e98fb292d
base_ref: main
head_ref: feat/v06-steering-profile
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 12
additions: 492
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/175

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-001**, **T-V06-002**
- Plan: [`specs/version-0-6-plan/pr-plan-a-steering-profile.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-steering-profile/specs/version-0-6-plan/pr-plan-a-steering-profile.md)

## Scope

Distinguish Specorator's own product steering from blank downstream steering templates. Two sequential tasks in one PR (decision then fill).

| Task | Owner role | Description |
|---|---|---|
| T-V06-001 | architect | Decide steering profile location; ADR if ownership semantics change |
| T-V06-002 | pm | Fill Specorator product/UX/tech/quality/operations steering at chosen location |

## Spec references

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md) — REQ-V06-001
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md) — *Steering model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md) — SPEC-V06-001
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md) — T-V06-001, T-V06-002

## Requirements satisfied

- **REQ-V06-001** — Repository distinguishes Specorator's own product steering from blank downstream steering templates
- **NFR-V06-001** — First-run adoption legible without reading the whole repository
- **SPEC-V06-001** — Specorator steering profile

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-001 | Contributor searches for Specorator's own product steering | Correct steering source explicit; adopter templates not erased |

## Decision

Selected option 2 from the design: keep `docs/steering/*.md` as adopter blanks and add `docs/specorator-product/` for Specorator's own steering. No ADR was required because existing template ownership was preserved.

## Files of interest

- `docs/steering/README.md`
- New `docs/specorator-product/README.md`
- New `docs/specorator-product/{product,ux,tech,quality,operations}.md`
- `AGENTS.md` — *Read these first*
- `CLAUDE.md` — primary context
- `specs/version-0-6-plan/implementation-log.md`

## Definition of Done

- [x] T-V06-001 location decision recorded (commit + ADR-0022 if required)
- [x] T-V06-002 Specorator steering filled at chosen location
- [x] Adopter template guidance preserved
- [x] `AGENTS.md` + `CLAUDE.md` point to correct steering source
- [x] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7
- [x] `npm run verify` green
- [x] PR title matches `feat(v06): ...` Conventional Commit pattern

## CLAR resolution

None required for this slice.

## Coordination

- May overlap PR-C ([[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]) and PR-E ([[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]]) on `AGENTS.md` / `CLAUDE.md`. Per memory rule `feedback_parallel_pr_conflicts.md`: merge not rebase.
- T-V06-012 (positioning) reads steering decision after this merges.

## Verification

- `npm run check:frontmatter` — pass
- `npm run check:links` — pass
- `npm run check:specs` — pass
- `npm run verify:changed` — pass
- `npm ci` — pass, used to restore missing local `typedoc`
- `npm run verify` — pass

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/main/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [docs/branching.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/branching.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/verify-gate.md)
- [memory/constitution.md](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md)
