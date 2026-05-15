---
number: 449
kind: issue
type: issue
type_locked: false
title: "improvement: expose Specorator scripts via bin/ in plugin package"
aliases:
  - "improvement: expose Specorator scripts via bin/ in plugin package"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/449
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T22:59:57Z
updated_at: 2026-05-14T17:53:10Z
closed_at: 2026-05-14T17:53:10Z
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
  - area:scripts
  - P1
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/449

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§2, R6). Scripts such as `doctor`, `verify`, `self-check`, and `quality:metrics` are npm scripts — not accessible in Claude Code's Bash tool PATH when Specorator is installed as a plugin. Adding a `bin/` directory to the plugin package makes them accessible without requiring npm.

## Work

1. Create `claude-plugin/specorator/bin/` with thin shell wrappers for each script:
   - `specorator-verify` → delegates to `npm run verify` (or the equivalent resolved command)
   - `specorator-doctor` → delegates to `npm run doctor`
   - `specorator-self-check` → delegates to `npm run self-check`
   - `specorator-quality-metrics` → delegates to `npm run quality:metrics`
2. Make wrapper scripts executable (`chmod +x`)
3. Update `scripts/build-claude-plugin.ts` to copy `bin/` into the generated plugin package
4. Document script names in `docs/plugin-adoption.md` (or equivalent)

## Definition of Done

- [ ] `claude-plugin/specorator/bin/` exists with at minimum the 4 scripts listed above
- [ ] Scripts are executable
- [ ] `build:claude-plugin` copies them into the generated package
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §2, R6
- `bin/` plugin spec: https://code.claude.com/docs/en/plugins-reference
