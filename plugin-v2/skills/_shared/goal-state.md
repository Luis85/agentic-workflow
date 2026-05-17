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
| `tags` | list of strings | yes | Obsidian-compatible tag list — the canonical entries are `goal-loop/artifact/goal-state`, `goal-loop/status/<status>`, `goal-loop/phase/<current_phase>` (regenerated whenever `status` or `current_phase` changes). Additional adopter tags are allowed. | `goal-orchestrator` (regenerates on every state/phase transition); `set-goal` writes the initial set at creation |

### Optional frontmatter

These keys may be present and are owned by `goal-orchestrator` unless noted.

- `goal_signed_off` (boolean) — `true` once the human has cleared the goal gate. Defaults to `false`. Required `true` before Observe runs for the first time.
- `last_review` (string) — relative path to the latest `reviews/*.md`. Appended after Review.
- `escalation_contact` (string) — name or role to escalate to on block. Set during `set-goal`.
- `parallel_observe` (boolean) — whether Observe may fan out (defaults to `true` if more than one observe source is declared).
- `parallel_act` (boolean) — whether Act may fan out across independent approved actions (defaults to `false`; opt in during `set-goal` or via amend).
- `demo_seed` (boolean) — `true` on goals scaffolded by [`/goal:demo`](../../commands/goal/demo.md). Distinguishes a demo-signed goal from a human-signed one even though both carry `goal_signed_off: true`. [`/goal:amend`](../../commands/goal/amend.md) refuses to clear this field silently — promoting a demo-signed goal to a real one requires a recorded amendment under `goals/<slug>/amendments/` (goal-local; the `memory/amendments/` directory is for constitution-level amendments only). Defaults to absent (which is treated as `false`).
- `lock` (enum: `none` \| `amend-in-progress` \| `phase-in-progress`, default `none`) — set by writers entering critical sections; other writers refuse the file while `lock` is not `none`. Closes the two-writer race (THREAT-06). Owned by whichever writer currently holds the critical section; cleared on exit.
- `consecutive_acknowledged_caps` (integer, default `0`) — counter incremented at the 80%-cap gate when the operator picks `Continue — acknowledged risk`; reset to `0` when any other gate choice is selected. Owned by `goal-orchestrator`. Closes THREAT-05 (silent dismissal loop at the approaching-cap gate).
- `cap_raises_lifetime` (integer, default `0`) — lifetime counter incremented whenever `/goal:amend` raises any hard-stop cap (`max_iterations`, `max_consecutive_rejects`, or `max_failed_acts`). Never decremented. Owned by `/goal:amend`. Closes THREAT-02 (unbounded cap escalation).
- `approver_anonymisation` (enum: `role-only` \| `full` \| `redacted`, default `role-only`) — controls how the act-gate `Approver:` field is rendered in trace exports. Read by [`skills/export-trace/SKILL.md`](../export-trace/SKILL.md). Closes THREAT-10 (approver identity leak in exported traces).
- `decision_mode` (enum: `ranked` \| `rpd`, default `ranked`) — selects between Klein's Recognition-Primed Decision shortcut (`rpd`: a single satisfactory proposal at confidence `H`) and the full ranked-set proposal (`ranked`). Read by `decider` ([`../../agents/decider.md`](../../agents/decider.md)). Closes OODA D5.
- `tempo` (enum: `deliberate` \| `compressed`, default `deliberate`) — selects between the full-template orientation / decision blocks (`deliberate`) and the compressed forms for time-critical loops (`compressed`). Read by `orienter` and `decider`. Closes OODA D3.
- `decision_dimensions` (list of strings) — optional override for the decider's default ranking dimensions. Default (when absent) is `["impact", "confidence", "cost"]` — the three H/M/L axes the canonical scoring formula `impact × confidence ÷ cost` operates on per [`../../agents/decider.md`](../../agents/decider.md) §"Procedure". **`reversible` is NOT a scoring axis** — it is a separate `Y/N` gate field on each proposal (per [`../../templates/decision-template.md`](../../templates/decision-template.md)) and the canonical tie-breaker rule (reversible-Y before reversible-N at equal score), not an H/M/L weight. Adopters can replace or extend the score-dimensions list (e.g., `["impact", "confidence", "cost", "stealth"]` for security goals; `["clarity", "actionability", "blast-radius"]` for non-software work). Read by `decider`; see [`../../docs/customizing.md`](../../docs/customizing.md) for the contract on adding a custom dimension. Per the audit-grade guard noted in the threat model, custom dimensions with `weight > 5.0` require a separate goal-gate approval.

