---
number: 310
kind: issue
type: issue
type_locked: false
title: Adopt roadmap label standard for ecosystem hub visibility
aliases:
  - Adopt roadmap label standard for ecosystem hub visibility
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/310
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-05T18:31:53Z
updated_at: 2026-05-05T18:34:25Z
closed_at: 2026-05-05T18:34:25Z
comments_count: 1
events_count: 2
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

Source: https://github.com/Luis85/agentic-workflow/issues/310

## Context

The specorator-ecosystem hub now builds its roadmap dynamically from GitHub
issues and PRs across all four ecosystem projects. This is the one-time setup
this repo needs to participate.

At build time the hub queries:

    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all
    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all

Status is derived automatically:

| GitHub state | Is PR? | Hub shows    |
|--------------|--------|--------------|
| open         | no     | Planned      |
| open         | yes    | In Progress  |
| closed       | —      | Done         |

## Step 1 — Create the labels

    gh label create "roadmap:v3" --repo Luis85/agentic-workflow --color "22d3ee" --description "V3 Runtime Observability milestone"
    gh label create "roadmap:v4" --repo Luis85/agentic-workflow --color "a78bfa" --description "V4 Knowledge Graph milestone"

## Step 2 — Apply labels to existing issues and PRs

V3 scope for this repo: MCP server package exposing workflow.init,
workflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,
workflow.summary; `workflow init <project>` CLI command; explicit
standalone/no-Obsidian positioning in README.

V4 scope for this repo: event hook system (onStageTransition), structured JSON
log output for stage durations and gate pass/fail rates (feeds trajectory
learning), async quality gate triggers on stage transitions.

Review every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that
belong to those milestones.

## Step 3 — Ongoing

Add the label when opening future issues or PRs. Closing/merging updates
status automatically — nothing else needed.

## Acceptance criteria

- [ ] `roadmap:v3` label exists
- [ ] `roadmap:v4` label exists
- [ ] All V3-scope issues/PRs carry `roadmap:v3`
- [ ] All V4-scope issues/PRs carry `roadmap:v4`

Reference: luis85/specorator-ecosystem PR [[36-codex-harden-product-page-workflow]] · CLAUDE.md → *Cross-ecosystem roadmap label standard*
