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
# decision_dimensions: ["impact", "confidence", "cost"]   # optional — override the decider's default score-dimensions. Defaults to ["impact", "confidence", "cost"]; "reversible" is a separate Y/N gate field, not a scoring axis. See docs/customizing.md and skills/_shared/goal-state.md.
#
# --- hard-stop caps (optional — defaults are conservative) ---
# max_iterations: 25                      # default 25; surfaces AskUserQuestion at 80% threshold. Recurring goals can raise; one-shot goals rarely need >5.
# max_consecutive_rejects: 3              # default 3; surfaces if 3 decision sets in a row are rejected at the act gate. Bounds the decision-quality death spiral.
# max_failed_acts: 5                      # default 5 across the goal's lifetime. Bounds the act-quality death spiral.
---

# Goal — <goal-slug>

Canonical state for this goal. **Two-writer ownership** (matches the matrix at [`../skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) §"Ownership matrix"): the **`set-goal`** skill writes the body sections at creation and during amend mode (Intent / Constraints / Acceptance Criteria / Mode & Cadence / Observe Sources / Act Gate Policy); the **`goal-orchestrator`** subagent writes the frontmatter transitions (`status`, `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review`) and the `## History` table. Phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) read this file but never write it.

**Body-length cap: 3500 characters** (frontmatter excluded). Enforced by `scripts/check-goal-length.sh`. A goal that needs more body than that is usually doing too much — split it.

## Intent

<Plain-language statement of the outcome wanted. Why this goal exists. Two or three sentences max.>

## Constraints

- <Hard limit (time, budget, scope, policy) — required.>
- <Constraint on what must not change.>
- <Optional: tempo, escalation rule, blackout windows.>

## Acceptance Criteria

Each item must be falsifiable — an outside observer can verify met or unmet. The recommended shape is one of the five EARS patterns documented in [`acceptance-criteria-template.md`](acceptance-criteria-template.md) (Ubiquitous, Event-driven, State-driven, Optional feature, Unwanted behaviour). Free-form is allowed, but carries an explicit deviation reason per that template's "When EARS does not fit" section.

1. <Criterion 1 — observable, binary or measurable. Recommended shape: EARS Ubiquitous / Event-driven / State-driven / Optional feature / Unwanted behaviour.>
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

## Health

Hard-stop counters. Updated by `goal-orchestrator` on every phase transition. See [`../docs/method.md` §Hard-stop gates](../docs/method.md#hard-stop-gates).

- **Iteration count:** <n> of <max_iterations> (default 25)
- **Consecutive rejects:** <n> of <max_consecutive_rejects> (default 3)
- **Failed acts (lifetime):** <n> of <max_failed_acts> (default 5)
- **Hard-stop status:** <healthy | approaching-cap | at-cap | over-cap-amend-pending>

## History

| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
| <n> | <scope | observe | orient | decide | act | review | closed> | <ISO-8601> | <ISO-8601> | <continue | close-met | close-abandon | amend | free text for in-iteration phases> | <relative path to artifact produced> |
