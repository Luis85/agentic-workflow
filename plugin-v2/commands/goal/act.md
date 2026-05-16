---
description: Run the Act phase for a goal — execute the human-approved decision set and record exactly what happened in goals/<slug>/actions/.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Bash]
---

# /goal:act

Run the **Act** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `act`.
   - `pending_actions` is non-empty (the Act gate produced an approved set).
   - The latest decision block in `decisions.md` is marked `status: approved` (or has approved items).
   - If any of these fail, stop and surface the mismatch. Re-run `/goal:decide` if no approved set exists.
3. Invoke the [`act`](../../skills/act/SKILL.md) skill. The skill:
   - Reads the approved action set from `decisions.md` and `goal-state.md`.
   - For an independent action set, dispatches one `actor` subagent per action in parallel; for a dependent chain, dispatches sequentially.
   - Each `actor` executes its assigned action and writes `goals/<slug>/actions/<action-id>.md` recording: what was done, what changed, what was skipped, exit status, side-effects, and any artifact paths produced.
   - The skill reduces per-actor outputs into a summary entry and updates the matching decision block in `decisions.md` (each approved item moves to `status: done` or `status: failed` with a link to its action file).
   - The skill respects each action's `reversibility` flag — irreversible actions that have not been pre-authorised must abort with a clear error if encountered, not proceed.
4. Update `goal-state.md`: clear `pending_actions`, set `current_phase: review`, append a hand-off note listing the executed action IDs.
5. Print a summary: actions executed, actions failed, actions skipped (with reasons), and the next recommended command (`/goal:review <slug>`).

## Don't

- Don't execute anything that was not explicitly approved at the Act gate. Drifting scope is the most common failure mode here.
- Don't fabricate success. If an `actor` cannot complete its action, the action file must record the failure verbatim and the decision moves to `status: failed`.
- Don't update `orientation.md` or `decisions.md` outside the structured status transition. Each phase writes only its own artifacts.
