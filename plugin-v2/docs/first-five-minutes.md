---
title: First five minutes
folder: plugin-v2/docs
description: 90-second on-ramp for adopters. Install verification → /goal:demo → what landed → where to go next. Strictly time-budgeted; the longer walkthrough is getting-started.md.
entry_point: false
---

# First five minutes

> Strict 90-second budget. If you have more time, read [`getting-started.md`](getting-started.md) instead — this page is the absolute minimum.

## Step 1 — Confirm the plugin loaded (15 seconds)

```
ls plugin-v2/.claude-plugin/plugin.json
```

If the file exists, the plugin is installed. If not, see [`getting-started.md` §Install verification](getting-started.md#install-verification).

## Step 2 — Run the canonical first-touch (30 seconds, zero input)

```
/goal:demo
```

This scaffolds `goals/hello-loop/` from a pre-signed seed and drives **one full iteration end-to-end**: Observe → Orient → Decide → (act-gate prompt) → Act → Review. You approve once at the act gate; the rest runs without input.

## Step 3 — Look at the five artifacts that landed (30 seconds)

```
goals/hello-loop/
├── goal-state.md                         ← contract + frontmatter + ## History
├── observations/2026-…--<source>.md      ← raw signals from one source
├── orientation.md                        ← synthesised view, every claim cites an observation
├── decisions.md                          ← ranked proposals + ## Human Approval block
├── actions/iter-1/<a-id>.md              ← execution log: what was done, what was skipped, what was verified
└── reviews/2026-….md                     ← per-criterion verdict + loop outcome
```

The audit chain reconstructs from the bottom up: review verdict cites action evidence → action cites approved decision → decision cites orientation claim → orientation claim cites observation signal. `/goal:trace hello-loop` walks it for you.

## Step 4 — Pick one of these six next (15 seconds)

1. **Resume a goal you already started** — `/goal:list` shows every goal under `goals/`, recency-sorted. Filter with `--active` / `--stalled` / `--done` to narrow. The shortest path back into work after a context switch.
2. **Run a real goal** — `/goal:start <slug>` opens the intake interview. See [`goal-orientation.md`](goal-orientation.md) for what makes a goal worth running.
3. **Understand the full method** — [`method.md`](method.md). 5–10 minute read.
4. **Compare patterns** — [`usage-patterns.md`](usage-patterns.md) shows when to use one-shot vs. recurring vs. compressed-tempo loops.
5. **Session-scoped intent (different surface, different tool)** — [`session-vs-iteration-goals.md`](session-vs-iteration-goals.md) explains when `/create-goal` (session-scoped) is the right call instead of `/goal:start` (iteration-scoped).
6. **Skim the type map** — [`domain-model.md`](domain-model.md) sections 1–8 cover the day-one types in one read.

## What this page deliberately leaves out

This is the *first* five minutes. It does not teach the constitution, the two-writer ownership matrix, the hard-stop caps, the OTel exporter, the canonical enums, the OODA-fidelity tradeoffs, the threat model, or the Boyd reading list. Those all live in dedicated docs and are reached by following the links above when you need them. The goal here is: **see one full loop work, and know which door to walk through next**.

## See also

- [`getting-started.md`](getting-started.md) — the methodical introduction with explanations between each step. ~10-minute read.
- [`announcement.md`](announcement.md) — the pitch / "why try it" framing.
- [`README.md`](../README.md) — repo entry point.
