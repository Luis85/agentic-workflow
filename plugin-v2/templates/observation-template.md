---
goal_slug: <goal-slug>
iteration: <n>
observer_id: <observer-instance-id>     # e.g., observer-1, observer-src-inbox
source_id: <src-id from goal-state.md>
started_at: <YYYY-MM-DDTHH:MM:SSZ>
ended_at: <YYYY-MM-DDTHH:MM:SSZ>
tags:
  - goal-loop/artifact/observation
  - goal-loop/iteration/<n>
  - goal-loop/source/<src-id>
---

# Observation — <goal-slug> / iter <n> / <source_id>

Raw signals only. No interpretation. The `orienter` synthesises across observations; this file feeds it.

## Source

- **id:** <src-id>
- **type:** <document | inbox | feed | person | archive | record | dataset | api | repo | sensor | command>
- **target:** <concrete reference scanned — URL, path, channel>
- **scan window:** <ISO-8601 range or "snapshot at <timestamp>">

## Signals

One signal per line. Each line: `<timestamp> — <raw quote or data point>`. Do not paraphrase; quote.

1. <ISO-8601> — "<raw quote or data point>"
2. <ISO-8601> — "<raw quote or data point>"
3. <ISO-8601> — "<raw quote or data point>"

## Noise Excluded

Items inspected and dropped, with a one-line reason each.

- <item or quote> — <reason: off-topic | stale | duplicate of signal #N | low-confidence source>

## Anomalies

Things that surprised the observer or did not fit expected patterns. No interpretation; just flag.

- <Anomaly description>

## Open Questions

Questions the observer could not answer from this source alone. Surfaced to orient/decide.

- <Question>
