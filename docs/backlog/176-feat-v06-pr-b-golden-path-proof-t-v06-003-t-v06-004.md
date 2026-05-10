---
number: 176
kind: pull-request
type: pull-request
type_locked: false
title: "feat: golden-path proof"
aliases:
  - "feat: golden-path proof"
  - "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/176
author: Luis85
labels:
  - roadmap:golden-path-proof
milestone: null
assignees: []
created_at: 2026-05-02T09:35:25Z
updated_at: 2026-05-09T22:33:46Z
closed_at: null
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: true
merged: false
merged_at: null
merge_commit_sha: null
base_ref: develop
head_ref: feat/v06-golden-path
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 103
deletions: 0
tags:
  - roadmap:golden-path-proof
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/176

## Current branch context

- Base retargeted to `develop` on 2026-05-04 after Shape B became the repository default.
- Merged `origin/develop` into head branch `feat/v06-golden-path` and pushed `e726c5e` during this refresh.
- PR remains draft until its scope-specific CLAR and Definition of Done items are complete.

## Refs

- Tracking issue: [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]]
- Milestone: v0.6
- Tasks: **T-V06-003**, **T-V06-004**
- Plan: [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)

## Scope

Replace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence). Demo entry path is plugin-first (Layer 1 CLI + Layer 2 plugin), not git clone.

| Task | Owner role | Description |
|---|---|---|
| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |
| T-V06-004 | qa | Run or deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |

## CLAR resolution

**CLAR-V06-003** resolved: maintainer-run evidence + CI artifact validation first; full CI automation deferred. T-V06-003 and T-V06-004 proceed on that basis.

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004

## Requirements satisfied

- **REQ-V06-002** — Provide live golden-path demo (must)
- **NFR-V06-005** — Public claims backed by repository evidence
- **SPEC-V06-002** — Golden-path proof package

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live or deterministic run |

## Layers (per design.md)

| Layer | Output |
|---|---|
| Tutorial | Human walkthrough updated after live execution; covers plugin-first install path (Layer 1 CLI + Layer 2 plugin) |
| Example artifacts | Complete `examples/<slug>/` with accepted outputs |
| Deterministic check | Validates state, traceability, links, frontmatter |
| Evidence note | Date, commit, commands, caveats |

## Files of interest

- New `docs/golden-path-contract.md`
- New `examples/<demo-slug>/` (full lifecycle artifacts + `EVIDENCE.md`)
- `scripts/check-*.ts` — new or extended deterministic check
- `tools/automation-registry.yml` — register new check
- Tutorial doc(s) referenced from README

## Definition of Done

- [ ] T-V06-003 contract doc landed
- [ ] T-V06-004 example folder + `EVIDENCE.md` landed
- [ ] Demo entry path is plugin-first (Layer 1 + Layer 2 install)
- [ ] Deterministic check passes against the example
- [ ] Tutorial caveat removed
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...` (PR-title CI)

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites evidence after merge.
- T-V06-014 (release readiness) re-runs the deterministic check.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)
