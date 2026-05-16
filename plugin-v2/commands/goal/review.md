---
description: Close the loop iteration — compare outcomes to acceptance criteria and choose continue, close, or amend.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep]
---

# /goal:review

Run the **Review** phase of the Goal Loop and close the current iteration.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - Otherwise, list the active goals and ask the user to pick.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `review`. This phase is set either by [`act`](../../skills/act/SKILL.md) after fan-in (the normal post-Act case) **or** by [`decide`](../../skills/decide/SKILL.md) when the act gate produced no executable actions (rejected, deferred, or `act_gate: never`). Both cases are valid entries to Review.
   - **For the post-Act case** — the latest action set under `goals/<slug>/actions/` for the current iteration is present.
   - **For the no-action case** — `## History` records an `act: skipped` row for the current iteration with the reason (`all rejected` / `deferred` / `policy forbids`). The review will still grade against acceptance criteria using observations + orientation + the decision set; the action log is simply absent.
   - If `current_phase` is anything else, stop and surface the mismatch — `/goal:review` only runs after Act (or after Decide produced no actions).
3. Invoke the [`review-loop`](../../skills/review-loop/SKILL.md) skill. The skill:
   - Reads the goal's acceptance criteria from `goal-state.md`.
   - Reads the latest `orientation.md`, the approved block from `decisions.md`, and the per-action files under `goals/<slug>/actions/`.
   - Dispatches the `loop-reviewer` subagent to produce `goals/<slug>/reviews/<iso-timestamp>.md`. The review references **each acceptance criterion explicitly** and assigns one of: `met`, `partially met`, `not met`, `not applicable`.
   - The `loop-reviewer` recommends one outcome for the iteration: **continue**, **closed — met**, **closed — abandoned**, or **amend**.
4. **Outcome gate.** Present the verdict and recommendation to the user. The user confirms one of:
   - **Continue** — `goal-state.md` resets to `current_phase: observe`, increments the iteration counter on the next Observe.
   - **Closed — met** — set `status: done`, record the closing review path, stop the loop.
   - **Closed — abandoned** — set `status: cancelled`, record the rationale, stop the loop.
   - **Amend** — surface the proposed amendment and re-invoke `set-goal` (via `/goal:start` in amend mode or an explicit goal edit). Resume only after the human re-signs the amended contract.
5. Update `goal-state.md`: set `current_phase` to the chosen outcome's next state, append a hand-off note linking the review file.
6. Print a summary: per-criterion verdict, iteration outcome, and the next recommended command:
   - Continue → `/goal:run <slug>` or `/goal:observe <slug>`.
   - Closed → `/goal:status <slug>` to confirm final state.
   - Amend → re-run the amendment flow.

## Don't

- Don't grade against criteria invented in the moment. Review compares to the acceptance criteria recorded at goal sign-off (or the last approved amendment) — nothing else.
- Don't edit `orientation.md`, `decisions.md`, or action files. The review writes a new file under `reviews/` and updates `goal-state.md` only.
- Don't close the loop unilaterally. The outcome gate is a human decision; the reviewer recommends, the human confirms.
