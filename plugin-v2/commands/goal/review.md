---
description: Close the loop iteration — compare outcomes to acceptance criteria and choose continue, close, or amend.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, Grep, AskUserQuestion]
---

# /goal:review

Run the **Review** phase of the Goal Loop and close the current iteration.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set this command's preflight accepts), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. Paused and blocked goals are listed because they are legitimate resume entry points; the preflight gates them via `AskUserQuestion` before dispatching. Closed goals (`done | cancelled`) are not listed — they are terminal.

## Procedure

0. **Orient the user first.** Before dispatching, surface a one-line orientation: *"About to close this iteration. The `loop-reviewer` grades each acceptance criterion against the evidence and returns one of: `continue`, `close-met`, `close-abandon`, `amend`. You'll be asked to confirm `close-abandon` and `amend` before they apply."*
1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `review`. This phase is set either by [`act`](../../skills/act/SKILL.md) after fan-in (the normal post-Act case) **or** by [`decide`](../../skills/decide/SKILL.md) when the act gate produced no executable actions (rejected, deferred, or `act_gate: never`). Both cases are valid entries to Review.
   - **For the post-Act case** — the latest action set under `goals/<slug>/actions/iter-<n>/` for the current iteration is present.
   - **For the no-action case** — `## History` records an `act: skipped` row for the current iteration with the reason (`all rejected` / `deferred` / `policy forbids`). The review will still grade against acceptance criteria using observations + orientation + the decision set; the action log is simply absent.
   - If `current_phase` is anything else, stop and surface the mismatch — `/goal:review` only runs after Act (or after Decide produced no actions).
3. Invoke the [`review-loop`](../../skills/review-loop/SKILL.md) skill. The skill:
   - Reads the goal's acceptance criteria from `goal-state.md`.
   - Reads the latest `orientation.md`, the approved subset from `decisions.md`'s `## Human Approval` section, and the per-action files under `goals/<slug>/actions/iter-<n>/` (or recognises the `act: skipped` row when there are none).
   - Dispatches the `loop-reviewer` subagent to produce `goals/<slug>/reviews/<iso-timestamp>.md`. The review references **each acceptance criterion explicitly** and assigns one of: `met | partial | unmet | blocked`.
   - The `loop-reviewer` returns exactly one of the four canonical loop outcomes: `continue | close-met | close-abandon | amend`.
   - The `review-loop` skill itself handles the user gate (presenting the verdict for `close-abandon` and `amend`), dispatches `goal-orchestrator` to apply the resulting state change, and (for `amend`) routes through `set-goal` in amend mode. **`/goal:review` writes nothing to `goal-state.md`**; that is the skill's contract.
4. Print a summary: per-criterion verdict, iteration outcome (one of `continue | close-met | close-abandon | amend`), and the next recommended command:
   - `continue` → `/goal:run <slug>` or `/goal:observe <slug>`.
   - `close-met` or `close-abandon` → `/goal:status <slug>` to confirm final state.
   - `amend` → `/goal:amend <slug>` to re-sign the contract (or `/goal:start <slug>` in amend mode).
   - Then render the verdict in plain English: *"Iteration `<n>` verdict: `<outcome>`. `<met-count>`/`<total>` criteria met. Recommended next: `<command>`."* This complements the per-criterion verdict and next-command list above; it does not replace them.

## Don't

- Don't grade against criteria invented in the moment. Review compares to the acceptance criteria recorded at goal sign-off (or the last approved amendment) — nothing else.
- Don't edit `orientation.md`, `decisions.md`, or action files. The `loop-reviewer` writes only `reviews/<iso-timestamp>.md`; this command writes nothing.
- Don't close the loop unilaterally. The user gate runs inside the `review-loop` skill for `close-abandon` and `amend`; for `close-met` and `continue` the skill applies the verdict via `goal-orchestrator` directly.
- Don't update `goal-state.md` from this command. All state transitions flow through `goal-orchestrator`, dispatched by the `review-loop` skill — never by `/goal:review`.
