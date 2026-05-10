---
number: 287
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): enable Dependabot alerts and verify ruleset required checks"
aliases:
  - "ci(security): enable Dependabot alerts and verify ruleset required checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/287
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T21:10:41Z
updated_at: 2026-05-03T21:46:51Z
closed_at: 2026-05-03T21:46:49Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T21:46:49Z
merge_commit_sha: 4dbbe936e2d9481fab0b60a3813945e59c7761d0
base_ref: main
head_ref: ci/ruleset-and-dependabot
review_count: 5
review_comments_count: 6
commit_count: 6
changed_files: 1
additions: 2
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/287

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## What was verified

- **Dependabot vulnerability alerts**: Already enabled (`gh api repos/Luis85/agentic-workflow/vulnerability-alerts` returned HTTP 204). No API call needed.
- **Ruleset required status checks** (ruleset ID 15593441, name `main`): Confirmed checks are exactly `Verify`, `Conventional Commits PR title`, `spell check`, `scan for committed secrets` — a perfect match with what `docs/security-ci.md` documents. No ruleset change needed.

## What changed

`docs/security-ci.md` had two inaccuracies:
1. The "Implemented" automation posture table did not list Dependabot alerts as a control (even though they were enabled and mentioned elsewhere in the doc). Added the row.
2. The "Rejected for now" row for Dependabot security update PRs said "Dependabot alerts **should still be enabled**" — implying they might not be. Updated to confirm they are enabled and reference the Implemented table.

## Test plan

- [x] `gh api repos/Luis85/agentic-workflow/vulnerability-alerts` → HTTP 204 (already enabled)
- [x] Ruleset required checks confirmed via `gh api repos/Luis85/agentic-workflow/rulesets/15593441` → 4 checks match docs exactly
- [x] `npm run verify` passes all checks that can pass without `npm ci` (check:script-docs and check:links failures are pre-existing in this worktree, unrelated to this change)
- [x] `git diff docs/security-ci.md` reviewed — 2-line targeted change, no other files touched

🤖 Generated with [Claude Code](https://claude.com/claude-code)
