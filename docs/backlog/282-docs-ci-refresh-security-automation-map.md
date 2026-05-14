---
number: 282
kind: pull-request
type: pull-request
type_locked: false
title: "docs(ci): refresh security automation map"
aliases:
  - "docs(ci): refresh security automation map"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/282
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T19:57:19Z
updated_at: 2026-05-03T20:04:58Z
closed_at: 2026-05-03T20:04:57Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:04:57Z
merge_commit_sha: 5ae0eb53a6b5ea49c5744abf003fa1018f6425db
base_ref: main
head_ref: docs/security-automation-map
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 3
additions: 70
deletions: 14
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/282

## Summary

- Refreshes `docs/security-ci.md` with an explicit implemented/deferred/rejected automation posture map.
- Cross-links `docs/security-ci.md` and `docs/ci-automation.md` so adopters have a coherent CI/security map.
- Adds a repository settings checklist for rulesets, required checks, Dependabot alerts, code scanning, secret scanning, Pages, and CODEOWNERS.
- Documents `npm ci` as part of Codex fresh-worktree setup so first-run verification has project dependencies installed.

Closes [[250-docs-ci-refresh-security-automation-map]].

## Verification

- `npm run check:links -- --changed`
- `npm run verify`

## Notes

- This is documentation-only; it does not change repository settings or workflow files.
