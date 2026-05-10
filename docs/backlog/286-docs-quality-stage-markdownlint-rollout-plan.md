---
number: 286
kind: pull-request
type: pull-request
type_locked: false
title: "docs(quality): stage markdownlint rollout plan"
aliases:
  - "docs(quality): stage markdownlint rollout plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/286
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T21:04:46Z
updated_at: 2026-05-03T21:43:34Z
closed_at: 2026-05-03T21:43:32Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T21:43:32Z
merge_commit_sha: e7a64a0f845a4a1a7dd83348c894b51e02633b53
base_ref: main
head_ref: docs/markdownlint-rollout
review_count: 4
review_comments_count: 4
commit_count: 5
changed_files: 5
additions: 121
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/286

## Summary

- Closes [[252-docs-quality-stage-markdownlint-rollout-plan]]. Adds `.github/workflows/markdownlint.yml` — a non-blocking changed-files markdownlint workflow that pins `markdownlint-cli2@0.22.1`, fails package acquisition normally, and keeps only lint findings advisory with `continue-on-error: true` on the lint step.
- Creates `docs/markdownlint-rollout.md` with a three-phase promotion plan (advisory → cleanup high-signal rules → promote to blocking).
- Updates `docs/security-ci.md` posture map: Deferred row replaced with non-blocking advisory note; advisory row added to Implemented table.
- Updates `docs/ci-automation.md`: adds cross-reference to the rollout plan after the "Why not markdownlint yet" section.
- Registers the new workflow in `tools/automation-registry.yml` (required by the automation-registry check).

## Test plan

- [x] `npm run verify` passes green locally (291 tests, all checks ok).
- [x] `zizmor 1.24.1 .github/workflows/markdownlint.yml` reports no findings locally.
- [x] CI passes on this PR (typos, verify, pr-title, gitleaks, actionlint, zizmor, markdownlint, CodeQL).
- [ ] Manually verify the markdownlint job appears in Actions on a future MD-touching PR and shows advisory findings without blocking merge.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
