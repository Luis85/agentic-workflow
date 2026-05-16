---
name: review-loop
description: Run the Review phase of a Goal Loop iteration. Dispatches the loop-reviewer subagent to compare outcomes against acceptance criteria and return one of four outcomes — continue / close-met / close-abandon / amend — then dispatches goal-orchestrator to update goal-state.md accordingly and recommends the next action. Use when the user wants to close out an iteration, judge whether the goal is met, review the loop's outcome, or mentions "/goal:review", "close the loop", "review loop iteration", "review phase", "judge the loop".
argument-hint: [goal-slug]
---

# Review Loop

Conductor for the **Review** phase of the Goal Loop — the phase that closes each iteration. Job: dispatch the `loop-reviewer` subagent ([`../../agents/loop-reviewer.md`](../../agents/loop-reviewer.md)) to compare this iteration's outcomes against the goal's acceptance criteria, capture one of four outcomes, then dispatch `goal-orchestrator` to apply the matching state change.

The four outcomes — `continue` / `close-met` / `close-abandon` / `amend` — are the contract every Goal Loop conductor must handle ([`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"The four loop outcomes"). This skill is where they originate.

Shared rules (gating, escalation, scope discipline, the four outcomes): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file schema: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) §"The four phases" — the `loop-reviewer` role, and §"Loop closure" for the four outcomes.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — especially §"The four loop outcomes".
- [`../_shared/goal-state.md`](../_shared/goal-state.md).
- The goal's `goal-state.md` — `acceptance_criteria` is the contract the reviewer judges against.
- This iteration's artifacts: `goals/<slug>/observations/*.md`, `goals/<slug>/orientation.md`, the latest decision set in `goals/<slug>/decisions.md`, every `goals/<slug>/actions/iter-<n>/*.md` for the current iteration (where `<n>` is the goal's current `iteration:` — action logs are namespaced by iteration per [`../../agents/actor.md`](../../agents/actor.md) §"Procedure" step 9).
- Prior `goals/<slug>/reviews/*.md` for the same goal — to compare progress across iterations.

## What you do, step by step

### Step 1 — Resolve the goal and pre-flight

Resolve the slug from `$ARGUMENTS`. If empty, use the single active goal under `goals/`, or ask via `AskUserQuestion`.

Read `goals/<slug>/goal-state.md`. Confirm:

- `status: active`.
- `current_phase: review` (set by [`act`](../act/SKILL.md) at fan-in). If anything else, surface via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Per-phase loop".
- All upstream artifacts for the current `iteration` exist: at least one observation, an orientation, a decision set, and at least one action log (or a recorded `act: skipped` in `## History` when no actions were approved).

### Step 2 — Dispatch the loop-reviewer subagent

Dispatch a single `loop-reviewer` per [`../../agents/loop-reviewer.md`](../../agents/loop-reviewer.md). Include the following context block:

```
Goal slug: <slug>
Iteration: <n>
Acceptance criteria (judge each explicitly — met / partial / unmet / blocked):
  1. ...
  2. ...
Constraints (judge whether any were violated this iteration):
  - ...
This iteration's artifacts:
  - Observations: goals/<slug>/observations/<iso-timestamp>--<src-id>.md, ...
  - Orientation: goals/<slug>/orientation.md
  - Decisions: goals/<slug>/decisions.md (latest set)
  - Actions: goals/<slug>/actions/iter-<n>/<a-id>.md, ...
  - Act-gate record: in the Human Approval block of the latest decision set
Prior reviews (for trend across iterations): goals/<slug>/reviews/*.md  (or "none")
Required outcome: exactly one of {continue, close-met, close-abandon, amend}.
For amend: state which goal-state.md section(s) you propose changing and why; the conductor will route through set-goal in amend mode.
Output path: goals/<slug>/reviews/<iso-timestamp>.md
Reminder: reference every acceptance criterion by number. Cite artifacts by file path. Do not invent criteria not in goal-state.md.
```

### Step 3 — Wait, verify, and parse the verdict

Wait for the reviewer to complete. Confirm:

- `goals/<slug>/reviews/<iso-timestamp>.md` exists.
- It references each acceptance criterion explicitly (per [`../../docs/method.md`](../../docs/method.md) §"Quality gates" — `Acceptance trace`).
- It returns exactly one of `continue` / `close-met` / `close-abandon` / `amend`.

If the verdict is malformed or missing, do **not** guess. Surface to the user via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation" — `Re-dispatch loop-reviewer` / `Treat as <verdict>` (free-text in "Other") / `Pause`.

### Step 4 — Apply the outcome

Branch on the verdict (full contract in [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"The four loop outcomes"):

- **`continue`** — dispatch `goal-orchestrator` to set `current_phase: observe` and append a `## History` row citing the review path and outcome `continue`. **`iteration` is NOT bumped here** — the canonical rule from [`../_shared/goal-state.md`](../_shared/goal-state.md) is that `iteration` increments only at each new Observe dispatch (per [`commands/goal/observe.md`](../../commands/goal/observe.md) §"Step 3"). Bumping here would double-increment once the next Observe runs, producing a `## History` / `iteration` / artifact gap (e.g., review for iter *n* followed by Observe artifacts under iter *n+2*). Recommend next: re-invoke [`goal-loop`](../goal-loop/SKILL.md), or for scheduled recurring cadence, report next scheduled time and exit.
- **`close-met`** — dispatch `goal-orchestrator` to set `status: done`, set `current_phase: closed` (the canonical terminal `current_phase` per [`../_shared/goal-state.md`](../_shared/goal-state.md) — matches `/goal:close`), append a closing `## History` row with outcome `close-met` and the review path. Report a 3-line closing summary: criteria met (verbatim numbers), iterations run, paths to key artifacts.
  - After the orchestrator records the closing `## History` row, surface a single `AskUserQuestion` to the user: *"Capture lessons from this loop? Recommended for goals that ran more than 1 iteration."* — Options: `Yes — open lessons-template.md and draft lessons.md` (Recommended for iter > 1) / `Skip — close without lessons`. On `Yes`, this skill reads [`../../templates/lessons-template.md`](../../templates/lessons-template.md), scaffolds `goals/<slug>/lessons.md` filled with frontmatter + empty body sections, and tells the user to fill it in then commit. This skill does not dispatch an agent to author lessons content — the human is the author.
  - Exit.
- **`close-abandon`** — gate with the user via `AskUserQuestion` showing the reviewer's abandonment rationale and asking `Confirm abandonment` / `Override — try amend instead` / `Pause to discuss`. On confirm, dispatch `goal-orchestrator` to set `status: cancelled`, set `current_phase: closed` (matches `/goal:close`), append a `## History` row with outcome `close-abandon` and the rationale captured verbatim.
  - After the orchestrator records the closing `## History` row, surface a single `AskUserQuestion` to the user: *"Capture lessons from this loop? Abandoned loops often produce the most useful lessons."* — Options: `Yes — open lessons-template.md and draft lessons.md` (Recommended) / `Skip — close without lessons`. On `Yes`, this skill reads [`../../templates/lessons-template.md`](../../templates/lessons-template.md), scaffolds `goals/<slug>/lessons.md` filled with frontmatter + empty body sections, and tells the user to fill it in then commit. This skill does not dispatch an agent to author lessons content — the human is the author.
  - Report and exit.
- **`amend`** — show the reviewer's proposed amendment(s) to the user via `AskUserQuestion`: `Apply amendment as proposed` (Recommended) / `Apply with changes` (free-text in "Other") / `Reject amendment — override reviewer and treat verdict as continue` / `Pause`.
  - **On apply** — dispatch [`set-goal`](../set-goal/SKILL.md) in **amend mode** against the same slug. Once `set-goal` reports success, **write the amendment record file at `goals/<slug>/amendments/<YYYY-MM-DD>-amend-<n>.md`** (using [`../../templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md) scoped to the goal's contract — section(s) changed, before / after diff, rationale, approver). `<n>` is the per-day sequence number to disambiguate multiple amendments on the same date. This file is the resolvable artifact the `## History` `outcome: amend` row points at; without it the History link dangles, breaking `trace-loop` and `export-trace` artifact resolution (same contract as [`/goal:amend`](../../commands/goal/amend.md) Step 5). Then dispatch `goal-orchestrator` to append the `## History` row with `outcome: amend`, citing the review path AND the just-written amendment-record file in the `artifact` column (goal-relative path `amendments/<YYYY-MM-DD>-amend-<n>.md` per the canonical row format — never prefixed with `goals/<slug>/`). Then ask the user: `Resume Observe now` / `Pause` and act accordingly. For users invoking the command surface, the equivalent entry is [`/goal:amend <slug>`](../../commands/goal/amend.md); this skill dispatches `set-goal` in amend mode directly when invoked from the conductor chain, and surfaces `/goal:amend` to the user when control returns to the command line.
  - **On reject (override)** — the user is overriding the reviewer's verdict, asserting the goal contract is still correct as-is. The iteration must still close cleanly to satisfy [Article VI §1](../../memory/constitution.md) (the next iteration begins only after the current review records a valid outcome). Before dispatching the orchestrator, **write a sibling override-record file** at `goals/<slug>/reviews/<iso-timestamp>-override.md` (one-paragraph rationale: which review file is being overridden, why the user disagreed with the `amend` recommendation, what evidence supports continuing instead). Then dispatch `goal-orchestrator` to **treat the verdict as `continue`** for state-machine purposes: set `current_phase: observe`, append a `## History` row with `outcome: continue` and the `artifact` column pointing at the override-record file (not the original review). The canonical six-column row format ([`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"`## History`") declares the `artifact` column as a relative path only — annotation text would break `trace-loop` and `export-trace` parsers, so the override rationale lives in the override-record file's body, which the trace tools resolve as the audit trail. Without this transition the goal would stay stuck in `current_phase: review` after an amend verdict, blocking `/goal:run` re-entry. Then ask: `Resume Observe now` / `Pause`.
  - **On pause** — dispatch `goal-orchestrator` to set `status: paused`; the operator decides later whether to apply, reject, or re-review. Exit without a state-machine transition past pause.

### Step 5 — Report and hand back

Report to the user (or calling skill):

- Path to the new `reviews/<iso-timestamp>.md`.
- The verdict, in one word.
- A one-line summary per acceptance criterion: `#<n> | <criterion headline> | <met | partial | unmet | blocked>`.
- The resulting state change applied to `goal-state.md` (`iteration` bumped, `status` changed, etc.).
- Recommended next action — re-invoke [`goal-loop`](../goal-loop/SKILL.md), pause, or exit per the outcome.

## Outputs

Files written by the dispatched `loop-reviewer` subagent under `goals/<slug>/`:

- `goals/<slug>/reviews/<iso-timestamp>.md` — one per iteration.

State changes are dispatched to `goal-orchestrator` and (for `amend`) to [`set-goal`](../set-goal/SKILL.md); this skill writes nothing directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** substitute your own judgement for the reviewer's verdict. If the verdict is malformed, escalate; do not guess.
- **Never** apply an `amend` outcome by editing `goal-state.md` directly. Route through [`set-goal`](../set-goal/SKILL.md) in amend mode.
- **Never** close a goal (`close-met` or `close-abandon`) without recording a `## History` row.
- **Never** dispatch the next iteration's Observe from this skill — that is [`goal-loop`](../goal-loop/SKILL.md)'s job after `continue` is recorded.
- **Never** invent acceptance criteria the reviewer should judge against — they live in `goal-state.md` and only `set-goal` can change them.
- **Never** edit `goal-state.md` directly. Dispatch `goal-orchestrator`.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — especially §"The four loop outcomes".
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../docs/method.md`](../../docs/method.md) §"The four phases", §"Loop closure".
- [`../../agents/loop-reviewer.md`](../../agents/loop-reviewer.md) — the subagent this skill dispatches.
- [`../set-goal/SKILL.md`](../set-goal/SKILL.md) — used in amend mode when the verdict is `amend`.
