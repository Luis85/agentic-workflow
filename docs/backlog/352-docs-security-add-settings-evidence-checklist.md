---
number: 352
kind: pull-request
type: pull-request
type_locked: false
title: "docs(security): add settings evidence checklist"
aliases:
  - "docs(security): add settings evidence checklist"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/352
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:55:19Z
updated_at: 2026-05-08T07:12:37Z
closed_at: 2026-05-08T07:12:35Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T07:12:35Z
merge_commit_sha: 37356d576fb4f247180d5383859565d2e0b97c37
base_ref: develop
head_ref: docs/issue-339-settings-evidence
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 1
additions: 50
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/352

## Summary

- Extends the repository settings checklist with a dated evidence-record format.
- Adds `gh` collection commands for rulesets, security posture, Pages, variables, secrets, and code-scanning analyses.
- Documents manual-only evidence expectations for settings that a token cannot reliably inspect.

## Verification

- `npm ci`
- `npm run check:links`
- `npm run check:content`
- `npm run verify:changed`

## Linked issue

Closes [[339-docs-security-add-repository-settings-evidence-checklist]]

## Known limitations

- This PR documents the audit procedure; it does not add a `check-rbac` automation script.
- Some GitHub settings still require maintainer/UI evidence when the API or token cannot inspect them.
