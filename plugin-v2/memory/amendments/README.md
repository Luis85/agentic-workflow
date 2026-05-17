---
title: Constitution Amendment Log
folder: plugin-v2/memory/amendments
description: Chronological log of accepted amendments to the Goal Loop constitution. One file per amendment using templates/constitution-amendment-template.md.
entry_point: true
---

# Constitution Amendment Log

Every change to [`../constitution.md`](../constitution.md) flows through a recorded amendment. The constitution may not be edited silently — that is the rule [Article 0: Amendment Process](../constitution.md#amendment-process) sets, and this log is what makes the rule auditable.

## How the log works

- **One file per amendment.** Use [`../../templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md) and save as `<YYYY-MM-DD>-<slug>.md`.
- **`status` lifecycle.** `proposed` → `accepted` | `rejected`. An amendment in `proposed` is on the table; in `accepted` it is binding the moment the constitution body is updated to match; in `rejected` it stays in the log for trail with the rejection rationale.
- **Body bumps follow accumulation.** Multiple accepted amendments may accumulate before the constitution body bumps its version. A release-shaped commit applies all accumulated `accepted` amendments to the body and bumps the version (e.g., `0.1 → 0.2` accumulates the two 2026-05-16 amendments below).
- **No retroactive edits.** An accepted amendment is immutable in the log. A later amendment can supersede it; supersession is recorded with a back-reference, not by editing the prior record.

## Accepted amendments

| Date | Slug | Article(s) touched | Constitution version after |
|---|---|---|---|
| 2026-05-16 | [`canonical-enum-lock`](2026-05-16-canonical-enum-lock.md) | Article II — Phase Isolation; Article VIII — Transparency | 0.2 |
| 2026-05-16 | [`goal-state-two-writer-ownership`](2026-05-16-goal-state-two-writer-ownership.md) | Article II — Phase Isolation | 0.2 |

## See also

- [`../constitution.md`](../constitution.md) — the current text every amendment lands against.
- [`../../templates/constitution-amendment-template.md`](../../templates/constitution-amendment-template.md) — the shape a new amendment must take.
- [`../../docs/maintenance.md`](../../docs/maintenance.md) §"Amendment cadence" — when to file an amendment vs. when a change can land as plain documentation.
- [`../../docs/anti-patterns.md`](../../docs/anti-patterns.md) — the drift catalogue many amendments derive from.
