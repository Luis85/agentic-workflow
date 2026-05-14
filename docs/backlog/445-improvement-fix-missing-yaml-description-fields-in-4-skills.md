---
number: 445
kind: issue
type: issue
type_locked: false
title: "improvement: fix missing YAML description fields in 4 skills"
aliases:
  - "improvement: fix missing YAML description fields in 4 skills"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/445
author: Luis85
labels:
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T22:59:11Z
updated_at: 2026-05-10T11:27:35Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/445

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§4). Four `SKILL.md` files have no YAML `description:` field — the runtime cannot auto-trigger or list these skills, making them invisible to users unless explicitly invoked by name.

## Affected skills

| Skill | Recommended description |
|---|---|
| `new-adr` | `"File a new Architecture Decision Record. Allocates next number, scaffolds from template. Use when recording hard-to-reverse decisions or architectural choices."` |
| `review-fix` | `"Turn a review finding into an isolated worktree and implementation plan. Use when addressing specific review feedback or R-xxx finding IDs."` |
| `verify` | `"Run the complete pre-PR quality gate. Use before opening a PR, when verify gate is red, or to check repository health."` |
| `project-run` | Move existing prose header text into YAML frontmatter `description:` key |

## Definition of Done

- [ ] Each of the 4 files has a `description:` field in its YAML frontmatter
- [ ] Description text is ≤ 1,536 chars (combined with `when_to_use`) per runtime budget
- [ ] `check:claude-plugin` passes (or a separate validator ticket covers this gap — see [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §8)
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]]
- Runtime budget mechanics: §4 of [[444-research-claude-plugin-developer-best-practices-audit-gaps]]
