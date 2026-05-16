---
title: Goal Loop — Adoption tracking
folder: plugin-v2/docs
description: Self-report channel for adopters to declare their use of the plugin. Counts toward constitution v1.0 graduation criterion 2 (5 adopters with one completed goal closure each). Voluntary.
entry_point: false
---

# Goal Loop — Adoption tracking

> Companion to [`constitution-v1-criteria.md`](constitution-v1-criteria.md) (the v1.0 graduation criteria) and [`announcement.md`](announcement.md) (the adopter-facing onboarding). This doc names the one self-report channel the plugin operates and explains why participation is voluntary, what gets aggregated, and how to opt out.

## Why this exists

[`constitution-v1-criteria.md`](constitution-v1-criteria.md) criterion 2 requires *five adopters running the loop in production, each with at least one completed goal closure* (`outcome: close-met` or `outcome: close-abandon` recorded in `## History` and rolled to a `lessons.md`). The plugin has no telemetry — it cannot count adopters by observing them, and it will not start. Adopters self-report by opening a tracking issue, and the counter is updated by hand from the issue list. This is slow and imprecise, and that is the point: the v1.0 signal should come from adopters who care enough to file an issue, not from a passive metric.

## How to declare

Open a GitHub issue against the parent repo with the following shape:

- **Title:** `[adoption-tracking] <your-project-name>` (the prefix is what the aggregator greps for).
- **Body:**
  - **Tool used.** One of Claude Code, Codex, Cursor, Aider, Copilot, Gemini, or "other — specify".
  - **What you used Goal Loop for.** One paragraph. Domain, goal shape (one-shot or recurring), rough size (how many iterations to close).
  - **Closing review link (optional).** A public link to a `lessons.md` or a closing `## History` row if the project is open. "Private — confirmed verbally" is also acceptable; the counter does not require the artifact, only the report.
  - **Anything you want the maintainer to know.** Optional. Friction, surprises, missing features, regretted choices.
- **Label:** `adoption-tracking`.

That is the full protocol. No survey, no follow-up email, no usage stats to fill in.

## What gets aggregated

A quarterly counter (no personally identifying information) lives in [`constitution-v1-criteria.md`](constitution-v1-criteria.md) §"Current status" and shows the number of distinct projects that have self-reported. When the counter hits 5, criterion 2 is met and the plugin is one step closer to constitution v1.0 graduation. Aggregation is the *count* and an optional one-line genre breakdown ("3 software, 1 research, 1 ops" — derived from the issue body, not from extra reporting). Nothing else is rolled up.

## Privacy

The plugin requests no information beyond what the adopter chooses to share in the issue body. Tooling consent, contact details, billing data, machine identifiers — none are collected because none are needed. The counter is the only published figure.

The plugin's no-telemetry stance is structural: there is no runtime, no daemon, no phone-home. The adoption-tracking issue is the *only* signal the maintainer has, by design.

## Opting out

Adopters who do not want to be counted simply do not open the issue. The plugin works identically whether or not you self-report; there is no degraded mode, no nag prompt, no telemetry-disable flag (because there is no telemetry to disable). If you have already filed an issue and want to withdraw, close the issue with the comment "withdraw from adoption count" — the maintainer will remove it from the next quarterly aggregate.

## See also

- [`constitution-v1-criteria.md`](constitution-v1-criteria.md) — criterion 2 and the v1.0 graduation story.
- [`announcement.md`](announcement.md) — adopter-facing onboarding.
- [`maintenance.md`](maintenance.md) — the release cadence the counter feeds into.
- [`improvement-strategy.md`](improvement-strategy.md) §"State of the Loop" — the quarterly writeup the counter feeds into.
