---
description: Run the Observe phase for a goal — scan configured sources in parallel and emit a timestamped observations artifact.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep, Bash, WebFetch, WebSearch]
---

# /goal:observe

Run the **Observe** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - Goal gate is signed (`goal_signed_off: true`); if not, stop and recommend `/goal:start` or surface the sign-off prompt.
   - `current_phase` is `scope` (the post-`set-goal` entry state for a freshly signed goal), `review` (last iteration just closed with `continue`), or `observe` (resume). If the phase is `orient`, `decide`, or `act`, warn the user — Observe should not re-run mid-iteration unless they explicitly want to refresh signals.
3. Invoke the [`observe`](../../skills/observe/SKILL.md) skill. The skill:
   - Reads the goal's declared observe sources from `goal-state.md`.
   - Dispatches one `observer` subagent per source, in parallel where supported.
   - Each `observer` writes raw signals into `goals/<slug>/observations/<iso-timestamp>-<source>.md`.
   - The skill merges per-source outputs into a single index entry under `goals/<slug>/observations/<iso-timestamp>.md` for the current iteration.
4. Update `goal-state.md`: set `current_phase: orient`, increment `iteration` if this is the first Observe of a new cycle, append a hand-off note referencing the observation timestamp.
5. Print a summary: number of sources scanned, number of signals captured, observation artifact path, and the next recommended command (`/goal:orient <slug>`).

## Don't

- Don't synthesise or interpret signals here — that is Orient's job. Observers report raw, source-attributed facts only.
- Don't edit `orientation.md`, `decisions.md`, or any other phase's artifact. Observe writes only under `observations/` and updates `goal-state.md`.
- Don't fan out to sources not declared in `goal-state.md`. New sources require a goal amendment.
