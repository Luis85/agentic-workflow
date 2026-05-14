---
number: 371
kind: pull-request
type: pull-request
type_locked: false
title: "fix(cli): address #366 review feedback"
aliases:
  - "fix(cli): address #366 review feedback"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/371
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T12:04:33Z
updated_at: 2026-05-08T12:12:38Z
closed_at: 2026-05-08T12:12:36Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:12:36Z
merge_commit_sha: d40c807666d1629d0b7b1e320fa0b5ca94389cb9
base_ref: main
head_ref: fix/366-cli-review
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 46
deletions: 19
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/371

## Summary

Addresses the latest Codex review feedback on PR [[366-chore-release-promote-main-demo-for-v0-6-0]].

- runs script-backed `specorator` subcommands with `process.execPath --import <resolved tsx loader>` so published CLI users do not need a global `tsx` binary
- scopes `check:product-page` Pages upload-path validation to the `actions/upload-pages-artifact` step so unrelated `path: sites/...` values do not create false failures
- adds regression coverage for both review findings

After this merges into `main`, PR [[366-chore-release-promote-main-demo-for-v0-6-0]] (`main -> demo`) should advance to a new head SHA with these review threads addressed.

## Verification

- `npm run test:scripts -- tests/scripts/cli.test.ts tests/scripts/check-product-page.test.ts`
- `npm run typecheck:scripts`
- `npm run verify`

## Related

- Follow-up for unresolved review threads on [[366-chore-release-promote-main-demo-for-v0-6-0]]
