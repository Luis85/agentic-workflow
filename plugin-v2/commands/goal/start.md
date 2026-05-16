---
description: Bootstrap a new goal — scaffold goals/<slug>/ and run the set-goal skill to define intent, constraints, acceptance, mode, and cadence.
argument-hint: <goal-slug> [intent]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
---

# /goal:start

Bootstrap a new goal.

## Inputs

- `$1` — goal slug (kebab-case, required). e.g. `daily-brief-project-x`, `incident-checkout-500s`, `release-1-2-3`.
- `$2` — short intent statement (optional). One sentence of what outcome is wanted. If omitted, the `set-goal` skill will elicit it interactively.

This command is the single entry point for **new** goals. For amendments to an existing goal, prefer [`/goal:amend`](amend.md) (the dedicated amend command); `/goal:start <existing-slug>` still works in amend mode as a fallback for back-compat. `/goal:review` and `/goal:close` route the `amend` outcome through `/goal:amend` first.

## Procedure

1. If `$1` is missing, ask for it.
2. Detect whether `goals/$1/` already exists. Three cases:
   - **New goal (`goals/$1/` does not exist)** — proceed to step 4.
   - **Existing active goal (`goals/$1/goal-state.md` present, `status: active | paused | blocked`)** — surface the current state via `AskUserQuestion`: `Amend the goal` (Recommended when called from `/goal:review` or `/goal:close` with `amend`) / `Inspect status only` / `Pick a different slug`. On `Amend`, skip the directory scaffold and jump to step 5 with `mode: amend`. On `Inspect`, recommend `/goal:status $1` and stop. On `Pick a different slug`, ask for a new slug and restart.
   - **Closed goal (`status: done | cancelled`)** — surface that and ask `Reopen via amend` / `Pick a different slug` / `Stop`. On reopen, jump to step 5 with `mode: amend` and prepare to set `status: active` after the gate signs.
3. **Compose check.** Scan `session-goals/*.md` for an active session goal. If present, surface via `AskUserQuestion`:
   - `Continue with Goal Loop start — the session goal stays active` (Recommended)
   - `Clear the session goal first via /set-goal --clear, then resume here`
   Do not auto-clear the session goal.
4. (New goals only.) Create the directory `goals/$1/` (Bash, `mkdir -p`), plus the standard sub-directories: `goals/$1/observations/`, `goals/$1/actions/`, `goals/$1/reviews/`, `goals/$1/archive/`.
5. Invoke the [`set-goal`](../../skills/set-goal/SKILL.md) skill. Pass `slug: $1`, `intent: $2` (when provided), and `mode: create | amend` per step 2.
   - **Create mode** — walks the user through intent, constraints, acceptance criteria, mode (one-shot vs recurring), cadence (for recurring), observe sources, and act-gate policy. Writes `goals/$1/goal-state.md` with `current_phase: scope` and `iteration: 0` (per the [`_shared/goal-state.md`](../../skills/_shared/goal-state.md) schema; the first Observe transitions it to `observe`).
   - **Amend mode** — reads the existing `goals/$1/goal-state.md`, presents each scope section in turn, and lets the user accept, edit, or replace it. Bumps `updated_at` and applies the scope-section changes; **does not append an `## History` row** — `set-goal`'s own contract preserves `## History` verbatim in amend mode (see [`../../skills/set-goal/SKILL.md`](../../skills/set-goal/SKILL.md) §"Outputs"). Never silently overwrites — every changed section is shown back for re-confirmation.
   - Both modes surface the resulting goal for human sign-off (the **Goal gate**). The first (or next) loop iteration must not run until the user approves the contract.
6. **Amend path only — orchestrator hand-off.** When step 5 ran in amend mode, dispatch [`goal-orchestrator`](../../agents/goal-orchestrator.md) to (a) append an `amend` row to `## History` citing the section(s) changed and `outcome: amend`, and (b) set `current_phase: scope` to re-bracket the goal gate. Without this step the amendment lands in the body but leaves no audit trail — matching the behaviour of the dedicated [`/goal:amend`](amend.md) command. Skip this step on the create path; `current_phase: scope` is already set by `set-goal` for new goals.
7. Print a summary: goal slug, create-or-amend, mode, cadence, number of observe sources, act-gate policy, and the next recommended command:
   - New / amended one-shot goal → `/goal:run $1`.
   - New / amended recurring goal → `/goal:run $1` to drive the first iteration, or `/goal:observe $1` to start the loop manually.
   - Reopened goal → `/goal:run $1` after the Goal gate signs.

## Don't

- Don't run any loop phase from this command. `/goal:start` is bootstrap only — Observe/Orient/Decide/Act all require the Goal gate to have been signed first.
- Don't invent acceptance criteria. If the user cannot state observable conditions, the `set-goal` skill must surface that as a clarification, not paper over it.
- Don't write into `goals/<slug>/` artifacts other than `goal-state.md` and the empty directory shells. Phase artifacts are written by their own commands.
