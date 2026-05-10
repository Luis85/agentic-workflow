---
number: 259
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): add issues/ folder with GitHub sync and drift check"
aliases:
  - "feat(workflow): add issues/ folder with GitHub sync and drift check"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/259
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T12:26:15Z
updated_at: 2026-05-03T17:50:19Z
closed_at: 2026-05-03T17:50:18Z
comments_count: 13
events_count: 23
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:50:18Z
merge_commit_sha: 92991c2015af51aaf02d2bba5095a1ea446eabdf
base_ref: main
head_ref: feat/issues-folder-sync
review_count: 27
review_comments_count: 37
commit_count: 16
changed_files: 38
additions: 1556
deletions: 61
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/259

## Summary

- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`
- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder
- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)
- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)
- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)

## Changed surfaces

| Surface | Change |
|---|---|
| `issues/README.md` | new — folder entry point |
| `templates/issue-template.md` | new — blank issue with full frontmatter schema |
| `scripts/check-issues.ts` | new — drift/frontmatter check |
| `scripts/sync-issues.ts` | new — GitHub pull sync |
| `.claude/commands/spec/start.md` | step 5 creates issue file |
| `docs/adr/0030-*.md` | new ADR |
| `docs/sink.md` | layout + ownership + Issues sub-tree section |
| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |
| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |
| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |
| `tools/automation-registry.yml` | two new entries |
| `package.json` | two new scripts |

## Test plan

- [x] `npm run verify` passes green (17 files changed, 17 checks pass)
- [x] `npm run check:issues` can be run standalone
- [x] ADR-0030 accepted, ADR index regenerated
- [x] `INTAKE_FOLDERS` test updated to include `issues`
- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created
- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates

🤖 Generated with [Claude Code](https://claude.com/claude-code)
