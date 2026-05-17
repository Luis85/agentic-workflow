---
description: Manually close or amend a goal outside the normal Review phase. Dispatches the loop-reviewer subagent directly with the canonical close outcome.
argument-hint: [goal-slug] [outcome]
allowed-tools: [Read, Edit, Write, AskUserQuestion]
---

# /goal:close

Manually close (or amend) a goal without running a full Review phase. Use when the loop has reached a terminal state outside the normal cycle — for example, the user decides to abandon the goal, the goal's criteria are obviously met from external evidence, or the user wants to amend the contract before the next iteration.

This command is the **out-of-band** close path. The in-band path (close after a normal iteration) flows through the [`review-loop`](../../skills/review-loop/SKILL.md) skill, which requires `current_phase: review` and a full iteration of artifacts. `/goal:close` bypasses those preconditions and dispatches the [`loop-reviewer`](../../agents/loop-reviewer.md) subagent directly with a clear "manual close" context block.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set Step 3 explicitly accepts as closable), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. **Include paused and blocked goals in the picker** — those states are common entry points for `/goal:close` (an operator pauses a goal to think, then closes; or a blocked goal needs to be abandoned). Listing only active goals would make the command unusable from the guided flow in exactly the states it claims to support.
  - `status: done | cancelled` goals are not listed — they are already closed.
- `$2` — outcome (optional, one of `close-met`, `close-abandon`, `amend` — the canonical four-outcome vocabulary; synonyms `met` → `close-met` and `abandoned` → `close-abandon` are accepted). If omitted, ask the user to choose.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Resolve the outcome from `$2` or by prompting the user. Validate and normalise to one of `close-met | close-abandon | amend`; reject any other value.
3. Read `goals/<slug>/goal-state.md`. Confirm the goal is currently `status: active | paused | blocked`. If it is already `done` or `cancelled`, surface that and stop — re-opening a closed goal goes through `/goal:start <slug>` in amend mode, not `/goal:close`.
4. Collect a short user-stated rationale (required for `close-abandon`, recommended for `close-met`, mandatory for `amend`).
5. Dispatch the [`loop-reviewer`](../../agents/loop-reviewer.md) subagent directly with an explicit **manual-close** context block:

   ```
   Mode: manual-close (out-of-band; phase preconditions waived).
   Goal slug: <slug>
   Iteration: <current iteration from goal-state.md>
   Required outcome: <close-met | close-abandon | amend>
   User rationale (verbatim): <…>
   Acceptance criteria: <numbered list from goal-state.md>
   Constraints: <list from goal-state.md>
   Available artifacts (may be partial — manual close does not require a full iteration):
     - <list of any present observations / orientation / decisions / actions>
   Output path: goals/<slug>/reviews/<iso-timestamp>.md (the canonical `loop-reviewer` output path; the `outcome:` frontmatter field — `close-met | close-abandon | amend` — is what distinguishes a closing review from a continue review, not the filename).
   Reminders:
     - For close-met: affirm each acceptance criterion as met / not applicable (with rationale). Any unaffirmable criterion is a warning the conductor must surface for explicit user confirmation.
     - For close-abandon: record the user rationale; do not relitigate the criteria.
     - For amend: capture the proposed amendment scope (which section(s) of goal-state.md change). Do NOT close — status stays active and the goal re-enters the Goal gate via /goal:start <slug> in amend mode.
   ```

6. After the reviewer writes `reviews/<iso-timestamp>.md`, dispatch the [`goal-orchestrator`](../../agents/goal-orchestrator.md) subagent to apply the state change (the closing time is recorded by the `## History` row's `ended_at` column per the [shared schema](../../skills/_shared/goal-state.md) — no `closed_at` frontmatter field is added):
   - `close-met` → `status: done`, `current_phase: closed`, append `## History` row linking the closing review.
   - `close-abandon` → `status: cancelled`, `current_phase: closed`, append `## History` row with rationale and closing review link.
   - `amend` → **preserve the prior `status` verbatim** (do NOT flip to `active`). `/goal:close` accepts goals in `active | paused | blocked` per Step 2; flipping all three to `active` would silently resume a `paused` or clear a `blocked` goal as a side effect of a maintenance amend, bypassing the explicit resume acknowledgement [`../../skills/_shared/loop-pattern.md`](../../skills/_shared/loop-pattern.md) §"Re-entry / resume rules" requires. The downstream `/goal:amend <slug>` flow owns any status transition (the orchestrator at amend Step 5 keeps `status: paused | blocked` until the user explicitly chooses to resume; the revive path is its own explicit branch). Set `current_phase: scope` (re-entry to the Goal gate via [`/goal:amend <slug>`](amend.md) or [`set-goal`](../../skills/set-goal/SKILL.md) in amend mode), and append a `## History` row noting the pending amendment.
7. For `outcome: amend`, recommend [`/goal:amend <slug>`](amend.md) next — the dedicated amend entry; `/goal:start <slug>` remains a back-compat fallback. For terminal outcomes, recommend `/goal:status <slug>`.
8. Print a summary: outcome, closing review path, state change applied, and the next recommended command.

## Don't

- Don't close a goal silently. Every close writes a `reviews/<iso-timestamp>.md` artifact (with `outcome: close-met | close-abandon` in the frontmatter) and updates `goal-state.md` — no terminal state without an audit trail.
- Don't mark a goal `close-met` without per-criterion affirmation. If criteria cannot be checked, prefer `amend` or surface the gap for the user.
- Don't run any phase work (Observe / Orient / Decide / Act) from this command. `/goal:close` writes a closing review and updates state; nothing else.
- Don't invoke the [`review-loop`](../../skills/review-loop/SKILL.md) skill from here — that skill enforces in-band Review preconditions which this out-of-band path is explicitly waiving.
