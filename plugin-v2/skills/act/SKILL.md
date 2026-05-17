---
name: act
description: Run the Act phase of a Goal Loop iteration. Dispatches one actor subagent per approved action — in parallel when actions are independent — handles fan-out and fan-in, and reports per-action outcomes without letting one failure block siblings. Refuses to run without a cleared act gate. Use when the user wants to execute approved actions, run the act phase after Decide, or mentions "/goal:act", "run act phase", "execute approved actions", "act phase", "perform the action set".
argument-hint: [goal-slug]
---

# Act

Conductor for the **Act** phase of the Goal Loop. Job: read the approved decision set from `decisions.md`, dispatch one `actor` subagent ([`../../agents/actor.md`](../../agents/actor.md)) per approved action (in parallel when the goal allows and actions are independent), wait for each to write its action log, and hand off to Review. **Refuses to run without a cleared act gate** — that is Decide's responsibility, and this skill verifies it.

Per-action failure isolation: when M actors run in parallel, one failure does **not** block siblings. The failed action records its failure in its own log; siblings finish normally; the orienter / reviewer pick up the failure at Review.

Shared rules (gating, escalation, scope discipline, per-action failure handling): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file schema: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) §"The four phases" — the Act row, §"Parallelism" for fan-out rules, §"The human gates" for the act gate.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — especially the per-action failure rule.
- [`../_shared/goal-state.md`](../_shared/goal-state.md).
- The goal's `goal-state.md`.
- The latest decision set in `goals/<slug>/decisions.md` and its Human Approval block (the act-gate result Decide captured).
- [`../../templates/action-spec-template.md`](../../templates/action-spec-template.md) — pre-execution spec the actor follows.
- [`../../templates/action-log-template.md`](../../templates/action-log-template.md) — post-execution log the actor writes.

## What you do, step by step

### Step 1 — Resolve the goal and pre-flight

Resolve the slug from `$ARGUMENTS`. If empty, use the single active goal under `goals/`, or ask via `AskUserQuestion`.

Read `goals/<slug>/goal-state.md`. Confirm:

- `status: active`.
- `current_phase: act`. If it is anything else, surface the mismatch via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Per-phase loop". Do not silently advance — Decide must have set `current_phase: act` after the act gate cleared.

### Step 2 — Verify the act gate cleared

Read the latest decision set in `goals/<slug>/decisions.md`. Confirm its **`## Human Approval`** block (label-cased to match the canonical [`../../templates/decision-template.md`](../../templates/decision-template.md)):

- Has an `Approver:` line, an `Approved at:` line (ISO-8601 timestamp), and at least one approved action id.
- Lists which actions are approved, excluded, or edited (via the checkbox + exclusions list in the template).
- For every approved action with `reversible: N`, has an explicit irreversible-confirmation note (see [`decide`](../decide/SKILL.md) Step 4).

Missing or incomplete approval block → **refuse to run**. Route back to [`decide`](../decide/SKILL.md) to re-run the act gate. Never act on an unapproved decision set, regardless of `act_gate` policy.

If the approved id list is empty, **refuse to run** — same as missing or incomplete approval. The empty-list case means the act gate has not actually opened (the user rejected all proposals, deferred, or the gate was bypassed before approval was recorded). Act is not the writer of the `act: skipped` `## History` row: that path belongs to the `decide` skill (per [`../decide/SKILL.md`](../decide/SKILL.md) Step 5), which dispatches `goal-orchestrator` to advance to `current_phase: review` with the skip reason captured in `## History`. If `/goal:act` is dispatched against a decision set whose `## Human Approval` block has an empty approved-id list, that means Decide ran before its state-advance step completed — route back to [`decide`](../decide/SKILL.md) to finalise the gate; do not dispatch `review-loop` from here. The empty-list case is a sign of an upstream phase-isolation failure, not a happy-path skip.

### Step 3 — Plan parallelism

Read each approved action from the decision set. Read `parallel_act` from `goal-state.md` frontmatter (defaults to `false`).

- One approved action → dispatch **one** actor.
- Multiple approved actions and `parallel_act: true` and the decider marked them as independent (no `dependencies` between them) → dispatch **M parallel actors**, one per action, in a single message.
- Multiple approved actions and `parallel_act: false`, or actions with declared `dependencies` → dispatch **sequentially**, honouring dependency order. Walk dependencies first; later actions wait for their predecessors' action logs to exist with `status: done` (the canonical action-log frontmatter key per [`../../templates/action-log-template.md`](../../templates/action-log-template.md); the enum is `done | partial | stopped | blocked | failed`).

