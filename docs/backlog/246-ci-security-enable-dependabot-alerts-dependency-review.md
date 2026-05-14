---
number: 246
kind: issue
type: issue
type_locked: false
title: "ci(security): enable Dependabot alerts + dependency-review workflow"
aliases:
  - "ci(security): enable Dependabot alerts + dependency-review workflow"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/246
author: Luis85
labels:
  - enhancement
  - dependencies
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:05:55Z
updated_at: 2026-05-03T18:04:17Z
closed_at: 2026-05-03T18:04:17Z
comments_count: 1
events_count: 6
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
  - dependencies
  - area:ci
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/246

Part of [[243-review-automation-workflow-hardening-and-quality-follow-ups]].

## Problem

`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.

## Scope

- Enable Dependabot alerts in repository security settings.
- Decide whether to enable Dependabot security updates (notification volume tradeoff).
- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.
- Policy: fail on high/critical first; license rules deferred.
- Document policy in `docs/security-ci.md`.

## Acceptance criteria

- GitHub API no longer reports Dependabot alerts disabled.
- A PR introducing a known vulnerable npm dependency fails dependency review.

## Suggested branch + commit

- Branch: `ci/dependency-review`
- Commit prefix: `ci(security):`
