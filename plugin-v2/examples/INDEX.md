---
title: Goal Loop — Example INDEX
folder: plugin-v2/examples
description: Worked example of templates/goal-archive-template.md, populated with the seven shipped example goals.
example: true
project: goal-loop-plugin-examples
updated_at: 2026-05-16T00:00:00Z
---

# Goal Loop — Example INDEX

> [!warning] Example only — do not consume
> Worked example of [`../templates/goal-archive-template.md`](../templates/goal-archive-template.md), populated with the seven shipped example goals under this folder. Adopters running real goals will see `goals/INDEX.md` grow row-by-row as the orchestrator appends on every closure. This file is for shape reference only; do not point a live orchestrator at it.

This index lists every example goal that ships with the plugin. In a real adopter's project the equivalent file lives at `goals/INDEX.md` and is owned by `goal-orchestrator`. Reading the example here mirrors what reading the live file looks like — what is active right now, what closed with what outcome, and where each goal's folder is.

## Roster

| slug | status | intent (one-line) | mode | iteration | last_updated_at | outcome | folder |
|---|---|---|---|---|---|---|---|
| `wiki-redirect-fix` | done | Resolve wiki-redirect breakage so legacy URLs return 301 | one-shot | 2 | 2026-01-15T11:30:00Z | close-met | [`issue-resolution/`](issue-resolution/) |
| `inc-2026-01-15-checkout` | done | Restore checkout error rate below 0.5% and confirm 30-minute baseline | recurring | 3 | 2026-01-15T08:37:00Z | close-met | [`incident-triage/`](incident-triage/) |
| `atlas-daily-brief` | active | Stay oriented on Atlas project's daily landscape | recurring | 12 | 2026-01-15T08:00:00Z | — | [`daily-brief/`](daily-brief/) |
| `release-v1-4-readiness` | active | Confirm v1.4.0 is ready to publish — tests green, changelog complete, sign-offs collected, rollback documented | one-shot | 1 | 2026-03-12T11:00:00Z | continue | [`release-readiness/`](release-readiness/) |
| `policy-review` | active | Synthesise stakeholder feedback on the v3 draft into v4 | one-shot | 1 | 2026-04-22T10:00:00Z | continue | [`policy-review/`](policy-review/) |
| `jurisdiction-y-regulatory-monitor` | active | Stay oriented on regulatory changes in jurisdiction Y | recurring | 1 | 2026-05-04T08:00:00Z | — | [`continuous-awareness/`](continuous-awareness/) |
| `hello-loop` | done | Confirm the goal-loop plugin runs end-to-end | one-shot | 1 | 2026-05-16T09:00:00Z | close-met | [`hello-loop/`](hello-loop/) |

## Column contract

- **slug** — kebab-case, matches the folder name.
- **status** — `draft | active | paused | blocked | done | cancelled`, from the goal's frontmatter.
- **intent** — one-line summary lifted verbatim from `goal-state.md` `## Intent`. If the source is longer than one line, truncate with a trailing ellipsis; do not paraphrase.
- **mode** — `one-shot | recurring`.
- **iteration** — current iteration number (final iteration for closed goals).
- **last_updated_at** — frontmatter `updated_at` of the goal-state file, propagated here.
- **outcome** — `close-met | close-abandon` for terminal goals; `—` for active, paused, blocked, or draft; the `continue` value on `policy-review` and `release-v1-4-readiness` reflects the iteration-1 review's `outcome` rather than terminal closure (the goal is still active, mid-iteration).
- **folder** — relative link into the example folder.

## How this gets generated

`goal-orchestrator` appends a row on each goal closure (`outcome: close-met` or `close-abandon`) and refreshes the row's `status`, `iteration`, and `last_updated_at` on every state transition for non-terminal goals. Adopters running many goals will see this file grow over time — closed rows are immutable history, active rows refresh in place, and the table sorts by `last_updated_at` descending so the most recent activity stays at the top.

See [`../templates/goal-archive-template.md`](../templates/goal-archive-template.md) for the canonical shape and the maintenance rules; see [`README.md`](README.md) for the four worked examples this index summarises.
