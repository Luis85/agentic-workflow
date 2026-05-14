---
number: 396
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): v0.6.1 — Claude plugin wired into release process"
aliases:
  - "chore(release): v0.6.1 — Claude plugin wired into release process"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/396
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T21:28:49Z
updated_at: 2026-05-08T22:04:50Z
closed_at: 2026-05-08T22:04:48Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T22:04:48Z
merge_commit_sha: d9586e05696413ac0f259504827ecdb4c2fda0c3
base_ref: main
head_ref: release/v0.6.1
review_count: null
review_comments_count: null
commit_count: null
changed_files: 693
additions: 943173
deletions: 18981
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/396

## Summary

Release branch for v0.6.1. Cut from `develop` after [[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]] merged; merges `origin/main` to share commit history (resolves conflicts that re-appeared after squash-merge of [[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]]). Replaces [[394-release-v0-6-1-claude-plugin-wired-into-release-process]].

### v0.6.1 highlights

- `build:claude-plugin` auto-derives `plugin.json#version` from `package.json#version`. Manifest no longer hand-edited.
- `check:claude-plugin` runs in `npm run verify`. Drift fails locally pre-push.
- Layer 1 release readiness asserts plugin manifest version equals release version. New diagnostic codes:
  - `RELEASE_READINESS_PLUGIN_VERSION_MISMATCH`
  - `RELEASE_READINESS_PLUGIN_MANIFEST_MISSING`
- `scripts/cli.ts` `VERSION` now derived from `package.json#version` (no more drift on bump).
- `scripts/check-product-page.ts` step-boundary regex broadened (`- <key>:` matches any step) and `USES_UPLOAD_PAGES_ARTIFACT` accepts quoted scalars.
- Version bump 0.6.0 → 0.6.1; refreshed README badge + status, `docs/specorator.md` header, `CHANGELOG.md`.

### Includes (since v0.6.0)

- Plugin wiring + version bump (PR [[393-chore-release-wire-claude-plugin-into-verify-release]]).
- main-hotfix backport + CLI version fix + product-page YAML scope fixes (PR [[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]]).
- Pre-existing develop commits: release attestations ([[392-ci-release-attest-release-tarballs]], [[387-release-add-github-artifact-attestations-for-release]]), CLI fix (96fecd0), plugin skeleton additions ([[385-feat-plugin-add-claude-code-plugin-package-skeleton]]).

## Post-merge

1. Tag `v0.6.1` on `main`:
   ```bash
   git checkout main && git pull && git tag v0.6.1 && git push origin v0.6.1
   ```
2. Dispatch `release.yml`:
   - **Dry run**: `version=0.6.1`, `dry_run=true`.
   - **Real run**: `dry_run=false`, `confirm=0.6.1`, `publish_package=true` if shipping the npm package.

## Test plan

- [x] `npm run verify` green on `release/v0.6.1`.
- [x] Plugin manifest drift tests confirmed.
- [x] Codex clean review on [[395-chore-backport-main-hotfixes-fix-cli-version-drift-unblocks]] (final commit 6e5384a).
- [ ] Tag `v0.6.1` post-merge.
- [ ] Operator dispatches `release.yml`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