#### Hard-stop caps

Three optional caps bound the loop's lifetime against the three canonical death-spiral shapes. Defaults apply when omitted. The orchestrator surfaces `AskUserQuestion` at 80% of any cap and forces a controlled close at 100%. The only escape from a 100% cap is `/goal:amend` to raise it. See [`../../docs/method.md` §Hard-stop gates](../../docs/method.md#hard-stop-gates) and [`agents/goal-orchestrator.md` §"Hard-stop gate evaluation"](../../agents/goal-orchestrator.md).

| Field | Type | Default | Intent | Owner |
|---|---|---|---|---|
| `max_iterations` | integer | `25` | Bounds the loop's lifetime. Recurring goals can raise this; one-shot goals rarely need >5. Counted against `iteration:` frontmatter. | `set-goal` (set at creation or via `/goal:amend`) |
| `max_consecutive_rejects` | integer | `3` | Bounds the decision-quality death spiral. If the decider keeps proposing acts the human keeps rejecting, the goal is mis-scoped. Counted from consecutive `## History` rows with `act: skipped — all rejected` (or equivalent). Resets to `0` when any act is approved. | `set-goal` (set at creation or via `/goal:amend`) |
| `max_failed_acts` | integer | `5` | Bounds the act-quality death spiral. If actors keep `status: failed`, an upstream problem (decision, observation, or goal) is more likely than a tactical fix. Counted from `## History` rows with action-log `status: failed` across the goal's lifetime; does not reset. | `set-goal` (set at creation or via `/goal:amend`) |

The orchestrator records the live counters in `## Health` of the same file on every phase transition; the cap values themselves live in frontmatter.

Do not add fields outside this schema without revising this file first. Stage agents read into a known shape; new keys silently break readers.

## Body sections

The body of `goal-state.md` is plain Markdown, in this order. Section names are the canonical contract.

### Body-length cap

Total body length (everything after the closing `---` of the frontmatter) is capped at **3500 characters**. Frontmatter is not counted. The cap is enforced by `scripts/check-goal-length.sh` and applies equally to `templates/goal-state-template.md`, every `examples/**/goal-state.md`, every live `goals/<slug>/goal-state.md`, the `templates/session-goal-template.md`, and every live `session-goals/<slug>.md`. A goal whose body needs more than 3500 characters is usually doing too much — split it. `set-goal` and `create-goal` surface the count to the user on write and refuse to commit a file that exceeds the cap.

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

### `## Health`

