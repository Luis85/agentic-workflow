---
number: 298
kind: issue
type: issue
type_locked: false
title: "fix(scripts): check:links should skip fenced code blocks and inline code spans"
aliases:
  - "fix(scripts): check:links should skip fenced code blocks and inline code spans"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/298
author: Luis85
labels:
  - area:scripts
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T23:15:27Z
updated_at: 2026-05-04T22:07:48Z
closed_at: 2026-05-04T22:07:48Z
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
  - area:scripts
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/298

## Context

Retrospective action item A-BRANCH-001 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem

`check:links` (F-007) flagged a false-positive broken-link error in `specs/shape-b-branching-adoption/test-report.md:154`: a bare path inside a quoted ADR README fragment (`0027-adopt-shape-b-branching-model.md`) was resolved relative to `specs/shape-b-branching-adoption/` and treated as a broken file link. The link checker does not skip content inside fenced code blocks or inline code spans, so any quoted example containing a path-like string is a false-positive risk.

The same class of false positive appeared in `spec.md:285` (a quoted `CLAUDE.md` example containing a relative path).

## Proposed change

Evaluate whether `scripts/check-markdown-links.ts` (or the underlying `check-markdown-links.js`) should use a pre-processor to strip fenced code blocks and inline code spans before scanning for Markdown link patterns. This would eliminate the class of false-positive that flagged `test-report.md:154` and `spec.md:285`.

## Acceptance criteria

- `check:links` does not flag bare paths inside fenced code blocks or inline code spans.
- A unit test covers "bare path inside a code fence is not flagged as a broken link".
- All existing passing link checks continue to pass.

## Notes

Workaround currently in use: escape both `[` and `(` in the example text (i.e. `\[text\]\(path\)`) to prevent the link-pattern regex from matching. This is fragile and requires authors to know the escape sequence.
