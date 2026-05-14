---
number: 513
kind: pull-request
type: pull-request
type_locked: false
title: "refactor: split repo.ts into paths.ts + fs-md.ts focused modules"
aliases:
  - "refactor: split repo.ts into paths.ts + fs-md.ts focused modules"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/513
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T12:31:29Z
updated_at: 2026-05-14T12:41:20Z
closed_at: 2026-05-14T12:41:18Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T12:41:18Z
merge_commit_sha: 19dbea1ca07a4da28a2c05fed2334a1c31c8872e
base_ref: develop
head_ref: refactor/issue-377-repo-split
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/513

## Summary
- Creates `scripts/lib/paths.ts` with path helpers (`toPosix`, `findRepoRoot`)
- Creates `scripts/lib/fs-md.ts` with fs helpers (`readText`, `writeText`, `replaceGeneratedBlock`)
- Moves `failIfErrors` from `repo.ts` to `diagnostics.ts` where it logically belongs (all its dependencies are already there)
- Reduces `repo.ts` to backward-compat barrel + inline `repoRoot`/`relativeToRoot`/`walkFiles`/`markdownFiles`/frontmatter/YAML helpers
- Regenerates `docs/scripts/` to reflect new module structure
- Imports become self-documenting; no behavior change — all existing callers continue to work via barrel re-exports

## Triage
- **Type:** refactor
- **Priority:** normal
- Part of [[377-arch-deepening-opportunities-in-scripts-and-sites]]

## Test plan
- [x] `npx tsc -p tsconfig.scripts.json --noEmit` — clean (no circular deps)
- [x] `check:cli-contract` — passes (`SPECORATOR_ROOT` and `findRepoRoot` remain visible in `repo.ts` source)
- [x] `npm run verify` — green (all 518 tests pass, all checks pass)

🤖 Implemented via issue-377 plan
