---
name: observe
description: Run the Observe phase of a Goal Loop iteration. Reads the goal's declared observe_sources, dispatches one observer subagent per source — in parallel when the goal allows fan-out — merges outputs, dedupes, and writes one observations file per source (or one merged file when only one source is declared). Use when the user wants to scan for signals against an active goal, refresh the observation set at the start of a new iteration, or mentions "/goal:observe", "run observe phase", "scan sources", "collect signals", "observe phase".
argument-hint: [goal-slug]
---

# Observe

Conductor for the **Observe** phase of the Goal Loop. Job: dispatch the `observer` subagent ([`../../agents/observer.md`](../../agents/observer.md)) one or more times — in parallel when the goal allows it — collect raw signals against declared sources, then hand off to Orient. The Observer captures; you do not interpret.

Shared rules (gating, escalation, scope discipline, parallel dispatch): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file schema: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) §"The four phases" — the Observe row, and §"Parallelism" for fan-out rules.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — to know which fields you read (especially `observe_sources`, `parallel_observe`, `current_phase`, `iteration`).
- The goal's `goal-state.md` and any prior `goals/<slug>/observations/*.md` from earlier iterations (the observer uses them for delta tracking; you cite them in the dispatch).
- [`../../templates/observation-template.md`](../../templates/observation-template.md) — the canonical shape of each observation artifact.

## What you do, step by step

### Step 1 — Resolve the goal and pre-flight

Resolve the slug from `$ARGUMENTS`. If empty:

- If exactly one goal under `goals/` has `status: active`, use it.
- Otherwise list active goals and ask the user via a single `AskUserQuestion` to pick one.

Read `goals/<slug>/goal-state.md`. Confirm:

