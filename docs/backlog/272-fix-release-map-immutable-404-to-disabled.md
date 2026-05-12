---
number: 272
kind: pull-request
type: pull-request
type_locked: false
title: "fix(release): map immutable 404 to disabled"
aliases:
  - "fix(release): map immutable 404 to disabled"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/272
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:36:11Z
updated_at: 2026-05-03T17:39:50Z
closed_at: 2026-05-03T17:39:48Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:39:48Z
merge_commit_sha: 0e22b84d5bb8224525fbc2ecb4777d3ac25aea59
base_ref: main
head_ref: fix/immutable-releases-404
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 22
deletions: 19
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/272

## Summary

- Map `gh api repos/{owner}/{repo}/immutable-releases` HTTP 404 to the `disabled` probe state.
- Remove the dead `false` success branch from the immutable releases adapter.
- Refresh source and generated script docs so `ImmutableSettingProbe` documents 404 as the disabled safe state.

Closes [[244-v0-5-2-immutable-releases-probe-map-http-404-to-disabled]].

## Verification

- `npm run test:scripts -- --test-name-pattern release-readiness`
- `npm run verify`

## Notes

- First `npm run verify` attempt stopped at `check:script-docs` because the fresh worktree had no local `node_modules`; ran `npm ci`, then reran `npm run verify` successfully.
