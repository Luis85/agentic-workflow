# Goal Loop pattern (shared)

> Shared scaffolding for every Goal Loop conductor skill. Linked from `goal-loop`, `set-goal`, `observe`, `orient`, `decide`, `act`, `review-loop`. Not auto-loaded — each linking skill keeps its trigger logic and phase-specific dispatch inline; this file owns the gating, state-update, escalation, and re-entry rules common to all of them.

This file is the Goal Loop analogue of `conductor-pattern.md`. If you are authoring a new Goal Loop skill, read this first and only deviate when the per-skill contract calls it out.

## What a Goal Loop conductor skill is

A Goal Loop conductor is a thin skill that:

1. Detects whether to **resume** an existing goal or start a new one.
2. **Gates** with the user via `AskUserQuestion`.
3. **Dispatches** the right phase agent for the phase.
4. **Persists** state by updating `goal-state.md` (or asking the subagent to).
5. **Hands control back** to the user — never does phase work itself.

The conductor never drafts an observation, never synthesises an orientation, never decides, never executes, never reviews. Drafting an artifact from the conductor's turn = drifted; stop and dispatch the right phase agent.

Canonical method definition: [`../../docs/method.md`](../../docs/method.md). Locked vocabulary is in §"Naming reference".

## AskUserQuestion is main-thread only

`AskUserQuestion` works only in the main thread. Subagents cannot ask the user anything. Every gate happens in the conductor's turn — before, between, or after a phase — never inside a dispatched phase agent.

Batch options into a single `AskUserQuestion` per gate. Never chain two question calls back-to-back when one multi-option call would do.

## State lives in `goals/<slug>/goal-state.md`

Every Goal Loop conductor reads and updates `goals/<slug>/goal-state.md`. Schema and section contract: [`./goal-state.md`](./goal-state.md).

Ownership rules:

- **`goal-orchestrator`** owns frontmatter (`status`, `current_phase`, `iteration`, `updated_at`) and the body `## History` section. The top-level `goal-loop` skill dispatches it for any cross-phase state transition.
- **`set-goal`** owns the initial creation of the file plus all body sections except `## History`.
- **Phase skills** (`observe`, `orient`, `decide`, `act`, `review-loop`) do not edit `goal-state.md` directly. They dispatch their phase agent, which writes the phase artifact under `goals/<slug>/`; the conductor then asks `goal-orchestrator` to record the transition.

If a conductor finds itself wanting to edit `goal-state.md` directly during phase execution, it has drifted. Dispatch `goal-orchestrator` instead.

## Detect resume vs. fresh start

Every conductor that can be entered standalone runs the same detection step at the top:

1. List `goals/` non-recursively.
2. For each `goals/<slug>/goal-state.md` whose `status` is `active`, `paused`, or `blocked`, read `slug | status | current_phase | iteration | updated_at`.
3. Recommended-first by `updated_at`, present them in a single `AskUserQuestion`:
   - Resume listed goal (one option per goal, status shown).
   - Start a new goal.
   - (`goal-loop` only) Run a single phase against an existing goal.
4. If no resumable goals exist, skip the menu and proceed.

`status: done` or `status: cancelled` goals are not auto-listed. If the user names one, ask whether to amend (and revive) or just inspect.

## The four loop outcomes

After Review (`review-loop`), `loop-reviewer` reports one of four outcomes. **`review-loop` is the sole writer of the iteration-closure state transition** — by the time it returns, it has already dispatched `goal-orchestrator` to apply the verdict (see `skills/review-loop/SKILL.md` §"Step 4 — Apply the outcome" for the canonical contract). The conductor's job here is **report and route only** — re-dispatching the orchestrator would double-write the `## History` row, double-advance `current_phase`, or stamp conflicting terminal state. Every conductor that lands on Review must handle all four outcomes:

