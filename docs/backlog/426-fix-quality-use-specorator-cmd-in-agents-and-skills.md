---
number: 426
kind: pull-request
type: pull-request
type_locked: false
title: "fix(quality): use specorator cmd in agents and skills"
aliases:
  - "fix(quality): use specorator cmd in agents and skills"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/426
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T17:36:48Z
updated_at: 2026-05-09T17:51:11Z
closed_at: 2026-05-09T17:51:09Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T17:51:09Z
merge_commit_sha: 080996d26c4c282252e5ec1817469a5385c49624
base_ref: develop
head_ref: fix/issue-422-quality-metrics-cmd
review_count: null
review_comments_count: null
commit_count: null
changed_files: 12
additions: 24
deletions: 24
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/426

## Summary

- Replace all `npm run quality:metrics` occurrences in 4 agents and 2 skills with `specorator quality:metrics`
- Affected: `qa.md`, `reviewer.md`, `release-manager.md`, `retrospective.md`, `quality-assurance/SKILL.md`, `quality-metrics/SKILL.md`
- No logic changes — command invocation only

## Why

`npm run quality:metrics` works in the template repo (script defined in root `package.json`) but produces command-not-found errors in plugin-installed downstream projects that have no `package.json`. `specorator quality:metrics` works in both contexts.

## Test plan

- [x] 351/351 tests pass (no test changes needed — doc-only fix)
- [x] No remaining `npm run quality:metrics` in `.claude/agents/` or `.claude/skills/`

Closes [[422-bug-npm-run-quality-metrics-in-agents-skills-breaks-in]]
