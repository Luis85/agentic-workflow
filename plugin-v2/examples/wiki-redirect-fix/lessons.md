---
title: "EXAMPLE — Lessons — wiki-redirect-fix (companion)"
goal_slug: wiki-redirect-fix
iteration_count: 2
closed_at: 2026-01-15T13:45:00Z
outcome: close-met
example: true
tags:
  - goal-loop/artifact/lessons
  - goal-loop/outcome/close-met
  - goal-loop/goal/wiki-redirect-fix
---

> [!warning] Example only — do not consume
> Worked example of [`../../templates/lessons-template.md`](../../templates/lessons-template.md), filled from the closed `wiki-redirect-fix` issue-resolution goal whose iteration artifacts live under [`../issue-resolution/`](../issue-resolution/). Companion to the sibling [`health.md`](health.md), [`goal-card.md`](goal-card.md), [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md), and [`acceptance-criteria.md`](acceptance-criteria.md) in this folder. Adopters copy the shape, not the data.

# Lessons — wiki-redirect-fix

Cross-iteration learning for one closed goal. Two iterations, one PR, one merge. Iteration 1 closed `continue` (PR opened, awaiting maintainer review); iteration 2 closed `close-met` once the maintainer merged the PR at `2026-01-15T13:45:00Z`. The notes below are written for whoever runs the next legacy-URL or redirect-map repair goal — what to lift, what to drop.

## What worked

- **Tight observe-source roster up front.** Four sources (`src-redirects`, `src-inventory`, `src-crawl-log`, `src-issue`) covered the goal without redundancy. Iteration 1's orientation cited 41 + 38 + 3 signals across them with no gaps — see [`../issue-resolution/orientation.md`](../issue-resolution/orientation.md) §Summary and the cited entries under [`../issue-resolution/observations/`](../issue-resolution/observations/).
- **Per-criterion verdict table in the review.** Iteration 1's `## Acceptance Check` table forced an honest split (two `met`, one `partial`); that split made iteration 2's scope (watch the PR) self-evident. See [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) §Acceptance Check.
- **Dry-run rehearsal on the irreversible action.** Action `a-1` ran the redirect refresh under `--dry-run` before the live edit; the decision spec required it, and no rework was needed on the live run. See [`../issue-resolution/actions/iter-1/a-1.md`](../issue-resolution/actions/iter-1/a-1.md).
- **Iteration-scoped source pruning.** Iteration 2's only observe target was the open PR (`src-pr`); dropping the other three sources cut the iteration's wall-clock to under 30 minutes — see `goal-state.md` `## Observe Sources` row `src-pr` (added at iteration 2).

## What did not work

- **The `src-crawl-log` target pointed at a directory with mixed dates.** The observer had to filter to the past week mid-scan; that should have been baked into the source target from the start. See [`../issue-resolution/observations/2026-01-15T09-00-00--crawl-log.md`](../issue-resolution/observations/2026-01-15T09-00-00--crawl-log.md) — review verdict `partial` on criterion 2 traces back through that filter. The unfiltered source pointer is in `goal-state.md` `## Observe Sources` row `src-crawl-log`.
- **`escalation_contact: wiki maintainer on rota` was too vague.** The iteration-1 review's `## Next Steps` flagged a 4-hour merge-window risk; a named contact would have removed the rota lookup at the moment of risk. See [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) §Next Steps and `goal-state.md` `escalation_contact`.

## What we would change about the goal definition

- **Intent** — keep as-is; the falsifiable scope ("legacy URLs land on the new article slugs without 404s") read cleanly across both iterations.
- **Constraints** — add an explicit constraint that the staging-crawl baseline must be captured *before* the redirect edit so the post-edit crawl has something deterministic to diff against.
- **Acceptance criteria** — split criterion #3 ("reviewed and merged") into "PR opened with correct scope" and "PR merged to trunk". Iteration 1 could then have closed one half cleanly instead of recording `partial` against a compound — see [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) §Acceptance Check row 3.
- **Observe sources** — concretise `src-crawl-log` to a specific dated subfolder or a date-bounded glob instead of `ops/crawl-logs/last-week/`.
- **Act-gate policy** — `always` was correct for this domain (every action touched shared state); no change.

## What we would change about the loop hygiene

- **Observe coverage:** four sources in iter 1 was the right shape; cutting to one source in iter 2 was the right shape. Carry the pattern: source list is iteration-scoped, not goal-scoped.
- **Orient quality:** orientation cited every signal by file and index — no unsourced claims, contradictions section correctly empty. Carry the citation discipline as-is.
- **Decide soundness:** three proposals in iteration 1's decision set hit the right ceiling; a fourth would have padded. Cap future decision sets at three for goals of this size.
- **Act fidelity:** all three actions executed verbatim against the approved spec; the `--dry-run` rehearsal on `a-1` is the pattern that prevented rework — bake it into the decision template as a default for any action touching shared state.
- **Review thoroughness:** the per-criterion verdict + linked evidence table is the load-bearing element. Keep it as the review's first section, always.

## Carry-overs for next goal

- **Adopt:** the four-source roster pattern (change target / truth source / impact source / conversation source) for any redirect / mapping / config-repair goal.
- **Adopt:** the `--dry-run` rehearsal rule on any decision whose action touches shared state, even when the act-gate is `always`.
- **Adopt:** iteration-scoped source pruning — drop sources whose orientation has already settled.
- **Adopt:** splitting compound acceptance criteria into single-state criteria so iteration reviews can close them independently.
- **Avoid:** vague `escalation_contact` strings. Use a named role or person; "rota" forces an extra lookup at the moment of risk.
- **Avoid:** directory-rooted observe targets without date bounds. Either name the dated subfolder or pin the glob.
- **Avoid:** compound acceptance criteria that mix opening and merging a PR — they force `partial` verdicts that hide which half is done.

## See also

- [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) — the goal as it closed.
- [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) — iteration-1 verdict and rationale this lessons file builds on.
- [`health.md`](health.md) — sibling companion: final rolling observability snapshot at goal close.
- [`goal-card.md`](goal-card.md) — sibling companion: one-page auditor summary of the same goal.
- [`../../memory/constitution.md`](../../memory/constitution.md) — amend via [`../../templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md) if a recurring failure mode warrants it.
