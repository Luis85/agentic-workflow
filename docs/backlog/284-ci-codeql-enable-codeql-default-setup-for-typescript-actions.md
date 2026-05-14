---
number: 284
kind: pull-request
type: pull-request
type_locked: false
title: "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
aliases:
  - "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/284
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T20:42:52Z
updated_at: 2026-05-03T21:08:03Z
closed_at: 2026-05-03T21:08:01Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T21:08:01Z
merge_commit_sha: b683c1fe7c1f181b56805a9851c18ae58fe3c018
base_ref: main
head_ref: ci/enable-codeql
review_count: 4
review_comments_count: 4
commit_count: 3
changed_files: 3
additions: 60
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/284

## Summary

- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)
- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row
- Registers `workflow:codeql` in `tools/automation-registry.yml`

All action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.

## Test plan

- [ ] `npm run verify` green locally (confirmed)
- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab
- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error

Closes [[249-ci-codeql-enable-codeql-default-setup-for-typescript-actions]]
Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]]

🤖 Generated with [Claude Code](https://claude.com/claude-code)
