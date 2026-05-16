# `goal-state.md` schema and contract (shared)

> Schema and ownership contract for `goals/<slug>/goal-state.md`. Linked from every Goal Loop skill (`goal-loop`, `set-goal`, `observe`, `orient`, `decide`, `act`, `review-loop`) and every phase agent (`goal-orchestrator`, `observer`, `orienter`, `decider`, `actor`, `loop-reviewer`). The canonical template lives at `../../templates/goal-state-template.md`; this file is the explanatory contract.

`goal-state.md` is the single source of truth for one goal. It is read by every Goal Loop participant and written by exactly one actor at any time: the **`goal-orchestrator`** for phase transitions and history, and **`set-goal`** for initial creation and amendments. Phase agents read it; they do not write it.

If you find yourself drafting state changes elsewhere — stop, and dispatch the right writer.

## Where it lives

```
goals/<slug>/goal-state.md
```

The `<slug>` is kebab-case, derived during `set-goal`. Use the same slug across every artifact in the same goal — observations, orientation, decisions, actions, reviews, and history.

## YAML frontmatter

Every `goal-state.md` opens with a YAML frontmatter block. Field order is not significant; presence is.

| Field | Type | Required | Allowed values / shape | Owner |
|---|---|---|---|---|
| `slug` | string | yes | kebab-case, matches the parent folder name | `set-goal` (immutable after creation) |
| `intent` | string | yes | one-line plain-language outcome statement | `set-goal` (changes only via amend) |
| `constraints` | list of strings | yes | hard limits (time, budget, scope, policy, blackouts) — at least one required | `set-goal` (changes only via amend) |
| `acceptance_criteria` | list of strings | yes | each item must be falsifiable — an outside observer can verify met / unmet; at least one required | `set-goal` (changes only via amend) |
| `mode` | enum | yes | `one-shot` \| `recurring` | `set-goal` |
| `cadence` | string \| null | required when `mode: recurring`, else `null` | e.g., `daily 09:00 local`, `weekly Monday`, `ad-hoc`, `event-driven`, or `null` | `set-goal` |
| `observe_sources` | list of objects | yes | each item has `id` (slug), `type` (`document` \| `inbox` \| `feed` \| `person` \| `archive` \| `record` \| `dataset` \| `api` \| `repo` \| `sensor` \| `command`), `target` (URL, path, channel, query, contact); at least one required | `set-goal` (changes only via amend) |
| `act_gate` | enum | yes | `always` (every action gated) \| `low-risk-auto` (reversible auto, irreversible gated) \| `never` (decisions surfaced but not executed) | `set-goal` |
| `status` | enum | yes | `draft` \| `active` \| `paused` \| `blocked` \| `done` \| `cancelled` | `set-goal` writes `status: draft` at creation and `status: active` on goal-gate sign-off (both are creation-time transitions); `goal-orchestrator` owns all subsequent transitions (`paused` / `blocked` / `done` / `cancelled`, and `active` resumptions) |
| `current_phase` | enum | yes | `scope` \| `observe` \| `orient` \| `decide` \| `act` \| `review` \| `closed` | `goal-orchestrator` |
| `iteration` | integer | yes | starts at `0` (set during `set-goal`), incremented by `goal-orchestrator` at each new Observe | `goal-orchestrator` |
| `created_at` | ISO-8601 timestamp | yes | UTC, set once at creation | `set-goal` |
| `updated_at` | ISO-8601 timestamp | yes | UTC, refreshed on every state change | `goal-orchestrator` (and `set-goal` on amend) |

### Optional frontmatter

These keys may be present and are owned by `goal-orchestrator` unless noted.

- `goal_signed_off` (boolean) — `true` once the human has cleared the goal gate. Defaults to `false`. Required `true` before Observe runs for the first time.
- `last_review` (string) — relative path to the latest `reviews/*.md`. Appended after Review.
- `escalation_contact` (string) — name or role to escalate to on block. Set during `set-goal`.
- `parallel_observe` (boolean) — whether Observe may fan out (defaults to `true` if more than one observe source is declared).
- `parallel_act` (boolean) — whether Act may fan out across independent approved actions (defaults to `false`; opt in during `set-goal` or via amend).

Do not add fields outside this schema without revising this file first. Stage agents read into a known shape; new keys silently break readers.

## Body sections

The body of `goal-state.md` is plain Markdown, in this order. Section names are the canonical contract.

### `## Intent`

Plain-language statement of the outcome wanted and why. Two or three sentences max. Owned by `set-goal`. Phase agents quote from it when explaining their work; they never edit it.

### `## Constraints`

Bulleted list of hard limits — what must not change, what limits apply (time, budget, scope, policy, tempo, escalation rule, blackout windows). Must mirror the `constraints` frontmatter array. Owned by `set-goal`.

### `## Acceptance Criteria`

Numbered list. Each criterion must be falsifiable: an outside observer can verify met / unmet without consulting the author. Must mirror the `acceptance_criteria` frontmatter array. `loop-reviewer` references each criterion by number when writing a review. Owned by `set-goal`.

`set-goal` enforces a **clarity gate**: if any criterion is not falsifiable, it loops on that criterion until it is. "Make it better" is not falsifiable; "engagement on landing page > 8% by end of month, measured by event X in tool Y" is.

