---
number: 33
kind: pull-request
type: pull-request
type_locked: false
title: "docs(scripts): add generated API docs"
aliases:
  - "docs(scripts): add generated API docs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/33
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T18:31:28Z
updated_at: 2026-04-28T18:41:44Z
closed_at: 2026-04-28T18:41:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:41:42Z
merge_commit_sha: a22d4a33bed05e11155483c7f474f72aa7c0ac70
base_ref: main
head_ref: codex/script-docs
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 59
additions: 1499
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/33

## Summary
- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.
- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.
- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.

## Dependency justification
- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.
- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.

## Verification
- `npm run verify`

## Known limitations
- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.
