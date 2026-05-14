---
number: 23
kind: pull-request
type: pull-request
type_locked: false
title: Add dedicated Codex agent workspace
aliases:
  - Add dedicated Codex agent workspace
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/23
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T22:27:39Z
updated_at: 2026-04-27T22:31:08Z
closed_at: 2026-04-27T22:31:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T22:31:07Z
merge_commit_sha: f8dca8aee6cd3f0703d65e7fcf99c49bd1232af3
base_ref: main
head_ref: docs/add-codex-agent-files
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 9
additions: 119
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/23

## Summary
- Add a versioned `.codex/` folder for Codex-specific instructions and workflow playbooks
- Keep the PR delivery loop in `.codex/workflows/pr-delivery.md`, without a duplicate/pointer file under `docs/`
- Add review-response and cleanup-after-merge playbooks for common Codex follow-up work
- Update `AGENTS.md`, `README.md`, branching, and worktree docs to reference `.codex/`

## Verification
- Codex-related Markdown links resolve
- No references to `docs/codex-workflow.md` remain
- Known generated `discovery/<slug>/frame.md` destination-relative link resolves from the generated artifact location

## Notes
- There is no universal Codex equivalent to `.claude/`; this PR establishes `.codex/` as the repo-local agent area.
