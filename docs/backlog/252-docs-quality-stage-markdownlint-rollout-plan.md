---
number: 252
kind: issue
type: issue
type_locked: false
title: "docs(quality): stage markdownlint rollout plan"
aliases:
  - "docs(quality): stage markdownlint rollout plan"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/252
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:47Z
updated_at: 2026-05-03T21:43:33Z
closed_at: 2026-05-03T21:43:33Z
comments_count: 0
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
  - documentation
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/252

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.

## Scope

- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.
- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.
- Promote to a blocking gate after the baseline is clean enough.
- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.

## Acceptance criteria

- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.

## Suggested branch + commit

- Branch: `docs/markdownlint-rollout`
- Commit prefix: `docs(quality):`
