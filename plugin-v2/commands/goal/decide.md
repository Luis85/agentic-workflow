---
description: Run the Decide phase for a goal — propose a ranked action set from the current orientation and gate with the user before Act.
argument-hint: [goal-slug]
allowed-tools: [Read, Edit, Write, AskUserQuestion]
---

# /goal:decide

Run the **Decide** phase of the Goal Loop.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status` in `{active, paused, blocked}` (the set this command's preflight accepts), use it.
  - Otherwise, list every goal whose `status` is in `{active, paused, blocked}` and ask the user to pick. Paused and blocked goals are listed because they are legitimate resume entry points; the preflight gates them via `AskUserQuestion` before dispatching. Closed goals (`done | cancelled`) are not listed — they are terminal.

## Procedure

0. **Orient the user first.** Before dispatching, surface a one-line orientation: *"About to propose a ranked decision set. The `decider` reads `orientation.md` and produces actions tied to your acceptance criteria. **You will be asked to approve before anything runs** — that's the act gate."*
1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Confirm:
   - `current_phase` is `decide` (i.e. Orient has just completed). If not, stop and surface the mismatch.
   - The orientation under `goals/<slug>/orientation.md` is fresh (its timestamp matches the latest hand-off note).
3. Invoke the [`decide`](../../skills/decide/SKILL.md) skill. The skill:
   - Reads `orientation.md`, the goal's acceptance criteria, and any prior decision sets under `decisions.md`.
   - Dispatches the `decider` subagent to produce a **ranked action set** for this iteration: each item carries a one-line rationale, an impact estimate, a confidence rating, and a reversibility flag.
   - Appends the proposed set to `goals/<slug>/decisions.md` under a new dated heading. The block is marked `status: proposed` until the human gate resolves it.
4. **Act gate (non-negotiable).** Present the proposed action set to the user and ask for sign-off. The user may:
   - **Approve all** — the `decide` skill fills the decision set's `## Human Approval` section with `approver`, ISO-8601 `approved at`, and the full approved-id list.
   - **Approve subset** — fill the same section with `approved-id list` (subset) plus an `exclusions` list and per-item edits where the user supplied them.
   - **Reject all** — fill `## Human Approval` with `Rejected — rationale: …`. The iteration proceeds to Review with no actions (`act: skipped` recorded by the orchestrator).
   - **Defer to next iteration** — `## Human Approval` records `Deferred`. Same Review path as Reject.
   - When the goal's `act_gate` policy is `low-risk-auto`, reversible actions may be auto-approved — but the human is still shown the set and can override, and **any irreversible action requires an explicit confirmation** regardless of policy.
5. The `decide` skill dispatches `goal-orchestrator` to advance state: `current_phase: act` when at least one action was approved, otherwise `current_phase: review` with an `act: skipped` `## History` row recording the reason (`all rejected` / `deferred` / `policy forbids`). The `/goal:decide` command itself writes nothing to `goal-state.md`.
6. Print a summary: number of actions proposed, number approved, gating outcome, and the next recommended command (`/goal:act <slug>`) or remediation step.
   - Then render: *"Proposed `<N>` action(s); `<K>` recommended. Reversible: `<R>`. Irreversible: `<I>` (each requires explicit confirmation). Awaiting your approval at the act gate."* This complements the technical summary above; it does not replace it.

## Don't

- Don't execute any action. Decide ends at human sign-off; execution belongs to `/goal:act`.
- Don't silently amend the goal. If the orientation reveals the goal is wrong, surface that as an `amend` proposal for the user — do not redefine acceptance criteria in flight.
- Don't append to `decisions.md` outside the dated block format. The append-only log is the audit trail; reviewers depend on it.
