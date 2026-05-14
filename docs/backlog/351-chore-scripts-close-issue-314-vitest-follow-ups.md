---
number: 351
kind: pull-request
type: pull-request
type_locked: false
title: "chore(scripts): close issue #314 Vitest follow-ups"
aliases:
  - "chore(scripts): close issue #314 Vitest follow-ups"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/351
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:54:19Z
updated_at: 2026-05-07T21:03:44Z
closed_at: 2026-05-07T21:03:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-07T21:03:41Z
merge_commit_sha: d50c6adc8dc556ced1a97bf569494683cc9f1fd4
base_ref: develop
head_ref: chore/issue-314-vitest-followups
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 39
additions: 1020
deletions: 1091
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/351

## Summary

- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.
- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.
- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.

Closes [[314-chore-scripts-test-migration-follow-ups-assert-expect]].

## Verification

- `npm run test:scripts` -> 29 files / 319 tests passing
- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`
- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s
- `npm run check:automation-registry` -> ok
- `npm run check:workflow-docs` -> ok
- `npm run verify` -> ok

## Notes

Coverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.
