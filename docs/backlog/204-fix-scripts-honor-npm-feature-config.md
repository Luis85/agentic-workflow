---
number: 204
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): honor npm feature config"
aliases:
  - "fix(scripts): honor npm feature config"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/204
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:10:51Z
updated_at: 2026-05-02T13:34:06Z
closed_at: 2026-05-02T13:34:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:34:05Z
merge_commit_sha: 4bdb0f9c836014cf897802af33390d1a7fc61a91
base_ref: main
head_ref: fix/quality-metrics-feature-arg
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 22
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/204

## Summary

- Make `npm run quality:metrics --feature=<slug>` read npm's `npm_config_feature` value so the command no longer silently falls back to repository scope.
- Add CLI regression coverage for the npm bare `--feature` form.
- Mark the v0.4 retrospective carry-forward action as done and link it to [[189-bug-p2-npm-run-quality-metrics-feature-slug-silently-no-ops]].

Closes [[189-bug-p2-npm-run-quality-metrics-feature-slug-silently-no-ops]].

## Verification

- `npm run test:scripts -- tests/scripts/quality-metrics.test.ts`
- `npm run quality:metrics --feature=quality-assurance-workflow -- --json`
- `npm run verify`

## Known limitations

- npm itself still prints `Unknown cli config "--feature"` for this invocation style; the script now consumes the resulting config value correctly.
