---
name: orient
description: Run the Orient phase of a Goal Loop iteration. Dispatches the orienter subagent to synthesise the current iteration's observations against the goal, prior orientation, and last review; produces a single refreshed orientation.md and archives the previous one. Use when the user wants to synthesise observations into a situational picture, refresh orientation before deciding, or mentions "/goal:orient", "run orient phase", "synthesise observations", "make sense of signals", "orient phase".
argument-hint: [goal-slug]
---

# Orient

Conductor for the **Orient** phase of the Goal Loop. Job: dispatch the `orienter` subagent ([`../../agents/orienter.md`](../../agents/orienter.md)) once, wait for the refreshed `orientation.md`, and hand off to Decide. There is no parallelism here — Orient runs as a single synthesis pass.

Shared rules (gating, escalation, scope discipline): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file schema: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) §"The four phases" — the Orient row.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — to know which fields you read (`current_phase`, `iteration`, `acceptance_criteria`, `constraints`).
- The goal's `goal-state.md`.
- All observation files in `goals/<slug>/observations/` produced during the current iteration.
- The previous `goals/<slug>/orientation.md` (if it exists).
- The latest `goals/<slug>/reviews/*.md` (if any) — its findings shape what the new orientation must address.
- [`../../templates/orientation-template.md`](../../templates/orientation-template.md) — the canonical shape of the artifact.

## What you do, step by step

### Step 1 — Resolve the goal and pre-flight

Resolve the slug from `$ARGUMENTS`. If empty, use the single active goal under `goals/`, or ask via `AskUserQuestion` when ambiguous.

Read `goals/<slug>/goal-state.md`. Confirm:

- `status: active` (handle `paused` / `blocked` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Re-entry / resume rules").
- `current_phase` is `observe` (we just finished observing) or `orient` (re-run). If anything else, surface a pre-flight mismatch via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Per-phase loop".
- At least one observation file for the current `iteration` exists under `goals/<slug>/observations/`. None present → block and route to [`observe`](../observe/SKILL.md).

### Step 2 — Dispatch the orienter subagent

Dispatch a single `orienter` per [`../../agents/orienter.md`](../../agents/orienter.md). Include the following context block:

```
Goal slug: <slug>
Iteration: <n>
Observation artifacts for this iteration:
  - goals/<slug>/observations/<iso-timestamp>--<src-id>.md
  - goals/<slug>/observations/<iso-timestamp>--<src-id-2>.md
  ...
Prior orientation: goals/<slug>/orientation.md  (or "none — first iteration")
Latest review (if any): goals/<slug>/reviews/<iso-timestamp>.md  (or "none")
Acceptance criteria (anchor every claim to one of these or to a constraint):
  1. ...
  2. ...
Constraints to respect:
  - ...
Template to follow: ../../templates/orientation-template.md
Output path: goals/<slug>/orientation.md
Archive rule: before overwriting, move the existing orientation.md (if any) to goals/<slug>/archive/orientation-<iso-timestamp>.md (timestamp = the previous file's updated_at or mtime).
Reminder: synthesise; do not propose actions or rank options. Surface contradictions; do not resolve them.
```

### Step 3 — Wait and verify

Wait for the orienter to complete. Confirm:

- `goals/<slug>/orientation.md` exists and is shaped per the template.
- The archive copy at `goals/<slug>/archive/orientation-<iso-timestamp>.md` must exist for **every** iteration (the orienter writes it on every run, including iteration 1, per [`../../agents/orienter.md`](../../agents/orienter.md) §"Step 7" — the archive is the immutable per-iteration snapshot the `## History` row cites). Missing archive on any iteration = subagent contract violation — handle per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation".
- The new orientation cites observations by file or signal index (no free-standing claims). If the orienter introduces unbacked claims, re-dispatch once with the failure context.

Do not edit the artifact yourself. If it has defects, surface and re-dispatch.

### Step 4 — Update state

Dispatch the `goal-orchestrator` subagent to:

- Set `current_phase: decide`.
- Bump `updated_at`.
- Append a `## History` row whose `artifact` column is **one resolvable goal-relative path** per the canonical row format ([`../_shared/goal-state.md`](../_shared/goal-state.md) §"`## History`"). For Orient, the path is the live current-pointer: `orientation.md`. The immutable per-iteration archive at `archive/orientation-<iso-timestamp>.md` (which the orienter always writes per Step 7) is the iteration-specific snapshot; trace/export readers resolve it implicitly by matching the History row's `ended_at` ISO timestamp against the archive filename. Citing the live file keeps the History row resolvable on every iteration (including iteration 1) without forcing the column to encode the archive filename, which would otherwise have to be reconstructed from the orienter's run timestamp.

### Step 5 — Report and hand back

Report to the user (or calling skill):

- Path to the refreshed `orientation.md`.
- Headline of the orientation (one sentence from the `## Summary` section).
- Count of items by category (new / blocked / at-risk / on-track / unknown) from the orientation.
- Any flagged contradictions or open questions that the decider must resolve.
- Recommended next command — `/goal:decide <slug>` or hand back to the parent conductor.

## Outputs

Files written by the dispatched `orienter` subagent under `goals/<slug>/`:

- `goals/<slug>/orientation.md` — refreshed for this iteration.
- `goals/<slug>/archive/orientation-<iso-timestamp>.md` — immutable per-iteration snapshot (written on every iteration including iteration 1; cited from the Orient `## History` row's `artifact` column).

State changes are dispatched to `goal-orchestrator`; this skill writes nothing directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** synthesise observations in your turn. That is the orienter's job — dispatch it.
- **Never** propose actions, rank options, or fill in `decisions.md` from here. That is Decide's job.
- **Never** re-run Orient without confirming pre-flight state. If observations are missing for the current iteration, route to [`observe`](../observe/SKILL.md).
- **Never** edit `goal-state.md` directly. Dispatch `goal-orchestrator`.
- **Never** edit `orientation.md` after the orienter writes it. If it is malformed, re-dispatch.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../docs/method.md`](../../docs/method.md) §"The four phases".
- [`../../agents/orienter.md`](../../agents/orienter.md) — the subagent this skill dispatches.
- [`../../templates/orientation-template.md`](../../templates/orientation-template.md) — orientation artifact shape.