If an action's predecessor returned `status: failed` or `status: stopped` or `status: blocked`, **do not execute the dependent action**. Dispatch the dependent `actor` with a skip directive in its context block (`predecessor <a-id> ended with status <X> — record status: stopped with reason predecessor-<X>`); the actor writes the only log under `actions/`. A predecessor with `status: partial` is a softer signal — gate with the user via `AskUserQuestion`: `Proceed with dependent action` / `Skip dependent action`. Surface the skip outcome to the user at the report step. This skill never writes a placeholder log itself.

### Step 4 — Dispatch the actor subagent(s)

For each approved action you dispatch one `actor` per [`../../agents/actor.md`](../../agents/actor.md). In each dispatch include the following context block:

```
Goal slug: <slug>
Iteration: <n>
Action id: <a-id>
Action (approved, with any human edits): <one-line action as approved>
Rationale: <from decision set>
Impact: <H/M/L>
Confidence: <H/M/L>
Reversible: <Y/N>
Dependencies: <none | comma-separated a-ids that must be done first>
Acceptance criteria affected (for verification framing):
  - ...
Constraints to respect (especially for irreversible actions):
  - ...
Approval reference: decisions.md iteration <n>, item <a-id>, approved at <ISO-8601> by <approver>
Pre-execution spec template: ../../templates/action-spec-template.md
Action-log template: ../../templates/action-log-template.md
Output paths:
  - Pre-execution spec (optional): goals/<slug>/actions/iter-<n>/<a-id>.spec.md
  - Post-execution log (required): goals/<slug>/actions/iter-<n>/<a-id>.md
Reminder: follow the action spec verbatim; record every deviation in the log; if reversible: N, the rollback plan in the spec is mandatory; verify before writing status: done.
```

### Step 5 — Wait, fan in, and isolate failures

Wait for every dispatched actor to complete.

