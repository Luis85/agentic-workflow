---
number: 494
kind: pull-request
type: pull-request
type_locked: false
title: "feat(verify): tiered local/CI feedback loop — git hooks + verify:ci split"
aliases:
  - "feat(verify): tiered local/CI feedback loop — git hooks + verify:ci split"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/494
author: Luis85
labels:
  - enhancement
  - area:ci
  - area:scripts
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-11T14:43:32Z
updated_at: 2026-05-12T15:17:08Z
closed_at: 2026-05-12T15:09:48Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-12T15:09:48Z
merge_commit_sha: e2e82d2962c1c0a707f45e692ed638863550eb07
base_ref: develop
head_ref: feat/local-ci-feedback-loop
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:ci
  - area:scripts
  - track:specorator-improvement
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/494

Closes [[493-feat-verify-tiered-local-ci-feedback-loop-git-hooks-verify]]

## Summary

- Spec + implementation plan for the local/CI gate split design
- Five I/O-heavy checks (`check:links`, `check:obsidian`, `check:obsidian-assets`, `check:sites-tokens-mirror`, `check:claude-plugin`) extracted into a new `ciOnlyCheckTasks` array and moved to a CI-only `verify:ci` script
- `simple-git-hooks` enforces `check:fast` on commit and `verify:changed` on push — no manual gate selection needed
- `.npmrc` caps Node V8 heap to 512 MB per process to prevent OOM on 8 GB RAM machines

## This PR (spec + plan only)

Contains only `docs/superpowers/specs/` and `docs/superpowers/plans/` — no code changes yet. Implementation follows the plan task-by-task.

## Test plan

- [ ] Review spec at `docs/superpowers/specs/2026-05-11-local-ci-feedback-loop-design.md`
- [ ] Review plan at `docs/superpowers/plans/2026-05-11-local-ci-feedback-loop.md`
- [ ] Approve and merge, then execute implementation tasks from the plan

🤖 Generated with [Claude Code](https://claude.com/claude-code)
