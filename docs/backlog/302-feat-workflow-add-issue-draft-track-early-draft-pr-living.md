---
number: 302
kind: issue
type: issue
type_locked: false
title: "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
aliases:
  - "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/302
author: Luis85
labels:
  - enhancement
  - P2
  - roadmap:issue-draft-track
milestone: null
assignees: []
created_at: 2026-05-03T23:20:35Z
updated_at: 2026-05-05T21:14:05Z
closed_at: 2026-05-05T21:14:05Z
comments_count: 1
events_count: 4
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
  - P2
  - roadmap:issue-draft-track
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/302

## Problem

Today, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.

The result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.

## Shipped

Implemented by PR [[303-feat-workflow-add-issue-draft-track-early-draft-pr-living]] and merged into `develop` on 2026-05-05.

The shipped issue-draft track adds:

1. `/issue:draft <n>` conductor skill and slash command.
2. `.claude/agents/issue-draft.md` specialist agent.
3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.
4. `docs/issue-draft-track.md` methodology.
5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.
6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.
7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.

## Artifacts

- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`
- ADR: `docs/adr/0035-add-issue-draft-track.md`
- Methodology: `docs/issue-draft-track.md`
- PR: [[303-feat-workflow-add-issue-draft-track-early-draft-pr-living]]
- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8

## Verification

PR [[303-feat-workflow-add-issue-draft-track-early-draft-pr-living]] passed local `npm run verify` before push and GitHub checks before merge.

## Status

Done.
