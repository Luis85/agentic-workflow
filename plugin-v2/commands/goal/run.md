---
description: Drive a full Goal Loop iteration end-to-end — Observe → Orient → Decide → human gate → Act → Review.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep, Bash, WebFetch, WebSearch, AskUserQuestion]
---

# /goal:run

Drive one full iteration of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set this command's preflight accepts), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. Paused and blocked goals are listed because they are legitimate resume entry points; the preflight gates them via `AskUserQuestion` before dispatching. Closed goals (`done | cancelled`) are not listed — they are terminal.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `goal_signed_off: true` (the Goal gate is signed). If not, stop and recommend `/goal:start <slug>` to complete sign-off.
   - `status` is in `{active, paused, blocked}` (the resumable set; matches the input-contract picker). If `status: paused`, surface via `AskUserQuestion`: `Resume the goal — set status: active and continue from current_phase` (Recommended; dispatches `goal-orchestrator` to flip `paused → active` before running the iteration) / `Inspect first — exit, recommend /goal:status <slug>` / `Cancel`. If `status: blocked`, surface the latest `## History` blocker row first and ask: `Blocker resolved — resume and continue` / `Still blocked — pause to investigate` / `Cancel`. On resume, `goal-orchestrator` flips the status before the iteration runs. If `status: done | cancelled`, surface that and stop (terminal goals route through `/goal:start <closed-slug>` revive or `/goal:start <new-slug>` fresh).
   - `current_phase` is a valid iteration-entry value — `scope` (post-`set-goal` first run) or `observe` (`review-loop` already applied a `continue` outcome and the orchestrator advanced to `observe` per the canonical state model). `review` is **not** a valid entry: it means the prior iteration's review verdict has not been finalised yet — running `/goal:run` from `review` would start a fresh Observe pass before closure and desynchronise the iteration history. If `current_phase` is `review`, stop and recommend `/goal:review <slug>` to close the in-flight iteration first. If `current_phase` is `orient`, `decide`, or `act`, the goal is mid-iteration — stop and recommend either `/goal:<current_phase> <slug>` to resume that phase or `/goal:status <slug>` to inspect first. `/goal:run` does not restart an in-flight iteration.
3. Invoke the [`goal-loop`](../../skills/goal-loop/SKILL.md) skill. The skill sequences the iteration by dispatching the per-phase skills in order; each per-phase skill dispatches its specialist subagent and (on phase completion) dispatches `goal-orchestrator` to advance state. `goal-loop` itself does not write `goal-state.md`. The per-phase skills are:
   - **Observe** — [`observe`](../../skills/observe/SKILL.md) dispatches one `observer` per declared source (parallel where supported). Each observer writes its own file at `goals/<slug>/observations/<iso-timestamp>--<src-id>.md` (the double-dash separates the iteration timestamp from the source id; the orienter relies on this pattern to group per-iteration source files). When exactly one source is declared, the source-id suffix may be omitted (`<iso-timestamp>.md`). When N ≥ 2 observers ran in parallel and the goal opted into cross-source dedup, [`signal-deduper`](../../agents/signal-deduper.md) also writes a merged view at `<iso-timestamp>--_merged.md` (double-dash + leading-underscore prefix on `_merged`).
   - **Orient** — [`orient`](../../skills/orient/SKILL.md) dispatches the `orienter` to refresh `goals/<slug>/orientation.md`.
   - **Decide** — [`decide`](../../skills/decide/SKILL.md) dispatches the `decider` to append a ranked action set to `goals/<slug>/decisions.md`.
   - **Act gate** — [`decide`](../../skills/decide/SKILL.md) presents the proposed set to the user and captures the verdict in the decision set's `## Human Approval` section; the goal's `act_gate` policy may auto-approve reversible items, but irreversible actions always require explicit confirmation.
   - **Act** — [`act`](../../skills/act/SKILL.md) dispatches one `actor` per approved action (fan-out where independent), recording each under `goals/<slug>/actions/iter-<n>/`.
   - **Review** — [`review-loop`](../../skills/review-loop/SKILL.md) dispatches the `loop-reviewer` to grade against acceptance criteria and write `goals/<slug>/reviews/<iso-timestamp>.md`.
4. After the `goal-loop` skill returns, the iteration is fully closed — `review-loop` has already applied the verdict via `goal-orchestrator` (state, history row, status flip on terminal outcomes). `/goal:run` writes nothing to `goal-state.md`.
5. Print a summary: iteration number, phase artifacts written, both gate outcomes (Act gate via `decide`, loop outcome via `review-loop` — one of `continue | close-met | close-abandon | amend`), final state, and the next recommended command:
   - `continue` → `/goal:run <slug>` (or wait for next cadence).
   - `close-met` or `close-abandon` → `/goal:status <slug>` to confirm final state.
   - `amend` → `/goal:amend <slug>` to re-sign the contract.

## Don't

- Don't run any phase outside the `goal-loop` skill from this command. The skill sequences phases and gates; bypassing it breaks phase isolation and the audit trail.
- Don't proceed past the Act gate without explicit human approval for any irreversible action. Even with `act_gate: low-risk-auto`, irreversible items always require a human signal.
- Don't combine iterations. Each `/goal:run` invocation is exactly one Observe→Review pass. To run continuously, invoke again (or rely on cadence for recurring goals — see [`../../docs/cadence-recipes.md`](../../docs/cadence-recipes.md)).
- Don't redefine the goal in flight. If Orient or Review reveals a defect in acceptance criteria, the `review-loop` skill surfaces an `amend` outcome and routes through `set-goal` — `/goal:run` never rewrites `goal-state.md` itself.
- Don't re-apply the loop outcome here. `review-loop` has already done it; doing it twice writes duplicate `## History` rows.
