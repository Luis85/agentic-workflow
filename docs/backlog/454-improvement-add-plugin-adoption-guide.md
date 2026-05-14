---
number: 454
kind: issue
type: issue
type_locked: false
title: "improvement: add plugin adoption guide"
aliases:
  - "improvement: add plugin adoption guide"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/454
author: Luis85
labels:
  - documentation
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T23:01:01Z
updated_at: 2026-05-10T11:27:53Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/454

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§8 Quick Wins). There is no guide for adopters who want to install Specorator as a Claude Code plugin. Standalone mode (clone the repo) and plugin mode (install from package) have different setup steps, namespace behaviors, and hook activation paths.

## Work

Create `docs/plugin-adoption.md` covering:

1. **Standalone vs. plugin mode** — what differs (file layout, CLAUDE.md loading, context budget)
2. **Install command** — how to install Specorator as a plugin
3. **Namespace change** — commands are prefixed in plugin mode: `/spec:start` → `/specorator:spec:start`
4. **Hook activation** — hooks in `hooks/hooks.json` activate automatically; hooks in `.claude/settings.json` do not
5. **Scripts** — how to invoke `bin/` scripts in plugin mode
6. **First-run experience** — the `orchestrator` agent activates by default; what to expect

## Definition of Done

- [ ] `docs/plugin-adoption.md` exists and covers all 6 sections above
- [ ] Linked from `README.md` install section
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §8
- Official install docs: https://code.claude.com/docs/en/plugins
- Hooks migration issue: [[447-improvement-migrate-enforcement-hooks-to-plugin-package]]
