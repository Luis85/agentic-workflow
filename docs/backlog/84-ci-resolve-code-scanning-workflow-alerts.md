---
number: 84
kind: pull-request
type: pull-request
type_locked: false
title: "ci: resolve code scanning workflow alerts"
aliases:
  - "ci: resolve code scanning workflow alerts"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/84
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-29T18:25:18Z
updated_at: 2026-04-30T10:18:34Z
closed_at: 2026-04-30T10:18:32Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-30T10:18:32Z
merge_commit_sha: 447c6d4a03d3d4e415cadf40efcf8c3fa9a45af6
base_ref: main
head_ref: fix/security-code-scanning
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 6
additions: 29
deletions: 10
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/84

## Summary

- Add missing workflow/job concurrency and job names flagged by Zizmor.
- Move Pages and Zizmor write permissions to job-level permission blocks and make default workflow permissions explicit.
- Add inline permission rationale comments so the auditor can verify why non-default permissions are present.

## Root Cause

The Security tab findings came from Zizmor SARIF alerts against GitHub Actions workflow metadata: anonymous jobs, missing concurrency controls, broad workflow-level write permissions, and permission entries without inline explanations.

## Verification

- `zizmor --persona=auditor .` (no findings)
- `actionlint` v1.7.12 (no output / success)
- `npm ci`
- `npm run verify`

## Known Limitations

- Existing Security tab alerts close only after GitHub reruns code scanning on the PR or after merge to `main`.
