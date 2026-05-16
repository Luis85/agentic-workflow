---
description: Render a brief.md snapshot for a recurring goal from the current orientation and decision set. Render-only.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write]
model: haiku
---

# /goal:brief

For recurring-mode goals, produce a human-readable `brief.md` snapshot — a daily, weekly, or per-cadence summary rendered from the most recent orientation and decision set. **Render-only**: this command consumes existing artifacts and emits a brief; it does not run any phase, dispatch any phase agent, or modify upstream artifacts.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active` and `mode: recurring`, use it.
  - Otherwise, list the active recurring goals and ask the user to pick. If no recurring goals exist, stop with a note that `/goal:brief` is recurring-only.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `mode: recurring`. If `mode: one-shot`, stop and recommend `/goal:status <slug>` instead — one-shot goals do not produce briefs.
   - `goal_signed_off: true`. If not, stop and recommend `/goal:start <slug>` to sign the contract.
3. Invoke the [`review-loop`](../../skills/review-loop/SKILL.md) skill in **render-only mode**. Pass `slug: <slug>` and `format: brief`. The skill:
   - Reads `goals/<slug>/orientation.md` (current synthesis).
   - Reads the most recent approved decision block from `goals/<slug>/decisions.md`.
   - Reads the most recent review under `goals/<slug>/reviews/` (if any) for trend context.
   - Reads the prior `goals/<slug>/brief.md` (if any) to compute deltas — "what changed since last brief".
   - Renders a concise, human-first brief: header (slug, cadence, date), what changed, current orientation summary, top recommended actions (from the latest decision set), open acceptance criteria, and any flags from the last review.
   - Writes the result to `goals/<slug>/brief.md`, replacing the prior version.
   - Archives the previous brief to `goals/<slug>/archive/brief/<iso-timestamp>.md` so cadence history is preserved.
4. Do **not** dispatch `observer`, `orienter`, `decider`, `actor`, or `loop-reviewer`. If the orientation or decision set is stale and the user wants a fresh brief, surface that and recommend `/goal:run <slug>` first.
5. Print a summary: brief path, what changed since the prior brief, and the next recommended command (`/goal:run <slug>` to advance the loop, or wait for cadence).

## Don't

- Don't run any phase. `/goal:brief` consumes existing artifacts and renders — it never invokes Observe, Orient, Decide, Act, or a fresh Review.
- Don't fabricate content. Every line in `brief.md` must trace to `orientation.md`, `decisions.md`, or a review file. If a field is empty upstream, mark it empty in the brief.
- Don't generate a brief for one-shot goals. Briefs are a recurring-goal concern; one-shot goals report state through `/goal:status`.
- Don't overwrite the previous brief without archiving it. The cadence history under `archive/brief/` is the audit trail for recurring goals.