For each dispatched action, confirm the action log exists on disk at `goals/<slug>/actions/iter-<n>/<a-id>.md` (where `<n>` is the goal's current iteration; the iteration directory disambiguates action ids across cycles per [`../../agents/actor.md`](../../agents/actor.md) §"Procedure" step 9) with frontmatter `status:` set to one of the canonical action-log enum values (per [`../../templates/action-log-template.md`](../../templates/action-log-template.md) and [`../../agents/actor.md`](../../agents/actor.md) §"Procedure" step 8): `done | partial | stopped | blocked | failed`. Each value carries a distinct fan-in meaning — `done` (success), `partial` (some steps completed, surface to user for next-iteration decision), `stopped` (actor hit a boundary it must not cross), `blocked` (approval-missing or external dependency), `failed` (executed but did not achieve effect).

**Per-action failure isolation:**

- A single actor failure does **not** abort siblings. Let parallel siblings finish normally.
- For each failed action whose actor wrote a log, capture the failure summary (the actor's reported error or the malformed-artifact reason) without retrying automatically.
- **Actor crash / timeout (no artifact written):** the `actor` owns `actions/iter-<n>/<a-id>.md` — this skill writes nothing to that folder. Recovery is a three-step contract:
  1. **Re-dispatch the actor once** with a clear `previous run failed: <reason>` context block, per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation".
  2. **If the second attempt also fails** (still no artifact), **record the crash inside the fan-in summary** — do NOT append a per-crash `## History` row. The phase contract is one row per phase transition (per [`../_shared/goal-state.md`](../_shared/goal-state.md) §"`## History`"); a dedicated crash row per action would inflate phase-counter metrics, mix bookkeeping into transition history, and make iteration traces ambiguous. Instead: include the crashed action in the Step 5 fan-in tally as `crashed × C` alongside the standard `done × N | partial × P | stopped × S | blocked × B | failed × F` aggregate; the per-iteration Act index (`actions/iter-<n>/_index.md`, written by the orchestrator on M ≥ 2 fan-out) lists the crashed action ids with `status: crashed (no artifact written; <error context>)` as a one-bullet entry per crash. The single Act transition row's `artifact` column points at that index — operators following the trace land on the index and see the crash bookkeeping there. No placeholder file is written to `actions/` — phase isolation forbids it.
  3. **Recommend `/goal:status <slug>`** to the user at the report step so they can decide whether to pause, amend, or treat the action as deferred.
- For each dependent action whose predecessor ended in a non-`done` status (`failed`, `stopped`, `blocked`, or unrecoverable crash), dispatch its assigned actor with a skip directive (per Step 3 — the dependent actor records `status: stopped` with reason `predecessor-<X>` where `<X>` is the predecessor's terminal status). Never write to `actions/` from this skill.

Do not edit any action log after it is written by its actor. Do not write any file under `actions/` from this skill.

### Step 6 — Update state

Dispatch the `goal-orchestrator` subagent to:

- Set `current_phase: review`.
- Bump `updated_at`.
- Append **one** `## History` row for the Act phase transition, regardless of how many actions fanned out. One row per phase transition is the contract per [`../_shared/goal-state.md`](../_shared/goal-state.md) §"`## History`" — appending one row per action log would inflate phase/counter metrics (`max_failed_acts`, action-status totals in `## Health`) and desynchronise readers that expect one Act handoff per iteration. The single row's `outcome` column aggregates the fan-in summary (`done × N`, `failed × M`, `skipped × P`); the `artifact` column is **one resolvable relative path** (never a comma-separated list — the schema declares it as a single path that trace/export resolve directly). Resolve the single artifact this way:
   - **One action ran** → artifact is that single action's log: `actions/iter-<n>/<a-id>.md`.
   - **M actions fanned out** → the orchestrator writes a thin index file at `actions/iter-<n>/_index.md` listing every per-action log with its status (one bullet per file: `[<a-id>](<a-id>.md) — status: <done | partial | stopped | blocked | failed> — <one-line outcome>`) and points `artifact` at the index. The index is a single resolvable path that fans out to per-action evidence via its body links; trace/export read it as the single artifact, then walk its body for the full action set. Matches the Observe-fan-in index rule in [`../observe/SKILL.md`](../observe/SKILL.md) §"Step 5".

If every action ended `skipped` (the act-gate-cleared decision set was empty or all skipped), still advance to `review` — the loop never ends inside Act.

### Step 7 — Report and hand back

Report to the user (or calling skill):

- Approved action count, dispatched count, parallel vs. sequential.
- Per-action outcome summary: `<a-id> | <outcome> | <verification verdict>`, one line each.
- Per-failure summary: action id, error headline, link to the failed action log, dependents that were skipped because of it.
- Recommended next command — `/goal:review <slug>` (Review will judge whether failures block acceptance) or hand back to the parent conductor.

## Outputs

Files written by the dispatched `actor` subagents under `goals/<slug>/actions/iter-<n>/`:

- `goals/<slug>/actions/iter-<n>/<a-id>.md` — one action log per approved (or skipped-with-reason) action; namespaced under `iter-<n>/` so recurring goals do not overwrite prior-iteration evidence.
- `goals/<slug>/actions/iter-<n>/<a-id>.spec.md` — optional pre-execution spec, when the actor's contract requires one.

State changes are dispatched to `goal-orchestrator`; this skill writes nothing directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** run without a cleared act gate. Missing or incomplete Human Approval block → route back to [`decide`](../decide/SKILL.md). The act gate is non-negotiable.
- **Never** auto-approve an irreversible action that the act-gate record does not explicitly confirm. If the record is ambiguous, refuse and route back to Decide.
- **Never** let one failure block siblings. Fan out, fan in, isolate failures; the reviewer decides whether to continue, close, or amend.
- **Never** edit `goal-state.md` directly. Dispatch `goal-orchestrator`.
- **Never** edit an action log after the actor writes it. If it is malformed, surface and re-dispatch.
- **Never** execute an action whose declared dependency has not completed `status: done` (the canonical action-log key from [`../../templates/action-log-template.md`](../../templates/action-log-template.md)). Skip with reason and surface at the report.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules, especially per-action failure isolation.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../docs/method.md`](../../docs/method.md) §"The four phases", §"Parallelism", §"The human gates".
- [`../../agents/actor.md`](../../agents/actor.md) — the subagent this skill dispatches.
- [`../../templates/action-spec-template.md`](../../templates/action-spec-template.md) — pre-execution spec shape.
- [`../../templates/action-log-template.md`](../../templates/action-log-template.md) — post-execution log shape.
- [`../decide/SKILL.md`](../decide/SKILL.md) — the act gate runs there; this skill verifies it.
