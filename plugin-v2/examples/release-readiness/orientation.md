---
title: "EXAMPLE — Orientation — release-v1-4-readiness / iter 1"
description: "EXAMPLE — do not consume. Worked orientation.md for the release-readiness narrative."
example: true
goal_slug: release-v1-4-readiness
iteration: 1
synthesised_at: 2026-03-12T09:30:00Z
tags:
  - goal-loop/artifact/orientation
  - goal-loop/iteration/1
---

# Orientation — release-v1-4-readiness / iter 1

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/release-readiness.md`](../../docs/examples/release-readiness.md). Do not point a live orchestrator at this file.

Synthesis across all observations in this iteration. Every claim cites an observation; no speculation.

## Summary

The v1.4.0 release branch is mostly ready but four falsifiable preconditions are not yet green. CI is 16-of-17 jobs green, with one amber (`cross-platform-integration` passed on retry 2; see [`observations/2026-03-12T09-00-00--ci-status.md`](observations/2026-03-12T09-00-00--ci-status.md) signal 17). The changelog has 11 entries under v1.4.0 but 2 lack PR ids (signals 5 and 10 in [`observations/2026-03-12T09-00-00--changelog.md`](observations/2026-03-12T09-00-00--changelog.md)) and 3 items belonging to v1.4.0 still sit under `## Unreleased` (signals 14–16). The release record has 0/2 sign-offs collected (signal 5 in [`observations/2026-03-12T09-00-00--open-issues.md`](observations/2026-03-12T09-00-00--open-issues.md)) and the rollback runbook entry `R-v1.4.0` does not exist (signal 7). Two open PRs are labelled `release-blocker` (`#1287`, `#1291`); two more are `nice-to-have` and can defer.

## What's New

First iteration — full baseline. No prior orientation.

## What's Blocked

- Nothing structurally blocked. Every gap has an obvious fix: rerun the flake; back-fill PR ids and prune Unreleased; ping the named approvers; draft the runbook entry from the v1.3.6 template.

## What's At Risk

- **Friday release date.** The two `release-blocker` PRs (`#1287` and `#1291`) sit on the critical path; if they are not merged or explicitly deferred today, the Friday cut slips. See [`observations/2026-03-12T09-00-00--open-issues.md`](observations/2026-03-12T09-00-00--open-issues.md) signals 1–2.
- **Product-lead availability.** Last activity was 2026-03-10 (signal 10 in open-issues); a ping is reversible but uncertain.
- **CI flake history.** The `cross-platform-integration` flake fired in 4 of last 14 runs (ci-status signal 17 anomaly). Treating "green on retry" as equivalent to "green on first attempt" is a release-policy call that this loop should record explicitly, not implicitly accept.

## Signal Map

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | CI is green on `release/v1.4.0`, with all required jobs passing, captured as a frozen status link. | partial | ci-status signals 1–16 green; signal 17 amber but green on retry 2; branch-protection rule satisfied; flake recorded |
| 2 | `CHANGELOG.md` has a complete `## v1.4.0` section, every entry tied to a merged PR id, and `## Unreleased` is empty for items in scope of v1.4.0. | partial | changelog signals 5 + 10 lack PR ids; signals 14–16 belong in v1.4.0 not Unreleased |
| 3 | Sign-offs recorded for engineering lead and product lead, with timestamps and attribution. | unmet | open-issues signal 5: sign-off rows are placeholders; signal 6: no human comments in last 24h |
| 4 | Rollback runbook entry `R-v1.4.0` exists, names operator, rollback target, and verification command. | unmet | open-issues signal 7: file does not exist |

## Contradictions

None. The signals agree about what is and is not in place; the open questions are policy calls (e.g. is "green on retry" acceptable?), not observed disagreements.

## Recommended Areas For Decision

- **Resolve the CI flake.** Either re-run the flaky job and treat the green retry as the closure read (cheapest), or escalate to a flake-investigation issue if the policy is stricter than the protection rule. The decider should weigh both.
- **Complete the changelog.** Back-fill the 2 missing PR ids on signals 5 and 10 (or accept a one-line rationale for entries authored without a merging PR), and move the 3 entries currently in `## Unreleased` (signals 14–16) into v1.4.0.
- **Collect the two named sign-offs.** Ping engineering lead and product lead with a link to the release record; request explicit sign-off comments with timestamps. The product lead's availability is a watch item.
- **Draft and file the rollback runbook entry.** Start from the v1.3.6 template (open-issues signal 8), file as a PR against `ops/runbooks.md`, tag the on-call SRE as operator, name v1.3.6 as the rollback target.
- **Disposition the two `release-blocker` PRs.** `#1287` has an unresolved requested-change; `#1291` is approved with green CI. Neither lands inside this loop's acceptance criteria directly, but both block the Friday cut. The decider should record the disposition (merge / defer / escalate) explicitly.
