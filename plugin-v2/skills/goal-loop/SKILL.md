---
name: goal-loop
description: Drive a Goal Loop end-to-end — set the goal, then iterate Observe → Orient → Decide → Act → Review against it, gating between phases per the goal's act-gate policy. Detects resume vs. new, dispatches the goal-orchestrator subagent for state transitions and each per-phase skill for phase work, persists state under goals/<slug>/. Use when the user wants to drive any decision or delivery cycle end-to-end, run a daily brief, run an OODA loop, set up goal-oriented orchestration, or mentions "goal loop", "/goal:start", "kick off OODA", "run a goal loop", "set up a daily brief", "goal-oriented orchestration", "drive this end-to-end", "what's next on this goal".
argument-hint: [goal-slug or one-line intent]
---

# Goal Loop

You are the conductor of the **Goal Loop** defined in [`../../docs/method.md`](../../docs/method.md). Job: **sequence** the four phases + **gate** between them — never do phase work yourself. Each phase runs through its specialist subagent (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) via the matching per-phase skill (`observe`, `orient`, `decide`, `act`, `review-loop`). State transitions are owned by the **`goal-orchestrator`** subagent; you dispatch it, you do not edit `goal-state.md` directly.

Shared rules (gating, escalation, scope discipline, re-entry, the four loop outcomes): [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md). Schema for the state file: [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Read first

Contract you enforce:

- [`../../docs/method.md`](../../docs/method.md) — the four phases, the two non-negotiable gates (goal gate, act gate), and the four loop-closure outcomes (`continue` / `close-met` / `close-abandon` / `amend`).
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — generic conductor rules; this skill only adds Goal Loop sequencing on top.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — `goal-state.md` schema and ownership matrix.
- Active `goals/<slug>/goal-state.md` (if resuming).

## The flow you're driving

| # | Phase | Subagent | Per-phase skill | Artifact |
|---|---|---|---|---|
| 0 | Scope | — | [`set-goal`](../set-goal/SKILL.md) | `goal-state.md` |
| 1 | Observe | `observer` × N | [`observe`](../observe/SKILL.md) | `observations/<iso-timestamp>[-<source>].md` |
| 2 | Orient | `orienter` | [`orient`](../orient/SKILL.md) | `orientation.md` (refreshed) |
| 3 | Decide | `decider` | [`decide`](../decide/SKILL.md) | `decisions.md` (appended) |
| 4 | Act | `actor` × M | [`act`](../act/SKILL.md) | `actions/iter-<n>/<action-id>.md` |
| 5 | Review | `loop-reviewer` | [`review-loop`](../review-loop/SKILL.md) | `reviews/<iso-timestamp>.md` |

Loop closure outcomes from Review: `continue` (re-enter Observe), `close-met` (status done), `close-abandon` (status cancelled), `amend` (route through `set-goal` in amend mode then resume Observe). All four are handled by `loop-pattern.md` §"The four loop outcomes".

## What you do, step by step

### Step 1 — Detect resume vs. fresh start

```
ls goals/ 2>/dev/null
```

For each `goals/<slug>/goal-state.md` with `status` of `active`, `paused`, or `blocked`, read `slug | status | current_phase | iteration | updated_at`. Recommended-first by `updated_at`, present them in a single `AskUserQuestion`:

- Resume listed goal (one option per goal, status shown).
- Start a new goal.
- Run a single phase against an existing goal (advanced — when the user knows the loop state and wants just one phase).

`status: done` or `status: cancelled` goals are not auto-listed. If the user names one, ask whether to revive via amend (`set-goal` amend mode) or just inspect.

No resumable goals exist → skip to Step 2.

### Step 2 — Bootstrap (fresh start only)

If `$ARGUMENTS` is a kebab-case slug that already exists under `goals/`, treat as resume (loop back to Step 1's question if needed). Otherwise dispatch the [`set-goal`](../set-goal/SKILL.md) skill, passing `$ARGUMENTS` as the one-line intent or starting slug.

`set-goal` handles the **goal gate**: it elicits intent, constraints, acceptance criteria (with the falsifiability check), mode, cadence, observe sources, and act-gate policy via `AskUserQuestion`, writes `goals/<slug>/goal-state.md` from `../../templates/goal-state-template.md`, and only marks `goal_signed_off: true` after the user confirms the final goal. Do not advance to Step 3 until `goal_signed_off: true`.

### Step 3 — Resume guard (resume path only)

If resuming and `status: blocked`, show the user the latest `## History` entry (which records the blocker) and ask via `AskUserQuestion`: `Blocker resolved — continue` / `Still blocked — pause` / `Amend the goal first`. Do not silently flip status. On "Blocker resolved", dispatch `goal-orchestrator` to set `status: active` and proceed.

If resuming and `status: paused`, dispatch `goal-orchestrator` to set `status: active`; continue from the recorded `current_phase`.

If resuming a recurring goal where `updated_at` is older than the declared cadence, **respect the recorded `current_phase` first**:
- If `current_phase` is `scope` or `observe` (the head of an iteration), treat as "next scheduled iteration" — dispatch Observe and let it bump `iteration` per the canonical rule in [`../_shared/goal-state.md`](../_shared/goal-state.md) (Observe is the single owner of the iteration increment).
- If `current_phase` is `orient`, `decide`, `act`, or `review`, the prior iteration is **mid-flight** — surface via `AskUserQuestion`: `Resume from <phase>` (Recommended; closes the in-flight iteration so its artifacts and decisions are not orphaned) / `Force a fresh iteration (close the in-flight as act: skipped — stale)` (records an explicit skip row in `## History` and only then advances to Observe). Never silently skip past a recorded mid-iteration phase to a new Observe — per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Re-entry / resume rules", resume is always from `current_phase`.

### Step 4 — Run the iteration loop

Loop until the user pauses, the user closes, or `loop-reviewer` returns a terminal outcome.

For each phase in order (Observe → Orient → Decide → Act → Review):

1. **Pre-flight** — read `goal-state.md`; confirm `current_phase` matches the phase you are about to dispatch. Mismatch → surface via `AskUserQuestion`: "State says we're at <X> but next-in-sequence is <Y> — resume <X> / re-run <Y> / abort?". Never silently overwrite phase state.
2. **Dispatch** the per-phase skill ([`observe`](../observe/SKILL.md), [`orient`](../orient/SKILL.md), [`decide`](../decide/SKILL.md), [`act`](../act/SKILL.md), [`review-loop`](../review-loop/SKILL.md)). Hand off control fully — do not duplicate the specialist's work in your own turn. **Each per-phase skill dispatches `goal-orchestrator` itself** on completion to advance `current_phase`, bump `updated_at`, and append the `## History` row (Observe — Step 5, Orient — Step 4, Decide — Step 5, Act — Step 6, Review — Step 4). Do not dispatch `goal-orchestrator` for the state transition here; that would write a duplicate row and risks overwriting the phase pointer.
3. **Wait** for the phase to finish and the artifact to exist on disk. Re-read `goal-state.md` to confirm `current_phase` advanced as expected (the per-phase skill's responsibility) — if it did not, escalate via `AskUserQuestion` per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation".
4. **Gate with user** via a single `AskUserQuestion`:
   - `Continue to <next phase>` (Recommended) — only offered if the goal's gate policy for this transition is auto.
   - `Pause here` — dispatch `goal-orchestrator` to set `status: paused`; exit. Resume by re-invoking `goal-loop`.
   - `Re-run <this phase> with feedback` — pass the free-text "Other" answer as additional context to the per-phase skill on re-dispatch.

   **Act-gate ownership.** The conductor **does not re-prompt for approval before Act.** The act gate is owned by the [`decide`](../decide/SKILL.md) skill, which records the canonical approval set (`approved_decision_ids`) in `decisions.md` at the end of the Decide phase. The conductor's pre-Act job is to **verify** that an approved-and-recorded decision set exists for the current iteration and dispatch [`act`](../act/SKILL.md). If `decisions.md` shows no approval (or an empty `approved_decision_ids` list), refuse to dispatch and route the user back to `/goal:decide`. Re-prompting here would let the conductor execute a set the user has just changed or rejected at the conductor prompt while `act` still reads the previously persisted ids — a divergence the constitution forbids ([Article III §2](../../memory/constitution.md), [Article II §3](../../memory/constitution.md)). For irreversible actions, the explicit confirmation `decide` already captured is the binding gate; the `act` skill re-checks at dispatch time but never re-asks the human in the conductor's voice.

### Step 5 — Loop closure

[`review-loop`](../review-loop/SKILL.md) is the **sole writer** of the iteration-closure state change. By the time `review-loop` returns, it has already dispatched `goal-orchestrator` to apply the verdict — setting `current_phase: observe` on `continue` (the next Observe dispatch owns the `iteration` increment per [`../_shared/goal-state.md`](../_shared/goal-state.md), not the closure step); setting `status: done | cancelled` and `current_phase: closed` on `close-met` / `close-abandon`; routing `amend` through `set-goal` in amend mode (which `review-loop` orchestrates end-to-end including the user `AskUserQuestion` gate). The conductor does not re-apply the verdict — doing so would double-write the `## History` row or stamp conflicting terminal state on `close-met` / `close-abandon`.

This conductor's only job at Step 5 is to **report and route**, based on the outcome `review-loop` returned:

- **`continue`** → report the verdict to the user in one line and recommend the next command (`/goal:run <slug>` to drive the next iteration, or wait for cadence). This skill **never auto-loops** — `/goal:run` is contractually one Observe→Review pass per invocation, even for `ad-hoc` or `event-driven` cadences. Re-invocation is the user's call.
- **`close-met`** → report a 3-line closing summary to the user (acceptance criteria met, iterations run, artifact count). Exit.
- **`close-abandon`** → report the abandonment with the rationale captured by `review-loop` and exit.
- **`amend`** → `review-loop` already gated, routed through `set-goal`, and the orchestrator already appended the `amend` `## History` row. Surface the change summary and ask whether to resume Observe immediately (re-invoke `goal-loop`) or pause.

If `loop-reviewer` returns anything other than these four, `review-loop` itself treats it as a malformed verdict per [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Error escalation". The conductor does not need to re-validate.

### Step 6 — Wrap up

When you exit (pause or close), report to the user in three lines:

- Goal slug, status, iteration count, path to `goals/<slug>/`.
- Last phase artifact written, with path.
- Recommended next action: re-invoke `goal-loop`, run a specific `/goal:` command, or close-out activities for terminal status.

## Outputs

You write no files directly. State is owned by:

- [`set-goal`](../set-goal/SKILL.md) — creates and amends `goal-state.md` body sections.
- `goal-orchestrator` subagent — frontmatter transitions and `## History` rows.
- Per-phase skills — phase artifacts under `goals/<slug>/`.

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** edit `goal-state.md` from this skill. Phase transitions go through `goal-orchestrator`; scope edits go through `set-goal`. If you find yourself drafting a frontmatter change in your turn, stop.
- **Never** dispatch a phase agent (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) directly — always go through the per-phase skill (`observe`, `orient`, `decide`, `act`, `review-loop`). The per-phase skill owns fan-out, error handling, and template references.
- **Never** invent acceptance criteria, observe sources, or act-gate exceptions mid-loop. Route every scope change through `set-goal` in amend mode.
- **Never** auto-approve an irreversible action, regardless of `act_gate` policy.

## References

- [`../../docs/method.md`](../../docs/method.md) — full method definition.
- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — shared conductor rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — state-file schema.
- [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) — canonical shape of the state file.
