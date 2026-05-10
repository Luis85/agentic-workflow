---
number: 266
kind: issue
type: issue
type_locked: false
title: Add a project-review workflow for project learnings and improvement PRs
aliases:
  - Add a project-review workflow for project learnings and improvement PRs
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/266
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T14:40:11Z
updated_at: 2026-05-03T16:58:36Z
closed_at: 2026-05-03T16:58:36Z
comments_count: 1
events_count: 1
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
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/266

## Idea

Add a Project-review workflow that reviews a project as a delivery system: project artifacts, git history, merged PRs, issues, CI signals, retrospectives, and review feedback.

## Desired workflow

The workflow should:

- review the project and its git history;
- capture and summarize learnings;
- make evidence-backed improvement proposals;
- document findings in durable repository artifacts;
- open a corresponding tracking issue; and
- create a first draft PR from its own dedicated worktree.

## First draft proposal

The first draft PR should add the workflow documentation, templates, slash commands, agent boundary, skill entry point, and discoverability updates needed to run the workflow.

## Traceability

Initial owning artifacts: `specs/project-review-workflow/` with `IDEA-PRV-001`, `REQ-PRV-*`, and `T-PRV-*`.

## Verification target

The first PR should pass `npm run verify` locally before handoff.
