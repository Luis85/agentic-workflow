---
number: 368
kind: pull-request
type: pull-request
type_locked: false
title: "chore(github-archive): add scheduled issue and PR sync"
aliases:
  - "chore(github-archive): add scheduled issue and PR sync"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/368
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:46:03Z
updated_at: 2026-05-08T11:55:00Z
closed_at: 2026-05-08T11:54:58Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T11:54:58Z
merge_commit_sha: eb0c64cba90d56cd0975890df0d3ce400c749c34
base_ref: develop
head_ref: feat/sync-github-archive
review_count: 10
review_comments_count: 17
commit_count: 4
changed_files: 10
additions: 637
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/368

## Summary
- adds `npm run sync:github-archive` to export GitHub Issues and Pull Requests into generated Markdown records under `github-archive/`
- adds a daily/manual GitHub Actions workflow that updates `automation/github-archive-sync`, opens or updates an archive PR against `develop`, and requests auto-merge
- documents the archive contract in CI automation, RBAC, sink ownership, automation registry, and generated script docs

## Verification
- `npm run typecheck:scripts`
- `npm run check:workflow`
- `npm run check:script-docs`
- `npm run verify`
- `npm run verify:changed` (after workflow security patch)
- `npm run sync:github-archive -- --dry-run` (live GitHub API dry-run; completed successfully and reported 366 generated records)

## Notes
- This PR intentionally adds the archive machinery and `github-archive/README.md`, not the initial generated 366-record snapshot. After merge, run the workflow manually or wait for the daily schedule to create the first archive PR.
- The workflow falls back to `GITHUB_TOKEN`; if required checks need to be triggered by a non-`GITHUB_TOKEN` actor, configure the optional `SYNC_BOT_TOKEN` secret documented in `docs/ci-automation.md`.
