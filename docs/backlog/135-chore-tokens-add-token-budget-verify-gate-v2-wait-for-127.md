---
number: 135
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): add token-budget verify gate (v2 — wait for #127 + #131)"
aliases:
  - "chore(tokens): add token-budget verify gate (v2 — wait for #127 + #131)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/135
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:18:44Z
updated_at: 2026-05-01T12:20:16Z
closed_at: 2026-05-01T12:20:15Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:20:15Z
merge_commit_sha: fceec1d3f8bb64d64835119ae54c643fa8c4b765
base_ref: main
head_ref: chore/token-budget-gate-v2
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 7
additions: 134
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/135

## Why v2
Replaces [[133-chore-tokens-add-token-budget-verify-gate-merge-last]] (merged then reverted via [[134-revert-chore-tokens-add-token-budget-verify-gate-merge-last]]). Original was merged out of order; this re-applies the same content on a fresh branch.

**Do NOT merge until [[127-chore-tokens-trim-cli-todo-example-archive-full-version]] (Chunk 4) and [[131-chore-tokens-trim-readme-adr-summaries]] (Chunk 6) land.** The gate's caps are calibrated to the current state of those chunks; merging the gate first risks a red CI run on the other PRs (in practice the chunks don't touch the always-loaded chain or skill bodies, but the merge order from the original plan is "gate LAST" for a reason).

## Summary
\`scripts/check-token-budget.ts\` enforces three caps on every \`npm run verify\`:

| Surface | Cap | Current | Headroom |
|---|---|---|---|
| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |
| Per-skill \`SKILL.md\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |
| Skill \`description\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |

Caps are calibrated to current state after Chunks 0/1/3/7 merged. Locks in the savings (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR.

## Skills exempt from frontmatter check
\`verify\`, \`project-run\`, \`new-adr\`, \`review-fix\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them.

## Plan reference
Chunk 9 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`.

## Test plan
- [x] \`npm run check:token-budget\` green locally.
- [x] Full \`npm run verify\` green.
- [x] Wired into \`scripts/lib/tasks.ts\`, \`package.json\`, \`tools/automation-registry.yml\`.
- [x] Generated docs regenerated (\`docs/scripts/check-token-budget/\`).
- [x] Policy doc at \`docs/token-budget.md\`.
- [ ] Confirm CI green after [[127-chore-tokens-trim-cli-todo-example-archive-full-version]] and [[131-chore-tokens-trim-readme-adr-summaries]] merge.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
