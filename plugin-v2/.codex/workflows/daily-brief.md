# Workflow — Daily brief

A Codex playbook for producing the daily brief for a recurring Goal Loop. For the canonical method see [`../../docs/method.md`](../../docs/method.md); for the pattern see [`../../docs/usage-patterns.md`](../../docs/usage-patterns.md#2-daily-brief-recurring-awareness); for the worked example see [`../../docs/examples/daily-brief.md`](../../docs/examples/daily-brief.md).

## When to use

- An active goal exists at `goals/<slug>/` with `mode: recurring` and `cadence: daily` (or the human triggers the brief on demand).
- The goal gate is signed.
- It is the right time to produce today's brief, or the human asked for it explicitly.

## When not to use

- The goal is `one-shot` — that pattern does not produce a brief.
- The goal's status is `paused`, `cancelled`, or `done`.

## Procedure

### 1. Confirm the goal slug and the brief window

- Read `goal-state.md`. Confirm `mode: recurring`, `cadence: daily` (or compatible), and that `brief.md` is the expected output.
- Determine the brief window: the period the observers should treat as "since last time". For daily briefs, this is normally "since the prior brief's timestamp" — fall back to "last 24 hours" if no prior brief exists.

### 2. Observe (parallel where independent)

- For each entry in `observe_sources`, spawn an observer scoped to that source. Always include the prior brief itself as an observe source — it tells you what carried over.
- Each observer writes `goals/<slug>/observations/<iso-timestamp>--<source-slug>.md`. Raw signals only.
- Note explicitly which items rolled forward from the prior brief and have not yet been acted on.

### 3. Orient

- One orienter reads every observation in the window and the prior `orientation.md`.
- Writes the refreshed `goals/<slug>/orientation.md`. Every claim cites an observation.
- Summary highlights what is new since the prior brief, what is blocked, what is at risk.

### 4. Decide

- One decider proposes the recommended-today set. Honour any constraint the goal imposes on set size (e.g. "no more than three recommended-today items").
- For each proposal, mark the gate. Most daily-brief proposals are `gate: human` because the brief is advisory.
- Append the decision-set block to `goals/<slug>/decisions.md`.

### 5. Render the brief

- Read [`../../templates/brief-template.md`](../../templates/brief-template.md). Produce `goals/<slug>/brief.md`:
  - **TL;DR** — three bullets max, the changes that matter and the calls to action.
  - **What's New** — material changes since the prior brief, with observation refs.
  - **Recommended Today** — copy the approved decision set's actions in priority order.
  - **Watching** — open risks, partials, and items rolled forward.
  - **Optional Actions** — proposals weighed but not promoted, surfaced so the human can pull them in.
- Archive a dated copy at `goals/<slug>/archive/brief-<YYYY-MM-DD>.md` (or the equivalent under `goal-state.md`'s declared archive path). The current `brief.md` is overwritten daily; the archive preserves history.

### 6. Review

- One loop-reviewer writes `goals/<slug>/reviews/<iso-timestamp>.md`.
- Verify the brief's acceptance criteria are met (e.g. ≤ N recommended-today items, freshness, rollover discipline).
- Outcome is normally `continue` for recurring goals; emit `close-met` only when the goal's stop condition (recorded in `goal-state.md`) has triggered.

## Reporting

- The path of today's `brief.md` and its archived dated copy.
- The decision-set id from `decisions.md`.
- Any items that rolled forward unactioned for more than the threshold the goal declares (if any) — surface as a watch signal.

## Safety rails

- The brief proposes; the human acts. Do not perform any `gate: human` proposal during the daily-brief workflow unless the goal's `act_gate` policy explicitly authorises it.
- Never silently drop a rolled-forward item. If it is no longer relevant, the brief must say so and explain why.
- Never edit the archive. The audit trail of past briefs is immutable.
