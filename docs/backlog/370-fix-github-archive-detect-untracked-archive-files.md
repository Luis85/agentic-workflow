---
number: 370
kind: pull-request
type: pull-request
type_locked: false
title: "fix(github-archive): detect untracked archive files"
aliases:
  - "fix(github-archive): detect untracked archive files"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/370
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T12:02:27Z
updated_at: 2026-05-08T12:21:11Z
closed_at: 2026-05-08T12:21:09Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:21:09Z
merge_commit_sha: b5267e4fafa6b3334429f4727d3a13dd1ada4f2a
base_ref: develop
head_ref: fix/github-archive-untracked
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 3
additions: 3
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/370

## Summary
- count untracked generated archive files when deciding whether the GitHub archive workflow has changes to commit
- exclude generated `github-archive/` content from authored-doc spell/link/frontmatter/Obsidian checks
- fixes the first-run case where the export creates new markdown files but the workflow skips PR creation

## Verification
- `npm ci`
- `npm run verify:changed`
- `zizmor .github/workflows/sync-github-archive.yml`

## First-run note
The first manual run pushed `automation/github-archive-sync` and PR [[372-chore-github-archive-sync-issues-and-pull-requests]] is open. The workflow could not create that PR itself because this repository currently reports Actions workflow permissions as `default_workflow_permissions=read` and `can_approve_pull_request_reviews=false`; configure `SYNC_BOT_TOKEN` or repository Actions PR creation permissions for fully automated PR creation/auto-merge.
