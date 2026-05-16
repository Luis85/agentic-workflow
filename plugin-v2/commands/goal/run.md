---
description: Drive a full Goal Loop iteration end-to-end — Observe → Orient → Decide → human gate → Act → Review.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep, Bash, WebFetch, WebSearch]
---

# /goal:run

Drive one full iteration of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `goal_signed_off: true` (the Goal gate is signed). If not, stop and recommend `/goal:start <slug>` to complete sign-off.
   - `status: active`. If `done` or `cancelled`, surface that and stop.
   - `current_phase` is a valid iteration-entry value — `scope` (post-`set-goal` first run), `observe` (resume), or `review` (last iteration closed with `continue`). If `current_phase` is `orient`, `decide`, or `act`, the goal is mid-iteration — stop and recommend either `/goal:<current_phase> <slug>` to resume that phase or `/goal:status <slug>` to inspect first. `/goal:run` does not restart an in-flight iteration.
3. Invoke the [`goal-loop`](../../skills/goal-loop/SKILL.md) skill. The skill sequences the iteration by dispatching the per-phase skills in order; each per-phase skill dispatches its specialist subagent and (on phase completion) dispatches `goal-orchestrator` to advance state. `goal-loop` itself does not write `goal-state.md`. The per-phase skills are:
   - **Observe** — [`observe`](../../skills/observe/SKILL.md) dispatches one `observer` per declared source (parallel where supported), merging into `goals/<slug>/observations/<iso-timestamp>.md`.
   - **Orient** — [`orient`](../../skills/orient/SKILL.md) dispatches the `orienter` to refresh `goals/<slug>/orientation.md`.
   - **Decide** — [`decide`](../../skills/decide/SKILL.md) dispatches the `decider` to append a ranked action set to `goals/<slug>/decisions.md`.
   - **Act gate** — [`decide`](../../skills/decide/SKILL.md) presents the proposed set to the user and captures the verdict in the decision set's `## Human Approval` section; the goal's `act_gate` policy may auto-approve reversible items, but irreversible actions always require explicit confirmation.
   - **Act** — [`act`](../../skills/act/SKILL.md) dispatches one `actor` per approved action (fan-out where independent), recording each under `goals/<slug>/actions/`.
   - **Review** — [`review-loop`](../../skills/review-loop/SKILL.md) dispatches the `loop-reviewer` to grade against acceptance criteria and write `goals/<slug>/reviews/<iso-timestamp>.md`.
4. Surface the loop outcome to the user: per-criterion verdict, recommended next outcome (continue / closed / amend), and the artifact paths produced.
5. Apply the user's outcome decision exactly as `/goal:review` would: continue (re-arm for the next iteration), close (set `status: done` or `cancelled`), or amend (re-sign the contract before any further iteration).
6. Print a summary: iteration number, phase artifacts written, gate outcomes (Act gate, Outcome gate), final state, and the next recommended command.

## Don't

- Don't run any phase outside the orchestrator. The orchestrator gates and dispatches; bypassing it breaks phase isolation and the audit trail.
- Don't proceed past the Act gate without explicit human approval for any irreversible action. Even with `act_gate: low-risk-auto`, irreversible items always require a human signal.
- Don't combine iterations. Each `/goal:run` invocation is exactly one Observe→Review pass. To run continuously, invoke again (or rely on cadence for recurring goals).
- Don't redefine the goal in flight. If Orient or Review reveals a defect in acceptance criteria, surface an amendment proposal — do not silently rewrite `goal-state.md`.
