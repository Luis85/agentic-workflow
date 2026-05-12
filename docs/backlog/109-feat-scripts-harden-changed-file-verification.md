---
number: 109
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): harden changed-file verification"
aliases:
  - "feat(scripts): harden changed-file verification"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/109
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:06:07Z
updated_at: 2026-05-01T10:22:05Z
closed_at: 2026-05-01T10:22:03Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:22:03Z
merge_commit_sha: 4e91998bcb75b46aac09517406483827b0bf053c
base_ref: main
head_ref: feat/verify-changed-hardening
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 19
additions: 409
deletions: 694
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/109

## Summary

- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.
- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.
- Hardens automation registry validation against non-object registry input and malformed package script maps.
- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.

## Verification

- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify:changed`
- `npm run verify`

## Follow-up chunks

- Partial registry generation / human annotation validation.
- Agent stale-reference and instruction-conflict checks.
- PR readiness, worktree hygiene commands, and roadmap issue sync automation.
