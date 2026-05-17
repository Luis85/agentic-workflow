---
description: Render a brief.md snapshot for a recurring goal from the current orientation and decision set. Render-only — never dispatches a phase agent.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, AskUserQuestion]
model: haiku
---

# /goal:brief

For recurring-mode goals, produce a human-readable `brief.md` snapshot — a daily, weekly, or per-cadence summary rendered from the most recent orientation and decision set. **Pure render**: this command reads existing artifacts and writes `brief.md` directly from [`../../templates/brief-template.md`](../../templates/brief-template.md). It does not run any phase, dispatch any phase agent or skill, and does not modify upstream artifacts.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active` and `mode: recurring`, use it.
  - Otherwise, list the active recurring goals and ask the user to pick. If no recurring goals exist, stop with a note that `/goal:brief` is recurring-only.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `mode: recurring`. If `mode: one-shot`, stop and recommend `/goal:status <slug>` instead — one-shot goals do not produce briefs.
   - `goal_signed_off: true`. If not, stop and recommend `/goal:start <slug>` to sign the contract.
3. Read the source artifacts directly (no skill dispatch):
   - `goals/<slug>/orientation.md` (current synthesis).
   - The most recent approved decision block from `goals/<slug>/decisions.md`.
   - The most recent review under `goals/<slug>/reviews/` (if any) for trend context.
   - The prior `goals/<slug>/brief.md` (if any) to compute deltas — "what changed since last brief".
   - If any required source (orientation, decisions) is missing for the current iteration, stop with a note recommending `/goal:run <slug>` to populate them first — `/goal:brief` does not fabricate content.
4. Render `goals/<slug>/brief.md` from [`../../templates/brief-template.md`](../../templates/brief-template.md), filled from the source artifacts:
   - Header (slug, cadence, date).
   - What changed since the prior brief.
   - Current orientation summary (verbatim or condensed from `orientation.md`).
   - Top recommended actions from the latest decision set.
   - Open acceptance criteria (from the latest review's signal map, if available).
   - Any flags from the last review.
5. Archive the previous brief to `goals/<slug>/archive/brief/<YYYY-MM-DD>.md` (date-only filename, no time) **before** overwriting `brief.md`, so cadence history is preserved. The date-only form is the canonical archive shape per [`../../templates/brief-template.md`](../../templates/brief-template.md) and [`../../.codex/workflows/daily-brief.md`](../../.codex/workflows/daily-brief.md) — Orient's roll-forward lookup (per the daily-brief workflow Step 2 option b) and Periodic Notes-compatible daily indexing both depend on this exact shape. If two briefs render on the same calendar day (e.g., manual re-render), append a `-<n>` suffix (`<YYYY-MM-DD>-2.md`) rather than reverting to ISO-timestamp form.
6. Print a summary: brief path, what changed since the prior brief, and the next recommended command (`/goal:run <slug>` to advance the loop, or wait for cadence).

## Don't

- Don't run any phase. `/goal:brief` consumes existing artifacts and renders — it never invokes Observe, Orient, Decide, Act, or a fresh Review.
- Don't fabricate content. Every line in `brief.md` must trace to `orientation.md`, `decisions.md`, or a review file. If a field is empty upstream, mark it empty in the brief.
- Don't generate a brief for one-shot goals. Briefs are a recurring-goal concern; one-shot goals report state through `/goal:status`.
- Don't overwrite the previous brief without archiving it. The cadence history under `archive/brief/` is the audit trail for recurring goals.
