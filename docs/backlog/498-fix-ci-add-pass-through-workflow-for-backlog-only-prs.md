---
number: 498
kind: pull-request
type: pull-request
type_locked: false
title: "fix(ci): add pass-through workflow for backlog-only PRs"
aliases:
  - "fix(ci): add pass-through workflow for backlog-only PRs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/498
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-12T16:57:04Z
updated_at: 2026-05-12T21:07:58Z
closed_at: 2026-05-12T21:07:55Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-12T21:07:55Z
merge_commit_sha: 47dab079fb8a8fcad370ad9a5f662925aff9c852
base_ref: develop
head_ref: fix/ci-backlog-pass-through
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/498

## Summary

- Adds `.github/workflows/ci-backlog-pass.yml` — triggers on `docs/backlog/**` and passes `Verify`, `spell check`, `scan for committed secrets` required checks
- Registers the new workflow in `tools/automation-registry.yml`

## Root cause

`feat(backlog)` ([[476-feat-backlog-adopt-docs-backlog-as-canonical-issue-pr-mirror]]) added `paths-ignore: 'docs/backlog/**'` to the three main CI workflows so the noisy backlog mirror files don't trigger expensive runs. Trigger-level `paths-ignore` means the workflows **never start** → no check run is created → required status checks stay "pending" → backlog sync PRs ([[497-chore-backlog-sync-issues-and-pull-requests]], and every future one) are permanently blocked.

## Fix

Additive pass-through: `ci-backlog-pass.yml` fires on the **inverse** path set (`paths: 'docs/backlog/**'`), covers all three required check names with trivial echo steps, and exits 0. No changes to existing workflows or branch protection rules.

## Triage
- **Type:** fix
- **Priority:** high (blocks automated backlog sync merges)

Closes [[497-chore-backlog-sync-issues-and-pull-requests]]

🤖 Resolved via `/issue:tackle 497`
