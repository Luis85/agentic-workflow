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
3. Invoke the [`goal-loop`](../../skills/goal-loop/SKILL.md) skill. The skill spawns the `goal-orchestrator` subagent, which sequences the iteration:
   - **Observe** — dispatch one `observer` per declared source (parallel where supported), merge into `goals/<slug>/observations/<iso-timestamp>.md`.
   - **Orient** — dispatch the `orienter` to refresh `goals/<slug>/orientation.md`.
   - **Decide** — dispatch the `decider` to append a ranked action set to `goals/<slug>/decisions.md`.
   - **Act gate** — present the proposed set to the user; honour `act_gate_policy` for any reversible, pre-authorised items.
   - **Act** — dispatch one `actor` per approved action (fan-out where independent), record each under `goals/<slug>/actions/`.
   - **Review** — dispatch the `loop-reviewer` to grade against acceptance criteria and write `goals/<slug>/reviews/<iso-timestamp>.md`.
   - The orchestrator owns `goal-state.md`: it updates `current_phase`, `iteration`, `pending_actions`, and the hand-off log between phases. It writes no phase artifacts directly.
4. Surface the loop outcome to the user: per-criterion verdict, recommended next outcome (continue / closed / amend), and the artifact paths produced.
5. Apply the user's outcome decision exactly as `/goal:review` would: continue (re-arm for the next iteration), close (set `status: done` or `cancelled`), or amend (re-sign the contract before any further iteration).
6. Print a summary: iteration number, phase artifacts written, gate outcomes (Act gate, Outcome gate), final state, and the next recommended command.

## Don't

- Don't run any phase outside the orchestrator. The orchestrator gates and dispatches; bypassing it breaks phase isolation and the audit trail.
- Don't proceed past the Act gate without explicit human approval for any irreversible action. Even with `act_gate_policy: auto-reversible`, irreversible items always require a human signal.
- Don't combine iterations. Each `/goal:run` invocation is exactly one Observe→Review pass. To run continuously, invoke again (or rely on cadence for recurring goals).
- Don't redefine the goal in flight. If Orient or Review reveals a defect in acceptance criteria, surface an amendment proposal — do not silently rewrite `goal-state.md`.
