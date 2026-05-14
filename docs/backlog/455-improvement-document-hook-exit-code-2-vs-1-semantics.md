---
number: 455
kind: issue
type: issue
type_locked: false
title: "improvement: document hook exit code 2 vs 1 semantics"
aliases:
  - "improvement: document hook exit code 2 vs 1 semantics"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/455
author: Luis85
labels:
  - documentation
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T23:01:15Z
updated_at: 2026-05-10T11:28:03Z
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
  - documentation
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/455

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§3, §8 Quick Wins). The Claude Code hook system inverts the standard Unix exit-code convention in a way that is not obvious and has caused production bugs:

> Exit code `2` = **blocking** (Claude Code halts the action).
> Exit code `1` = **non-blocking** (execution continues — most scripts' error default).

Hook scripts that `exit 1` on invalid input are silently passing through. This is a common source of branch guard failures.

## Work

1. Add a `docs/hooks.md` (or update `docs/branching.md` / relevant doc) with:
   - Exit-code semantics table: `0` = success, `1` = non-blocking error, `2` = blocking veto
   - Contrast with standard Unix convention
   - `asyncRewake: true` explained — runs hook in background but allows a delayed blocking veto
   - `once: true` explained — runs exactly once per session then removes itself
   - Security notes from [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §3 (injection vectors, CVE-2025-54795 summary)
2. Add a one-liner note to `CLAUDE.md` or the branch guard hook comment referencing this doc

## Definition of Done

- [ ] `docs/hooks.md` (or updated equivalent) documents the exit-code inversion prominently
- [ ] Branch guard hook file has an inline comment citing the `exit 2` requirement
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §3
- Official hooks docs: https://code.claude.com/docs/en/hooks
- CVE-2025-54795
