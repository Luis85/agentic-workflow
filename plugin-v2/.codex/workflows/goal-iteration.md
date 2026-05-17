# Workflow — One Goal Loop iteration

A Codex playbook for running one full iteration of the Goal Loop end-to-end against an active goal slug. For the canonical method, see [`../../docs/method.md`](../../docs/method.md). Substantive rules are in [`../../AGENTS.md`](../../AGENTS.md); do not redefine them here.

## When to use

- An active goal exists at `goals/<slug>/` with a signed `goal-state.md`.
- The previous iteration (if any) closed with `outcome: continue`.
- The human has invited Codex to drive an iteration end-to-end.

## When not to use

- No goal yet — run `/goal:start <slug>` (bootstrap mode) first.
- Goal is paused, cancelled, or already `status: done`.
- Active iteration is mid-flight in another session — finish that one first.

## Preconditions

Confirm before starting:

1. `goals/<slug>/goal-state.md` exists and is signed (goal gate cleared).
2. The goal's current phase pointer is one of: `scope` (new goal, first iteration) or `observe` (resuming a fresh iteration). **Do not start an iteration when `current_phase` is `review`.** A `review` pointer means the previous iteration has not yet been closed by `loop-reviewer` — the orchestrator must record the outcome (`continue` / `close-met` / `close-abandon` / `amend`) and transition `current_phase` to `observe` **before** this workflow may begin. The iteration counter is **not** bumped at that pre-step — Observe (Step 1 below) owns the increment per [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md). Per [`../../memory/constitution.md`](../../memory/constitution.md) Article VI §1, "the next iteration begins only after the current `review.md` records `outcome: continue | amend`" — a `review`-state admission would bypass that gate and desynchronise `## History` accounting. If `current_phase: review` is encountered, route the human to `/goal:review <slug>` first; do not advance Observe through it. **Never** start an iteration on a goal whose `current_phase` is `closed` — that is the terminal phase for `close-met` / `close-abandon` goals; re-engagement requires `/goal:amend <slug>` (constitution-amendment workflow) or `/goal:start <new-slug>` for a fresh goal.
3. The slug is unambiguous. Never invent one.

## Procedure

### 1. Observe

- Read `goal-state.md` and list `observe_sources`.
- For each source, spawn one observer (sequential is fine; parallel is better when sources are independent).
- Each observer writes `goals/<slug>/observations/<iso-timestamp>[--<source-slug>].md` shaped per [`../../templates/observation-template.md`](../../templates/observation-template.md). Raw signals only.
- **After all observers return** (fan-in), the orchestrator appends **one** `## History` row for the Observe phase transition. The `artifact` column is one resolvable relative path: the single observer's file when one ran, the deduper-authored merged view `observations/<iso-timestamp>--_merged.md` when N observers ran with `signal-deduper`, or a thin index `observations/<iso-timestamp>--_index.md` when N observers ran without dedup (the orchestrator writes the index; its body links every per-source file). One row per phase transition + one resolvable path per row is the contract per [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"`## History`".

### 2. Orient

- Spawn one orienter.
- Reads every observation file from this iteration and the prior `orientation.md` (if any).
- Writes the refreshed `goals/<slug>/orientation.md` shaped per [`../../templates/orientation-template.md`](../../templates/orientation-template.md). Every claim cites an observation.
- Update `goal-state.md` to mark Orient complete.

### 3. Decide

- Spawn one decider.
- Reads `orientation.md`, `goal-state.md`, prior `decisions.md` blocks, prior `actions/iter-*/*` (cross-iteration glob), prior `reviews/*`.
- Appends a new decision-set block to `goals/<slug>/decisions.md` shaped per [`../../templates/decision-template.md`](../../templates/decision-template.md).
- Reports the decision-set id and the gate breakdown to the human.

### 4. Act gate

- Stop. Surface the decision set to the human.
- For each proposal: confirm gate (`auto` or `human`). Auto-approved items may proceed; human items wait.
- Record the approval in the `## Human Approval` section of the decision set in `decisions.md` (approver, ISO-8601 timestamp, approved-id list, exclusions). The orchestrator then appends a `## History` row in `goal-state.md` referencing the approved decision-set id. Without the Human Approval entry, no actor runs.

### 5. Act

- For each approved proposal, spawn one actor (parallel where actions are independent).
- Each actor copies its approved action verbatim from the decision set, executes the smallest steps that complete it, logs each step with timestamp and result.
- Each actor writes `goals/<slug>/actions/iter-<n>/<action-id>.md` shaped per [`../../templates/action-log-template.md`](../../templates/action-log-template.md). Status is one of the canonical action-log enum values: `done | partial | stopped | blocked | failed` (with `failed` reserved for actions that executed but did not achieve their effect — distinct from `stopped`, which signals a boundary the actor refused to cross, and `blocked`, which signals an upstream dependency or approval gap).
- The actor stops at the boundary if execution reveals the approved scope is insufficient. Never expand scope.

### 6. Review

- Spawn one loop-reviewer.
- Reads `goal-state.md`, the current orientation, the decision set, every action log for this iteration.
- Writes `goals/<slug>/reviews/<iso-timestamp>.md` shaped per [`../../templates/review-template.md`](../../templates/review-template.md).
- Outcome is one of `continue | close-met | close-abandon | amend`.

### 7. Apply the verdict

The orchestrator applies the review's `outcome` to `goal-state.md`. The iteration counter is owned by Observe (per [`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md): `iteration` increments only at each new Observe dispatch). Goal-body amendments are owned by `set-goal` (per the two-writer ownership matrix in the same schema: `set-goal` writes Intent / Constraints / Acceptance Criteria / Mode & Cadence / Observe Sources / Act Gate Policy; `goal-orchestrator` writes frontmatter + `## History` only). The orchestrator never edits goal-body fields directly.

- `continue` — set `current_phase: observe`, append `## History` row citing the review path. **Do not bump `iteration` here** — the next Observe dispatch increments per the canonical rule.
- `close-met` — set `status: done`, `current_phase: closed`, record the review path in `## History`, archive working files.
- `close-abandon` — set `status: cancelled`, `current_phase: closed`, record rationale in `## History`, archive.
- `amend` — block on human approval; once approved, route the body-section edits through the [`set-goal`](../../skills/set-goal/SKILL.md) skill in **amend mode** (which re-runs the clarity gate on any new acceptance criterion and re-presents the updated goal for the Goal gate). The orchestrator's own edits are limited to frontmatter (`current_phase: scope` to re-bracket the gate, `updated_at`, `last_review`, and on the revive branch `status: done | cancelled → active`) and one `## History` row recording `outcome: amend` with the amendment record artifact. **`iteration` is NOT bumped at amend time** — Observe owns the increment. Resume Observe via `/goal:run <slug>` or the next-iteration command after `set-goal` clears the Goal gate.

## Reporting

After the iteration, report:

- Goal slug + iteration number + outcome.
- Artifact paths written this iteration.
- Pending gates (none, or which decision-set id awaits a human).
- Next recommended step.

## Safety rails

- Never advance to Act without a filled `## Human Approval` section in the decision set covering the action's id.
- Never run an irreversible action whose `reversible: N` proposal was not in the human-approved subset.
- Never edit another agent's artifact. Surface defects; do not patch them silently.
- Never abandon a loop without writing `outcome: close-abandon` and the rationale.
