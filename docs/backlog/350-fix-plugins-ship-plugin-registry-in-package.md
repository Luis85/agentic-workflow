---
number: 350
kind: pull-request
type: pull-request
type_locked: false
title: "fix(plugins): ship plugin registry in package"
aliases:
  - "fix(plugins): ship plugin registry in package"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/350
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:46:36Z
updated_at: 2026-05-08T09:26:34Z
closed_at: 2026-05-08T09:26:31Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:26:31Z
merge_commit_sha: df232de6e8afb3b67e15637c4bb59c03d4cc149c
base_ref: develop
head_ref: fix/issue-317-plugin-contract
review_count: 4
review_comments_count: 4
commit_count: 5
changed_files: 5
additions: 30
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/350

## Summary
- include the plugin registry in the npm package allowlist
- add a release package regression test for ISSUE-317
- align the design plugin MCP contract so product:page is invokable from the schema
- document plugins/ as the ADR-0036 external capability contract in AGENTS.md

## Verification
- npm run test:scripts -- tests/scripts/release-package-contract.test.ts
- npm pack --dry-run --json --ignore-scripts
- npm run verify

Closes [[317-feat-define-plugin-architecture-slicing-grouping-and]]
