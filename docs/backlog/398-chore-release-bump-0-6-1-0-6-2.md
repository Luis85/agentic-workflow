---
number: 398
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): bump 0.6.1 -> 0.6.2"
aliases:
  - "chore(release): bump 0.6.1 -> 0.6.2"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/398
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T22:38:14Z
updated_at: 2026-05-08T22:44:37Z
closed_at: 2026-05-08T22:44:36Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T22:44:35Z
merge_commit_sha: 945d825965f1c55b1c2c6b279713aca0a243fb17
base_ref: develop
head_ref: chore/bump-v0.6.2
review_count: null
review_comments_count: null
commit_count: null
changed_files: 5
additions: 29
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/398

## Summary

Patch release bundling the post-v0.6.1 fixes that unblock the release dispatch path.

### Fixed since v0.6.1

- **[[397-fix-readiness-resolve-main-via-refs-remotes-origin-main-on]]** — Layer 1 readiness resolves `refs/remotes/origin/main` before bare `main`. The v0.6.1 dry-run dispatch failed Layer 1 with `RELEASE_READINESS_TAG_NOT_AT_MAIN: could not resolve refs/heads/main` because the workflow checks out the dispatched tag (no local `main`).
- **[[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]]** — `scripts/cli.ts` `VERSION` derived from `package.json#version`; was hardcoded `0.6.0`.
- **[[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]]** — `scripts/check-product-page.ts` step-boundary regex matches any `- <key>:`; `USES_UPLOAD_PAGES_ARTIFACT` accepts quoted scalars.
- **[[396-chore-release-v0-6-1-claude-plugin-wired-into-release]]** — `scripts/init-project.ts` resolves `--target <relative>` against caller cwd.

### Bump

- `package.json` 0.6.1 → 0.6.2
- `claude-plugin/specorator/.claude-plugin/plugin.json` regenerated to 0.6.2 (auto-derived).
- README badge + status, `docs/specorator.md` header, `CHANGELOG.md`.

## Test plan

- [x] `npm run verify` green locally (modulo pre-existing parallel-runner flakes).
- [x] `npm run build:claude-plugin` regenerates manifest at 0.6.2.
- [x] `npm run check:claude-plugin` green.
- [ ] Operator dispatches `release.yml` after merge → `main` → tag.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
