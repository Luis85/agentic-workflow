---
number: 219
kind: pull-request
type: pull-request
type_locked: false
title: "docs(onboarding): add cross-tool walkthroughs"
aliases:
  - "docs(onboarding): add cross-tool walkthroughs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/219
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:07:52Z
updated_at: 2026-05-02T14:19:48Z
closed_at: 2026-05-02T14:19:46Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:19:46Z
merge_commit_sha: c10fde7176214e82d441777cae370304a2993d2e
base_ref: main
head_ref: docs/onboarding-cross-tool
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 14
additions: 298
deletions: 455
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/219

## Summary

- Rewrites the root README as a 54-line quickstart with persona-keyed entry points.
- Adds cross-tool walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.
- Adds persona onboarding guidance and moves the generated slash-command inventory to `docs/slash-commands.md`.
- Updates command-doc checks/fixers and product-page copy so public tool-support claims match the new guides.

## Verification

- `npm run verify:changed`
- `npm run verify` before merging `origin/main`
- `npm run verify` after merging current `origin/main`

## Linked Issues

- Addresses [[194-docs-p2-cross-tool-walkthroughs-for-non-claude-users-cursor]]
- Addresses [[197-docs-p3-5-minute-onboarding-rewrite-persona-keyed]]

## Known limitations

- Non-Claude guides are procedural walkthroughs, not native adapter implementations. Native adapter work remains in the v0.6 roadmap.