- `status: active` — if `paused` or `blocked`, surface to the user via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Re-entry / resume rules". If `done` or `cancelled`, refuse and recommend `set-goal` in amend mode.
- `goal_signed_off: true` — if not, refuse and route to [`set-goal`](../set-goal/SKILL.md).
- `current_phase` is one of `scope`, `review`, or `observe`. If it is `orient`, `decide`, or `act`, warn the user — Observe re-runs mid-iteration only on explicit confirmation (per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Per-phase loop", pre-flight).
- **When `current_phase` is `review`**, confirm the previous iteration **actually closed against this iteration's review file**: the most recent `goals/<slug>/reviews/*.md` exists, its `outcome:` frontmatter is populated, **and** its `iteration:` frontmatter equals the goal's current `iteration:` value (not an earlier one). The iteration-match check is load-bearing — a goal at `iteration: 5, current_phase: review` whose most recent review is iteration 4's `continue` would otherwise pass a naïve outcome check; the iteration-5 review never actually happened, and admitting Observe would skip it silently. The admit-vs-refuse rules are positional, not soft:
  - **Admit only when `outcome: continue` AND the review file's `iteration:` matches the goal's current `iteration:`** — we are legitimately at the head of a new iteration; the prior Review ran and recorded its verdict. Proceed to dispatch (after the orchestrator handoff documented in the next paragraph).
  - **Refuse and route through `/goal:amend` when `outcome: amend`** — the prior review demanded a goal change; advancing Observe before the amend lands would orient against a goal the human has not re-signed.
  - **Refuse and recommend `/goal:start <new-slug>` when `outcome: close-met` or `close-abandon`** — the goal is terminal; reopening requires a fresh slug or a revive-via-amend through `/goal:amend`.
  - **Refuse and surface `AskUserQuestion` when no review file exists, `outcome:` is missing, OR the review file's iteration does not match** — offer `Run /goal:review first` (Recommended; runs the `loop-reviewer` against the iteration on disk and writes the missing outcome) / `Re-dispatch loop-reviewer with the gap` (re-runs Review citing the gap so the verdict comes out clean). Route to `/goal:review` for the missing iteration, not Observe.

  Per [`../../memory/constitution.md`](../../memory/constitution.md) Article VI §1, "the next iteration begins only after the current `review.md` records `outcome: continue | amend`" — this is **not** a soft gate. There is no "force advance" path: synthetic `review: missing` history desynchronises acceptance accounting for the prior iteration and breaks the loop's closure contract. The iteration-match check makes the in-flight-Review skip case impossible: `current_phase: review` always means "the orchestrator is in the review pointer-state"; if no review file matches this iteration, the only valid route is `/goal:review`, never an immediate `/goal:observe` that would walk past the open Review.

If `current_phase` is `review` **and** the previous-iteration review exists with `outcome: continue` (we are legitimately at the head of a new iteration), **dispatch `goal-orchestrator` first** to advance `current_phase` to `observe`, before any observer dispatch. **Do not bump `iteration` in that pre-step** — Observe (this skill's Step 5) owns the single increment boundary per [`../_shared/goal-state.md`](../_shared/goal-state.md); bumping in both places would double-advance (n → n+2) and desynchronise iteration-indexed artifacts (`actions/iter-<n>/`, review rows, trace/export reconstruction). Do not dispatch observers against a state file that still reads `current_phase: review` — the observers will read the stale phase and refuse. For `outcome: close-met` / `close-abandon`, the goal is terminal — refuse the dispatch and recommend `/goal:start <new-slug>`. For `outcome: amend`, route through `/goal:amend` first.

### Step 2 — Plan parallelism

Read `observe_sources` from `goal-state.md`. Read `parallel_observe` (defaults to `true` when more than one source is declared).

- One source declared → dispatch **one** `observer`.
- Multiple sources and `parallel_observe: true` → dispatch **N parallel observers**, one per source, in a single message (one Agent tool call per source, sent together).
- Multiple sources and `parallel_observe: false` → dispatch sequentially, one observer at a time.

For each observer, the assignment is exactly one source row from `observe_sources`. Do not let an observer roam across sources — the agent's contract forbids it.

### Step 3 — Dispatch the observer subagent(s)

For each source you dispatch one `observer` per [`../../agents/observer.md`](../../agents/observer.md). In each dispatch include the following context block:

```
Goal slug: <slug>
Iteration: <n>
Source assignment (single row from observe_sources):
  id: <src-id>
  type: <type>
  target: <target>
Prior observations for this source (for delta tracking):
  - goals/<slug>/observations/<prior-iso-timestamp>--<src-id>.md  (or "none — first iteration")
Acceptance criteria (for signal relevance check, not interpretation):
  1. ...
  2. ...
Constraints to respect:
  - ...
Template to follow: ../../templates/observation-template.md
Output path: goals/<slug>/observations/<iso-timestamp>--<src-id>.md
   (When exactly one source is declared, the source suffix may be omitted: goals/<slug>/observations/<iso-timestamp>.md)
Reminder: capture raw signals only; do not interpret, decide, or roam outside the assigned source.
```

Where `<iso-timestamp>` is UTC `YYYY-MM-DDTHH-MM-SS` (colon-free, filesystem-safe). All parallel observers in one iteration share the same `<iso-timestamp>` prefix so the orchestrator can group them.

### Step 4 — Wait, merge, and dedupe

Wait for every dispatched observer to complete. Then:

1. Confirm every expected artifact exists on disk under `goals/<slug>/observations/`. Missing artifact for a dispatched source = subagent failure — handle per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation" (re-dispatch once; on second failure, escalate to `goal-orchestrator` as `status: blocked`).
2. **Dedupe at the source-pair level only.** If the same source was scanned twice in this iteration (should not happen; report as state drift if it does), keep the latest and surface the duplicate to the user. Per-signal dedupe is the **`orienter`**'s job — do not pre-filter signals here.
3. If two observers report the same raw signal from different sources, leave both — the orienter resolves cross-source duplicates and contradictions.
4. Record gaps and unreachable sources reported by individual observers; surface them in the summary.

Do not edit the observation artifacts themselves. They are the observers' files.

### Step 4a — Optional cross-source dedup (parallel observers only)

When the iteration ran N ≥ 2 observers in parallel and the goal opted into `parallel_observe: true`, optionally dispatch the [`signal-deduper`](../../agents/signal-deduper.md) subagent. It reads each per-source `observations/<iso-timestamp>--<src-id>.md` file for the current iteration, emits a deduped + source-attributed `observations/<iso-timestamp>--_merged.md`, and surfaces cross-source conflicts as a separate block without resolving them (resolution is the orienter's job).

Skip when only one observer ran, or when the goal explicitly disables dedup (`parallel_observe: false`). The orienter receives both the per-source files and the merged view; the dedup file is supplementary, not a replacement.

### Step 5 — Update state

Dispatch the `goal-orchestrator` subagent to:

- Set `current_phase: orient`.
- **Bump `iteration`** by 1 — this is the canonical single-owner increment point per [`../_shared/goal-state.md`](../_shared/goal-state.md) ("incremented by `goal-orchestrator` at each new Observe"). The bump fires here on every Observe (the first Observe after goal-gate sign-off takes iteration `0 → 1`; each subsequent continue cycle takes `n → n+1`). No other write contract bumps `iteration`; if you've already advanced `current_phase: review → observe` in Step 1's pre-dispatch handoff, that handoff did NOT touch `iteration` (Step 1's contract is explicit about this).
- Bump `updated_at`.
- Append **one** `## History` row for the Observe phase transition, regardless of how many observers fanned out. The row's `iteration` column carries the just-incremented value. The `artifact` column is **one resolvable relative path** (per the canonical row format in [`../_shared/goal-state.md`](../_shared/goal-state.md) §"`## History`"), never a comma-separated list. Resolve the single artifact this way:
   - **One observer ran** → artifact is that observer's file (`observations/<iso-timestamp>--<src-id>.md`, or `observations/<iso-timestamp>.md` for the one-source-no-suffix case).
   - **N parallel observers ran AND `signal-deduper` ran** → artifact is the merged view `observations/<iso-timestamp>--_merged.md` (the deduper-authored index; the body links to every per-source file with source attribution).
   - **N parallel observers ran AND `signal-deduper` did NOT run** (goal opted out of cross-source dedup) → the orchestrator writes a thin index file at `observations/<iso-timestamp>--_index.md` listing every per-source file (one bullet per file, each a relative link from the index's location) and points `artifact` at the index. The index is a single resolvable path that fans out to per-source evidence via its body links; trace/export read it as the single artifact, then walk its body for the full set.
   One row per phase transition + one resolvable path per row is the contract.

You never edit `goal-state.md` yourself.

### Step 6 — Report and hand back

Report to the user (or the calling skill, when invoked from [`goal-loop`](../goal-loop/SKILL.md)):

- Number of sources scanned and observers dispatched (parallel vs. sequential).
- Number of observation artifacts written, with paths.
- Any per-source gaps or failures (one line each).
- Recommended next command — `/goal:orient <slug>` or hand back to the parent conductor.

## Outputs

Files written by the dispatched `observer` subagents under `goals/<slug>/observations/`:

- `goals/<slug>/observations/<iso-timestamp>--<src-id>.md` (one per source when fan-out is active).
- `goals/<slug>/observations/<iso-timestamp>.md` (single file when exactly one source is declared).

State changes are dispatched to `goal-orchestrator`; this skill writes nothing directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** interpret signals in your turn — that is Orient's job. If you find yourself summarising "what these signals mean", stop.
- **Never** dispatch an observer against a source not declared in `observe_sources`. New sources require a goal amendment via [`set-goal`](../set-goal/SKILL.md).
- **Never** auto-extract archives, zips, or compressed bundles to seed sources. If a declared source is an archive, ask the user for explicit approval before extracting.
- **Never** fan out beyond the declared sources. One observer per source — no more, no less.
- **Never** edit `goal-state.md` directly. Dispatch `goal-orchestrator`.
- **Never** edit another agent's observation artifact. If you spot a defect, surface it to the user and re-dispatch.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../docs/method.md`](../../docs/method.md) §"The four phases", §"Parallelism".
- [`../../agents/observer.md`](../../agents/observer.md) — the subagent this skill dispatches.
- [`../../templates/observation-template.md`](../../templates/observation-template.md) — observation artifact shape.
