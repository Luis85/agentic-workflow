---
number: 105
kind: pull-request
type: pull-request
type_locked: false
title: "docs: plan V08 content-driven product page"
aliases:
  - "docs: plan V08 content-driven product page"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/105
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T09:34:02Z
updated_at: 2026-05-01T09:51:21Z
closed_at: 2026-05-01T09:51:19Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T09:51:19Z
merge_commit_sha: 99981306e15e48b87ebe3f84fce73ff2dd0b414f
base_ref: main
head_ref: codex/version-0-8-product-page-plan
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 7
additions: 688
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/105

## Summary

Adds a Stage 1-6 v0.8 plan for content-driven product page creation.

The plan covers:

- a Markdown/frontmatter content model for public product-page copy
- build-time use of canonical repo artifacts for facts, evidence, and links
- Astro as the recommended default static-site generator, with Jekyll and Hugo compared
- GitHub Pages-ready static output and deployment expectations
- updates needed for product-page checks, skills, agents, commands, and downstream adoption docs

Implementation tracker: [[106-v0-8-content-driven-product-page-generator]]

## Verification

- `npm run check:frontmatter`
- `npm run check:specs`
- `npm run check:links`
- `npm run verify`

Note: the first `npm run verify` attempt failed in the fresh worktree because `typedoc` was not installed there. I ran `npm ci` in the worktree and reran `npm run verify`; the full gate passed.

## Product page

product page unaffected: this PR creates the v0.8 plan only and does not ship the generator or change public positioning yet.

## Known limitations

- Implementation remains pending in `specs/version-0-8-plan/workflow-state.md`.
- Open clarifications remain for the final generator decision, the `sites/index.html` contract, and whether downstream projects receive the generator by default.
