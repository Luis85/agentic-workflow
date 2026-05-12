---
number: 290
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): add OpenSSF Scorecard scheduled report"
aliases:
  - "ci(security): add OpenSSF Scorecard scheduled report"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/290
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T21:44:11Z
updated_at: 2026-05-03T22:06:38Z
closed_at: 2026-05-03T22:06:24Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T22:06:24Z
merge_commit_sha: ea24ca8f561722203f0976d2b36cee7e09f4a98c
base_ref: main
head_ref: ci/ossf-scorecard
review_count: 6
review_comments_count: 6
commit_count: 6
changed_files: 4
additions: 985
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/290

Closes [[253-ci-security-add-openssf-scorecard-scheduled-report]]. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.

## Summary
- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)
- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern
- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note

## Test plan
- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)
- [ ] Workflow YAML is valid — actionlint will confirm on CI
- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`
- [ ] PR closes issue [[253-ci-security-add-openssf-scorecard-scheduled-report]]

🤖 Generated with [Claude Code](https://claude.com/claude-code)
