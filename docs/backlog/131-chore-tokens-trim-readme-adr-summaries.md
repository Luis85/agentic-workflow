---
number: 131
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): trim README + ADR summaries"
aliases:
  - "chore(tokens): trim README + ADR summaries"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/131
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:00:09Z
updated_at: 2026-05-01T12:15:53Z
closed_at: 2026-05-01T12:15:51Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:15:51Z
merge_commit_sha: 9ba71b6c873c86f38cc267abe8b29105020bbd7b
base_ref: main
head_ref: chore/docs-trim
review_count: 0
review_comments_count: 0
commit_count: 3
changed_files: 5
additions: 102
deletions: 98
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/131

## Summary
- Move long-form \"How it works\" + \"What's in the repo\" content from \`README.md\` to new \`docs/repo-map.md\`. README keeps the value prop, role-based start, get-started, slash command reference, principles, and roadmap; the repo-map holds the file-by-file inventory and adoption checklist.
- Add 1-paragraph \`## Summary\` blocks to ADR-0005 (Discovery Track), ADR-0006 (Sales Cycle Track), and ADR-0007 (Stock-taking Track). Existing bodies are immutable per repo convention; only added.

## Net savings
| File | Before | After |
|---|---|---|
| \`README.md\` | 26 KB | 21 KB |
| \`docs/repo-map.md\` | — | 6.5 KB (new, off the always-loaded path) |
| \`docs/adr/0005-*.md\` | 14.9 KB | 15.7 KB (+ Summary) |
| \`docs/adr/0006-*.md\` | 13.5 KB | 14.4 KB (+ Summary) |
| \`docs/adr/0007-*.md\` | 14.0 KB | 14.9 KB (+ Summary) |

ADR Summary blocks net-add bytes but spare future readers from loading the full ADR for context.

## Plan reference
Chunk 6 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`.

## Test plan
- [x] \`npm run verify\` green locally.
- [x] \`check:links\` passes — all moved content's outbound links recomputed for the new \`docs/repo-map.md\` location.
- [ ] Confirm GitHub README rendering on landing — value prop + role-based start still front and centre.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
