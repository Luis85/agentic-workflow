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

v1.4.0 is scheduled to publish on Friday 2026-03-13. The team needs a single auditable artefact recording that every precondition is green: CI passing, changelog complete with PR ids, two named sign-offs collected, rollback runbook entry filed. Outcome is a published, defensible v1.4.0 release record.

## Constraints

- Release date is fixed at Friday 2026-03-13.
- Tests must be green on the release branch `release/v1.4.0`.
- Every changelog entry must trace to a merged PR id.
- Two named sign-offs are required — engineering lead and product lead.
- A rollback runbook entry must exist for this version before publish.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. CI is green on `release/v1.4.0` with all required jobs passing, captured as a frozen status link.
2. `CHANGELOG.md` has a complete `## v1.4.0` section, every entry tied to a merged PR id, and the `## Unreleased` section is empty for items now in scope of v1.4.0.
3. Sign-offs are recorded for engineering lead and product lead in the release record, with timestamps and attribution.
4. Rollback runbook entry `R-v1.4.0` exists, names the operator, the rollback target, and the verification command.

## Mode & Cadence

- **Mode:** one-shot
- **Cadence:** null — triggered on demand
- **Stop condition:** all four acceptance criteria met, or the release is explicitly abandoned with rationale recorded.

## Observe Sources

| id | type | target |
|---|---|---|
| src-ci-status | feed | `ci.example.com/release-v1.4.0` (required jobs view) |
| src-changelog | document | `CHANGELOG.md` (release branch) |
| src-open-issues | feed | `tracker.example.com` — release/v1.4.0 milestone (open PRs + sign-off ledger + runbook entries) |

## Act Gate Policy

- **Default gate:** always
- **Reversible actions:** human-approve — every intermediate change (rerun CI, back-fill changelog, file runbook PR, ping approver) goes through the release captain.
- **Irreversible actions:** human-approve (non-negotiable). The release itself is not in scope of any action in this loop — the loop confirms readiness; the release-cut is a separate command run by a named human.
- **Escalation contact:** release captain (engineering lead).

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| 1 | observe | 2026-03-12T09:00:00Z | 2026-03-12T09:20:00Z | observations captured across 3 sources | [observations/2026-03-12T09-00-00--ci-status.md](observations/2026-03-12T09-00-00--ci-status.md), [observations/2026-03-12T09-00-00--changelog.md](observations/2026-03-12T09-00-00--changelog.md), [observations/2026-03-12T09-00-00--open-issues.md](observations/2026-03-12T09-00-00--open-issues.md) |
| 1 | orient | 2026-03-12T09:20:00Z | 2026-03-12T09:40:00Z | orientation refreshed | orientation.md |
| 1 | decide | 2026-03-12T09:40:00Z | 2026-03-12T10:00:00Z | 4-item decision set proposed; release captain approved with one edit on a-3 | decisions.md#ds-iter1-2026-03-12T10-00-00 |
| 1 | act | 2026-03-12T10:00:00Z | 2026-03-12T10:50:00Z | 4 actions executed; CI green on retry, changelog completed, approvers pinged, runbook PR filed | [actions/iter-1/a-1.md](actions/iter-1/a-1.md), [actions/iter-1/a-2.md](actions/iter-1/a-2.md), `actions/iter-1/a-3.md`, `actions/iter-1/a-4.md` |
| 1 | review | 2026-03-12T10:50:00Z | 2026-03-12T11:00:00Z | continue | reviews/2026-03-12T11-00-00.md |
| 2 | observe | _(scheduled)_ | _(scheduled)_ | _pending — re-observe sign-off ledger + runbook PR merge state_ | _pending_ |

The iteration-1 decision set `ds-iter1-2026-03-12T10-00-00` was approved by the release captain at `2026-03-12T10:00:00Z` with one explicit edit on a-3 (adding a third approver — the feature-owning product manager) — recorded in `decisions.md`'s `## Human Approval` section. Iteration 2 will close the loop once the two sign-off comments land and the runbook PR merges.
