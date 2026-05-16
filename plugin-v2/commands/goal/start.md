---
description: Bootstrap a new goal — scaffold goals/<slug>/ and run the set-goal skill to define intent, constraints, acceptance, mode, and cadence.
argument-hint: <goal-slug> [intent]
allowed-tools: [Read, Edit, Write, Bash]
---

# /goal:start

Bootstrap a new goal.

## Inputs

- `$1` — goal slug (kebab-case, required). e.g. `daily-brief-project-x`, `incident-checkout-500s`, `release-1-2-3`.
- `$2` — short intent statement (optional). One sentence of what outcome is wanted. If omitted, the `set-goal` skill will elicit it interactively.

## Procedure

1. If `$1` is missing, ask for it.
2. Refuse to overwrite an existing goal: if `goals/$1/` already exists, surface its current state and stop. Suggest `/goal:status $1` or a different slug.
3. Create the directory `goals/$1/` (Bash, `mkdir -p`), plus the standard sub-directories: `goals/$1/observations/`, `goals/$1/actions/`, `goals/$1/reviews/`, `goals/$1/archive/`.
4. Invoke the [`set-goal`](../../skills/set-goal/SKILL.md) skill. Pass `slug: $1` and `intent: $2` (when provided). The skill:
   - Walks the user through intent, constraints, acceptance criteria, mode (one-shot vs recurring), cadence (for recurring), observe sources, and act-gate policy.
   - Writes `goals/$1/goal-state.md` with `current_phase: goal` and `iteration: 0`.
   - Surfaces the goal for human sign-off (the **Goal gate**). The first loop iteration must not run until the user approves the contract.
5. Print a summary: goal slug, mode, cadence, number of observe sources, act-gate policy, and the next recommended command:
   - One-shot goal → `/goal:run $1`.
   - Recurring goal → `/goal:run $1` to drive the first iteration, or `/goal:observe $1` to start the loop manually.

## Don't

- Don't run any loop phase from this command. `/goal:start` is bootstrap only — Observe/Orient/Decide/Act all require the Goal gate to have been signed first.
- Don't invent acceptance criteria. If the user cannot state observable conditions, the `set-goal` skill must surface that as a clarification, not paper over it.
- Don't write into `goals/<slug>/` artifacts other than `goal-state.md` and the empty directory shells. Phase artifacts are written by their own commands.
