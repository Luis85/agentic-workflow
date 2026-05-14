---
number: 245
kind: issue
type: issue
type_locked: false
title: "ci(rules): require status checks + review policy on main"
aliases:
  - "ci(rules): require status checks + review policy on main"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/245
author: Luis85
labels:
  - enhancement
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:05:51Z
updated_at: 2026-05-03T18:42:43Z
closed_at: 2026-05-03T18:42:43Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:ci
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/245

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

Active `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.

## Scope

Update the `main` ruleset to require:

- `Verify`
- `pr-title`
- `typos`
- `gitleaks`
- `zizmor`
- `actionlint` (path-scoped to workflow files if supported)

Decide and document:

- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).
- Review-thread resolution before merge.
- Last-push approval requirement.
- Stale-review dismissal on new commits.

Update `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.

## Acceptance criteria

- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.
- A PR cannot merge while `npm run verify` CI is red.

## Suggested branch + commit

- Branch: `ci/main-ruleset-required-checks`
- Commit prefix: `ci(rules):`
