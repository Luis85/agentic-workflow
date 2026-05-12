---
number: 367
kind: pull-request
type: pull-request
type_locked: false
title: "fix(security): avoid regex comment stripping for #366"
aliases:
  - "fix(security): avoid regex comment stripping for #366"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/367
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:45:49Z
updated_at: 2026-05-08T10:49:33Z
closed_at: 2026-05-08T10:49:31Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:49:31Z
merge_commit_sha: 720014488c9c1adb7db60c975dcb69b20d60d928
base_ref: main
head_ref: fix/security-pr-366
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 63
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/367

## Summary

Addresses the CodeQL security review surfaced on [[366-chore-release-promote-main-demo-for-v0-6-0]] without pushing directly to `main`.

- replaces the HTML/CSS comment-stripping regex path in `tests/scripts/sites-no-hex-literals.test.ts` with delimiter scanning that preserves newlines
- tightens the JS/TS line-comment regex so it does not consume newline characters
- adds focused coverage for comment stripping and malformed nested HTML comment input

After this merges into `main`, PR [[366-chore-release-promote-main-demo-for-v0-6-0]] (`main -> demo`) will include the fix on its head branch.

## Verification

- `npm run test:scripts -- tests/scripts/sites-no-hex-literals.test.ts`
- `npm run typecheck:scripts`
- `npm run verify`

## Related

- Security review thread on [[366-chore-release-promote-main-demo-for-v0-6-0]]: CodeQL / Incomplete multi-character sanitization
