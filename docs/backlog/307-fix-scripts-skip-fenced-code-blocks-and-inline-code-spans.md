---
number: 307
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): skip fenced code blocks and inline code spans in check:links"
aliases:
  - "fix(scripts): skip fenced code blocks and inline code spans in check:links"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/307
author: Luis85
labels:
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-04T00:36:57Z
updated_at: 2026-05-05T20:18:19Z
closed_at: 2026-05-05T20:18:18Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T20:18:18Z
merge_commit_sha: b3918297f1573009941a25b83fe830dd5c883bb5
base_ref: develop
head_ref: fix/check-links-skip-code-blocks
review_count: 2
review_comments_count: 3
commit_count: 2
changed_files: 6
additions: 90
deletions: 2
tags:
  - roadmap:quality-debt-cleanup
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/307

## Summary

- `check:links` now tracks fenced code block state (`inFence` toggle on ` ``` ` / `~~~` delimiters) and skips link-pattern matching inside fences
- Inline code spans are stripped from each line before the link pattern is applied (`stripInlineCode`)
- Two new exported helpers added to `scripts/lib/markdown-links.ts`: `isCodeFenceDelimiter` and `stripInlineCode`
- 3 new unit tests cover both helpers and the end-to-end fence-skip behaviour
- Generated script docs regenerated (`fix:script-docs`)

Closes [[298-fix-scripts-check-links-should-skip-fenced-code-blocks-and]] — retrospective action item A-BRANCH-001.

## Test plan

- [ ] `npm run test:scripts` — 294 pass (was 291)
- [ ] `npm run verify` — all checks green
- [ ] Confirm `check:links` no longer flags bare paths inside fenced code blocks or inline code spans

🤖 Generated with [Claude Code](https://claude.com/claude-code)
