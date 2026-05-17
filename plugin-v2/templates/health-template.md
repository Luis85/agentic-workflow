---
title: Goal health — <goal-slug>
folder: plugin-v2/templates
description: Per-goal rolling observability record. Written by goal-orchestrator on every phase transition. Lives at goals/<slug>/health.md. Read by /goal:status and external SRE / observability tooling.
entry_point: false
---

# Goal health — `<goal-slug>`

> Rolling observability record for one goal. Refreshed by `goal-orchestrator` on every phase transition. The companion in-state snapshot lives at `goal-state.md` §`## Health`; this file is the **rolling record** an SRE or observability tool can tail. Schema source: [`skills/_shared/goal-state.md`](../skills/_shared/goal-state.md) and [`agents/goal-orchestrator.md`](../agents/goal-orchestrator.md).

## Snapshot

- `Status:` `<healthy | approaching-cap | at-cap | stalled | done | cancelled>`
- `Last phase:` `<observe | orient | decide | act | review>`
- `Last updated:` `<ISO-8601 timestamp>`
- `Stalled since:` `<ISO-8601 timestamp | null>` *(set if no phase transition in N days; default N = 7)*
- `Iteration:` `<n>`

## Counters

Running totals since goal start:

- `Iterations completed:` `<n>`
- `Observe phases run:` `<n>`
- `Orient phases run:` `<n>`
- `Decide phases proposing N actions:` `<n>`
- `Approved actions / proposed actions ratio:` `<approved>/<proposed>` *(act-gate pass rate)*
- `Actions executed by status:` `done: <n>` / `partial: <n>` / `stopped: <n>` / `blocked: <n>` / `failed: <n>`
- `Reviews per outcome:` `continue: <n>` / `close-met: <n>` / `close-abandon: <n>` / `amend: <n>`

## Hard-stop cap progress

*(Populated only when the corresponding cap is declared in `goal-state.md` frontmatter; otherwise omit the line.)*

- `Iteration cap:` `<n> / <max_iterations>`
- `Consecutive-rejects cap:` `<n> / <max_consecutive_rejects>`
- `Failed-acts cap:` `<n> / <max_failed_acts>`

## Recent phase durations

Rolling last 5 phase transitions, newest first:

| phase | started_at | ended_at | duration |
|---|---|---|---|
| `<phase>` | `<ISO-8601>` | `<ISO-8601>` | `<duration>` |
| `<phase>` | `<ISO-8601>` | `<ISO-8601>` | `<duration>` |
| `<phase>` | `<ISO-8601>` | `<ISO-8601>` | `<duration>` |
| `<phase>` | `<ISO-8601>` | `<ISO-8601>` | `<duration>` |
| `<phase>` | `<ISO-8601>` | `<ISO-8601>` | `<duration>` |

## Trend

One plain-English paragraph: is the goal moving forward, stuck, or stalling? Cite specific counter values that justify the verdict.

> Example trend phrasing: *"Forward motion — 3 iterations in the last 7 days, approval ratio 5/6, no failed acts. Closest cap is `iteration_count` at 12/25 (48%)."* Or: *"Stalled — no phase transition since `<ISO-8601>`. Consecutive-rejects counter at 2/3 (67%); the decider keeps proposing acts the human keeps rejecting. The goal may be mis-scoped."*

---

This file is **append-then-overwrite**. The orchestrator overwrites it on every phase transition; the previous version is rolled into `archive/health-<iso-timestamp>.md`. Never edit by hand mid-iteration.
