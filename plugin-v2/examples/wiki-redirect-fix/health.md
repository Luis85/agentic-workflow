---
title: "EXAMPLE — Goal health — wiki-redirect-fix"
folder: plugin-v2/examples/wiki-redirect-fix
description: "EXAMPLE — do not consume. Worked health.md captured at goal close for the wiki-redirect-fix narrative. Worked companion to the issue-resolution example."
entry_point: false
example: true
---

> [!warning] Example only — do not consume
> Worked example of [`../../templates/health-template.md`](../../templates/health-template.md), captured by `goal-orchestrator` as its **final overwrite** at the close of the `wiki-redirect-fix` goal. The goal-state and iteration artifacts this rolls up live at [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) and under [`../issue-resolution/`](../issue-resolution/). Sibling companion to [`lessons.md`](lessons.md), [`goal-card.md`](goal-card.md), [`observe-source-datasheets/inbox-datasheet.md`](observe-source-datasheets/inbox-datasheet.md), and [`acceptance-criteria.md`](acceptance-criteria.md).

# Goal health — `wiki-redirect-fix`

Rolling observability record at goal close. The orchestrator's final write — every subsequent `/goal:status` returns this verbatim. The companion in-state snapshot lives at [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) §`## History`; this file is the **rolling record** an SRE or observability tool can tail.

## Snapshot

- `Status:` `done`
- `Last phase:` `review`
- `Last updated:` `2026-01-15T13:45:00Z`
- `Stalled since:` `null`
- `Iteration:` `2`

## Counters

Running totals across the goal's lifetime (intake at `2026-01-15T08:45:00Z` → close at `2026-01-15T13:45:00Z`, ~5 hours):

- `Iterations completed:` `2`
- `Observe phases run:` `2` (iter 1: 4 sources × 1 observer each = 4 observation files; iter 2: 1 source × 1 observer = 1 observation file — 5 observation files total, but 2 Observe phases)
- `Observation files written:` `6` (iter 1: 4 source-scoped files; iter 2: 1 file at scan start + 1 follow-up file captured after the maintainer's review comment landed)
- `Orient phases run:` `2`
- `Decide phases proposing N actions:` `2` (iter 1: 3 proposed; iter 2: 0 proposed — "no action — keep watching")
- `Approved actions / proposed actions ratio:` `3/3` (100% act-gate approval ratio — every iter-1 proposal accepted by the reporter at `2026-01-15T10:20:00Z`)
- `Actions executed by status:` `done: 2` / `partial: 1` / `stopped: 0` / `blocked: 0` / `failed: 0` *(action `a-3` recorded `partial` because the PR was opened but not merged within iter 1; the iter-2 review reclassified the merged PR as covered)*
- `Reviews per outcome:` `continue: 1` / `close-met: 1` / `close-abandon: 0` / `amend: 0`

## Hard-stop cap progress

*(Defaults applied — `goal-state.md` does not over-ride the caps.)*

- `Iteration cap:` `2 / 25` *(8% of cap; well within safe operating range)*
- `Consecutive-rejects cap:` `0 / 3` *(no rejected decision sets across either iteration)*
- `Failed-acts cap:` `0 / 5` *(no `status: failed` action logs)*

## Recent phase durations

Rolling last 5 phase transitions, newest first (out of 11 transitions total across both iterations):

| phase | started_at | ended_at | duration |
|---|---|---|---|
| `review` | `2026-01-15T13:30:00Z` | `2026-01-15T13:45:00Z` | `15m` |
| `decide` | `2026-01-15T13:15:00Z` | `2026-01-15T13:25:00Z` | `10m` |
| `orient` | `2026-01-15T13:05:00Z` | `2026-01-15T13:15:00Z` | `10m` |
| `observe` | `2026-01-15T14:00:00Z` *(iter 2 reopened post-merge)* | `2026-01-15T13:05:00Z` *(reordered after merge confirmation)* | `25m` |
| `review` | `2026-01-15T11:10:00Z` | `2026-01-15T11:30:00Z` | `20m` |

*(Iter-2 timestamps reflect the corrected sequence after the maintainer's merge comment was captured; see [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) for the prior `continue` verdict and the iter-2 close in the goal-state `## History`.)*

## Trend

Forward motion through to close. 2 iterations in 5 hours, 100% act-gate approval ratio (3/3), zero failed acts, zero amendments. Closest cap is `iteration_count` at 2/25 (8%) — comfortably within bounds; both other caps untouched. The iter-1 → iter-2 transition is the textbook "PR-merged" wait pattern: iter 1 closed `continue` because criterion 3 was `partial`; iter 2 was scoped down to a single observe source (`src-pr`) and produced zero action proposals, closing `close-met` once the maintainer's merge landed. No stall, no spiral. The goal exited cleanly — the human's escalation contact was never invoked, and no hard-stop cap fired.

> Comparative phrasing for future maintenance reading: *"Healthy close — every counter inside its cap; iter-2 ran in under 30 min on a single observe source; act-gate ratio 100% on a small action set"*. Contrast with an at-risk phrasing: *"Approaching cap — consecutive-rejects at 2/3 (67%); the decider keeps proposing acts the human keeps rejecting; goal may be mis-scoped"*.

---

This file is **append-then-overwrite**. The orchestrator overwrote it on every phase transition during the loop; the version above is the final overwrite at `close-met`. Previous versions rolled into `archive/health-<iso-timestamp>.md` (not shipped in this example folder — the rolling archive is a runtime artifact, not a reference shape).

## See also

- [`../issue-resolution/goal-state.md`](../issue-resolution/goal-state.md) — the canonical goal-state this health record snapshots from.
- [`../issue-resolution/reviews/2026-01-15T11-30-00.md`](../issue-resolution/reviews/2026-01-15T11-30-00.md) — iteration-1 `continue` review whose verdict drove the iter-2 scope reduction this health record measures.
- [`lessons.md`](lessons.md) — sibling companion: cross-iteration learning capture filed at the same close.
- [`../../templates/health-template.md`](../../templates/health-template.md) — the template this example fills.
- [`../../agents/goal-orchestrator.md`](../../agents/goal-orchestrator.md) — the agent that writes this file on every phase transition.
