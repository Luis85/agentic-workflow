---
number: 74
kind: pull-request
type: pull-request
type_locked: false
title: "feat(obsidian): add optional vault UI layer"
aliases:
  - "feat(obsidian): add optional vault UI layer"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/74
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:15:29Z
updated_at: 2026-04-28T23:19:29Z
closed_at: 2026-04-28T23:19:27Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:19:27Z
merge_commit_sha: 49ff222e927bfe27ed588706c1d9d75b2e8aa07a
base_ref: main
head_ref: feat/obsidian-ui-layer
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 29
additions: 1044
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/74

## Summary
- Add the optional `docs/obsidian/` UI layer with setup guide, three Bases (`specs`, `adrs`, `glossary`), and two Canvas layouts.
- Add ADR-0013 for the Obsidian UI-layer decision and ADR-0014 for the deferred shard pattern needed before log-shaped artifacts can become Bases dashboards.
- Add `check:obsidian-assets`, tests, TypeDoc references, sink/verify docs, and `.gitignore` rules for `.obsidian/` and `.trash/`.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:obsidian-assets -- --json`
- `npm run check:links`
- `npm run check:frontmatter`
- `npm run check:obsidian`
- `npm run check:adr-index`
- `npm run check:script-docs`
- `npm run verify`

## Notes
- Based on the merged design spec from PR [[73-docs-brainstorm-obsidian-as-opt-in-ui-layer-design-spec]].
- Manual Obsidian acceptance is still a human check: open the repo as a vault, enable Bases and Canvas, open `docs/obsidian/canvas/home.canvas`, and record time-to-first-render in the setup checklist.
- Uses the current official Obsidian Bases YAML syntax and JSON Canvas guidance from Obsidian docs.
