---
name: decide
description: Run the Decide phase of a Goal Loop iteration. Dispatches the decider subagent to produce a ranked decision set with impact, confidence, reversibility, and rationale per action; then presents the set to the user via AskUserQuestion to clear the act gate before Act runs. Use when the user wants to propose next actions, rank options, present the decision set for sign-off, or mentions "/goal:decide", "run decide phase", "propose actions", "rank options", "act gate", "decide phase".
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Grep, AskUserQuestion]
---

# Decide

Conductor for the **Decide** phase of the Goal Loop. Job: dispatch the `decider` subagent ([`../../agents/decider.md`](../../agents/decider.md)) to produce a ranked decision set, then **run the act gate** — present the decision set to the user via `AskUserQuestion` and capture the explicit approval that Act needs before running.

The act gate is one of the two non-negotiable human gates in the Goal Loop ([`../../docs/method.md`](../../docs/method.md) §"The human gates"). Even when the goal's `act_gate` policy is `low-risk-auto`, irreversible actions still require explicit confirmation. This skill enforces that contract.

**Ownership note.** This skill is the **sole writer** of the `## Human Approval` section of every decision set in `decisions.md`. The `decider` subagent produces the decision-set body and stops at the gate; this skill `Edit`s `decisions.md` to fill the `## Human Approval` block once the act gate resolves. No agent — not `decider`, not `actor`, not `goal-orchestrator` — and no other skill writes that section. `Edit` is in this skill's tool list for exactly that purpose.

Shared rules (gating, escalation, scope discipline): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). State-file schema: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

- [`../../docs/method.md`](../../docs/method.md) §"The four phases", §"The human gates".
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — especially `act_gate` policy field.
- The goal's `goal-state.md`.
- The current `goals/<slug>/orientation.md`.
- Prior `goals/<slug>/decisions.md` (if it exists) — the decider may build on prior decision sets.
- Latest `goals/<slug>/reviews/*.md` (if any) — its findings shape what decisions are needed.
- [`../../templates/decision-template.md`](../../templates/decision-template.md) — the canonical shape of the decision artifact.

## What you do, step by step

### Step 1 — Resolve the goal and pre-flight

Resolve the slug from `$ARGUMENTS`. If empty, use the single active goal under `goals/`, or ask via `AskUserQuestion` when ambiguous.

Read `goals/<slug>/goal-state.md`. Confirm:

- `status: active`.
- `current_phase` is `orient` (we just oriented) or `decide` (re-run). Mismatch → surface via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Per-phase loop".
- `goals/<slug>/orientation.md` exists. If missing, route to [`orient`](../orient/SKILL.md).
- Read the `act_gate` value from frontmatter (`always` / `low-risk-auto` / `never`) — you will use it at the act gate in Step 4.

**Idempotence pre-flight.** If `decisions.md` already contains a decision set for the current iteration whose `## Human Approval` block resolves (per [`../../templates/decision-template.md`](../../templates/decision-template.md) §"Parsing rule") to an **empty approved-id list with a non-empty skip reason** (`all-rejected` / `deferred` / `policy-never`), do not silently re-dispatch the decider. Surface a single `AskUserQuestion` with three options:

- `Re-propose a new set (the prior was rejected)` — re-dispatch the decider for this iteration with the prior set's rejection rationale appended to the context block (Step 2).
- `Advance to Review with the recorded skip` (Recommended when no new information has arrived since the prior decision set) — skip Steps 2–4, dispatch `goal-orchestrator` to leave `current_phase` at `review` and hand off to [`review-loop`](../review-loop/SKILL.md).
- `Pause` — exit without writing; the user resumes by re-invoking the conductor.

The pre-flight closes the silent-re-decide loop where a rejected decision set quietly turns into another rejected decision set without the user agreeing the re-propose is warranted.

### Step 1a — Optional pre-decide risk scouting

Before dispatching the `decider`, optionally dispatch the [`risk-scout`](../../agents/risk-scout.md) subagent. The risk-scout reads orientation + history + prior reviews and emits a structured `## Risks surfaced` block covering five categories: blast radius, reversibility traps, dependency fragility, hidden constraints, second-order effects.

Default policy: dispatch risk-scout when the goal's `act_gate` is `always` or the goal carries explicit irreversibility flags in constraints; skip when `act_gate: never` (decisions are not executed) or when the orientation declares no candidate actions need ranking.

