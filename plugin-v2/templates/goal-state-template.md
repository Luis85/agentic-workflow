---
slug: <goal-slug>
# aliases: [<intent first line>]   # optional — surfaces the goal in Obsidian quick-switcher by intent
intent: <one-line statement of the outcome wanted>
constraints:
  - <hard limit (time, budget, scope, policy) — at least one required>
acceptance_criteria:
  - <falsifiable criterion 1 — an outside observer can verify met / unmet>
  - <falsifiable criterion 2 — observable, binary or measurable>
mode: <one-shot | recurring>
cadence: <daily | weekly | null>          # null for one-shot
observe_sources:
  - id: <src-1>
    type: <document | inbox | feed | person | archive | record | dataset | api | repo | sensor | command>
    target: <concrete target — URL, path, channel, query, contact>
act_gate: <always | low-risk-auto | never>
status: <draft | active | paused | blocked | done | cancelled>
current_phase: <scope | observe | orient | decide | act | review | closed>
iteration: 0
tags:
  - goal-loop/artifact/goal-state
  - goal-loop/status/<status>
  - goal-loop/phase/<current_phase>
goal_signed_off: false
created_at: <YYYY-MM-DDTHH:MM:SSZ>
updated_at: <YYYY-MM-DDTHH:MM:SSZ>

# --- optional frontmatter (uncomment as needed) ---
# escalation_contact: <name or role to escalate to on block>
# parallel_observe: true                  # defaults to true when more than one observe source is declared
# parallel_act: false                     # defaults to false; opt in for fan-out across independent approved actions
# last_review: reviews/<iso-timestamp>.md # relative path; appended after Review
# decision_dimensions: ["impact", "confidence", "cost", "reversibility"]   # optional — override the decider's default ranking dimensions; see docs/customizing.md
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
| <src-1> | <document | inbox | feed | person | archive | record | dataset | api | repo | sensor | command> | <concrete target — URL, path, channel, contact> |
| <src-2> | <type> | <target> |

## Act Gate Policy

- **Default gate:** <always | low-risk-auto | never>
- **Reversible actions:** <auto-approve | human-approve>
- **Irreversible actions:** human-approve (non-negotiable)
- **Escalation contact:** <name or role>

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| <n> | <scope | observe | orient | decide | act | review | closed> | <ISO-8601> | <ISO-8601> | <continue | close-met | close-abandon | amend | free text for in-iteration phases> | <relative path to artifact produced> |
