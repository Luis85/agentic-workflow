---
number: 402
kind: pull-request
type: pull-request
type_locked: false
title: "feat(release): migrate npm publication to npmjs.com as specorator (v0.7.0)"
aliases:
  - "feat(release): migrate npm publication to npmjs.com as specorator (v0.7.0)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/402
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T11:06:43Z
updated_at: 2026-05-09T12:39:36Z
closed_at: 2026-05-09T12:39:34Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T12:39:34Z
merge_commit_sha: 137238488b69091a7346a6be0976e02bf441c294
base_ref: develop
head_ref: feat/npm-publish-migration
review_count: null
review_comments_count: null
commit_count: null
changed_files: 330
additions: 2600
deletions: 839
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/402

## Summary

Migrate Specorator's npm CLI from GitHub Packages (`@luis85/agentic-workflow`, auth-walled) to npmjs.com as `specorator` (unscoped, public, OIDC-trusted-publish with provenance). Ships as v0.7.0.

Implements [`docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md`](../blob/develop/docs/superpowers/specs/2026-05-09-npm-publish-migration-design.md). Unblocks the paused plugin-first install rollout by making `npm install -g specorator` a one-line, no-auth install.

### Breaking

- npm package name: `@luis85/agentic-workflow` → `specorator`
- Registry: `https://npm.pkg.github.com` → `https://registry.npmjs.org`
- Existing GH Packages versions (v0.6.0–0.6.2) deprecated as a one-shot post-merge step; existing installs keep working.

### Changes

- ADR-0040 supersedes ADR-0024.
- `package.json`: `name` = `specorator`, `version` = `0.7.0`, `publishConfig.registry` = npmjs.com, `publishConfig.provenance` = true.
- `.github/workflows/release.yml`: switch `setup-node` registry, drop `Publish to GitHub Packages` step, add `Publish to npmjs.com` step using OIDC trusted publishing with `--provenance`. Workflow permissions narrowed (drop `packages: write`).
- `scripts/lib/release-readiness.ts`: update `EXPECTED_PACKAGE_NAME`, `EXPECTED_PACKAGE_REGISTRY`, `REQUIRED_WORKFLOW_PERMISSIONS`. Tests follow (TDD).
- `docs/release-operator-guide.md`: rewrite §1, §5, §5.1, §6, §7.1, §10 for npmjs.com.
- `docs/release-package-contents.md`, `docs/release-readiness-guide.md`: sync.
- `README.md` status block + `CHANGELOG.md` v0.7.0 entry with **Breaking** section.

### Operator post-merge checklist (NOT automated)

Requires human authorisation per Article IX:

1. Manually publish v0.7.0 via `NPM_TOKEN` to claim the `specorator` name on npmjs.com (bootstrap run — see §7.1 recovery path in operator guide).
2. Configure trusted publisher on npmjs.com web UI: Repo `Luis85/agentic-workflow`, Workflow `.github/workflows/release.yml`, Environment none.
3. Dispatch v0.7.0 stable publish via `release.yml`. Confirm provenance badge appears on npmjs.com.
4. Run one-shot deprecation: `npm deprecate @luis85/agentic-workflow@'<=0.6.2' "..." --registry https://npm.pkg.github.com` (requires GH Packages PAT).
5. Resume `docs/plugin-first-install` branch and rebase on develop.

## Test plan

- [x] `npx vitest run` — 36/36 release-readiness tests pass (added Scenario 5f asserting `packages: write` is rejected)
- [x] `npm run check:release-readiness` green for v0.7.0 with `RELEASE_QUALITY_WAIVER`
- [x] `npm run build:claude-plugin && npm run check:claude-plugin` — plugin.json shows v0.7.0
- [x] CI green on this PR
- [ ] After merge + dispatch: `npm install -g specorator` from a clean folder; `specorator --version` prints `0.7.0`
- [ ] After merge + dispatch: npm provenance badge visible on npmjs.com

🤖 Generated with [Claude Code](https://claude.com/claude-code)
