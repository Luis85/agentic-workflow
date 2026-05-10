---
number: 108
kind: pull-request
type: pull-request
type_locked: false
title: "feat(sites): switch product page example to cli-todo (T-V03-007)"
aliases:
  - "feat(sites): switch product page example to cli-todo (T-V03-007)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/108
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:55:47Z
updated_at: 2026-05-01T10:06:51Z
closed_at: 2026-05-01T10:06:49Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:06:49Z
merge_commit_sha: 63a0670f0ae030f1b1571b9e22886b686f08c559
base_ref: main
head_ref: feat/v03-product-page
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 1
additions: 32
deletions: 27
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/108

## Summary

Updates the "From a one-line brief to working code" section of `sites/index.html` to reference the real worked example (`examples/cli-todo/`) shipping with v0.3 instead of the fictional `specs/password-reset/` snippets.

- Section kicker rewritten to point at cli-todo.
- Stage 1 / Stage 3 / Stage 6 cards swapped:
  - Idea: cli-todo brief (capture / list / complete; under two minutes)
  - Requirements: REQ-CLI-001 (Add a task), REQ-CLI-002 (List open tasks) — actual EARS pulled from `examples/cli-todo/requirements.md`
  - Tasks: T-CLI-001..003 (dispatcher tests, dispatcher impl, storage tests) — actual entries pulled from `examples/cli-todo/tasks.md`
- Footer link relabelled "Real example feature" → "Browse every cli-todo artifact" (same target, clearer now that the snippets match).
- Path prefix `examples/cli-todo/` everywhere (cli-todo lives under `examples/`, not `specs/`).

No CSS, structure, or styling changes — only string content and `<code class="artifact-path">` values inside the existing markup.

## Trace

- Refs: `specs/version-0-3-plan/tasks.md` (T-V03-007), `specs/version-0-3-plan/requirements.md` (REQ-V03-006)
- Resolves: issue [[88-v0-3-worked-end-to-end-examples-artifact-validation]] progress item T-V03-007.

## Test plan

- [x] `grep -n "password-reset\|REQ-AUTH\|T-AUTH\|TEST-AUTH" sites/index.html` returns nothing — no stale refs left.
- [x] `npm run verify` green locally (link check, frontmatter check, product-page check, etc.).
- [ ] Visual eyeball of GitHub Pages once deploy lands; the three artifact cards should render at the same height as before.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
