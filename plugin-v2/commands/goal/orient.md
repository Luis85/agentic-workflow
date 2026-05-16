---
description: Run the Orient phase for a goal — synthesise the latest observations against goal, history, and context, refreshing orientation.md.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, AskUserQuestion]
---

# /goal:orient

Run the **Orient** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set this command's preflight accepts), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. Paused and blocked goals are listed because they are legitimate resume entry points; the preflight gates them via `AskUserQuestion` before dispatching. Closed goals (`done | cancelled`) are not listed — they are terminal.

## Procedure

0. **Orient the user first.** Before dispatching, surface a one-line orientation: *"About to refresh `orientation.md`. The `orienter` reads this iteration's observations + the prior orientation + history, and synthesises against your acceptance criteria. The previous orientation will be archived. You'll see a summary of what changed."*
1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `orient` (i.e. Observe has just completed). If the phase is anything else, stop and surface the mismatch — propose `/goal:observe <slug>` if the loop has not collected fresh signals yet.
3. Invoke the [`orient`](../../skills/orient/SKILL.md) skill. The skill:
   - Reads the per-source observation files for the current iteration under `goals/<slug>/observations/<iso-timestamp>--<src-id>.md`.
   - Reads the prior `orientation.md` (if any) and any relevant history under `goals/<slug>/archive/`.
   - Dispatches the `orienter` subagent to synthesise: what changed, what it means against the goal's acceptance criteria, what is now uncertain, and which assumptions have been falsified.
   - The `orienter` archives the prior synthesis to `goals/<slug>/archive/orientation-<iso-timestamp>.md` then writes the refreshed `goals/<slug>/orientation.md`.
   - When the goal opted into **Parallel-observer dedup**, the orienter surfaces duplicate signals before emitting the synthesis (the `signal-deduper` subagent is consulted at Observe fan-in — see [`../../skills/observe/SKILL.md`](../../skills/observe/SKILL.md) §"Step 4a — Optional cross-source dedup (parallel observers only)").
   - On completion, the skill dispatches `goal-orchestrator` to set `current_phase: decide` and append a `## History` row citing the orientation timestamp.
4. **`/goal:orient` writes nothing to `goal-state.md`**; state transitions are owned by `goal-orchestrator` and dispatched by the `orient` skill.
5. Print a summary: key shifts since the last orientation, open uncertainties, and the next recommended command (`/goal:decide <slug>`).
   - Then render: *"Refreshed orientation. Found `<N>` new claims, `<M>` contradictions, `<K>` open questions. Next: Decide will propose actions to address them."* This complements the technical artifact list above; it does not replace it.

## Don't

- Don't collect new signals. Orient consumes whatever Observe last produced; if signals are stale, the user should re-run `/goal:observe`.
- Don't propose actions. That is Decide's job. Orientation is interpretation, not prescription.
- Don't overwrite `goal-state.md` fields other than `current_phase` and the hand-off log.
