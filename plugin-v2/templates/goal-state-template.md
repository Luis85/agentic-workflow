---
slug: <goal-slug>
intent: <one-line statement of the outcome wanted>
mode: <one-shot | recurring>
cadence: <daily | weekly | null>          # null for one-shot
status: <draft | active | paused | done | cancelled>
current_phase: <scope | observe | orient | decide | act | review | closed>
iteration: 0
act_gate: <always | low-risk-auto | never>
created_at: <ISO-8601 timestamp>
updated_at: <ISO-8601 timestamp>
---

# Goal — <goal-slug>

Canonical state for this goal. Owned by `goal-orchestrator`. Other agents read; only the orchestrator writes here.

## Intent

<Plain-language statement of the outcome wanted. Why this goal exists. Two or three sentences max.>

## Constraints

- <Hard limit (time, budget, scope, policy) — required.>
- <Constraint on what must not change.>
- <Optional: tempo, escalation rule, blackout windows.>

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet.

1. <Criterion 1 — observable, binary or measurable.>
2. <Criterion 2.>
3. <Criterion 3.>

## Mode & Cadence

- **Mode:** <one-shot | recurring>
- **Cadence:** <e.g., daily 09:00 local, weekly Monday, ad-hoc, null>
- **Stop condition:** <how the loop ends — required for recurring goals.>

## Observe Sources

| id | type | target |
|---|---|---|
| <src-1> | <feed | repo | inbox | api | document | sensor | person> | <concrete target — URL, path, channel, contact> |
| <src-2> | <type> | <target> |

## Act Gate Policy

- **Default gate:** <always | low-risk-auto | never>
- **Reversible actions:** <auto-approve | human-approve>
- **Irreversible actions:** human-approve (non-negotiable)
- **Escalation contact:** <name or role>

## History

| iteration | started_at | ended_at | outcome |
|---|---|---|---|
| <n> | <ISO-8601> | <ISO-8601> | <continue | close-met | close-abandon | amend> |