| Outcome | What `review-loop` already did (do NOT re-dispatch) | What the conductor does next (report/route only) |
|---|---|---|
| **continue** | Dispatched `goal-orchestrator` to set `current_phase: observe` and append a `## History` row. `iteration` is NOT bumped at closure — the next Observe dispatch owns the increment per [`goal-state.md`](goal-state.md). | Report the verdict and either dispatch the next iteration (if cadence is "immediate") or pause for cadence (if recurring on a schedule). |
| **close-met** | Dispatched `goal-orchestrator` to set `status: done`, `current_phase: closed`, append a closing `## History` row. | Report the closing summary to the user. Exit. |
| **close-abandon** | Dispatched `goal-orchestrator` to set `status: cancelled`, `current_phase: closed`, append a `## History` row capturing the abandonment rationale verbatim. | Report the closure with rationale to the user. Exit. |
| **amend** | Already gated the user via `AskUserQuestion`, dispatched `set-goal` in amend mode, and dispatched `goal-orchestrator` to append the `amend` row + set `current_phase: scope`. | Report the amendment summary; offer to resume from Observe (re-invoke the conductor) or pause. |

The conductor never invents a fifth outcome. If `loop-reviewer` returns something ambiguous, escalate to the user as a clarification rather than guessing.

## Per-phase loop (used by `goal-loop`)

For each phase in iteration order (Observe → Orient → Decide → Act → Review):

1. **Pre-flight** — read `goal-state.md`, confirm the iteration is in the right phase (`current_phase` matches what you are about to dispatch). If it does not, surface the mismatch via `AskUserQuestion`: "State says we're at <X> but you asked for <Y> — resume <X> / re-run <Y> / abort?" Never silently overwrite phase state.
2. **Dispatch** the phase skill or slash command. Hand off fully — do not duplicate the phase agent's work in your own turn.
3. **Wait** for the dispatch to finish and the phase artifact to exist on disk.
4. **Verify the phase skill applied the transition** — each per-phase skill (`observe`, `orient`, `decide`, `act`, `review-loop`) dispatches `goal-orchestrator` itself on completion to advance `current_phase`, bump `updated_at`, and append the `## History` row (Observe — Step 5, Orient — Step 4, Decide — Step 5, Act — Step 6, Review — Step 4). The conductor **does not re-dispatch** that state update here: doing so would double-write the `## History` row and could double-advance `current_phase` / `iteration` out of sync with the artifacts produced this pass. Instead, re-read `goal-state.md` to confirm `current_phase` advanced as expected; if it did not, escalate per §"Error escalation" — never silently re-apply.
5. **Gate with user** via a single `AskUserQuestion`:
   - `Continue to <next phase>` (Recommended) — only offered if the goal's gate policy for this transition is `auto` or the user has not opted into a manual gate here.
   - `Pause here` — dispatch `goal-orchestrator` to set `status: paused`, exit. Resume by re-invoking `goal-loop`.
   - `Re-run <this phase> with feedback` — pass the free-text "Other" answer as additional context to the phase skill on re-dispatch.
   - **Act gate (mandatory before Act):** never auto-skip — but conductors do not prompt for approval. Approval ownership belongs to the [`decide`](../decide/SKILL.md) skill (sole writer of the `## Human Approval` section in `decisions.md`); `act` and `actor` read that recorded subset to dispatch. A second conductor-level prompt would risk desynchronising user intent from the persisted approved-id list (the user could change selections in the second prompt while `act` executes the earlier-recorded approval). Conductors verify the recorded approval exists in `decisions.md` before dispatching `act`; if missing or ambiguous, route back to `/goal:decide`. Even when the goal's `act_gate` policy is `low-risk-auto`, irreversible actions still require explicit confirmation — that confirmation is captured by the `decide` skill's secondary `AskUserQuestion` per its Step 4 contract, not by the conductor.

Optional gates between Orient↔Decide and Decide↔Act (for reversible actions) are opt-in per goal via the `act_gate` policy and any per-transition flags in `goal-state.md`.

