---
description: Manually close a goal with outcome met, abandoned, or amend. Wraps the review-loop skill in close-only mode.
argument-hint: [goal-slug] [outcome]
allowed-tools: [Read, Edit, Write]
---

# /goal:close

Manually close (or amend) a goal without running a full Review phase. Use when the loop has reached a terminal state outside the normal cycle — for example, the user decides to abandon the goal, the goal's criteria are obviously met from external evidence, or the user wants to amend the contract before the next iteration.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.
- `$2` — outcome (optional, one of `met`, `abandoned`, `amend`). If omitted, ask the user to choose.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Resolve the outcome from `$2` or by prompting the user. Validate it is one of `met | abandoned | amend`; reject any other value.
3. Read `goals/<slug>/goal-state.md`. Confirm the goal is currently `status: active`. If it is already `done` or `cancelled`, surface that and stop — re-opening a closed goal requires explicit amendment, not `/goal:close`.
4. Invoke the [`review-loop`](../../skills/review-loop/SKILL.md) skill in **close-only mode**. Pass `slug: <slug>`, `outcome: <met|abandoned|amend>`, and a short rationale collected from the user. The skill:
   - Dispatches the `loop-reviewer` subagent to author a closing review under `goals/<slug>/reviews/<iso-timestamp>-close.md`. The reviewer references each acceptance criterion explicitly and records the user-stated rationale verbatim.
   - For `outcome: met` — the reviewer must affirm each acceptance criterion is `met` (or `not applicable` with rationale). If any criterion cannot be affirmed, the skill surfaces a warning and asks the user to confirm an exceptional close.
   - For `outcome: abandoned` — the reviewer records the abandonment rationale; criteria states stay as-is.
   - For `outcome: amend` — the reviewer captures the proposed amendment scope; the goal is **not** closed. Control returns to the user to re-invoke `/goal:start <slug>` in amend mode or edit `goal-state.md` and re-sign the Goal gate.
5. Update `goal-state.md`:
   - `met` → `status: done`, `closed_at: <iso-timestamp>`, link the closing review.
   - `abandoned` → `status: cancelled`, `closed_at: <iso-timestamp>`, link the closing review and rationale.
   - `amend` → leave `status: active`, set `current_phase: goal` (re-entry to the Goal gate), record the pending amendment.
6. Print a summary: outcome, closing review path, and the next recommended command (`/goal:status <slug>` for terminal states, or the amendment flow).

## Don't

- Don't close a goal silently. Every close writes a review artifact and updates `goal-state.md` — no terminal state without an audit trail.
- Don't mark a goal `met` without per-criterion affirmation. If criteria cannot be checked, prefer `amend` or surface the gap for the user.
- Don't run any phase work (Observe / Orient / Decide / Act) from this command. `/goal:close` is review-only.
