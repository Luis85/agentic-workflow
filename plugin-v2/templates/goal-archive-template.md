---
title: Goals — Archive Index
project: <project name or slug>
updated_at: <ISO-8601 timestamp of the last appended row>
---

> Owned by `goal-orchestrator`. A new row is appended on every goal closure (`outcome: close-met` or `close-abandon`). Active and paused goals appear here too so the index doubles as a live roster.

# Goals — Archive Index

This index lists every goal under `goals/`. The orchestrator appends a row on each goal closure (and refreshes the row's `status`, `current_phase`, `iteration`, and `last_updated_at` on every state transition for non-terminal goals).

Lives at `goals/INDEX.md`. Read it to:

- See what goals are active right now and where they are in the loop.
- Audit closure outcomes across the project.
- Find the folder of a past goal whose slug you have forgotten.

## Roster

| slug | status | intent (one-line) | mode | iteration | last_updated_at | outcome | folder |
|---|---|---|---|---|---|---|---|
| `<example-daily-brief>` | active | `<stay oriented on competitor releases>` | recurring | 12 | `2026-05-16T09:00:00Z` | — | `daily-brief/` |
| `<example-release-readiness>` | done | `<ship release v1.4 with checklist green>` | one-shot | 3 | `2026-04-22T18:14:00Z` | close-met | `release-readiness-v1-4/` |
| `<example-incident-triage>` | cancelled | `<restore service X to baseline latency>` | one-shot | 2 | `2026-04-09T14:02:00Z` | close-abandon | `incident-x-2026-04-09/` |
| `<example-content-monitor>` | paused | `<track regulatory changes in jurisdiction Y>` | recurring | 7 | `2026-03-30T11:00:00Z` | — | `content-monitor/` |

## Column contract

- **slug** — kebab-case, matches the folder name.
- **status** — `draft | active | paused | blocked | done | cancelled`, from the goal's frontmatter.
- **intent** — one-line summary lifted verbatim from `goal-state.md` `## Intent`. If the source is longer than one line, truncate with a trailing ellipsis; do not paraphrase.
- **mode** — `one-shot | recurring`.
- **iteration** — current iteration number (final iteration for closed goals).
- **last_updated_at** — frontmatter `updated_at` of the goal-state file, propagated here.
- **outcome** — `close-met | close-abandon` for terminal goals; `—` for active, paused, blocked, or draft.
- **folder** — relative link into `goals/<slug>/`.

## Maintenance rules

- The orchestrator never rewrites a closed row. Closed rows are immutable history.
- Active rows refresh in place — overwrite the existing row rather than appending a duplicate.
- Removing a goal folder requires removing its row in the same commit; orphan rows are a defect.
- The table is sorted by `last_updated_at` descending so the most recent activity is at the top.

## See also

- [`../templates/goal-state-template.md`](goal-state-template.md) — the per-goal state file this index summarises.
- [`../docs/method.md`](../docs/method.md) — the Goal Loop method definition.
