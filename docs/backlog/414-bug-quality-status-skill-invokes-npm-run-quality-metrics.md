---
number: 414
kind: issue
type: bug
type_locked: false
title: "bug: /quality:status skill invokes npm run quality:metrics instead of specorator quality:metrics"
aliases:
  - "bug: /quality:status skill invokes npm run quality:metrics instead of specorator quality:metrics"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/414
author: Luis85
labels:
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-09T16:24:41Z
updated_at: 2026-05-09T18:48:15Z
closed_at: 2026-05-09T18:48:15Z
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
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/414

## Summary

The `/quality:status` skill procedure tells Claude to run:

```bash
npm run quality:metrics -- <args>
```

This fails in any project created via `specorator init` because `init` does not create a `package.json` or any npm scripts. The correct invocation for installed users is the global CLI:

```bash
specorator quality:metrics
```

## Affected files

| File | Lines | Current (wrong) | Fix |
|---|---|---|---|
| `.claude/skills/quality-metrics/SKILL.md` | 16, 22, 28, 34, 35 | `npm run quality:metrics` | `specorator quality:metrics` |
| `.claude/skills/quality-assurance/SKILL.md` | 87 | `npm run quality:metrics` | `specorator quality:metrics` |

The plugin copies these files verbatim, so fixing the source fixes the installed plugin too.

## Reproduction

1. Fresh folder, no existing project
2. Run `/specorator:init` (via Claude Code plugin)
3. Run `/quality:status`
4. Claude attempts `npm run quality:metrics` → fails: `npm error Missing script: "quality:metrics"`

## Fix

Replace all occurrences of `npm run quality:metrics` with `specorator quality:metrics` in both skill files.

The `npm run` invocation is correct only for contributors working inside the template repository itself; installed users always use the global CLI.

Consider adding a note in the skills distinguishing the two contexts if both need to be documented.

## Expected

Skill procedure uses `specorator quality:metrics` directly.

## Acceptance criteria

- [ ] `quality-metrics/SKILL.md` uses `specorator quality:metrics` (all occurrences)
- [ ] `quality-assurance/SKILL.md` uses `specorator quality:metrics` (all occurrences)
- [ ] `npm run build:claude-plugin` propagates the fix to `claude-plugin/specorator/skills/`
- [ ] `/quality:status` runs successfully in a `specorator init`-created project (no `package.json` present)

## Environment

- Specorator CLI: v0.7.0
- Install method: `npm install -g specorator` (via Claude Code plugin marketplace)
- OS: Windows 11
