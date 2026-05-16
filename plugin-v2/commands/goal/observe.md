---
description: Run the Observe phase for a goal — scan configured sources in parallel and emit a timestamped observations artifact.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep, Bash, WebFetch, WebSearch, AskUserQuestion]
---

# /goal:observe

Run the **Observe** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

0. **Orient the user first.** Before dispatching anything, surface a one-line orientation: *"About to run Observe on `<N>` declared source(s). Each `observer` will write raw signals to `goals/<slug>/observations/`. This usually takes 20–60 seconds per source; parallel observers fan out concurrently. You'll see a summary when the phase completes."*
1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - Goal gate is signed (`goal_signed_off: true`); if not, stop and recommend `/goal:start` or surface the sign-off prompt.
   - `current_phase` is `scope` (the post-`set-goal` entry state for a freshly signed goal), `review` (last iteration just closed with `continue`), or `observe` (resume). If the phase is `orient`, `decide`, or `act`, warn the user — Observe should not re-run mid-iteration unless they explicitly want to refresh signals.
3. Invoke the [`observe`](../../skills/observe/SKILL.md) skill. The skill:
   - Reads the goal's declared observe sources from `goal-state.md`.
   - Dispatches one `observer` subagent per source, in parallel where supported.
   - Each `observer` writes raw signals into `goals/<slug>/observations/<iso-timestamp>--<src-id>.md` (double dash separates the timestamp from the source id; the orienter relies on this pattern to group per-iteration source files). Per-signal dedup and cross-source merging are the orienter's job, not the observe skill's.
   - On fan-in, the skill dispatches `goal-orchestrator` to set `current_phase: orient`, bump `iteration` when this is the first Observe of a new cycle, and append a single `## History` row citing the observation timestamp and the list of per-source files.
4. **`/goal:observe` writes nothing to `goal-state.md`**; state transitions are owned by `goal-orchestrator` and dispatched by the `observe` skill.
5. Print a summary: number of sources scanned, number of signals captured, observation file paths (one per source), and the next recommended command (`/goal:orient <slug>`).
   - Then render a single plain-English line: *"Captured `<N>` signals across `<K>` source(s); flagged `<M>` as deltas vs. prior iteration. Next: Orient will synthesise these against your acceptance criteria."* This complements the technical paths above; it does not replace them.

## Don't

- Don't synthesise or interpret signals here — that is Orient's job. Observers report raw, source-attributed facts only.
- Don't edit `orientation.md`, `decisions.md`, or any other phase's artifact. Observe writes only under `observations/` and updates `goal-state.md`.
- Don't fan out to sources not declared in `goal-state.md`. New sources require a goal amendment.
