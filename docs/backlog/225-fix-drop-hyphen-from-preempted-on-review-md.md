---
number: 225
kind: pull-request
type: pull-request
type_locked: false
title: "fix: drop hyphen from preempted on review.md"
aliases:
  - "fix: drop hyphen from preempted on review.md"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/225
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:35:15Z
updated_at: 2026-05-02T14:37:34Z
closed_at: 2026-05-02T14:37:32Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:37:32Z
merge_commit_sha: 89181c248991b10e03f6045b0ace012e803f4f3d
base_ref: main
head_ref: fix/typos-preempted
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 1
additions: 1
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/225

## Summary

- Typos CI failing on `main` after [[221-docs-v05-stage-9-review-review-v05-001-rtm-v05-001]] merge (`pre-empted` flagged as misspelling of `emptied`)
- Fix: change `pre-empted` → `preempted` in `specs/version-0-5-plan/review.md:94`

Push of fb77dbc on PR [[221-docs-v05-stage-9-review-review-v05-001-rtm-v05-001]] raced merge button (push 14:20:47Z, merge 14:20:45Z), so fix landed on branch ref but never on main.

## Test plan
- [x] `npm run verify` green
- [ ] typos CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
