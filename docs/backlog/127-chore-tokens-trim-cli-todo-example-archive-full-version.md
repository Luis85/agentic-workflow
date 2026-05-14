---
number: 127
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): trim cli-todo example + archive full version"
aliases:
  - "chore(tokens): trim cli-todo example + archive full version"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/127
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:55:13Z
updated_at: 2026-05-01T12:19:17Z
closed_at: 2026-05-01T12:19:15Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:19:15Z
merge_commit_sha: 7d4a7b32c4b55e94612df90e48a001d9a75c903c
base_ref: main
head_ref: chore/examples-trim
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 31
additions: 2964
deletions: 2853
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/127

## Summary
- Move all 14 cli-todo artifacts to \`examples/cli-todo/full/\`.
- Replace each top-level file with a one-page excerpt that points to the unabridged archive.
- Top-level mirror remains a complete validatable workflow (own \`workflow-state.md\`, IDs intact); the \`full/\` archive is pure human-reference content (own \`README.md\`, no \`workflow-state.md\`).
- Update \`examples/README.md\` and \`docs/sink.md\` to document the trimmed-mirror + archive pattern.

## Net savings
| | Before | After |
|---|---|---|
| \`examples/cli-todo/\` top-level (.md) | ~178 KB | ~13 KB |
| Per-file maximum | 51 KB (\`spec.md\`) | ≤ 2 KB |
| Full archive at \`cli-todo/full/\` | — | ~178 KB (preserved) |

Acceptance criterion ≤ 5 KB per top-level \`*.md\` met (largest is \`workflow-state.md\` at 1.8 KB).

## Plan reference
Chunk 4 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`.

## Test plan
- [x] \`npm run verify\` green locally.
- [x] \`check:traceability\` passes — trimmed top-level files still register their definition IDs in frontmatter; no body headings/tables to trigger reference validation.
- [x] \`check:specs\` passes — single \`workflow-state.md\` per example sub-tree top-level (the archive deliberately has no workflow-state).
- [ ] Confirm \`sites/index.html\` excerpts (\`examples/cli-todo/idea.md\`, \`requirements.md\`, \`tasks.md\`) still render correctly post-merge — paths preserved, content shortened.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
