---
goal_slug: jurisdiction-y-regulatory-monitor
iteration: 1
observer_id: observer-src-committee-calendar
source_id: src-committee-calendar
started_at: 2026-05-04T07:00:00Z
ended_at: 2026-05-04T07:10:00Z
example: true
tags:
  - goal-loop/artifact/observation
  - goal-loop/iteration/1
  - goal-loop/source/src-committee-calendar
---

# Observation — jurisdiction-y-regulatory-monitor / iter 1 / src-committee-calendar

> [!warning] Example only — do not consume
> Worked observation referenced from the continuous-awareness narrative. Do not point a live orchestrator at this file.

Raw signals only. No interpretation. The `orienter` synthesises across observations; this file feeds it.

## Source

- **id:** src-committee-calendar
- **type:** feed
- **target:** `parliament-y.gov/committee-calendar` (sector-tagged items)
- **scan window:** 2026-05-04T07:00:00Z → 2026-06-01T07:00:00Z (next 4 weeks)

## Signals

Each line: one upcoming committee item inside the scan window with the verbatim title and metadata.

1. 2026-05-19T09:00:00Z — **Committee session** — Treasury Select Committee — title quoted: `"Oral evidence: Implementation of operational-resilience requirements for sector firms"`. Witnesses listed: head of the regulator, two named sector representatives, one consumer advocate. Sector relevance: directly relevant — same topic as `CP-2026-14` from src-regulator-feed signal 1.
2. 2026-05-21T14:00:00Z — **Committee session** — Public Accounts Committee — title quoted: `"Oral evidence: Effectiveness of cross-border enforcement cooperation"`. Witnesses: regulator's director of enforcement, treasury official. Sector relevance: adjacent — cross-border, not single-jurisdiction.
3. 2026-05-28T10:00:00Z — **Committee session** — Treasury Select Committee — title quoted: `"Quarterly accountability hearing with the regulator's chief executive"`. Standing-order item; covers any regulator activity. Sector relevance: medium — the firm's regulated activity is in the regulator's remit; the session may or may not touch sector-specific topics.

## Noise Excluded

- 9 committee items tagged for other sectors — out of scope per the goal's `constraints`.
- 4 procedural items (bill-stage votes, motion debates) without committee witnesses — no observable inputs for the firm.
- 1 cancelled session originally scheduled for 2026-05-14 — flagged in the calendar as `cancelled`; excluded.

## Anomalies

- Signal 1's witness list includes "two named sector representatives". The observer did not retrieve the witness identities; the orienter may want to flag whether the firm itself, a peer, or a trade association is in the witness set.
- Signal 3 (the quarterly accountability hearing) is a recurring standing-order item; its content is unpredictable. The observer flagged it but the orienter should not assume sector-specific content.

## Open Questions

- Does the committee session on 2026-05-19 (signal 1) take written submissions from non-witness firms? Some committee sessions accept written evidence; some do not. The observer did not retrieve the committee's published call-for-evidence text.
- The witness list on signal 1 names a "consumer advocate" — does the firm have any historical engagement with this advocate's organisation? Not in scope for the observer; recorded as a question for the orienter or for the firm's internal records.