When risk-scout runs, pass its findings into the decider's context block (Step 2) so the decider can cite them in its rationale. The risk-scout never proposes actions; the decider remains the only writer of `decisions.md`.

### Step 2 — Dispatch the decider subagent

Dispatch a single `decider` per [`../../agents/decider.md`](../../agents/decider.md). Include the following context block:

```
Goal slug: <slug>
Iteration: <n>
Orientation: goals/<slug>/orientation.md
Prior decisions: goals/<slug>/decisions.md  (or "none — first iteration")
Latest review (if any): goals/<slug>/reviews/<iso-timestamp>.md  (or "none")
Acceptance criteria (each proposed action should tie to one of these or to a constraint):
  1. ...
  2. ...
Constraints:
  - ...
Act-gate policy: <always | low-risk-auto | never>
Template to follow: ../../templates/decision-template.md
Output path (appended): goals/<slug>/decisions.md
Reminder: rank actions by impact and confidence. Mark reversibility explicitly per action. Include rationale and a recommended subset. Do not execute or simulate execution — Act is a separate phase.
```

### Step 3 — Wait and verify

Wait for the decider to complete. Confirm:

- `goals/<slug>/decisions.md` exists, with a new appended decision set for the current iteration.
- Each action carries: `id`, `action` (one-line), `rationale`, `impact`, `confidence`, `cost`, `reversible` (Y/N), `dependencies`, `gate` (`auto` / `human`).
- The decider provided a recommendation (subset of action ids) with a one-line justification.
- Risks and alternatives are recorded as the template requires.

