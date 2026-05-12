---
number: 430
kind: issue
type: issue
type_locked: false
title: "feat(agents): conductor-driven model-tier injection for subagents"
aliases:
  - "feat(agents): conductor-driven model-tier injection for subagents"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/430
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-09T18:50:24Z
updated_at: 2026-05-09T21:45:51Z
closed_at: 2026-05-09T21:45:51Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/430

## Background

PR [[429-fix-agents-remove-hardcoded-opus-model-from-architect-dev]] fixes the hard-fail for non-Opus users by removing `model: opus` from agents and slash commands. Those surfaces now inherit the session model.

The remaining 32 lifecycle agents still pin `model: sonnet` — they ignore `--model` entirely.

## Problem

No mechanism exists to route heavy tasks (Stage 5 Specification, Stage 7 Implementation, Stage 9 Review) to a better model while keeping lighter tasks on Sonnet. A user running an Opus session gets Sonnet for analyst/pm/planner (waste of pin-removal); a user running Sonnet gets Sonnet everywhere even for architect/dev/reviewer.

## Proposed solution — Conductor model-tier injection

### 1. Remove all `model: sonnet` pins from agents (model-agnostic)

All agents inherit the session model by default.

### 2. Add a model-tier table to `.claude/skills/_shared/`

```markdown
# Agent model tiers

| Tier | Agents | Rationale |
|------|--------|-----------|
| heavy | architect, dev, reviewer | Long-context, multi-file reasoning |
| standard | analyst, pm, ux-designer, ui-designer, planner, qa, release-manager, retrospective, sre | Moderate complexity |
| light | facilitator, orchestrator, issue-draft, issue-breakdown | Routing / scaffolding only |
```

### 3. Add `SPECORATOR_HEAVY_MODEL` env var support to conductor skills

When dispatching a `heavy` agent, conductor reads `SPECORATOR_HEAVY_MODEL`:
- If set (e.g. `opus`) → pass `model: "opus"` to Agent tool call
- If unset → let agent inherit session model

`standard` and `light` agents always inherit (no override passed).

### 4. Document in `docs/how-to/configure-subagent-model.md`

Update the existing recipe to show the env var and tier table.

## Acceptance criteria

- [ ] All agent `.md` files have no `model:` pin
- [ ] `_shared/agent-model-tiers.md` defines heavy / standard / light tiers
- [ ] `orchestrate`, `spec:specify`, `spec:implement`, `spec:review` conductor skills read `SPECORATOR_HEAVY_MODEL` and pass it to Agent tool for heavy agents
- [ ] `docs/how-to/configure-subagent-model.md` documents the env var and tier table
- [ ] Existing Sonnet users: no behaviour change (unset env var = inherit session)
- [ ] Opus users: set `SPECORATOR_HEAVY_MODEL=opus` to route heavy agents to Opus while leaving standard agents on Sonnet

## Notes

- This is a follow-up to [[425-bug-agents-opus-model-subagents-hard-fail-on-subscription]] / PR [[429-fix-agents-remove-hardcoded-opus-model-from-architect-dev]]
- The `model` parameter on the Agent tool takes precedence over frontmatter — conductors already have the mechanism, just need the routing logic
