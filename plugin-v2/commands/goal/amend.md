---
description: Amend an existing goal — opens set-goal in amend mode, walks the user through the change, and re-runs the goal gate before the loop continues.
argument-hint: [slug]
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
---

# /goal:amend

The **dedicated amend entry point** for an existing goal. Routes through the [`set-goal`](../../skills/set-goal/SKILL.md) skill in amend mode, re-runs the goal gate, and brackets the goal back to `current_phase: scope` so the next loop dispatch resumes cleanly from Observe.

Today, amend can also be reached via `/goal:start <slug>` against an existing slug — that path is preserved. This command is the explicit, single-purpose affordance for amendments, and is what the `loop-reviewer` `amend` outcome and `acceptance-criteria-helper` recommend.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active | paused | blocked`, use it.
  - Otherwise list candidates and ask the user to pick.

## Procedure

1. Resolve `$1` to a goal slug. If unset and ambiguous, ask via `AskUserQuestion`.
2. Confirm `goals/<slug>/goal-state.md` exists.
   - If absent — surface that and recommend `/goal:start <slug>` instead; stop.
   - If `status: done | cancelled` — this is the **revive-via-amend** flow (the same path `/goal:start <existing-closed-slug>` offers as "Reopen via amend" per [`start.md`](start.md) and the revival rule in [`../../skills/_shared/loop-pattern.md`](../../skills/_shared/loop-pattern.md)). Surface that the goal is closed and ask via a single `AskUserQuestion`: `Revive via amend — re-open this goal with a recorded amendment` (Recommended; preserves `## History` for continuity) / `Start a fresh goal under a new slug` (route to `/goal:start <new-slug>`) / `Cancel — leave the closed goal alone`. On revive, proceed to step 3 with the closed goal; the amend Step 5 orchestrator hand-off will flip `status: active` and `current_phase: scope` once the goal gate re-signs.
3. Read `goals/<slug>/goal-state.md`. Surface a one-screen snapshot — current intent, each numbered acceptance criterion, constraints, mode + cadence, observe sources (id + type + target), act-gate policy — and ask via a single `AskUserQuestion` which section to amend: `Amend acceptance criteria` / `Amend constraints` / `Amend observe sources` / `Amend mode/cadence` / `Amend act-gate policy` / `Amend intent`. The intent option is the heaviest — on selection, confirm twice before continuing.
4. Invoke the [`set-goal`](../../skills/set-goal/SKILL.md) skill in **amend mode**. Pass the chosen section and the resolved slug. `set-goal` runs the targeted interview, re-runs the clarity gate on any new acceptance criterion (looping on falsifiability until each passes), and re-presents the updated goal for the goal gate.
5. On the user's sign-off:
   - `set-goal` writes the updated `goals/<slug>/goal-state.md` (frontmatter `updated_at` bumped; body sections changed only where the amendment applied; `## History` left intact — that is `set-goal`'s explicit contract per [`../../skills/set-goal/SKILL.md`](../../skills/set-goal/SKILL.md) §"Outputs").
   - **The `/goal:amend` command then dispatches `goal-orchestrator` to append the `amend` row to `## History`** citing the section(s) changed and `outcome: amend`. The orchestrator owns `## History` per the [shared ownership matrix](../../skills/_shared/goal-state.md). Without this step the amendment would land in the body but leave no audit trail — Codex P2 finding (`set-goal` does not touch `## History`).
   - The same `goal-orchestrator` dispatch sets `current_phase: scope` to bracket the goal gate; the next loop dispatch resumes from `scope` → Observe.
   - **For revive-via-amend (Step 2 case 3)**, the orchestrator also flips `status` from `done | cancelled` back to `active` and bumps `iteration` to mark the new iteration. The `## History` row stays within the canonical six-column schema (`iteration | phase | started_at | ended_at | outcome | artifact`) — no extra columns. Distinctness lives in the `artifact` column: the revive row points at the amendment record under `memory/amendments/<YYYY-MM-DD>-<slug>.md` (the same amendment file the user just signed), whose body records the revival rationale and the prior closure state being re-opened. The `outcome` is the canonical `amend` (the four loop-closure outcomes — `continue | close-met | close-abandon | amend` — that `goal-orchestrator`, `trace-loop`, `export-trace`, and downstream `## History` parsers accept). The prior closure row stays in `## History` verbatim above the revive row, so Article X (Closure Honesty) is preserved through the audit trail — the amendment file is the canonical place revival rationale is recorded, not a per-row column the schema does not declare.
6. Print a summary: which section(s) changed, the path of the appended `## History` row, and the recommended next command — `/goal:run <slug>` to resume the loop, or `/goal:status <slug>` to inspect first.

## Don't

- Don't edit `goals/<slug>/goal-state.md` directly. Every change routes through `set-goal` so the clarity gate and the goal gate both run.
- Don't silently revive a closed goal. The revive-via-amend flow exists (Step 2 case 3) and is supported — but it must be explicitly chosen by the user via the three-option `AskUserQuestion`, never auto-applied. The user-visible default in that gate is `Start a fresh goal under a new slug` for any case where continuity of the prior `## History` is not the operator's goal; "Revive via amend" is marked Recommended only because it preserves history when the operator does want continuity.
- Don't bypass the goal gate. Every amend re-runs it — that is the contract that keeps `goal_signed_off` honest.
- Don't dispatch a phase agent from this command. Amend is intake-shaped; the next phase is the user's call.
- Don't invent non-canonical `## History` outcome values or extra columns. The only accepted outcomes are `continue | close-met | close-abandon | amend`, and the `## History` table is the fixed six-column schema (`iteration | phase | started_at | ended_at | outcome | artifact`). Revival distinctness lives in the `artifact` column pointing at the amendment record file under `memory/amendments/`, not in a new enum value or an extra `notes` column — every downstream reader (`goal-orchestrator`, `trace-loop`, `export-trace`, the `## History` parsers) extracts `outcome` and `artifact` by fixed position.
