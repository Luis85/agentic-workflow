---
number: 124
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): factor shared conductor pattern from skills"
aliases:
  - "chore(tokens): factor shared conductor pattern from skills"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/124
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:44:37Z
updated_at: 2026-05-01T11:59:07Z
closed_at: 2026-05-01T11:59:05Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:59:05Z
merge_commit_sha: 0f6aa15a7374d610936a6ed887b78db3b3f02db0
base_ref: main
head_ref: chore/skill-body-factor
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 7
additions: 84
deletions: 68
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/124

## Summary
- Extract gating, escalation, and conductor constraints into `.claude/skills/_shared/conductor-pattern.md`.
- `orchestrate`, `discovery-sprint`, `sales-cycle`, `stock-taking`, `project-run`, `portfolio-track` now link to it instead of inlining the boilerplate.
- Trim `orchestrate/SKILL.md`'s 11-stage table — duplicates `docs/specorator.md`; link instead.
- Trigger phrases (frontmatter + body) stay inline so harness auto-trigger logic is unchanged.

## Net savings
| File | Before | After |
|---|---|---|
| `orchestrate/SKILL.md` | 14049 | 12338 |
| `discovery-sprint/SKILL.md` | 7423 | 6844 |
| `sales-cycle/SKILL.md` | 7167 | 6674 |
| `stock-taking/SKILL.md` | 6988 | 6346 |
| `project-run/SKILL.md` | 4685 | 4829 (added link) |
| `portfolio-track/SKILL.md` | 4321 | 4368 (added link) |
| `_shared/conductor-pattern.md` | — | 3038 |

Six SKILL.md bodies: 44.6 KB → 41.4 KB (-7%). With the shared file: net 44.4 KB. Real win is one source of truth for the pattern, not raw bytes.

## Plan reference
Chunk 3 of `docs/superpowers/plans/2026-05-01-token-budget-cleanup.md`. Continuation prompt at `docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`.

## Test plan
- [x] `npm run verify` green locally.
- [ ] Confirm conductor skills still auto-trigger from natural language (post-merge).
- [ ] Confirm `_shared/` is ignored by skill discovery (only `SKILL.md` files matter — verified in `scripts/lib/automation-registry.ts`).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
