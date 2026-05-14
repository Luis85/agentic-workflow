---
number: 176
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): golden-path proof — contract, evidence, deterministic check"
aliases:
  - "feat(v06): golden-path proof — contract, evidence, deterministic check"
  - "feat: golden-path proof"
  - "feat(v06): PR-B golden-path proof (T-V06-003 + T-V06-004)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/176
author: Luis85
labels:
  - roadmap:golden-path-proof
milestone: null
assignees: []
created_at: 2026-05-02T09:35:25Z
updated_at: 2026-05-13T22:52:02Z
closed_at: 2026-05-13T22:51:59Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-13T22:51:59Z
merge_commit_sha: 7f84280aa6a61061ca44bcad038c36b4da3ac1f4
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
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/176

## Status — IN REVIEW

- **Slice:** PR-B golden-path proof (v0.6)
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone:** v0.6
- **Tasks:** T-V06-003 (analyst), T-V06-004 (qa)
- **Plan file:** [`specs/version-0-6-plan/pr-plan-b-golden-path.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-golden-path/specs/version-0-6-plan/pr-plan-b-golden-path.md)
- **Scope-cut verdict (workflow-state.md):** Ships in v0.6 — maintainer-run evidence + CI validation of artifacts/scripts. Fully automated interactive CI demo deferred until stable.
- **CLARs:** CLAR-V06-003 resolved on 2026-05-02.

## Scope

Replace desk-only tutorial caveat with verified golden-path demo (contract + executed evidence). Demo entry path = plugin-first (Layer 1 CLI + Layer 2 plugin), not `git clone`.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-003 | analyst | Define demo subject, expected artifacts, evidence note format, validation scope, success criteria |
| T-V06-004 | qa | Run / deterministically validate the demo; record date/commit/commands/caveats; remove desk caveat |

## Implementation outline (pickup order)

1. **T-V06-003 — Contract doc** (`docs/golden-path-contract.md`). Define demo subject, plugin-first install path (Layer 1 CLI `specorator init` + Layer 2 plugin), required artifacts shape, evidence-note schema (date / commit / commands / caveats), validation scope, success criteria.
2. **Example artifacts** (`examples/<demo-slug>/`). Full lifecycle (idea → retrospective) produced by following the contract from an empty project.
3. **Deterministic check** (`scripts/check-*.ts`) — validates the example: state, traceability, frontmatter, links. Register in `tools/automation-registry.yml`.
4. **Evidence note** (`examples/<demo-slug>/EVIDENCE.md`) — exact date, commit SHA, commands run, caveats.
5. **Tutorial update** — remove desk-only caveat; tutorial walks the plugin-first install path and points to evidence.
6. **Stage 7 logging** — append per-task entry to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- New `docs/golden-path-contract.md`
- New `examples/<demo-slug>/` (lifecycle artifacts + `EVIDENCE.md`)
- New `scripts/check-*.ts` deterministic check
- `tools/automation-registry.yml` — register new check
- Tutorial doc(s) referenced from README

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-002, NFR-V06-005
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Golden-path model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-002
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-003, T-V06-004

## Test scenario

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-002 | First-time user follows golden-path docs | Docs point to verified artifacts + evidence from live / deterministic run |

## Definition of Done

- [x] T-V06-003 contract doc landed
- [x] T-V06-004 example folder + `EVIDENCE.md` landed
- [x] Demo entry path is plugin-first (Layer 1 + Layer 2 install)
- [x] Deterministic check passes against the example
- [x] Tutorial caveat removed
- [x] Stage 7 entry appended to `implementation-log.md`
- [x] `npm run verify` green
- [x] PR title `feat(v06): ...` (Conventional Commits PR-title CI)

## Coordination

- No file overlap with other Wave 1 PRs.
- T-V06-012 (positioning) cites this evidence after merge.
- T-V06-014 (release readiness) re-runs the deterministic check.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md) — Stage 7
- [docs/quality-framework.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/quality-framework.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [docs/traceability.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/traceability.md)
