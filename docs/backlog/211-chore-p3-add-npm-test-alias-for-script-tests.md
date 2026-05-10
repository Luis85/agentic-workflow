---
number: 211
kind: issue
type: issue
type_locked: false
title: "chore(P3): add npm test alias for script tests"
aliases:
  - "chore(P3): add npm test alias for script tests"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/211
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-02T13:59:34Z
updated_at: 2026-05-02T14:37:57Z
closed_at: 2026-05-02T14:37:57Z
comments_count: 0
events_count: 4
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
  - area:scripts
  - P3
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/211

**Severity:** P3 — v0.3 retrospective carry-forward action.

## Source

`specs/version-0-3-plan/retrospective.md` asks for a standard `npm test` entry point so contributors do not guess the repo's custom script name.

## Proposed action

- Add a `test` alias in `package.json` that delegates to `test:scripts`.
- Update `templates/release-notes-template.md` verification guidance to mention `npm test` where appropriate.
- Preserve existing `npm run test:scripts` behavior.

## Acceptance

- [ ] `npm test` runs the same script test suite as `npm run test:scripts`.
- [ ] Release-notes template verification guidance mentions the standard alias.
- [ ] The v0.3 retrospective action links to this issue.

Relates to [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