### `## Mode & Cadence`

Three lines:

- `Mode:` matches `mode` frontmatter.
- `Cadence:` matches `cadence` frontmatter (or `null` for one-shot).
- `Stop condition:` how the loop ends. Required for recurring goals; the answer to "when do we stop running this?". Owned by `set-goal`.

### `## Observe Sources`

Table mirroring `observe_sources` frontmatter:

```
| id | type | target | notes |
|---|---|---|---|
```

Each row is one declared source. The `observe` skill dispatches one `observer` per row when fan-out is allowed. Owned by `set-goal`.

### `## Act Gate Policy`

Four lines:

- `Default gate:` matches `act_gate` frontmatter.
- `Reversible actions:` `auto-approve` \| `human-approve`.
- `Irreversible actions:` `human-approve` (non-negotiable — the policy may not weaken this).
- `Escalation contact:` matches `escalation_contact` frontmatter if present.

Owned by `set-goal`. The act gate is one of two non-negotiable human gates in the method (the other being the goal gate).

### `## History`

Append-only table. One row per phase transition or loop-closure outcome. Owned by `goal-orchestrator` exclusively.

```
| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
```

The `outcome` column is free text for in-iteration phases (e.g., `observations captured`, `orientation refreshed`) and a fixed enum at loop closure: `continue` \| `close-met` \| `close-abandon` \| `amend`. The `artifact` column points at the artifact produced by that phase (relative path within `goals/<slug>/`).

Never rewrite a History row. Append-only is the contract — auditability depends on it.

## Ownership matrix

| Writer | Frontmatter fields it may set | Body sections it owns |
|---|---|---|
| `set-goal` | `slug`, `intent`, `constraints`, `acceptance_criteria`, `mode`, `cadence`, `observe_sources`, `act_gate`, `created_at`, `updated_at` (on amend), `status: draft` at creation and `status: active` at goal-gate sign-off, optional `escalation_contact`, `parallel_observe`, `parallel_act` | `Intent`, `Constraints`, `Acceptance Criteria`, `Mode & Cadence`, `Observe Sources`, `Act Gate Policy` |
| `goal-orchestrator` | `status` post-sign-off (`paused` / `blocked` / `done` / `cancelled`, and `active` on resume), `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review` | `History` only |
| All phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) | none | none — read-only |
| Phase skills (`observe`, `orient`, `decide`, `act`, `review-loop`) | none — they dispatch `goal-orchestrator` for state updates | none |

A phase agent that needs to update `goal-state.md` is drifting — surface the need; do not write.

### Related ownership — `decisions.md` `## Human Approval`

The matrix above governs `goal-state.md`. One adjacent contract lives in a different file but is worth pinning here to prevent confusion at the act gate: the `## Human Approval` section of each decision set in `goals/<slug>/decisions.md` is owned exclusively by [`skills/decide/SKILL.md`](../decide/SKILL.md). The `decider` writes the rest of the decision-set block and stops at the gate; the `decide` skill `Edit`s the file to record the act-gate result (approver, ISO-8601 timestamp, approved-id list, exclusions, edits). No agent — `decider`, `actor`, or `goal-orchestrator` — and no other skill writes that section. The `actor` only **reads** it to validate approval; the `goal-orchestrator` records an act-gate `## History` row in `goal-state.md` that cites the approved decision-set id.

## Status state machine

```
draft → active → (paused | blocked | active) → (done | cancelled)
```

- `draft` — created by `set-goal`, before the goal gate is cleared.
- `active` — goal gate cleared (`goal_signed_off: true`); loop iterates.
- `paused` — user-initiated halt via a Pause gate. Resumes back to `active` at the same `current_phase`.
- `blocked` — escalation triggered (subagent crash retried, contradictory state, missing input). Resumes when blocker is cleared by the user.
- `done` — `loop-reviewer` returned `close-met`. Terminal.
- `cancelled` — `loop-reviewer` returned `close-abandon` (or the user abandoned via the goal gate). Terminal.

Transitions are recorded in `## History`.

## What never goes in `goal-state.md`

- Observation signals, orientations, decision sets, action logs, or review verdicts — those live under their own folders (`observations/`, `orientation.md`, `decisions.md`, `actions/`, `reviews/`).
- Free-form conversation logs. The conductor surfaces clarifications to the user via `AskUserQuestion` and records the answer either in `goal-state.md` (if it amends a body section) or in the relevant phase artifact (if it is iteration-local).
- Domain-specific schemas (no `requirements`, `tests`, `tasks`, code paths, language- or framework-specific fields). The Goal Loop is domain-agnostic; `goal-state.md` is too.

## Reading order for any participant

1. Read the **frontmatter** first to determine `status`, `current_phase`, and `iteration`. This is the cheapest signal of where the loop is.
2. Read **`## Acceptance Criteria`** and **`## Constraints`** to anchor the work.
3. Read **`## Observe Sources`** if you are an observer, the `observe` skill, or the orchestrator deciding parallelism.
4. Read **`## Act Gate Policy`** if you are about to dispatch Act.
5. Read **`## History`** to understand what has already happened in earlier iterations.

Phase agents must cite `goal-state.md` (e.g., `goal-state.md acceptance criterion #2`) when their artifacts reference goal-level claims.
