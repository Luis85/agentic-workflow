---
title: "EXAMPLE — Goal State — release-v1-4-readiness"
description: "EXAMPLE — do not consume. Worked goal-state.md for the release-readiness narrative in docs/examples/release-readiness.md."
example: true
slug: release-v1-4-readiness
aliases:
  - "Confirm v1.4.0 is ready to publish — tests green, changelog complete, sign-offs collected, rollback documented."
intent: "Confirm v1.4.0 is ready to publish — tests green, changelog complete, sign-offs collected, rollback documented."
constraints:
  - Release date is fixed at Friday 2026-03-13.
  - Tests must be green on the release branch `release/v1.4.0`.
  - Every changelog entry must trace to a merged PR id.
  - Two named sign-offs are required — engineering lead and product lead.
  - A rollback runbook entry must exist for this version before publish.
acceptance_criteria:
  - CI is green on `release/v1.4.0` with all required jobs passing, captured as a frozen status link.
  - "`CHANGELOG.md` has a complete `## v1.4.0` section, every entry tied to a merged PR id, and the `## Unreleased` section is empty for items now in scope of v1.4.0."
  - Sign-offs are recorded for engineering lead and product lead in the release record, with timestamps and attribution.
  - "Rollback runbook entry `R-v1.4.0` exists, names the operator, the rollback target, and the verification command."
mode: one-shot
cadence: null
observe_sources:
  - id: src-ci-status
    type: feed
    target: "ci.example.com/release-v1.4.0 (required jobs view)"
  - id: src-changelog
    type: document
    target: "CHANGELOG.md (release branch)"
  - id: src-open-issues
    type: feed
    target: "tracker.example.com — release/v1.4.0 milestone (open PRs + sign-off ledger + runbook entries)"
act_gate: always
status: active
current_phase: review
iteration: 1
goal_signed_off: true
escalation_contact: release captain (engineering lead)
parallel_observe: true
parallel_act: true
last_review: reviews/2026-03-12T11-00-00.md
created_at: 2026-03-12T08:30:00Z
updated_at: 2026-03-12T11:00:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/active
  - goal-loop/phase/review
---

# Goal — release-v1-4-readiness

> [!warning] Example only — do not consume
> This file is a worked example referenced from [`../../docs/examples/release-readiness.md`](../../docs/examples/release-readiness.md). Do not point a live orchestrator at this file.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

Confirm v1.4.0 is ready to publish on Friday 2026-03-13: CI green, changelog complete with PR ids, two named sign-offs collected, rollback runbook entry filed. Outcome is one auditable release record.

## Constraints

- Release date fixed: Friday 2026-03-13.
- Tests green on `release/v1.4.0`.
- Every changelog entry traces to a merged PR id.
- Two named sign-offs: engineering lead + product lead.
- Rollback runbook entry filed before publish.

## Acceptance Criteria

1. CI green on `release/v1.4.0` with all required jobs passing; captured as a frozen status link.
2. `CHANGELOG.md` has a complete `## v1.4.0` section with every entry tied to a merged PR id; `## Unreleased` is empty for v1.4.0-scope items.
3. Engineering-lead + product-lead sign-offs recorded with timestamps + attribution.
4. Rollback runbook entry `R-v1.4.0` exists with operator, rollback target, verification command.

## Mode & Cadence

- **Mode:** one-shot
- **Stop condition:** all four acceptance criteria met, or release explicitly abandoned.

## Observe Sources

| id | type | target |
|---|---|---|
| src-ci-status | feed | `ci.example.com/release-v1.4.0` (required jobs view) |
| src-changelog | document | `CHANGELOG.md` (release branch) |
| src-open-issues | feed | `tracker.example.com` v1.4.0 milestone (PRs + sign-offs + runbook) |

## Act Gate Policy

- **Default gate:** always — every intermediate change (rerun CI, back-fill changelog, runbook PR, ping approver) goes through the release captain.
- **Irreversible actions:** human-approve. The release-cut itself is out of scope — separate command, separate human.
- **Escalation contact:** release captain (engineering lead).

## Health

- **Iteration count:** 1 of 25; **Consecutive rejects:** 0 of 3; **Failed acts:** 0 of 5
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-03-12T09:00:00Z | 2026-03-12T09:20:00Z | 3 sources captured | [observations/2026-03-12T09-00-00--_index.md](observations/2026-03-12T09-00-00--_index.md) |
| 1 | orient | 2026-03-12T09:20:00Z | 2026-03-12T09:40:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-03-12T09:40:00Z | 2026-03-12T10:00:00Z | 4-item set; captain approved with edit on a-3 | decisions.md#ds-iter1-2026-03-12T10-00-00 |
| 1 | act | 2026-03-12T10:00:00Z | 2026-03-12T10:50:00Z | 4 actions: CI green on retry, changelog completed, approvers pinged, runbook PR filed | [actions/iter-1/_index.md](actions/iter-1/_index.md) |
| 1 | review | 2026-03-12T10:50:00Z | 2026-03-12T11:00:00Z | continue | reviews/2026-03-12T11-00-00.md |
| 2 | observe | _(scheduled)_ | _pending_ | _pending — re-observe sign-off ledger + runbook PR merge state_ | _pending_ |

Decision set approved by release captain at `2026-03-12T10:00:00Z` with one edit on a-3 (adding the feature-owning PM as third approver) — recorded in `decisions.md` §"Human Approval". Iteration 2 closes once sign-offs land and the runbook PR merges.
