---
number: 247
kind: issue
type: issue
type_locked: false
title: "ci(bot): narrow issue-breakdown placeholder permissions"
aliases:
  - "ci(bot): narrow issue-breakdown placeholder permissions"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/247
author: Luis85
labels:
  - enhancement
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:06:03Z
updated_at: 2026-05-03T17:12:08Z
closed_at: 2026-05-03T17:12:08Z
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
  - enhancement
  - area:ci
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/247

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.

## Scope

Either:

- Disable the label-triggered placeholder entirely until the real runner exists, OR
- Split the workflow into:
  - low-permission placeholder/comment job with only `issues: write`; and
  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.

Add a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.

## Acceptance criteria

- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.

## Suggested branch + commit

- Branch: `ci/issue-breakdown-bot-narrow-perms`
- Commit prefix: `ci(bot):`
