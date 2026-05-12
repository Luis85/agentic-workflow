---
number: 395
kind: pull-request
type: pull-request
type_locked: false
title: "chore: backport main hotfixes + fix CLI version drift (unblocks v0.6.1 release)"
aliases:
  - "chore: backport main hotfixes + fix CLI version drift (unblocks v0.6.1 release)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/395
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T20:49:22Z
updated_at: 2026-05-08T21:24:47Z
closed_at: 2026-05-08T21:24:45Z
comments_count: 3
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T21:24:45Z
merge_commit_sha: c44ad206fd75f6a4b4e9851234107cb47e98b03e
base_ref: develop
head_ref: chore/sync-main-into-develop
review_count: null
review_comments_count: null
commit_count: null
changed_files: 9
additions: 208
deletions: 33
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/395

## Summary

Unblocks PR [[394-release-v0-6-1-claude-plugin-wired-into-release-process]] (`develop` → `main` for v0.6.1). Two changes:

1. **Backport `main` hotfixes into `develop`.** PRs [[366-chore-release-promote-main-demo-for-v0-6-0]], [[367-fix-security-avoid-regex-comment-stripping-for-366]], [[369-fix-ci-unblock-366-promotion-checks]], [[371-fix-cli-address-366-review-feedback]] landed on `main` only and never returned to `develop`, leaving the v0.6.1 release PR conflicting in `scripts/cli.ts`. This merges `origin/main` into `develop` and resolves the conflict in favor of `develop`'s newer `PACKAGE_ROOT` + `resolveTsxArgs()` shape (which supersedes `main`'s older `tsxLoaderUrl` shape introduced before [[366-chore-release-promote-main-demo-for-v0-6-0]] landed).

2. **Fix CLI version drift (Codex P2 on [[394-release-v0-6-1-claude-plugin-wired-into-release-process]]).** `scripts/cli.ts` hardcoded `VERSION = "0.6.0"`, so after the v0.6.1 bump `specorator --help` reported the wrong version. Now derived from `package.json#version` at CLI startup — same pattern as the auto-derived plugin manifest version that landed in v0.6.1.

## Conflict resolution

- `scripts/cli.ts`: kept `develop`'s `PACKAGE_ROOT` + `resolveTsxArgs()` (PR [[366-chore-release-promote-main-demo-for-v0-6-0]] / [[366-chore-release-promote-main-demo-for-v0-6-0]]-followups). Dropped `main`'s `tsxLoaderUrl` (older approach).
- All other diverged files merged cleanly.

## Test plan

- [x] `npm run verify` green locally.
- [x] `tsx scripts/cli.ts --help` reports `specorator v0.6.1`.
- [ ] Merge to `develop` → PR [[394-release-v0-6-1-claude-plugin-wired-into-release-process]] becomes mergeable.

## Post-merge

PR [[394-release-v0-6-1-claude-plugin-wired-into-release-process]] will go from `CONFLICTING` to `MERGEABLE`. After that:
1. Merge [[394-release-v0-6-1-claude-plugin-wired-into-release-process]] (`develop` → `main`).
2. Tag `v0.6.1` on `main` and dispatch `release.yml`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
