---
number: 362
kind: pull-request
type: pull-request
type_locked: false
title: "fix(sites): fall back to default base when GITHUB_PAGES_BASE empty"
aliases:
  - "fix(sites): fall back to default base when GITHUB_PAGES_BASE empty"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/362
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:57:19Z
updated_at: 2026-05-08T10:01:16Z
closed_at: 2026-05-08T10:01:14Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:01:14Z
merge_commit_sha: 178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768
base_ref: develop
head_ref: fix/pages-base-empty-string
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 7
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/362

## Summary

Resolves Codex P2 finding on [[361-chore-release-promote-develop-main-for-v0-6-0]] (`sites/astro.config.ts:11`).

`actions/configure-pages` emits an empty `base_path` for root-hosted Pages (`<owner>.github.io`). The prior `??` only treats `null`/`undefined` as missing, so the empty string propagated as `base: ""`, breaking root-relative asset and link paths on forks and root deployments. Switch to `||` so empty also falls through to `/agentic-workflow/`.

This repo's deployment is unaffected (Pages returns `/agentic-workflow/`); the fix unblocks forks and any future root-host migration.

## Test plan

- [x] Local build with `GITHUB_PAGES_BASE=""` produces `href="/agentic-workflow/..."` (was `href="..."`)
- [x] `npm run verify` green
- [ ] CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
