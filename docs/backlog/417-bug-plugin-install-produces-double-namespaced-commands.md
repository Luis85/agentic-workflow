---
number: 417
kind: issue
type: bug
type_locked: false
title: "bug: plugin install produces double-namespaced commands (/specorator:specorator:init instead of /specorator:init)"
aliases:
  - "bug: plugin install produces double-namespaced commands (/specorator:specorator:init instead of /specorator:init)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/417
author: Luis85
labels:
  - bug
  - area:scripts
  - P1
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-09T16:27:53Z
updated_at: 2026-05-09T17:25:17Z
closed_at: 2026-05-09T17:25:17Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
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
  - bug
  - area:scripts
  - P1
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/417

## Summary

When the plugin is installed via the Claude Code marketplace as `specorator`, all `specorator:*` commands are double-namespaced:

```
/specorator:specorator:init
/specorator:specorator:welcome
/specorator:specorator:update
```

Expected:

```
/specorator:init
/specorator:welcome
/specorator:update
```

## Root cause

The plugin is named `specorator` (`scripts/build-claude-plugin.ts` line 53, `claude-plugin/specorator/.claude-plugin/plugin.json`).

The build script copies `.claude/commands` wholesale into `claude-plugin/specorator/commands/` (line 15), preserving the `specorator/` subfolder. This produces:

```
claude-plugin/specorator/commands/specorator/init.md   ← specorator:specorator:init
claude-plugin/specorator/commands/spec/start.md        ← specorator:spec:start  (correct)
```

Claude Code prefixes commands with the plugin namespace, so `commands/specorator/init.md` → `specorator:specorator:init`.

## Affected files

| File | Relevant lines |
|---|---|
| `scripts/build-claude-plugin.ts` | Lines 13–15 (copy plans), line 53 (plugin name) |
| `claude-plugin/specorator/commands/specorator/` | All files in this subfolder (built artifact) |

## Fix

In `build-claude-plugin.ts`, change the commands copy plan to remap the inner `specorator/` subfolder to the commands root when writing to the plugin target. Other subfolders (`spec/`, `discovery/`, etc.) are unaffected.

```typescript
// Instead of a flat copy of .claude/commands → claude-plugin/specorator/commands,
// strip the leading "specorator/" path segment so commands/specorator/init.md → commands/init.md
```

Concretely: when `rel.startsWith('specorator' + path.sep)`, write the file to `rel.slice('specorator/'.length)` instead.

This preserves all other command namespaces (`spec/`, `discovery/`, `adr/`, etc.) and makes `specorator:*` commands resolve correctly from the plugin namespace alone.

**No changes needed to source files** — `.claude/commands/specorator/` stays as-is for in-repo use; the remapping is build-time only.

## Acceptance criteria

- [ ] After `npm run build:claude-plugin`, `claude-plugin/specorator/commands/specorator/` folder is absent
- [ ] `claude-plugin/specorator/commands/init.md` exists (remapped from `specorator/init.md`)
- [ ] `claude-plugin/specorator/commands/spec/` and all other namespaces remain intact
- [ ] `npm run check:claude-plugin` passes
- [ ] Installed plugin exposes `/specorator:init`, not `/specorator:specorator:init`

## Environment

- Specorator CLI: v0.7.0
- Claude Code plugin install: `specorator` via `Luis85/agentic-workflow` marketplace
- OS: Windows 11
