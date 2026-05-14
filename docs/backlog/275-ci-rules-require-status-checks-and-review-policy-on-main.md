---
number: 275
kind: pull-request
type: pull-request
type_locked: false
title: "ci(rules): require status checks and review policy on main"
aliases:
  - "ci(rules): require status checks and review policy on main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/275
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:07:40Z
updated_at: 2026-05-03T18:42:43Z
closed_at: 2026-05-03T18:42:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:42:42Z
merge_commit_sha: 84968b074e2e627d87136cf64a05e9dfbb6d1be4
base_ref: main
head_ref: ci/main-ruleset-required-checks
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 4
additions: 47
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/275

## Summary

- Documents the live main ruleset policy in branching and security automation docs.
- Updates the PR template with required-check, path-triggered-check, and review-thread checklist items.
- Applies the live GitHub ruleset update for [[245-ci-rules-require-status-checks-review-policy-on-main]]: PR required, up-to-date branch required, resolved review threads, and required always-running checks.

## Verification

- `npm ci`
- `npm run verify`
- `npm run verify` after removing the approval requirement

## Linked issue

Closes [[245-ci-rules-require-status-checks-review-policy-on-main]]

## Known limitations

- Approving reviews are intentionally not required yet; current solo-maintainer/agent-heavy iteration gets more value from required checks than mandatory approval ceremony.
- Path-triggered checks (`actionlint`, `zizmor static analysis`, `dependency review`) are documented as merge-blocking when they run, but are not configured as global required checks because GitHub does not create those jobs for unrelated PRs.