## Scope discipline — never invent inputs

The Goal Loop method assumes its inputs are declared up front in `goal-state.md`. Conductors must not:

- Invent acceptance criteria, observe sources, or constraints not present in `goal-state.md`. If the user asks for behaviour that requires new criteria or sources, dispatch `set-goal` in amend mode first.
- Substitute their own judgement for `loop-reviewer`'s verdict. The reviewer's outcome is the contract.
- Auto-extract archives or external bundles to seed sources. If a declared observe source is an archive, ask before extracting.
- Continue past a failed phase agent silently. If `observer`, `orienter`, `decider`, `actor`, or `loop-reviewer` returns "blocked — needs human input", surface that question to the user via `AskUserQuestion` and re-dispatch with the answer as additional context. Do not answer on the user's behalf.

If the user redefines the goal mid-loop conversationally ("actually, I also want X"), do **not** edit `goal-state.md` silently. Tell them the amendment path: re-run `set-goal` in amend mode, or finish the current iteration and amend at Review.

## Error escalation

Failures fall into three categories. Handle each explicitly.

- **Subagent error** (the phase agent crashed, timed out, or returned a malformed artifact). Re-dispatch once with the failure context as additional input. If it fails again, dispatch `goal-orchestrator` to set `status: blocked` with the error message in the latest `## History` entry, then surface the failure to the user and ask for direction.
- **Per-action failure during Act** (one of M parallel actors fails while siblings succeed). Do not block siblings. Record the failure inside the per-action artifact (`actions/iter-<n>/<action-id>.md`) and surface the failure summary to the user at the Review gate. The `loop-reviewer` will decide whether the failure blocks acceptance.
- **State drift** (state-file claims one phase, on-disk artifacts disagree, or the iteration counter is out of sync). Stop. Show the user the discrepancy in a single message and ask whether to trust the state-file, trust the artifacts, or pause for manual fix. Never auto-reconcile.

## Re-entry / resume rules

Re-entry is the default mode — most goal loops are iterated, paused, and resumed many times. The rules:

1. **Idempotent detection.** Listing `goals/` and reading `goal-state.md` is always safe and never modifies state. Conductors may run the detection step on every entry.
2. **Resume from `current_phase`.** When the user picks "Resume" for a goal, dispatch the phase skill that matches `current_phase`. Do not jump ahead.
3. **Paused goals.** A goal with `status: paused` resumes by flipping back to `status: active` and continuing from `current_phase`. `goal-orchestrator` performs the flip; the conductor does not edit the file directly.
4. **Blocked goals.** A goal with `status: blocked` requires the blocker to be acknowledged before resuming. Show the blocker (from the latest `## History` entry) to the user and ask whether the blocker is resolved before dispatching the next phase.
5. **Amend mid-resume.** If the user wants to amend the goal before continuing, route through `set-goal` in amend mode rather than editing `goal-state.md` ad-hoc.
6. **Recurring goals.** When the cadence is a wall-clock interval (e.g., daily brief), resume detection still applies — but the conductor should treat a long gap since `updated_at` as "this is the next scheduled iteration" rather than "pick up where you left off mid-phase".

## Constraints common to all Goal Loop conductors

- Never do phase-agent work in the conductor's turn.
- Never call `AskUserQuestion` from inside a subagent prompt — it fails silently.
- Never edit `goal-state.md` directly during phase execution. Dispatch `goal-orchestrator`.
- Never invent acceptance criteria, observe sources, or constraints. Route through `set-goal`.
- Always update `goal-state.md` between phases (via `goal-orchestrator`).
- Always use the same `<slug>` across every artifact in one goal.
- Always preserve declared `act_gate` policy — irreversible actions never auto-approve, regardless of policy.
- One concern per loop iteration. If the user's request spans multiple goals, ask whether to split before continuing.
