---
number: 133
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): add token-budget verify gate (merge LAST)"
aliases:
  - "chore(tokens): add token-budget verify gate (merge LAST)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/133
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:09:42Z
updated_at: 2026-05-01T12:11:32Z
closed_at: 2026-05-01T12:11:30Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:11:30Z
merge_commit_sha: c02ef80a4c3c9c3b7bfea810e5a1cb338fd183b2
base_ref: main
head_ref: chore/token-budget-gate
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 7
additions: 134
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/133

## Summary
\`scripts/check-token-budget.ts\` enforces three caps on every \`npm run verify\`:

| Surface | Cap | Current | Headroom |
|---|---|---|---|
| Always-loaded chain combined | 20 480 bytes | 19 180 | 1.3 KB |
| Per-skill \`SKILL.md\` body | 14 336 bytes | 12 338 (orchestrate) | 2 KB |
| Skill \`description\` frontmatter | 700 chars | 650 (arc42-baseline) | 50 chars |

Caps are calibrated to current state. **Locks in** the savings from earlier chunks (always-loaded 28 KB → 19 KB; conductor skill bodies trimmed via Chunk 3 factor). Bumping a cap requires an ADR, not a silent edit.

## Skills exempt from frontmatter check
\`verify\`, \`project-run\`, \`new-adr\`, \`review-fix\` lack YAML frontmatter — pre-date the convention; the gate skips them rather than retroactively flagging them. Out of scope for this PR.

## Plan reference
Chunk 9 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`. **Merge LAST** after Chunks 4 (PR [[127-chore-tokens-trim-cli-todo-example-archive-full-version]]), 6 (PR [[131-chore-tokens-trim-readme-adr-summaries]]), 7 (PR [[132-chore-tokens-factor-state-file-section-semantics-from]]) land — otherwise the gate flips red on those PRs.

## Test plan
- [x] \`npm run check:token-budget\` green locally.
- [x] Full \`npm run verify\` green.
- [x] Wired into \`scripts/lib/tasks.ts\`, \`package.json\`, \`tools/automation-registry.yml\`.
- [x] Generated docs regenerated (\`docs/scripts/check-token-budget/\`).
- [x] Policy doc at \`docs/token-budget.md\`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