Hard-stop counter snapshot. Surfaces the three cap counters for human review inline with the goal contract. Owned by `goal-orchestrator` exclusively — refreshed on every phase transition. The companion rolling observability record lives at `goals/<slug>/health.md` (see [Related artifact — `health.md`](#related-artifact--healthmd) below); this section is the snapshot, that file is the rolling record.

Four lines:

- `Iteration count:` current `iteration:` value against `max_iterations` (default `25`).
- `Consecutive rejects:` consecutive rejected decision sets against `max_consecutive_rejects` (default `3`).
- `Failed acts (lifetime):` lifetime count of failed action logs against `max_failed_acts` (default `5`).
- `Hard-stop status:` `healthy` (< 80%) | `approaching-cap` (≥ 80%) | `at-cap` (= 100%) | `over-cap-amend-pending` (after `/goal:amend` raises the cap but before the next phase transition recomputes).

The cap values are frontmatter; the counters are body. See the [Hard-stop caps](#hard-stop-caps) frontmatter table above.

### `## History`

Append-only table. One row per phase transition or loop-closure outcome. Owned by `goal-orchestrator` exclusively.

```
| iteration | phase | started_at | ended_at | outcome | artifact |
|---|---|---|---|---|---|
```

The `outcome` column is free text for in-iteration phases (e.g., `observations captured`, `orientation refreshed`) and a fixed enum at loop closure: `continue` \| `close-met` \| `close-abandon` \| `amend`. The `artifact` column points at the artifact produced by that phase (relative path within `goals/<slug>/`).

**Row format (canonical, byte-fixed):** `| <iteration> | <phase> | <YYYY-MM-DDTHH:MM:SSZ> | <YYYY-MM-DDTHH:MM:SSZ> | <outcome> | <relative path or `null`> |` — six columns, leading and trailing pipes, single space padding. Timestamps are seconds-precision UTC (no fractional seconds). The `outcome` column escapes `|` as `\|`. **The `artifact` column is a path relative to `goals/<slug>/` only** — never prefixed with `goals/<slug>/...` (which would resolve as `goals/<slug>/goals/<slug>/...` in `trace-loop` / `export-trace` and surface as a missing artifact). Canonical examples: `observations/<iso-timestamp>--<src-id>.md`, `actions/iter-<n>/<a-id>.md`, `reviews/<iso-timestamp>.md`, `amendments/<YYYY-MM-DD>-amend-<n>.md`. `null` is allowed when no artifact was produced. Pipe-table convention: every row has leading and trailing pipes; trailing newline on each row. Two orchestrators writing the same transition must produce byte-equivalent output.

Never rewrite a History row. Append-only is the contract — auditability depends on it.

## Ownership matrix

| Writer | Frontmatter fields it may set | Body sections it owns |
|---|---|---|
| `set-goal` | `slug`, `intent`, `constraints`, `acceptance_criteria`, `mode`, `cadence`, `observe_sources`, `act_gate`, `created_at`, `updated_at` (on amend), `status: draft` at creation and `status: active` at goal-gate sign-off, optional `escalation_contact`, `parallel_observe`, `parallel_act`, `max_iterations`, `max_consecutive_rejects`, `max_failed_acts` | `Intent`, `Constraints`, `Acceptance Criteria`, `Mode & Cadence`, `Observe Sources`, `Act Gate Policy` |
| `goal-orchestrator` | `status` post-sign-off (`paused` / `blocked` / `done` / `cancelled`, and `active` on resume), `current_phase`, `iteration`, `updated_at`, `goal_signed_off`, `last_review` | `History`, `Health` |
| All phase agents (`observer`, `orienter`, `decider`, `actor`, `loop-reviewer`) | none | none — read-only |
| Phase skills (`observe`, `orient`, `decide`, `act`, `review-loop`) | none — they dispatch `goal-orchestrator` for state updates | none |

A phase agent that needs to update `goal-state.md` is drifting — surface the need; do not write.

### Related ownership — `decisions.md` `## Human Approval`

The matrix above governs `goal-state.md`. One adjacent contract lives in a different file but is worth pinning here to prevent confusion at the act gate: the `## Human Approval` section of each decision set in `goals/<slug>/decisions.md` is owned exclusively by [`skills/decide/SKILL.md`](../decide/SKILL.md). The `decider` writes the rest of the decision-set block and stops at the gate; the `decide` skill `Edit`s the file to record the act-gate result (approver, ISO-8601 timestamp, approved-id list, exclusions, edits). No agent — `decider`, `actor`, or `goal-orchestrator` — and no other skill writes that section. The `actor` only **reads** it to validate approval; the `goal-orchestrator` records an act-gate `## History` row in `goal-state.md` that cites the approved decision-set id.

### Related artifact — `health.md`

A second adjacent contract: the per-goal **observability record** at `goals/<slug>/health.md`. Owned exclusively by `goal-orchestrator` and refreshed on every phase transition (the same step that appends a `## History` row). Schema: [`templates/health-template.md`](../../templates/health-template.md). Read by `/goal:status` and external SRE / observability tooling (tail-able, scrape-able). Phase agents never read or write it.

The relationship to the `## Health` body section in `goal-state.md` matters:

- `## Health` (in `goal-state.md`) — the **snapshot**: three cap counters plus `Hard-stop status`. Inline with the goal contract.
- `health.md` (separate file) — the **rolling record**: snapshot status, running counters (iterations, approval ratio, action statuses, review outcomes), cap progress, last 5 phase durations, plain-English trend paragraph. The orchestrator overwrites it on every phase transition; the previous version rolls into `archive/health-<iso-timestamp>.md`.

Per-goal artifact inventory under `goals/<slug>/`:

- **`goal-state.md`** — canonical goal contract + state. Owned by `set-goal` (body sections) + `goal-orchestrator` (frontmatter transitions, `## History`, `## Health`).
- **`observations/<iso-timestamp>--<src-id>.md`** — observer artifacts, one per declared `observe_source` (the double-dash separates the iteration timestamp from the source id; the orienter relies on this pattern to group per-iteration source files). When exactly one source is declared, the source-id suffix may be omitted (`observations/<iso-timestamp>.md`). When N ≥ 2 observers ran in parallel and the goal opted into cross-source dedup, [`signal-deduper`](../../agents/signal-deduper.md) also writes a merged view at `observations/<iso-timestamp>--_merged.md` (double-dash + leading-underscore on `_merged`). Owned by `observer`.
- **`orientation.md`** — current synthesis. Owned by `orienter`; prior versions archive under `archive/`.
- **`decisions.md`** — appended decision sets. Owned by `decider` + `decide` skill (`## Human Approval` only).
- **`actions/iter-<n>/<id>.md`** — action logs, namespaced by iteration so recurring goals with repeating action ids (`a-1`, `a-2`, …) do not overwrite prior-iteration evidence. Owned by `actor`.
- **`actions/iter-<n>/_index.md`** — Act fan-in index, written by `goal-orchestrator` when M ≥ 2 actions ran in one Act phase transition. Lists every per-action log with its status (one bullet per file). The `## History` Act row's `artifact` column points here (single resolvable path); the body fans out to per-action evidence via relative links. Absent when only one action ran (the History row points directly at that single action's log).
- **`observations/<iso-timestamp>--_merged.md`** — cross-source merged observation view written by [`signal-deduper`](../../agents/signal-deduper.md) when N ≥ 2 observers ran with dedup enabled. Cited from the Observe `## History` row's `artifact` column as the single resolvable path; the body lists every per-source file with attribution.
- **`observations/<iso-timestamp>--_index.md`** — Observe fan-in index, written by `goal-orchestrator` when N ≥ 2 observers ran WITHOUT dedup. Same shape as `_merged.md` (lists every per-source file) but no dedup pass; the History row points here when the deduper didn't run. Absent on single-observer runs (the History row points directly at that single per-source file).
- **`reviews/<iso-timestamp>.md`** — iteration reviews. Owned by `loop-reviewer`.
- **`brief.md`** — recurring goal brief (recurring goals only). Owned by `/goal:brief`.
- **`health.md`** — per-goal observability record. Owned by `goal-orchestrator`. Refreshed on every phase transition. Read by `/goal:status` and external SRE / observability tooling. Schema: [`templates/health-template.md`](../../templates/health-template.md).
- **`lessons.md`** — close-time learnings. Owned by user (or `loop-reviewer` in extended mode).
- **`archive/`** — rolled history (orientation, brief, health, etc.).
- **`amendments/<YYYY-MM-DD>-amend-<n>.md`** — per-goal amendment records (one per `/goal:amend` sign-off; also the demo-seed origin marker at `amendments/_demo-seed-origin.md`). Owned by `/goal:amend` (writes the file before the orchestrator hand-off). Cited from `## History` `outcome: amend` rows' `artifact` column as the goal-relative path `amendments/<YYYY-MM-DD>-amend-<n>.md` (NOT `goals/<slug>/amendments/...` — `## History.artifact` is relative to `goals/<slug>/` per §"`## History`" above). On disk the file lives at `goals/<slug>/amendments/<...>` (absolute from repo root); the History row's artifact column drops the `goals/<slug>/` prefix. Distinct from the top-level `memory/amendments/` directory which is reserved for constitution-level amendments to the plugin method itself.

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
