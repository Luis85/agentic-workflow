---
goal_slug: <goal-slug>
iteration: <n>
reviewed_at: <YYYY-MM-DDTHH:MM:SSZ>
outcome: <continue | close-met | close-abandon | amend>
tags:
  - goal-loop/artifact/review
  - goal-loop/iteration/<n>
  - goal-loop/outcome/<outcome>
---

# Review — <goal-slug> / iter <n>

Closes one iteration. Written by `loop-reviewer`. The orchestrator reads `outcome` to choose the next move.

## Acceptance Check

Each criterion from `goal-state.md` mapped to the evidence produced this iteration.

| # | Criterion | Evidence | Verdict |
|---|---|---|---|
| 1 | <criterion 1> | <observation / action-log ref> | <met | partial | unmet | blocked> |
| 2 | <criterion 2> | <ref> | <verdict> |
| 3 | <criterion 3> | <ref> | <verdict> |

## Outcome

**<continue | close-met | close-abandon | amend>**

## Rationale

<Why this outcome — two to four sentences tying the acceptance check to the outcome decision. Cite evidence refs.>

## Next Steps

Concrete recommendation the orchestrator can act on without further interpretation.

- <If `continue`: which sources to re-scan, what to focus orient on, any new risks to track.>
- <If `close-met`: confirm closure, archive note, hand-off note for downstream consumer.>
- <If `close-abandon`: rationale to record on `goal-state.md`, sunset checklist.>
- <If `amend`: which fields of `goal-state.md` to change, with proposed new values, pending human approval.>

## Loop Hygiene

One line each. Honest assessment of this iteration's process quality.

- **Observe coverage:** <all declared sources scanned? gaps? — one line>
- **Orient quality:** <synthesis cited signals? contradictions surfaced? — one line>
- **Decide soundness:** <options ranked, alternatives weighed, gates correct? — one line>
- **Act fidelity:** <executed approved set verbatim? deviations logged? — one line>
