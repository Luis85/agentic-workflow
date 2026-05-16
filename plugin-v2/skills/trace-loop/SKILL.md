---
name: trace-loop
description: Reconstruct the full reasoning trail for one Goal Loop iteration — from acceptance criterion → review verdict → linked evidence → action log → approved decision → orientation claim → cited observations. Read-only. Use when the user wants to audit how a decision was reached, walk a closed loop for a postmortem, surface the evidence chain for one criterion, or mentions "trace the loop", "audit this iteration", "/goal:trace", "show me the reasoning chain".
argument-hint: [goal-slug] [iteration-number]
---

# Trace Loop

Reconstruct the reasoning trail for one iteration of a Goal Loop, criterion by criterion. The trail walks the full chain — **acceptance criterion → review verdict → action evidence → approved decision → orientation claim → observation signal** — and surfaces every link the artifacts record. **Read-only.** This skill writes nothing unless the user explicitly asks for a persisted copy.

The chain mirrors the transparency contract in [`../../memory/constitution.md`](../../memory/constitution.md) §Article VIII: the trail must reconstruct the reasoning end-to-end. Missing links are surfaced as `[gap]`, never silently filled.

## Read first

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — gating, escalation, and the four loop outcomes.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — the state-file schema and the ownership matrix that says which artifact owns which claim.
- The target goal's `goals/<slug>/goal-state.md` — frontmatter (`iteration`, `status`), `## Acceptance Criteria`, and `## History` (the row index for the iteration in question).
- Every artifact under `goals/<slug>/` for the target iteration: `observations/<iso-timestamp>--<src-id>.md` (and `observations/<iso-timestamp>--_merged.md` if present — note the **double-dash** prefix that matches the canonical pattern in [`../../agents/signal-deduper.md`](../../agents/signal-deduper.md); a single-dash `_merged.md` would not resolve and would surface false `[gap]` chains in iterations that ran cross-source dedup), `orientation.md` (or the archived version `archive/orientation-<iso-timestamp>.md` if a later iteration overwrote it), the decision-set block in `decisions.md` for this iteration, each `actions/iter-<n>/<a-id>.md` executed, and the review at `reviews/<iso-timestamp>.md`.

## What you do, step by step

1. **Resolve goal and iteration.** From `$ARGUMENTS`:
   - `$1` — goal slug. If empty and exactly one goal is active, use it; otherwise list candidates via `AskUserQuestion`.
   - `$2` — iteration number. If empty, default to the most recent **closed** iteration (the latest `## History` row whose `outcome` is `continue` / `close-met` / `close-abandon` / `amend`). If ambiguous (e.g., the loop is mid-iteration), ask via `AskUserQuestion`: `Trace iteration <n> (latest closed)` / `Trace iteration <n+1> (in flight — partial)` / `Pick another iteration`.
2. **Read `goal-state.md`** to anchor the trace:
   - Pull `## Acceptance Criteria` verbatim (numbered).
   - Pull every `## History` row whose `iteration` matches the target, in chronological order — these point at the artifacts for this iteration.
3. **Locate the iteration's artifacts** from the `## History` rows and the on-disk layout:
   - Observations — every `observations/<iso-timestamp>--<src-id>.md` referenced by the iteration's observe row(s); include `observations/<iso-timestamp>--_merged.md` (note the double-dash prefix, matching the canonical pattern in [`../../agents/signal-deduper.md`](../../agents/signal-deduper.md)) when the `signal-deduper` ran at fan-in.
   - Orientation — the `orientation.md` row's artifact. If a later iteration overwrote it, fall back to `archive/orientation-<iso-timestamp>.md` named in the row.
   - Decision set — the block inside `decisions.md` whose set-id matches the iteration's decide row.
   - Approval record — the `## Human Approval` sub-block of that decision set (act-gate record).
   - Actions — every `actions/iter-<n>/<a-id>.md` listed in the iteration's act row(s).
   - Review — the `reviews/<iso-timestamp>.md` referenced by the iteration's review row.
4. **Walk the chain backwards from the review verdict, criterion by criterion.** For each numbered acceptance criterion:
   - Verdict — read the per-criterion verdict from the review (`met` / `partial` / `unmet` / `blocked`) plus the actions or observations it cites as evidence.
   - Evidence — for every cited action, read `actions/iter-<n>/<a-id>.md` and link to its `## Result` / `## Evidence` section.
   - Decision — the action's parent decision item in the decision set (and the `## Human Approval` line that approved it).
   - Orientation claim — the bullet in `orientation.md` (or the archived copy) the decision cited as rationale.
   - Observations — every observation signal the orientation cited (file + signal index).
5. **Render the trace as a single Markdown view, organised criterion by criterion.** For each criterion render a top-down or bottom-up walk (whichever is clearer):

   ```
   ## Criterion #<n> — <criterion headline>

   Verdict (reviews/<iso-timestamp>.md): <met | partial | unmet | blocked>
   ↑ cited evidence: actions/iter-<n>/<a-id>.md §Result
     ↑ approved decision: decisions.md set#<set-id> item#<i> (approved <utc> by <approver>)
       ↑ orientation claim: orientation.md §<section> — "<quoted bullet>"
         ↑ observations: observations/<iso-timestamp>--<src-id>.md §signal#<j>, ...
   ```

   Use bottom-up (observation → verdict) instead when the user asked for "how did we get here" framing; otherwise default to top-down (verdict → observation).
6. **Surface gaps explicitly** with `[gap]`:
   - A verdict that cites no evidence — `[gap] verdict cites no evidence`.
   - An action with no parent decision in this iteration's decision set — `[gap] action not linked to an approved decision`.
   - A decision with no orientation rationale — `[gap] decision cites no orientation claim`.
   - An orientation claim with no observation source — `[gap] orientation claim has no observation citation`.

   Gaps are never silently filled. Do not include speculation about *why* a chain is incomplete — report only what the artifacts say.
7. **Print the trace to console.** Then ask via a single `AskUserQuestion`: `Persist a copy to goals/<slug>/traces/iter-<n>-<iso-timestamp>.md` / `Console-only — exit`. On persist, write the rendered view to that path (creating `traces/` if absent). The artifact is descriptive only; it does not feed the loop.

## Outputs

- **Console (always)** — the rendered criterion-by-criterion trace, with `[gap]` markers where the chain is incomplete.
- **Optional file** — `goals/<slug>/traces/iter-<n>-<iso-timestamp>.md`, only when the user explicitly opts in at step 7.

This skill writes nothing else. State (`goal-state.md`) is not touched.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Read-only on every artifact** except the optional `traces/iter-<n>-<iso-timestamp>.md` write. Never modify observations, orientation, decisions, actions, reviews, or `goal-state.md`.
- **Never invent missing chain links.** Every gap is surfaced as `[gap]` with the observed deficit named — never papered over.
- **Never speculate** about why a chain is incomplete. Report only what the artifacts record.
- **Never dispatch a phase agent.** Tracing is descriptive; the next loop entry is the user's call.
- **Never trace across iterations in one pass.** One iteration per invocation — if the user wants several, run the skill once per iteration.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — ownership matrix and `## History` contract.
- [`../../docs/method.md`](../../docs/method.md) §"State model".
- [`../../memory/constitution.md`](../../memory/constitution.md) §Article VIII (Transparency).

For machine-readable trace export (OpenTelemetry GenAI, Langfuse, etc.), see the companion [`export-trace`](../export-trace/SKILL.md) skill or the `/goal:export-trace` command. `trace-loop` renders the chain for a human reader; `export-trace` renders it for observability tooling.
