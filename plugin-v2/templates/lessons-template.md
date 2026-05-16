---
title: Lessons — <goal-slug>
goal_slug: <goal-slug>
iteration_count: <total iterations run, including the closing one>
closed_at: <YYYY-MM-DDTHH:MM:SSZ>
outcome: <close-met | close-abandon>
tags:
  - goal-loop/artifact/lessons
  - goal-loop/outcome/<outcome>
---

> Filled by the human at goal closure (and optionally every Nth iteration on long-running goals). In extended mode, the `loop-reviewer` may draft this file from `reviews/*.md`; the human owns the final wording.

# Lessons — <goal-slug>

Cross-iteration learning for one goal. Captured once the loop closes (or at a checkpoint on long-running goals). Read by future goal authors so the next loop of this kind starts smarter than this one did.

## What worked

At least one item. Each item cites a concrete artifact under `goals/<goal-slug>/`.

- <Pattern that paid off — e.g., "splitting Observe into two parallel sources cut iteration 3 by 40%"> — see `goals/<goal-slug>/observations/<timestamp>.md`.
- <Decision that proved sound in hindsight> — see `goals/<goal-slug>/decisions.md` entry `<id>`.
- <Act-gate policy fit> — see `goals/<goal-slug>/goal-state.md` `## Act Gate Policy`.

## What did not work

At least one item. Each item cites the artifact + the loop-reviewer verdict that surfaced it.

- <Pattern that cost time or accuracy> — see `goals/<goal-slug>/reviews/<timestamp>.md` verdict `<met|partial|unmet|blocked>`.
- <Source that turned out to be uninformative> — see `goals/<goal-slug>/orientation.md` open questions.
- <Action that needed unplanned rework> — see `goals/<goal-slug>/actions/iter-<n>/<id>.md`.

## What we would change about the goal definition

Pick the entries that apply. Remove the rest.

- **Intent** — <one-line change, with rationale>.
- **Constraints** — <change, with rationale — e.g., "add a tempo constraint; we kept slipping past the daily window">.
- **Acceptance criteria** — <criterion that was not falsifiable enough, or that closed too easily / too hard>.
- **Observe sources** — <missing source, redundant source, wrong target>.
- **Act-gate policy** — <policy too strict / too loose for this domain>.

## What we would change about the loop hygiene

One line each. Honest assessment of the loop's process quality across all iterations.

- **Observe coverage:** <pattern across iterations — e.g., "two sources never produced a signal; remove them">.
- **Orient quality:** <e.g., "open questions piled up without resolution; need a hard stop at N">.
- **Decide soundness:** <e.g., "decider proposed too many options; cap at 3">.
- **Act fidelity:** <e.g., "actor deviated on iter 2; tighten the spec">.
- **Review thoroughness:** <e.g., "verdicts trended toward `partial`; criteria need tightening">.

## Carry-overs for next goal

What to lift into the next goal of this kind, and what to avoid.

- **Adopt:** <pattern to copy into the next goal>.
- **Adopt:** <template tweak, source list, gate policy>.
- **Avoid:** <gotcha that bit this loop — be specific>.
- **Avoid:** <anti-pattern, with the iteration where it surfaced>.

## See also

- `goals/<goal-slug>/goal-state.md` — the goal as it closed.
- `goals/<goal-slug>/reviews/` — per-iteration verdicts and rationale.
- `memory/constitution.md` — governing principles (amend via [`constitution-amendment-template.md`](constitution-amendment-template.md) if a recurring failure mode warrants it).
