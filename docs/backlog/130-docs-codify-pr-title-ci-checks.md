---
number: 130
kind: pull-request
type: pull-request
type_locked: false
title: "docs: codify PR title CI checks"
aliases:
  - "docs: codify PR title CI checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/130
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:59:47Z
updated_at: 2026-05-01T12:03:56Z
closed_at: 2026-05-01T12:03:55Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:03:55Z
merge_commit_sha: c9e7cfbfd8c31d04f5b0ca2beee0706481509479
base_ref: main
head_ref: docs/codify-pr-ci-errors
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 41
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/130

## Summary

- Codify the PR-title CI failure mode in Codex's PR delivery workflow.
- Add shared branching and CI automation guidance for allowed Conventional Commit PR title types.
- Add a memory note so agents treat PR title metadata as part of the handoff contract.

## Root cause captured

A PR with title `plan: ...` can pass local `npm run verify` but fail CI because the `pr-title` workflow only allows `feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, and `revert`. Planning artifacts should use `docs: ...` unless the CI allowlist changes in the same concern.

## Verification

- `npm ci`
- `npm run verify`

## Notes

This is docs and memory only. No runtime or workflow YAML behavior changed.
