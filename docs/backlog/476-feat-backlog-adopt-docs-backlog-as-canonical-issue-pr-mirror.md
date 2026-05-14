---
number: 476
kind: pull-request
type: pull-request
type_locked: false
title: "feat(backlog): adopt docs/backlog/ as canonical issue + PR mirror"
aliases:
  - "feat(backlog): adopt docs/backlog/ as canonical issue + PR mirror"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/476
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T18:45:47Z
updated_at: 2026-05-11T16:32:19Z
closed_at: 2026-05-11T16:32:16Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-11T16:32:16Z
merge_commit_sha: f487e9856faae96a115268641b7dc2a66945c698
base_ref: develop
head_ref: feat/docs-backlog-canonical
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

Source: https://github.com/Luis85/agentic-workflow/pull/476

## Summary

Replaces three parallel issue/PR mirror locations (`issues/`, `docs/issues/`, `docs/pull-requests/`) with a single Obsidian-compatible `docs/backlog/` folder. One sync script (`sync:backlog`) replaces the previous two (`sync:issues` + `sync:github-archive`).

Supersedes [ADR-0031](docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md) with new [ADR-0045](docs/adr/0045-adopt-docs-backlog-canonical.md).

## What changed

- **New canonical folder:** `docs/backlog/<number>-<slug>.md` for every GitHub issue and PR.
- **Frontmatter schema** in `scripts/lib/backlog-frontmatter.ts`:
  - `kind` (issue | pull-request) + `type` (prd | task | requirement | bug | deliverable | issue | pull-request)
  - `type_locked` flag for manual override
  - Sync-owned vs Specorator-owned field partition (`feature_slug`, `stage`, `roadmap_status` preserved across syncs)
  - Obsidian-flavored `tags:` (regenerated deterministically) and `aliases:`
- **New sync script:** `npm run sync:backlog` — pull-only; replaces both legacy syncs.
- **Drift check:** `npm run check:backlog` (warn-only).
- **CI:** `.github/workflows/sync-backlog.yml` (renamed from `sync-github-archive.yml`); `paths-ignore: ['docs/backlog/**']` added to verify, markdownlint, typos, codeql, scorecard, gitleaks so generated content does not burn CI minutes.
- **Migration:** one-shot `migrate-backlog.ts` ran once (commit `c63de15`), then was deleted in Task 21. Audit trail in `docs/backlog/.migration-log.md`.
- **Type inference:** `scripts/lib/backlog-type-inference.ts` walks `tools/backlog-config.yml` `type_priority` (configurable).
- **Body wikilinks:** `#N` and GitHub URLs rewritten to `[[N-<slug>]]`.

## Affected paths

- Adds `docs/backlog/` (376+ files), `scripts/lib/backlog-*.ts` (6 libs), `scripts/sync-backlog.ts`, `scripts/check-backlog.ts`, `tools/backlog-config.yml`, `docs/adr/0043-*.md`, `.github/workflows/sync-backlog.yml`.
- Removes `issues/`, `docs/issues/`, `docs/pull-requests/`, `scripts/sync-issues.ts`, `scripts/check-issues.ts`, `scripts/sync-github-archive.ts`, `scripts/lib/issue-frontmatter.ts`, `.github/workflows/sync-github-archive.yml`.
- Updates `docs/sink.md`, `docs/release-package-contents.md`, `docs/ci-automation.md`, `docs/rbac.md`, several `.claude/skills/*/SKILL.md`, `.claude/commands/spec/start.md`, `templates/issue-template.md`, `package.json`, `tools/automation-registry.yml`, `_typos.toml`, `.graphifyignore`, ADR-0031 (frontmatter only).

## Test plan

- [x] All vitest unit tests pass (`npm test`).
- [x] `npm run typecheck:scripts` clean.
- [x] `npm run check:backlog` reports zero errors (warnings OK).
- [x] `npm run sync:backlog -- --dry-run` produces no unexpected diff against migrated state.
- [x] `npm run verify` green (136s).
- [ ] CI green on this PR.
- [ ] After merge: scheduled `sync-backlog.yml` runs cleanly on next tick (or `workflow_dispatch`).

## Design + plan

- Spec: `docs/superpowers/specs/2026-05-10-docs-backlog-canonical-design.md`
- Plan: `docs/superpowers/plans/2026-05-10-docs-backlog-canonical.md`

🤖 Generated with [Claude Code](https://claude.com/claude-code)
