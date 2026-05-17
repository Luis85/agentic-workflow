---
description: Run the Act phase for a goal — execute the human-approved decision set and record exactly what happened in goals/<slug>/actions/iter-<n>/.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
---

# /goal:act

Run the **Act** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set this command's preflight accepts), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. Paused and blocked goals are listed because they are legitimate resume entry points; the preflight gates them via `AskUserQuestion` before dispatching. Closed goals (`done | cancelled`) are not listed — they are terminal.

## Procedure

0. **Orient the user first.** Before dispatching, surface a one-line orientation: *"About to execute the approved actions. Each `actor` runs exactly one approved item; nothing outside the approved subset will run. Irreversible items that you explicitly confirmed will run with rollback plans on file."*
1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `act`.
   - The latest decision set in `goals/<slug>/decisions.md` has a filled `## Human Approval` section (approver, ISO-8601 timestamp, approved-id list). This is the canonical record of the act gate per [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"Ownership matrix"; no other field is required.
   - The orchestrator has appended a `## History` row for the current iteration recording the act-gate outcome (citing the decision-set entry) — that row is the secondary audit signal that the gate cleared.
   - If any of these fail, stop and surface the mismatch. Re-run `/goal:decide` if no approved set exists.
3. Invoke the [`act`](../../skills/act/SKILL.md) skill. The skill:
   - Reads the approved action subset from the `## Human Approval` section of the latest decision set in `decisions.md`.
   - For an independent action set, dispatches one `actor` subagent per action in parallel; for a dependent chain, dispatches sequentially.
   - Each `actor` executes its assigned action and writes `goals/<slug>/actions/iter-<n>/<action-id>.md` recording: what was done, what changed, what was skipped, exit status, side-effects, and any artifact paths produced. The `iter-<n>/` namespace prevents recurring goals from overwriting prior-iteration evidence.
   - The skill reduces per-actor outputs into a per-iteration summary and (via the decider's template contract) marks each approved item `done` / `partial` / `stopped` / `blocked` / `failed` with a link to its action file.
   - The skill respects each action's `reversible` flag — irreversible actions that have not been explicitly confirmed at the act gate abort with a clear error if encountered, not proceed.
4. The `act` skill dispatches `goal-orchestrator` to set `current_phase: review` and append a fan-in `## History` row listing the executed action IDs. The `/goal:act` command itself writes nothing to `goal-state.md`.
5. Print a summary: actions executed, actions failed, actions skipped (with reasons), and the next recommended command (`/goal:review <slug>`).
   - Then render: *"Executed `<N>`/`<M>` approved actions: `<done>`=…, `<partial>`=…, `<stopped>`=…, `<failed>`=…. Next: Review will grade against acceptance criteria."* This complements the technical summary above; it does not replace it.

## Don't

- Don't execute anything that was not explicitly approved at the Act gate. Drifting scope is the most common failure mode here.
- Don't fabricate success. If an `actor` cannot complete its action, the action file must record the failure verbatim and the decision moves to `status: failed`.
- Don't update `orientation.md` or `decisions.md` outside the structured status transition. Each phase writes only its own artifacts.
