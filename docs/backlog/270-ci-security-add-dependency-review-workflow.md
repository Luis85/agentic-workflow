---
number: 270
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): add dependency review workflow"
aliases:
  - "ci(security): add dependency review workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/270
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:22:51Z
updated_at: 2026-05-03T17:29:19Z
closed_at: 2026-05-03T17:27:53Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:27:53Z
merge_commit_sha: 58d5e47365f8a67c8ca3a19b5eb249d8567b8e9d
base_ref: main
head_ref: ci/dependency-review
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 4
additions: 76
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/270

## Summary

- Add a SHA-pinned `dependency-review` workflow for PRs that touch npm manifests, the shrinkwrap lockfile, or GitHub Actions workflow/action files.
- Configure dependency review to fail on high/critical vulnerabilities while leaving license policy deferred.
- Document the dependency-review policy, Dependabot-alerts distinction, and the decision to keep Dependabot security updates disabled initially for PR-volume control.
- Register the new workflow in `tools/automation-registry.yml`.

Refs [[246-ci-security-enable-dependabot-alerts-dependency-review]].

## Verification

- `npm ci` passed.
- `npm run verify:changed` passed.
- `npm run verify` passed.
- `git diff --check` passed.

## Repository settings

- Enabled Dependabot vulnerability alerts via GitHub API: `PUT /repos/Luis85/agentic-workflow/vulnerability-alerts` returned `204 No Content`.
- Confirmed alerts are enabled: `GET /repos/Luis85/agentic-workflow/vulnerability-alerts` returned `204 No Content`.
- Left Dependabot security updates disabled intentionally for now; documented the decision in `docs/ci-automation.md`.
