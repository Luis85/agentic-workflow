---
number: 427
kind: pull-request
type: pull-request
type_locked: false
title: "ci(smoke-test): add plugin install smoke test and --version flag"
aliases:
  - "ci(smoke-test): add plugin install smoke test and --version flag"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/427
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T17:39:50Z
updated_at: 2026-05-09T18:14:59Z
closed_at: 2026-05-09T18:11:07Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T18:11:07Z
merge_commit_sha: 06afcf66ee7ffc2e0bf199a914b91b4fab931902
base_ref: develop
head_ref: ci/issue-423-smoke-test
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 115
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/427

## Summary

- Adds `.github/workflows/smoke-test.yml`: packs the npm tarball, installs globally, then asserts `--version`, no-args banner, `init`, and `quality:metrics` all exit with recognized codes
- Gates the release workflow on a `smoke` prerequisite job via `workflow_call`
- Adds `--version` / `-v` flag to the CLI (exit 0, semver string on stdout)
- Adds a unit test for `--version` in `tests/scripts/cli.test.ts`
- Registers `workflow:smoke-test` in `tools/automation-registry.yml`

## Test plan

- [x] `npm run check:fast` — 426 tests pass, automation-registry ok, CLI contract ok
- [x] New CLI test `cli --version exits 0 and prints semver string` passes (14 tests in cli.test.ts)
- [ ] Smoke test workflow runs green on this PR (touches `scripts/`)

Closes [[423-test-add-ci-smoke-test-for-plugin-install-flow-and-basic]]