Malformed artifact → re-dispatch once with the failure context (per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation").

### Step 3a — Verify required-field completeness (second-pass enforcer)

Before opening the act gate, scan the new decision set for **required field completeness**. Every proposal — even ones the decider chose not to recommend — must carry `rationale`, `confidence` (H/M/L), and `reversible: Y | N`. The decider's own `## Validation` section is the first-pass enforcer (it drops malformed proposals into `## Alternatives Considered` with the missing-field reason per [`../../agents/decider.md`](../../agents/decider.md) §Validation). This step is the **second-pass enforcer**: a malformed proposal that survives into the appended decision set is a defect, not a silent skip.

**Missing-field definition (canonical).** A required field is **missing** when **any** of the following hold:

- (a) its label is absent from the proposal block (e.g., no `Rationale:` line at all);
- (b) its value is whitespace-only (label present, value empty);
- (c) its value is the literal template placeholder — any `<…>`-wrapped value verbatim from [`../../templates/decision-template.md`](../../templates/decision-template.md) (e.g., `<why — tied to orientation>`, `<H/M/L>`, `<Y/N>`);
- (d) its value falls outside the canonical enum: `confidence` ∈ {H, M, L} (case-sensitive); `reversible` ∈ {Y, N} (case-sensitive).

Treat any of (a)–(d) as a defect — do **not** coerce, infer, or default. Each missing field is recorded by proposal id and field name in the gap report below.

**Reject if any required field is missing.** Do **not** open the act gate. Surface every offending proposal id together with the missing field name, then run a single `AskUserQuestion`:

- `Re-dispatch the decider with the gap surfaced` — preferred; re-runs Step 2 with the malformed-block context appended, per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation". Counts against the one re-dispatch allowance from Step 3.
- `Drop the malformed proposals and proceed with the rest` — only when the remaining set still meaningfully advances at least one acceptance criterion. Record the dropped ids and missing fields under the decision set's `## Alternatives Considered` block before opening the act gate.
- `Accept the gap and proceed (acknowledged)` — only via explicit user acknowledgement in the answer; never default. The acknowledgement is recorded verbatim in the decision set's `## Human Approval` block when the act gate resolves, so the trail stays honest.

This is the contract documented in [`../../templates/decision-template.md`](../../templates/decision-template.md) §"Verification": missing required metadata is a defect, not a silent skip. Do not collapse the three options — each represents a different cost to the loop's reasoning trail.

### Step 4 — Act gate (mandatory `AskUserQuestion`)

Present the decision set to the user via a single `AskUserQuestion`. Show:

- The recommended subset, one row per action: `<id> | <action> | impact | confidence | reversible | gate`.
- The full set briefly (non-recommended items collapsed by id).
- The decider's risk summary in one line.

Offer these options:

- `Approve as recommended` (Recommended when the recommended subset contains no irreversible action under a `low-risk-auto` policy that the user has not already pre-authorised).
- `Approve subset` (free-text in "Other" — list the action ids to approve).
- `Approve with edits` (free-text in "Other" — note the edit per action).
- `Reject all` — close the iteration's Decide phase with no actions; the loop proceeds to Review with `act: skipped`.
- `Defer to next iteration` — pause; resume by re-invoking the conductor.

**Irreversible-action rule:** any approved action with `reversible: N` requires an explicit confirmation, even if the user chose "Approve as recommended". After capturing the initial choice, if irreversible actions are included, run a second `AskUserQuestion` listing exactly those actions: `Confirm irreversible actions <ids>` / `Drop them — proceed with reversible only` / `Pause and re-decide`. Do not collapse this into the first question — it is the safety gate.

Record the resolved approval in the artifact: **this skill** edits the **`## Human Approval`** section of the latest decision set in `decisions.md`. The `decide` skill is the **sole writer** of that section ([Boundaries](#boundaries); `decider` agent explicitly forbids writing it per [`../../agents/decider.md`](../../agents/decider.md) §Procedure step 10 and §Validation). Use the field labels from [`../../templates/decision-template.md`](../../templates/decision-template.md): `Approver: <name>`, `Approved at: <ISO-8601 timestamp>`, plus the checkbox marking which sub-option of approval applied and any exclusions / edits inline. Never dispatch the `decider` to record the approval — that would re-open phase isolation; this skill holds the pen.

If `act_gate` policy is `never`, the act gate still runs, but the default option becomes `Surface decisions only — do not execute` and Act is not dispatched downstream; the loop continues to Review with `act: skipped` and a note that policy forbids execution.

### Step 5 — Update state

Dispatch the `goal-orchestrator` subagent to apply the act-gate outcome:

- **At least one action approved** → set `current_phase: act`. Append a `## History` row citing the new decision-set entry in `decisions.md` and recording the act-gate outcome (approved ids, exclusions, irreversible confirmations).
- **All rejected** → set `current_phase: review`. Append a `## History` row recording `act: skipped` reason: `all-rejected`, citing the decision-set entry. Review still runs against acceptance criteria.
- **Deferred to next iteration** → set `current_phase: review`. Append a `## History` row recording `act: skipped` reason: `deferred`, citing the decision-set entry. Deferral means no actions this iteration, **not** no review — the loop-reviewer still grades the iteration against acceptance criteria so trend across iterations stays honest.
- **Policy forbids execution (`act_gate: never`)** → set `current_phase: review`. Append a `## History` row recording `act: skipped` reason: `policy-never`, citing the decision-set entry.

Bump `updated_at` in every case.

### Step 6 — Report and hand back

Report to the user (or calling skill):

- Path to the updated `decisions.md` with the line range of the new set.
- Approved action count vs. proposed action count.
- Whether the act gate cleared, and which irreversible actions (if any) were confirmed.
- Recommended next command — `/goal:act <slug>` when at least one action is approved, `/goal:review <slug>` when nothing was approved.

## Outputs

Files written by the dispatched `decider` subagent under `goals/<slug>/`:

- `goals/<slug>/decisions.md` — appended with the new iteration's decision set and its Human Approval block.

State changes are dispatched to `goal-orchestrator`; this skill writes nothing directly.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** auto-approve an irreversible action, regardless of `act_gate` policy. Always run the explicit confirmation `AskUserQuestion`.
- **Never** dispatch the actor from this skill — that is the [`act`](../act/SKILL.md) skill's job. This skill stops at the act gate.
- **Never** simulate or pre-execute an approved action. The decider proposes; Act executes.
- **Never** propose actions in your turn. Dispatch the decider.
- **Never** edit `goal-state.md` directly. Dispatch `goal-orchestrator`.
- **Never** edit `decisions.md` after the decider writes it — except to record the approval block, and only via the template's contract.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../docs/method.md`](../../docs/method.md) §"The four phases", §"The human gates".
- [`../../agents/decider.md`](../../agents/decider.md) — the subagent this skill dispatches.
- [`../../templates/decision-template.md`](../../templates/decision-template.md) — decision artifact shape.
