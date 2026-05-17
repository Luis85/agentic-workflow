---
title: "EXAMPLE — Goal State — hello-loop"
description: "EXAMPLE — seed for /goal:welcome's hello-world path. The welcome skill copies this file into goals/hello-loop/goal-state.md (stripping example: true and the body notice) so a brand-new user can run one full iteration end-to-end."
example: true
slug: hello-loop
aliases:
  - "Confirm the goal-loop plugin runs end-to-end in this project."
intent: "Confirm the goal-loop plugin runs end-to-end in this project."
constraints:
  - Do not edit anything outside goals/hello-loop/.
  - Complete in one iteration.
acceptance_criteria:
  - goals/hello-loop/goal-state.md exists with goal_signed_off true.
  - Exactly one observation file is produced under goals/hello-loop/observations/.
  - A review file is produced under goals/hello-loop/reviews/ with outcome close-met.
mode: one-shot
cadence: null
observe_sources:
  - id: hello-folder
    type: document
    target: goals/hello-loop/
act_gate: always
status: draft
current_phase: scope
iteration: 0
goal_signed_off: false
created_at: 2026-05-16T00:00:00Z
updated_at: 2026-05-16T00:00:00Z
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/draft
  - goal-loop/phase/scope
---

# Goal — hello-loop

> [!warning] Example only — do not consume
> Seed for `/goal:welcome`'s hello-world path. The welcome skill copies this file into `goals/hello-loop/goal-state.md` (removing the `example: true` frontmatter line and this body notice) so a brand-new user can run one full iteration end-to-end. Do not point a live orchestrator at this file directly; let the welcome skill scaffold a clean copy.

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

Confirm the `goal-loop` plugin runs end-to-end in this project. A first-time user needs to see one observation written, one orientation refreshed, one decision proposed, one action executed, and one review closed — all bounded inside `goals/hello-loop/`. The goal is deliberately trivial so the user can focus on the loop mechanics, not the domain.

## Constraints

- Do not edit anything outside `goals/hello-loop/`.
- Complete in one iteration.

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. `goals/hello-loop/goal-state.md` exists with `goal_signed_off: true`.
2. Exactly one observation file is produced under `goals/hello-loop/observations/`.
3. A review file is produced under `goals/hello-loop/reviews/` with outcome `close-met`.

## Mode & Cadence

- **Mode:** one-shot
- **Cadence:** null
- **Stop condition:** all three acceptance criteria met, or the goal is explicitly abandoned with rationale.

## Observe Sources

| id | type | target |
|---|---|---|
| hello-folder | document | `goals/hello-loop/` |

## Act Gate Policy

- **Default gate:** always
- **Reversible actions:** human-approve (every action gated, even the trivial ones — the point is to exercise the gate).
- **Irreversible actions:** human-approve (non-negotiable).
- **Escalation contact:** the user driving the welcome flow.

## Health

- **Iteration count:** 0 of 25 (default `max_iterations`)
- **Consecutive rejects:** 0 of 3 (default `max_consecutive_rejects`)
- **Failed acts (lifetime):** 0 of 5 (default `max_failed_acts`)
- **Hard-stop status:** healthy

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
