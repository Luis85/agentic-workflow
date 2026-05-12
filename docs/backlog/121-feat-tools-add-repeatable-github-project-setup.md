---
number: 121
kind: pull-request
type: pull-request
type_locked: false
title: "feat(tools): add repeatable GitHub project setup"
aliases:
  - "feat(tools): add repeatable GitHub project setup"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/121
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:16:38Z
updated_at: 2026-05-01T11:37:23Z
closed_at: 2026-05-01T11:37:21Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:37:21Z
merge_commit_sha: 6a87c3d037ecf87b2433e4e3e5494f7a48d70592
base_ref: main
head_ref: codex/repeatable-project-setup
review_count: 6
review_comments_count: 6
commit_count: 4
changed_files: 20
additions: 1083
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/121

## Summary

- Add `github-project-setup` skill for repeatable GitHub-backed product/project setup.
- Add `npm run project:setup:github` to dry-run or create labels, milestones, and baseline setup issues for new repos.
- Cover repo setup, product setup, optional Obsidian/plugin-shell preparation, P3.express initiation, and GitHub Projects/repository-management setup.
- Add script tests, automation registry entries, script README docs, and generated TypeDoc references.

## Verification

- `npm run project:setup:github -- --project-name "Specorator" --profile obsidian-plugin --dry-run`
- `npm run verify`

## Notes

The script creates labels, milestones, and issues via `gh` when run with `--execute`. GitHub Project board/view configuration is represented as a generated setup issue for now, because repository/project admin settings often require manual confirmation.
