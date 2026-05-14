---
number: 502
kind: issue
type: issue
type_locked: false
title: "idea: OODA loop plugin — observe-orient-decide-act orchestrator for continuous situation awareness"
aliases:
  - "idea: OODA loop plugin — observe-orient-decide-act orchestrator for continuous situation awareness"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/502
author: Luis85
labels:
  - idea
  - plugin
  - needs-refinement
milestone: null
assignees: []
created_at: 2026-05-13T20:54:40Z
updated_at: 2026-05-13T20:54:40Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - idea
  - plugin
  - needs-refinement
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/502

## Concept

A Claude Plugin that implements the **OODA Loop** (Observe → Orient → Decide → Act) as a first-class orchestration pattern. An orchestrator dispatches specialised subagents for each quadrant of the loop. The initial use-case is a **daily project brief** — the orchestrator surveys the user's projects, synthesises situational awareness, proposes prioritised actions, and optionally executes them.

---

## Motivation

The OODA Loop (John Boyd) is a proven decision-making framework optimised for operating under uncertainty with incomplete information and time pressure. Encoding it as an agentic plugin makes it usable for any repeating situation-awareness task — daily stand-ups, incident triage, sprint check-ins, release readiness — without ad-hoc prompting.

---

## Proposed Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Orchestrator                      │
│  Manages loop state, gate logic, user interaction    │
└──────┬──────────────────────────────────────────────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│   OBSERVE    │     │   ORIENT     │
│  Subagent(s) │────▶│  Subagent(s) │
│              │     │              │
│ Collect raw  │     │ Synthesise + │
│ signals from │     │ contextualise│
│ project data │     │ the signals  │
│ (git, issues,│     │ against goals│
│  PRs, CI…)   │     │ and history  │
└──────────────┘     └──────┬───────┘
                            │
                            ▼
                     ┌──────────────┐     ┌──────────────┐
                     │   DECIDE     │     │     ACT      │
                     │  Subagent    │────▶│  Subagent(s) │
                     │              │     │              │
                     │ Rank options,│     │ Execute      │
                     │ pick actions,│     │ approved     │
                     │ present to   │     │ actions      │
                     │ user         │     │ (optional)   │
                     └──────────────┘     └──────────────┘
                            │
                            ▼
                     User approves /
                     amends / skips Act
```

---

## Primary Use-Case: Daily Project Brief

1. **Observe** — subagent(s) scan configured project sources (GitHub issues, PRs, CI status, git log, `specs/*/workflow-state.md`, calendar/reminders if available).
2. **Orient** — subagent synthesises signals against the user's stated goals, sprint milestones, and prior brief to surface what is *new*, *blocked*, or *at risk*.
3. **Decide** — subagent produces a ranked list of recommended actions for today with rationale; user reviews and approves, amends, or skips.
4. **Act** — optional: orchestrator dispatches execution subagents for approved actions (e.g., triage stale issues, bump a dependency, draft a status update).
5. **Brief output** — markdown daily brief saved to `briefs/YYYY-MM-DD.md`; can be posted to a configured channel.

---

## Secondary Use-Cases (to validate in refinement)

| Use-case | Observe sources | Orient context | Act candidates |
|---|---|---|---|
| Incident triage | Alerts, logs, traces | Prior incidents, runbooks | Escalation, rollback |
| Sprint check-in | Velocity, blockers, PRs | Sprint goal, capacity | Re-assignment, scope cut |
| Release readiness | CI, changelog, open issues | Release criteria | Block/unblock gate |
| Competitive monitor | Web feeds, changelogs | Product positioning | Draft response, update roadmap |

---

## Key Design Decisions (to be resolved in refinement)

| # | Decision | Options | Default |
|---|---|---|---|
| D1 | Loop trigger | Manual / scheduled (cron) / event-driven | TBD |
| D2 | Observe sources | Hardcoded GitHub+git / configurable manifest | TBD |
| D3 | Orient memory | Stateless per-run / persistent brief history | TBD |
| D4 | Act gate | Always prompt / auto-act on low-risk / configurable threshold | TBD |
| D5 | Brief format | Markdown file / inline chat / both | TBD |
| D6 | Multi-project scope | Single repo / workspace of repos | TBD |
| D7 | Plugin packaging | Standalone manifest / Specorator plugin group | TBD |

---

## Relationship to Existing Workflow

- Complements the Specorator lifecycle; does not replace it. OODA operates *between* feature cycles (continuous awareness), while Specorator operates *within* them (delivery).
- Orient subagent can consume `specs/*/workflow-state.md` and `roadmaps/` as structured inputs.
- Act subagent can trigger `/issue:tackle`, `/spec:start`, or other slash commands as downstream actions.
- Related to operational bots (`agents/operational/`) but runs interactively under user oversight rather than fully autonomously.

---

## Open Questions

- [ ] Should each quadrant be a dedicated subagent or a prompt-specialised variant of a general agent?
- [ ] How is "done" defined for a loop iteration — after Act, or after user confirms the brief?
- [ ] Should the loop be one-shot or continuous (re-enter Observe after Act completes)?
- [ ] How does the plugin handle unavailable data sources gracefully (e.g., no GitHub token)?
- [ ] What is the trust model for the Act phase — what actions can it take autonomously?
- [ ] How does Orient accumulate context across days without exceeding the context window?

---

## Acceptance Criteria (draft — to be refined)

- [ ] User can trigger the loop with a single command and receive a daily project brief.
- [ ] Each OODA quadrant runs as a discrete, inspectable step with human gate before Act.
- [ ] Brief is persisted as a dated markdown file and summarises signals, orientation, and decisions.
- [ ] Act phase is optional — user can take the brief without triggering any automated actions.
- [ ] Plugin degrades gracefully when a data source is unavailable.

---

## Next Steps

1. Run a **Discovery sprint** (`/discovery:start`) to validate use-cases and prioritise quadrants.
2. Prototype the daily-brief path as a Specorator skill before packaging as a plugin.
3. Resolve Decision table above, particularly D3 (Orient memory) and D4 (Act gate).

---

> **Status:** Idea — needs refinement
> **Track:** Plugin concept → `/specorator:update` or `/spec:idea` to proceed
