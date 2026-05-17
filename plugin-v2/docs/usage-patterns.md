---
title: Usage Patterns
description: The five canonical Goal Loop use-case patterns expanded with cadence, observe sources, act-gate policy, and worked examples.
---

# Usage Patterns

> The loop is the same; the goal shape and cadence differ. Each pattern below is a different way to fill in [`goal-state-template.md`](../templates/goal-state-template.md). For the method itself, see [`method.md`](method.md).

Pick a pattern when starting a goal. Patterns are not exclusive — a goal may borrow shape from two patterns. The pattern picker at the bottom of this page is the fastest way to choose.

## 1. Issue resolution (one-shot, bounded)

A specific problem arrives and the goal is to resolve it. The loop runs once — Observe → Orient → Decide → Act → Review — and closes when acceptance is met. Most "fix this bug" or "answer this question" goals fit here.

- **When to use.** A clearly scoped problem exists; success is verifiable; you expect one Act phase to close it.
- **Suggested observe sources.** The issue itself, the system or document under change, recent related history (commits, prior tickets, mailing-list threads).
- **Suggested cadence.** None — `mode: one-shot`, `cadence: null`.
- **Suggested act-gate policy.** `always` for any externally visible change; `low-risk-auto` if every action is reversible inside the working tree (e.g. local edits behind a not-yet-pushed branch).
- **Worked goal statement.** `intent: "Resolve the wiki-redirect breakage so legacy URLs land on the new article slugs without 404s."`
- **Worked example.** Narrative: [`examples/issue-resolution.md`](examples/issue-resolution.md). Artifact set: [`../examples/issue-resolution/`](../examples/issue-resolution/).

## 2. Daily brief (recurring, awareness)

A user wants to know what to do today across one or more projects. The loop runs on a fixed cadence, often before the working day, and produces a `brief.md` plus an archived dated copy. Act is usually opt-in.

- **When to use.** You repeatedly ask "what changed since yesterday and what should I look at first?". The cost of missing a signal is meaningful but the work itself is not crisis-paced.
- **Suggested observe sources.** Inbox or notification feed, project tracker (issues, PRs), changelog or release feed, calendar, the prior day's brief.
- **Suggested cadence.** `daily` at the start of working hours, or `weekly` for slower-moving portfolios.
- **Suggested act-gate policy.** `always` — the brief proposes; the human acts. Auto-approval is rarely appropriate because the brief is run unattended.
- **Worked goal statement.** `intent: "Keep me oriented across project Atlas every morning so I know the day's top three actions."`
- **Worked example.** Narrative: [`examples/daily-brief.md`](examples/daily-brief.md). Artifact set: [`../examples/daily-brief/`](../examples/daily-brief/).

## 3. Incident triage (rapid, time-critical)

Service or process is degraded. Goal is to restore baseline. Tempo is compressed; gates are tightened where they matter and pre-authorised where they do not. Multiple short iterations are expected.

- **When to use.** A live degradation with a clear baseline; minutes matter; a runbook exists for the cheap reversible mitigations.
- **Suggested observe sources.** Live metric dashboards, alert stream, recent deploy history, error logs, dependency status pages, war-room chat channel.

> The pattern is not SRE-specific — it fits any rapid-response situation: a regulatory breach, a PR crisis, a supply disruption, a clinical adverse event. Swap the observe sources for the situation's signal channels and the same loop applies.

- **Suggested cadence.** Continuous until close — every iteration runs as soon as the prior one finishes; no scheduled cadence.
- **Suggested act-gate policy.** `low-risk-auto` for pre-authorised runbook items (cache flush, retry, scale-out); `always` for anything destructive, customer-visible, or outside the runbook. Pre-authorisation is recorded in the goal itself, not invented mid-incident.
- **Worked goal statement.** `intent: "Restore checkout error rate below 0.5 percent and confirm baseline for thirty consecutive minutes."`
- **Worked example.** Narrative: [`examples/incident-triage.md`](examples/incident-triage.md). Artifact set: [`../examples/incident-triage/`](../examples/incident-triage/).

## 4. Release readiness (checklist, gated)

Goal is to ship a named release. Acceptance is a checklist of verifiable items (tests green, changelog written, sign-offs collected). The loop runs once, surfaces gaps, proposes actions to close them, and closes when every item is green.

- **When to use.** A release is scheduled; multiple verifiable preconditions exist; you want a single auditable artefact that records what was checked.
- **Suggested observe sources.** CI pipeline, repo status (branch protections, open PRs, version tags), changelog file, sign-off ledger, release notes draft.
- **Suggested cadence.** Triggered on demand, often once per release.
- **Suggested act-gate policy.** `always` — the release itself is irreversible; intermediate actions (regenerate changelog, update a date, request a sign-off) may be `low-risk-auto` if the goal says so.
- **Worked goal statement.** `intent: "Confirm v1.4.0 is ready to publish — tests green, changelog complete, sign-offs collected, rollback documented."`
- **Worked example.** Narrative: [`examples/release-readiness.md`](examples/release-readiness.md). Artifact set: [`../examples/release-readiness/`](../examples/release-readiness/).

## 5. Continuous awareness (perpetual)

Goal is to stay oriented on an external landscape — competitors, regulation, market signals, dependency health — over an open-ended horizon. The loop runs on a slow cadence with persistent orientation memory.

- **When to use.** The landscape changes unpredictably; missing a shift is costly; you do not expect to "finish" — only to stop when the topic is no longer relevant.
- **Suggested observe sources.** Curated feeds (RSS, mailing lists), search queries, watch-listed sites or accounts, internal trend reports.
- **Suggested cadence.** `weekly` or slower; some goals run monthly with on-demand check-ins.
- **Suggested act-gate policy.** `always` or `never` (read-only). Act tends to be opt-in or human-only because the right response is rarely a single automatable step.
- **Worked goal statement.** `intent: "Keep me oriented on the competitive landscape in workflow tooling so I know when a meaningful shift happens."`
- **Worked example.** Narrative: [`examples/continuous-awareness.md`](examples/continuous-awareness.md) (non-software — regulatory monitoring). Artifact set: [`../examples/continuous-awareness/`](../examples/continuous-awareness/).

## Pattern picker

Use this table to choose a starting pattern. Re-pick if your goal evolves.

| Pattern | Mode | Typical cadence | Act gate default | Choose when… |
|---|---|---|---|---|
| Issue resolution | one-shot | none | `always` | a specific, scoped problem must be resolved once. |
| Daily brief | recurring | daily | `always` | you want a scannable update at a fixed time. |
| Incident triage | recurring | continuous until close | `low-risk-auto` for runbook items | a live degradation must be restored fast. |
| Release readiness | one-shot | on demand | `always` | a checklist gates a named release event. |
| Continuous awareness | recurring | weekly+ | `never` / `always` | you must stay oriented on an external landscape over time. |
| Hybrid: discovery-by-loop | recurring | weekly | `always` | a topic is partly scoped and you want loops to refine it. |
| Hybrid: release watch | recurring | weekly | `always` | many releases ship and you want to stay aware of risk to each. |

For more on goal shape, see [`goal-orientation.md`](goal-orientation.md). For how the loop runs under each pattern, see [`method.md`](method.md).
