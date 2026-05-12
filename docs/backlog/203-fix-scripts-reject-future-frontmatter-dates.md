---
number: 203
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): reject future frontmatter dates"
aliases:
  - "fix(scripts): reject future frontmatter dates"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/203
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:09:01Z
updated_at: 2026-05-02T13:33:40Z
closed_at: 2026-05-02T13:33:38Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:33:38Z
merge_commit_sha: dbcd8b8af63be9b7ef18d7c2e394ccad5e520f0d
base_ref: main
head_ref: fix/frontmatter-future-dates
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 12
additions: 129
deletions: 37
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/203

## Summary

- Add `FRONTMATTER_FUTURE_DATE` diagnostics for `updated` and `last_updated` frontmatter fields later than today's UTC date.
- Wire the check into `check:frontmatter` for all Markdown files with frontmatter and add regression coverage.
- Correct the existing v0.5 future-dated artifacts from `2026-05-04` to `2026-05-02`.
- Regenerate script docs and update the automation registry description.

Closes [[188-bug-p2-check-frontmatter-accepts-future-dated-last-updated]].

## Verification

- `npm run test:scripts -- tests/scripts/frontmatter.test.ts`
- `npm run check:frontmatter`
- `npm run check:automation-registry`
- `npm run check:script-docs`
- `npm run verify`

## Known limitations

- The validator checks root-level `updated` and `last_updated` frontmatter fields in `YYYY-MM-DD` form; it does not attempt to interpret arbitrary body dates.
