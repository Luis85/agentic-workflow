---
title: "Example: Daily Brief Walkthrough"
description: End-to-end narrative of using the goal-loop plugin for the recurring daily-brief pattern.
---

# Example — Daily Brief Walkthrough

> A narrative walkthrough of the daily-brief pattern (see [`../usage-patterns.md`](../usage-patterns.md#2-daily-brief-recurring-awareness)). The example is generic: keeping a single person oriented across one mid-sized project. The same shape works across portfolios, beats, or markets.

A worked artifact set for this example lives under [`../../examples/daily-brief/`](../../examples/daily-brief/).

## Setup

The user starts the conversation with:

> "I want a daily brief on project Atlas. Each morning, tell me what changed since yesterday and what the top three things to look at today are."

The orchestrator calls the `set-goal` skill. The interview produces:

- **Slug.** `atlas-daily-brief`
- **Intent.** "Keep me oriented across project Atlas every morning so I know the day's top three actions."
- **Constraints.** No actions taken without the human approving; brief must be readable in under 60 seconds; no surveillance of private messages.
- **Acceptance criteria.**
  1. Each working morning, `brief.md` is fresh (timestamp within the last 24 hours).
  2. The brief lists at most three "recommended today" items, each tied to an observed change.
  3. Items not yet acted on roll forward in a "watching" section so they are not silently dropped.
- **Mode.** `recurring`.
- **Cadence.** `daily` at 07:30 local, plus on-demand.
- **Stop condition.** The user marks the goal paused or cancelled, or the project Atlas closes.
- **Observe sources.**
  - `src-repo` — the Atlas repository activity (commits, PR list, open issues).
  - `src-tracker` — the issue tracker filtered to project Atlas.
  - `src-changelog` — the project's `CHANGELOG.md`.
  - `src-prior-brief` — yesterday's brief, to track what rolled forward.
- **Act gate.** `always` — the brief proposes; the human acts.

The user signs `goal-state.md`. The orchestrator records the goal gate and schedules the first iteration.

## Iteration 1 (Day 1)

### Observe

The orchestrator dispatches four `observer`s in parallel, one per source:

- `observations/2026-01-15T07-30-00--repo.md` — 14 new commits on `develop` since the prior scan; 3 PRs opened, 2 merged; the PR for the data-export feature has new review comments.
- `observations/2026-01-15T07-30-00--tracker.md` — 2 new bugs filed overnight (one tagged "critical"), 4 issues moved to "in review", no stale items beyond the watch threshold.
- `observations/2026-01-15T07-30-00--changelog.md` — one new entry added under "unreleased" for the data-export fix.
- `observations/2026-01-15T07-30-00--prior-brief.md` — "no prior brief" since this is the first iteration; full baseline mode.

### Orient

The `orienter` synthesises across the four files and writes `goals/atlas-daily-brief/orientation.md`. The synthesis cites each signal by file and signal index. It highlights:

- **What's new.** The critical bug filed overnight; the merged data-export PR; the changelog growth.
- **What's at risk.** The data-export PR's new review comments are unresolved and the release is on Friday — criterion-style concern even though acceptance criteria here are about the brief itself.
- **Watching.** Three issues moved to "in review" but no reviewer assigned yet.

### Decide

The `decider` proposes a three-item set, sized to the brief's "max three" constraint:

| id | action | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | Triage the critical bug filed overnight (`#1241`). | newest critical signal; orientation §What's-new | H | H | L | Y | human |
| a-2 | Resolve the data-export PR review comments. | release at risk; orientation §What's-at-risk | H | M | M | Y | human |
| a-3 | Assign reviewers to the three issues moved to "in review". | unblocks downstream work; orientation §Watching | M | H | L | Y | human |

The brief is the human's decision tool, so every action is gated `human`. The decision block is appended to `decisions.md`.

### Render the brief

For recurring goals, the orchestrator runs a brief-rendering step. `/goal:brief` reads `orientation.md`, the latest approved decision set, and the most recent review, then renders `goals/atlas-daily-brief/brief.md` directly using [`../../templates/brief-template.md`](../../templates/brief-template.md) — no phase agent is dispatched:

```
# Brief — atlas-daily-brief / 2026-01-15

## TL;DR
- Critical bug overnight: `#1241`. Triage first.
- Data-export PR has unresolved review comments; release is Friday.
- Three in-review issues need reviewers; assign before the day fills up.

## What's New
- 14 new commits on develop — see observations §repo signals 1–14
- 2 new bugs filed overnight (1 critical) — see observations §tracker signal 2
- Changelog: data-export entry added — see observations §changelog signal 1

## Recommended Today
| id | action | gate | status |
|---|---|---|---|
| a-1 | Triage critical bug #1241 | human | approved |
| a-2 | Resolve data-export PR review comments | human | approved |
| a-3 | Assign reviewers to 3 in-review issues | human | approved |

## Watching
- Data-export release Friday — risk: review comments unresolved
- No assigned reviewer on three in-review issues
```

The brief is the human's interface. The dated copy is archived to `brief-2026-01-15.md` so history is preserved without overwriting the current `brief.md`.

### Act gate

The user reads the brief at the start of the working day. They mentally accept items a-1 and a-3, defer a-2 to the afternoon (they want time with the data-export author), and write nothing back in this case — the brief is advisory.

If the goal had `act_gate: low-risk-auto`, the orchestrator could perform a-3 (assigning reviewers) automatically. Here it does not.

### Review

The `loop-reviewer` writes `reviews/2026-01-15T07-30-00.md`:

- **Acceptance check.**
  1. Brief fresh within 24 hours — **met**.
  2. ≤ 3 "recommended today" items, each tied to an observed change — **met** — 3 items, each cites a signal.
  3. Unactioned items roll forward — **met** — the "watching" section captures the deferred and in-flight risks.
- **Outcome.** `continue` — recurring goal, no close condition triggered.

## Iteration 2 (Day 2)

The orchestrator re-enters Observe the next morning. The `src-prior-brief` observer now has yesterday's `brief.md` to read; it reports which items were acted on (a-1 closed, a-3 partially done, a-2 still open). The orienter rolls a-2 forward into today's `watching:` block automatically because the prior brief's recommendations did not all close.

Each day's brief is short, citing only what changed and what to do. Each is archived; the current `brief.md` is the only mutable one. The audit trail — orientation, decisions, reviews — survives in the working folders.

## What the user typed, in total, per day

One or two prompts:

1. The initial goal definition (day 1 only).
2. "Run today's brief" each morning — or zero if the orchestrator is on cron and renders the brief automatically.

That is the point of the daily-brief pattern: the loop runs unattended; the human's job is to read the brief and act.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md#2-daily-brief-recurring-awareness) — pattern details.
- [`../../templates/brief-template.md`](../../templates/brief-template.md) — the brief template.
- [`../../examples/daily-brief/`](../../examples/daily-brief/) — the worked artifact set for this example.
