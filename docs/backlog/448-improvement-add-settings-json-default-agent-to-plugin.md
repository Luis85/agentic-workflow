---
number: 448
kind: issue
type: issue
type_locked: false
title: "improvement: add settings.json default agent to plugin package"
aliases:
  - "improvement: add settings.json default agent to plugin package"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/448
author: Luis85
labels:
  - enhancement
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T22:59:48Z
updated_at: 2026-05-09T23:02:56Z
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
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/448

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§2, R5). Adopters who install Specorator as a plugin currently get raw Claude Code — no default agent is declared in the plugin package. Setting `orchestrator` as the default agent gives adopters an oriented first-run experience.

## Change

1. Create `claude-plugin/specorator/settings.json`:
```json
{
  "agent": "orchestrator"
}
```
2. Update `scripts/build-claude-plugin.ts` to include this file in the generated plugin package
3. Add presence check to `check:claude-plugin.ts`

## Decision already made in [[444-research-claude-plugin-developer-best-practices-audit-gaps]]

> **Recommended:** Ship `orchestrator` as default agent in `settings.json`.

## Definition of Done

- [ ] `claude-plugin/specorator/settings.json` exists with `{"agent": "orchestrator"}`
- [ ] `build:claude-plugin` copies the file into the generated package
- [ ] `check:claude-plugin` validates its presence
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §2, R5
- Official plugin settings docs: https://code.claude.com/docs/en/plugins-reference
