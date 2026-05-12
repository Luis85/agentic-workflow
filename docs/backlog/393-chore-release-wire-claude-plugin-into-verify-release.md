---
number: 393
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): wire claude plugin into verify + release readiness, bump v0.6.1"
aliases:
  - "chore(release): wire claude plugin into verify + release readiness, bump v0.6.1"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/393
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T20:19:24Z
updated_at: 2026-05-08T20:30:22Z
closed_at: 2026-05-08T20:30:19Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T20:30:19Z
merge_commit_sha: a689ed3c7bc9b07086765b5866ef22a30ac7d644
base_ref: develop
head_ref: chore/wire-claude-plugin-release
review_count: null
review_comments_count: null
commit_count: null
changed_files: 12
additions: 193
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/393

## Summary

Wire the Specorator Claude Code plugin (`claude-plugin/specorator/`) into the publish process so the plugin and the npm package can never drift, and bump to v0.6.1.

- **Single source of truth.** `build:claude-plugin` now emits `claude-plugin/specorator/.claude-plugin/plugin.json` with `version` derived from `package.json#version`. The manifest is no longer hand-edited; bumping the package version is the only trigger.
- **Verify gate.** `check:claude-plugin` is part of `npm run verify` (and `contentCheckTasks`). Manifest drift or a missing generated tree fails the local gate before push.
- **Release readiness.** Layer 1 (`scripts/lib/release-readiness.ts`) asserts that the plugin manifest version equals the candidate release version. New diagnostic codes:
  - `RELEASE_READINESS_PLUGIN_VERSION_MISMATCH`
  - `RELEASE_READINESS_PLUGIN_MANIFEST_MISSING`
- **Version bump.** `package.json` 0.6.0 → 0.6.1; `claude-plugin/specorator/.claude-plugin/plugin.json` regenerated to match. README badge + status line, `docs/specorator.md` header, and `CHANGELOG.md` updated to reflect the new version.

## Out of scope

- Dispatching `release.yml` (operator action per ADR-0020 / SPEC-V05-002).
- Tagging `v0.6.1` on `main` (post-merge `develop` → `main`).
- Marketplace publish automation (Claude Code consumers fetch via git directly: `/plugin marketplace add Luis85/agentic-workflow`).

## Test plan

- [x] `npm run verify` green locally — `check:claude-plugin` is the new last task.
- [x] `npm run build:claude-plugin` then `npm run check:claude-plugin` — both pass.
- [x] **Build drift test:** mutate `package.json#version`, re-run `check:claude-plugin` → fails with `plugin.json is out of date`.
- [x] **Tests:** `tests/scripts/claude-plugin.test.ts` covers manifest emission + drift; `tests/scripts/release-readiness.test.ts` covers `PluginVersion` and `PluginManifestMissing` codes.
- [x] **Readiness drift test:** revert `plugin.json#version` to `0.6.0`, run `RELEASE_VERSION=0.6.1 npm run check:release-readiness` → emits `RELEASE_READINESS_PLUGIN_VERSION_MISMATCH`. Restored.
- [ ] Operator dispatches `release.yml` for `v0.6.1` after merge to `main`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
