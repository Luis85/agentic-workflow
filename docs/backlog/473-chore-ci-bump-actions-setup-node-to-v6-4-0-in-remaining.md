---
number: 473
kind: pull-request
type: pull-request
type_locked: false
title: "chore(ci): bump actions/setup-node to v6.4.0 in remaining workflows"
aliases:
  - "chore(ci): bump actions/setup-node to v6.4.0 in remaining workflows"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/473
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T15:57:07Z
updated_at: 2026-05-10T16:14:57Z
closed_at: 2026-05-10T16:14:55Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T16:14:55Z
merge_commit_sha: 7147423659e5cfd03a851ef8529e5268ef6d13bb
base_ref: develop
head_ref: chore/bump-setup-node-v6
review_count: null
review_comments_count: null
commit_count: null
changed_files: 2
additions: 2
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/473

## Summary

Bump the last two `actions/setup-node` pins from `v4.4.0` (Node.js 20) to `v6.4.0` (Node.js 24-compatible), matching the pin already used by `verify.yml`, `release.yml`, and `smoke-test.yml`.

```
actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6.4.0
```

Closes [[472-chore-ci-bump-actions-setup-node-to-v6-in-pages-yml-sync]].

## Why

GitHub forces Node.js 24 by default starting **2026-06-02** and removes Node.js 20 from runners on **2026-09-16**. Surfaced as an annotation on the [archive sync run](https://github.com/Luis85/agentic-workflow/actions/runs/25632948095) while debugging [[466-bug-ci-sync-github-archive-workflow-fails-on-existing]] / [[470-bug-ci-sync-github-archive-cannot-open-pr-repo-policy]].

## Verification

- YAML-only diff; no code or test changes.
- CI runs `verify.yml` + relevant workflow checks on every PR.
- Pages workflow runs on push to develop after merge — will confirm the bump there.
- Archive sync runs nightly + on dispatch — next nightly will confirm the bump.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
