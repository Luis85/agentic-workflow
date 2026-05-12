---
number: 472
kind: issue
type: issue
type_locked: false
title: "chore(ci): bump actions/setup-node to v6 in pages.yml + sync-github-archive.yml"
aliases:
  - "chore(ci): bump actions/setup-node to v6 in pages.yml + sync-github-archive.yml"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/472
author: Luis85
labels:
  - dependencies
  - area:ci
  - P3
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-10T15:56:17Z
updated_at: 2026-05-10T16:14:56Z
closed_at: 2026-05-10T16:14:56Z
comments_count: 0
events_count: 0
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
  - dependencies
  - area:ci
  - P3
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/472

## Summary

Two workflows still pin `actions/setup-node@v4.4.0`, which uses Node.js 20:

- [`.github/workflows/pages.yml:38`](.github/workflows/pages.yml#L38)
- [`.github/workflows/sync-github-archive.yml:43`](.github/workflows/sync-github-archive.yml#L43)

GitHub deprecation notice: Node.js 20 actions are forced to Node.js 24 by default starting **2026-06-02**, fully removed **2026-09-16**.

The other three workflows (`verify.yml`, `release.yml`, `smoke-test.yml`) already pin `actions/setup-node@v6.4.0` (`48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e`).

## Fix

Bump both stragglers to the same pinned SHA:

```yaml
uses: actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6.4.0
```

## Acceptance criteria

- [ ] `pages.yml` pinned to `actions/setup-node@v6.4.0` (same SHA as `verify.yml`).
- [ ] `sync-github-archive.yml` pinned to `actions/setup-node@v6.4.0`.
- [ ] Verify gate green.
- [ ] Workflow_dispatch run on the fix branch completes green.

## References

- Predecessor: [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]], [[468-fix-ci-set-git-identity-before-merge-in-archive-sync]], [[470-bug-ci-sync-github-archive-cannot-open-pr-repo-policy]] — surfaced during archive-sync debugging.
- GitHub Actions Node.js 20 deprecation: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
