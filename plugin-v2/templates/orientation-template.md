---
goal_slug: <goal-slug>
iteration: <n>
synthesised_at: <YYYY-MM-DDTHH:MM:SSZ>
tags:
  - goal-loop/artifact/orientation
  - goal-loop/iteration/<n>
---

# Orientation — <goal-slug> / iter <n>

Synthesis across all observations in this iteration. Every claim must cite an observation; no speculation.

## Summary

<Two to four sentences describing the current situation against the goal. Cite observations by file or signal index.>

## What's New

Changes since the prior orientation (or "first iteration — full baseline" if none).

- <Change> — see `observations/<file>.md` signal <n>
- <Change> — see `observations/<file>.md` signal <n>

## What's Blocked

Items that cannot progress until a dependency clears.

- <Blocked item> — blocker: <description> — source: <observation ref>

## What's At Risk

Conditions that threaten acceptance criteria if untreated.

- <Risk> — affects criterion #<n> — source: <observation ref>

## Signal Map

Status of each acceptance criterion based on current signals.

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | <criterion 1> | <met | partial | unmet | blocked> | <observation ref> |
| 2 | <criterion 2> | <status> | <ref> |
| 3 | <criterion 3> | <status> | <ref> |

## Centre of Gravity

One binding constraint this iteration — the single criterion, open question, or contradiction whose movement would cause the others to move. Plain language: "if we move this, the others move with it; if we move the others, this stays stuck". One line plus rationale, not a list.

- **Binding constraint:** <one item from Signal Map / Contradictions / Open Questions>
- **Rationale:** <one or two sentences naming the dependency — why moving this unlocks the rest, citing observation refs>

## Contradictions

Signals that disagree. Flag for the decider; do not resolve here.

- <Signal A> contradicts <Signal B> — see <refs>

## Re-orientation triggers

Rejected proposals from the previous iteration's `decisions.md` whose rationale may still bind. Populated by re-reading the prior `## Decision Set` and any `## Human Approval` block resolved as rejected (`Reject all` or non-approved subset). For each rejected proposal, ask: is the rejection rationale still relevant given current observations, and if so what new signal would change it?

- **Rejected proposal:** <verbatim title or one-line summary from prior decisions.md>
  - **Still-relevant?** <yes | no | partially> — <one-line reason citing current signals or observation refs>
  - **Would change if:** <name the observation, signal, or threshold that would invalidate the rejection rationale>

Skip this section verbatim on iteration 1 (no prior decisions exist).

## Action results

Mid-iteration feedback. For multi-action decision sets, when `actor` completes an action before the remainder run, record here how its result re-shapes orientation **inside the same iteration**. Lets the orienter re-run mid-iteration (see [`../skills/_shared/loop-pattern.md`](../skills/_shared/loop-pattern.md)) and the decider re-rank the remaining proposals against fresh evidence.

- **Action `<a-id>` result:** <one-line summary — status, observed effect, evidence ref under `actions/iter-<n>/<a-id>.md`>
  - **Re-shapes orientation:** <which Signal Map row, Contradiction, or Open Question this moves — and how>

Leave empty (or remove the bullets) when the decision set has only one action, or when no action has yet returned in the current iteration.

## Recommended Areas For Decision

Where the decider should focus. No proposed actions yet — those belong in the decision artifact.

- <Area> — because <one-line reason tied to signals>
