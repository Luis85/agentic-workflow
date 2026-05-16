---
title: "EXAMPLE — Orientation — policy-review / iter 1"
description: "EXAMPLE — do not consume. Worked orientation.md for the policy-consultation narrative."
example: true
goal_slug: policy-review
iteration: 1
synthesised_at: 2026-04-22T09:20:00Z
---

# Orientation — policy-review / iter 1

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/policy-consultation.md`](../../docs/examples/policy-consultation.md). Do not point a live orchestrator at this file.

Synthesis across all observations in this iteration. Every claim cites an observation by source-id and signal line; no speculation.

## Summary

47 public submissions arrived inside the statutory window. After clustering, 41 fall into five recurring themes — **cost burden** (12), **definitional scope of "small operator"** (11), **transition timeline** (9), **enforcement mechanism** (6), and **appeals process** (3). The remaining 6 are off-topic or duplicates and are listed in the noise-excluded section of [`observations/2026-04-22T08-30-00--consultation-inbox.md`](observations/2026-04-22T08-30-00--consultation-inbox.md).

The regulator's letter (`src-regulator-letter`, signals 1–6) raises 6 named objections, mapped onto the same themes: R-1 and R-2 to **scope**, R-3 to **transition**, R-4 and R-5 to **enforcement**, R-6 to **appeals**. The Q&A log (`src-qa-log`, session 2 §signal 8 and session 3 §signal 3) shows the team has already verbally committed to "revisit scope and transition timeline in v4". The commitments raise reputational risk if v4 contradicts them. See [`observations/2026-04-22T08-30-00--consultation-inbox.md`](observations/2026-04-22T08-30-00--consultation-inbox.md) signals 1–47, [`observations/2026-04-22T08-30-00--qna-archive.md`](observations/2026-04-22T08-30-00--qna-archive.md) signals 1–22, and [`observations/2026-04-22T08-30-00--regulator-letter.md`](observations/2026-04-22T08-30-00--regulator-letter.md) signals 1–6.

## What's New

First iteration — full baseline. No prior orientation.

## What's Blocked

- Nothing structurally blocked. The v3 draft is stable, the inbox snapshot is complete, the regulator letter is on record.

## What's At Risk

- **Reputational risk on scope and timeline.** Verbal commitments made at public Q&A sessions (`src-qa-log` session 2 §signal 8, session 3 §signal 3) constrain v4. Failing to honour them would undermine the consultation's credibility.
- **Head-of-policy availability for sign-off.** The act-gate policy is `always`, including the final sign-off. If the head of policy is unavailable in the deadline week, the 1-week circulation window slips. Mitigation: identify the sign-off window now and confirm calendar.
- **R-6 (appeals) is under-evidenced from public input.** Only 3 of 47 submissions touch the appeals process, yet the regulator flags it as a gap. Rebutting R-6 with "no public concern" misreads the evidence; the silence is itself a signal that the appeals process was insufficiently consulted on.

## Signal Map

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Every submission logged, categorised, and linked to a v4 change | partial | 47 / 47 logged in `src-inbox` signals 1–47; not yet linked to v4 because v4 does not exist yet |
| 2 | Every regulator objection accepted or rebutted in writing | unmet | 0 of 6 addressed; objections themselves recorded in `src-regulator-letter` signals 1–6 |
| 3 | Head-of-policy sign-off + 1-week circulation by deadline | unknown | depends on v4 production; deadline is 4 weeks from consultation close |

## Contradictions

- **Scope expansion — Industry vs. Community.** Industry Group B (`src-inbox` §signal 17) argues against widening the definition of "small operator" to include sole traders. Community Coalition C (`src-inbox` §signal 29) argues *for* the same widening. Both submissions are in-scope and substantive. v4 must take a position and record the rationale in `record-of-decision.md`. The contradiction is escalated to the decider.

## Open Questions

- Is the under-representation of public input on the appeals process a v3 oversight (the v3 draft did not explicitly invite comment on §9) or a deferred decision (the team chose not to consult on appeals)? See `src-v3-draft` §9 index entry — section is present, no explicit "invite comment" flag. The orienter does not pick a side; the decider should reflect this in the R-6 disposition.

## Recommended Areas For Decision

- Produce a **categorised submissions register** linking every submission to one of the five themes and to a target v4 section.
- Produce a **record of decision** with 6 sections, one per regulator objection, each carrying disposition (`accept` / `partially-accept` / `rebut`) and rationale. R-6 needs special handling given the consultation gap.
- Draft v4 sections §4 (scope), §6 (transition), §8 (enforcement), and §9 (appeals) — the four sections that absorb the bulk of the input.
- Plan the **sign-off and circulation cadence** so the 1-week comment window completes by the deadline.
