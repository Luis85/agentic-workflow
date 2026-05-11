---
number: 222
kind: pull-request
type: pull-request
type_locked: false
title: "docs: mention npm test in release notes template"
aliases:
  - "docs: mention npm test in release notes template"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/222
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:28:31Z
updated_at: 2026-05-02T14:37:58Z
closed_at: 2026-05-02T14:37:56Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:37:56Z
merge_commit_sha: c50fd27b16888360067e51166e439681a76e914e
base_ref: main
head_ref: chore/issue-211-npm-test
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 2
additions: 2
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/222

## Summary

- Completes [[211-chore-p3-add-npm-test-alias-for-script-tests]] by adding `npm test` to the release-notes template verification guidance.
- Confirmed current `package.json` on `origin/main` already includes the `test` alias delegating to `test:scripts`.
- The v0.3 retrospective already links the follow-up issue.

## Verification

- `npm test`
- `npm run verify`

## Linked issue

Closes [[211-chore-p3-add-npm-test-alias-for-script-tests]]

## Known limitations

- None.
