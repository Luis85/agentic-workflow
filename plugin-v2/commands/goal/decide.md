---
description: Run the Decide phase for a goal — propose a ranked action set from the current orientation and gate with the user before Act.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write]
---

# /goal:decide

Run the **Decide** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `decide` (i.e. Orient has just completed). If not, stop and surface the mismatch.
   - The orientation under `goals/<slug>/orientation.md` is fresh (its timestamp matches the latest hand-off note).
3. Invoke the [`decide`](../../skills/decide/SKILL.md) skill. The skill:
   - Reads `orientation.md`, the goal's acceptance criteria, and any prior decision sets under `decisions.md`.
   - Dispatches the `decider` subagent to produce a **ranked action set** for this iteration: each item carries a one-line rationale, an impact estimate, a confidence rating, and a reversibility flag.
   - Appends the proposed set to `goals/<slug>/decisions.md` under a new dated heading. The block is marked `status: proposed` until the human gate resolves it.
4. **Act gate (non-negotiable).** Present the proposed action set to the user and ask for sign-off. The user may:
   - **Approve all** — mark the block `status: approved`, list the action IDs in `goal-state.md` under `pending_actions`.
   - **Approve subset** — mark approved items individually, leave the rest `status: deferred` with a note.
   - **Reject** — mark `status: rejected`, append a rationale, and propose `/goal:orient <slug>` to re-synthesise.
   - When the goal's `act_gate_policy` allows auto-approval of reversible, low-risk actions, those may be marked approved automatically — but the human is still shown the set and can override.
5. Update `goal-state.md`: set `current_phase: act` if any action was approved, otherwise keep `current_phase: decide` (or roll back to `orient` if the user requested re-synthesis). Append a hand-off note.
6. Print a summary: number of actions proposed, number approved, gating outcome, and the next recommended command (`/goal:act <slug>`) or remediation step.

## Don't

- Don't execute any action. Decide ends at human sign-off; execution belongs to `/goal:act`.
- Don't silently amend the goal. If the orientation reveals the goal is wrong, surface that as an `amend` proposal for the user — do not redefine acceptance criteria in flight.
- Don't append to `decisions.md` outside the dated block format. The append-only log is the audit trail; reviewers depend on it.
