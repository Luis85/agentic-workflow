---
number: 381
kind: pull-request
type: pull-request
type_locked: false
title: "fix(scripts): align script docs generator"
aliases:
  - "fix(scripts): align script docs generator"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/381
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T16:02:37Z
updated_at: 2026-05-08T16:29:15Z
closed_at: 2026-05-08T16:29:13Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T16:29:12Z
merge_commit_sha: f576f379fa14dd4e262dd80dfffd9727432958b8
base_ref: develop
head_ref: docs/issue-357-script-docs
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 21
deletions: 12
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/381

## Summary

- Route `npm run docs:scripts` through the repository script-doc generator so TypeDoc output is followed by the required README frontmatter pass.
- Keep `npm run fix:script-docs` as an alias for the same generator.
- Update the script documentation and regenerated `docs/scripts/README.md` to describe the shared command behavior.

## Verification

- `npm run check:script-docs`
- `npm run docs:scripts` followed by `git status --short` to confirm no additional generated-output drift beyond this PR's intended files
- `npm run verify`

## Links

Fixes [[357-regenerate-script-api-docs-for-the-current-typedoc-output]]
Refs [[292-block-feature-work-until-quality-tooling-is-debt-free]]

## Notes

`npm run verify` passed. During verification, `typecheck:sites-tests` installed `sites/node_modules/`; the run also emitted existing product-page warning/deprecation output, but the verify command exited 0.
