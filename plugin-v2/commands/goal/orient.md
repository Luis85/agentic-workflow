---
description: Run the Orient phase for a goal — synthesise the latest observations against goal, history, and context, refreshing orientation.md.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write]
---

# /goal:orient

Run the **Orient** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `orient` (i.e. Observe has just completed). If the phase is anything else, stop and surface the mismatch — propose `/goal:observe <slug>` if the loop has not collected fresh signals yet.
3. Invoke the [`orient`](../../skills/orient/SKILL.md) skill. The skill:
   - Reads the most recent observations index under `goals/<slug>/observations/`.
   - Reads the prior `orientation.md` (if any) and any relevant history under `goals/<slug>/archive/`.
   - Dispatches the `orienter` subagent to synthesise: what changed, what it means against the goal's acceptance criteria, what is now uncertain, and which assumptions have been falsified.
   - The `orienter` overwrites `goals/<slug>/orientation.md` with the refreshed synthesis. The previous version is rolled into `goals/<slug>/archive/orientation/<iso-timestamp>.md`.
   - When the goal opted into **Parallel-observer dedup**, the `orienter` surfaces and resolves duplicate signals before emitting the synthesis.
4. Update `goal-state.md`: set `current_phase: decide`, append a hand-off note referencing the orientation timestamp.
5. Print a summary: key shifts since the last orientation, open uncertainties, and the next recommended command (`/goal:decide <slug>`).

## Don't

- Don't collect new signals. Orient consumes whatever Observe last produced; if signals are stale, the user should re-run `/goal:observe`.
- Don't propose actions. That is Decide's job. Orientation is interpretation, not prescription.
- Don't overwrite `goal-state.md` fields other than `current_phase` and the hand-off log.
