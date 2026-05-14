---
number: 251
kind: issue
type: issue
type_locked: false
title: "chore(repo): replace placeholder CODEOWNERS or mark template-only"
aliases:
  - "chore(repo): replace placeholder CODEOWNERS or mark template-only"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/251
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:40Z
updated_at: 2026-05-03T21:31:02Z
closed_at: 2026-05-03T21:31:02Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/251

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`.github/CODEOWNERS` contains placeholder owners such as `@placeholder-owner`. Useful for a distributable template, but ineffective as live repo review ownership — GitHub treats the entries as invalid/missing reviewers.

## Scope

Choose one:

- Replace placeholders with real GitHub user/team handles for upstream review ownership; OR
- Move live upstream review ownership into a repo ruleset/branch policy and document `CODEOWNERS` as adopter-facing template content.

Either way: doc note explaining what adopters must replace after forking.

## Acceptance criteria

- GitHub no longer treats CODEOWNERS entries as invalid/missing reviewers for the upstream repo.
- Docs explain what adopters must replace after forking.

## Suggested branch + commit

- Branch: `chore/codeowners-real-or-template`
- Commit prefix: `chore(repo):`
