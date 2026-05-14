---
number: 125
kind: issue
type: issue
type_locked: false
title: "feat: Stakeholder sparring partner for roadmap communication"
aliases:
  - "feat: Stakeholder sparring partner for roadmap communication"
  - v0.9 — Stakeholder sparring partner for roadmap communication
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/125
author: Luis85
labels:
  - enhancement
  - roadmap
  - P3
  - roadmap:stakeholder-sparring
milestone: null
assignees: []
created_at: 2026-05-01T11:50:59Z
updated_at: 2026-05-09T12:00:31Z
closed_at: null
comments_count: 1
events_count: 7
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
  - enhancement
  - roadmap
  - P3
  - roadmap:stakeholder-sparring
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/125

## Summary

Add a pre-v1.0 feature plan for a Roadmap Management Track extension: use `stakeholder-map.md` as the baseline and let an agent act as a bounded stakeholder sparring partner before project-state presentations or stakeholder updates.

## Intended outcome

The v0.9 feature should help roadmap owners and project/product leads:

- prepare role-specific project-state framing;
- anticipate likely stakeholder questions, concerns, objections, and decision needs;
- surface open questions tied to requirements, delivery state, roadmap state, and past communications;
- run bounded sparring sessions where the agent responds as a stakeholder role while clearly labeling evidence, assumptions, and simulation limits.

## Planned scope

- Add a preparation-only `stakeholder-sparring.md` artifact under `roadmaps/<slug>/`.
- Add `/roadmap:spar <slug> <stakeholder-or-audience>` or an equivalent roadmap-management skill flow.
- Use `stakeholder-map.md` as the required baseline.
- Consume approved evidence from roadmap artifacts, communication logs, decision logs, linked specs/projects, and approved conversation summaries.
- Keep generated sparring output separate from real stakeholder feedback, sent communications, and decisions.
- Add named-stakeholder guardrails so the workflow avoids unsupported personal claims.
- Update roadmap docs, agent/skill guidance, command inventory, examples, and validation.

## Acceptance outline

- The workflow refuses to proceed without a stakeholder map.
- Outputs list evidence sources and assumptions.
- Role-specific preparation includes likely questions, concerns, objections, decision needs, and presentation framing.
- Simulation is visibly labeled and cannot be mistaken for real stakeholder feedback.
- Sent communications remain governed by `/roadmap:communicate`.
- Local verification or targeted checks validate the new artifact contract where practical.

## Local plan artifact

A branch will add `specs/version-0-9-plan/` with idea, research, requirements, design, specification, tasks, and workflow state artifacts.
