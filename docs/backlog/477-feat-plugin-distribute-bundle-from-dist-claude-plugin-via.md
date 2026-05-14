---
number: 477
kind: pull-request
type: pull-request
type_locked: false
title: "feat(plugin): distribute bundle from dist/claude-plugin via git-subdir"
aliases:
  - "feat(plugin): distribute bundle from dist/claude-plugin via git-subdir"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/477
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T19:18:04Z
updated_at: 2026-05-10T19:43:25Z
closed_at: 2026-05-10T19:43:24Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T19:43:24Z
merge_commit_sha: 47b1cf8bb1dabd9422b8faa0bb2e33d4ee16a8bc
base_ref: develop
head_ref: feat/issue-474-plugin-install-flow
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

Source: https://github.com/Luis85/agentic-workflow/pull/477

## Summary

- Move the Claude Code plugin bundle from a tracked-on-main artifact to an orphan branch `dist/claude-plugin`, rebuilt by CI on every push to `main`. Marketplace consumers resolve via `git-subdir` pinned to that ref (ADR-0043).
- Untracks 225 generated-bundle files and gitignores `claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` + `.mcp.json` so develop/main PR diffs stop carrying generated-artifact churn (closes [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]]).
- Drops the `build:claude-plugin --check` drift check from the verify gate — no committed bundle on develop/main to drift against. The release workflow rebuilds the bundle before the readiness gate so the npm tarball still ships it.

## Triage

- **Type:** enhancement / architecture
- **Priority:** P2
- **Track:** `track:specorator-improvement` — template-self change
- **Blocker:** unblocks [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] (gitignored bundle)

## Compliance with ADR-0043

- [x] `.github/workflows/publish-claude-plugin.yml` — orphan-branch publish on push to main
- [x] `.claude-plugin/marketplace.json` — `git-subdir` source pinned to `dist/claude-plugin`
- [x] `.gitignore` — exclude generated bundle subdirs + `.mcp.json`
- [x] `scripts/check-claude-plugin.ts` — structural-only on a clean checkout; validates new git-subdir shape
- [x] `package.json#scripts.check:claude-plugin` — drop `build:claude-plugin --check`
- [x] `.github/workflows/release.yml` — rebuild bundle before readiness gate
- [x] `tools/automation-registry.yml` — register `workflow:publish-claude-plugin`
- [x] `docs/how-to/install-claude-plugin.md` — refreshed for the orphan-branch flow + contributor smoke-test prereq
- [x] `docs/specorator-product/tech.md#plugin-bundle` — rewritten for the new model

## Test plan

- [x] `npm run verify` green locally (run with `--no-file-parallelism` to sidestep a Windows-only parallel-pool flake on `tests/scripts/cli.test.ts` and `tests/scripts/project-init.test.ts` — both pass in isolation; tests pre-date this change).
- [x] `npm run check:claude-plugin` passes both with and without a locally-built bundle.
- [x] New `claude-plugin.test.ts` cases — clean checkout (no bundle) and rejection of legacy relative-path source.
- [ ] After merge to develop and develop→main: confirm `.github/workflows/publish-claude-plugin.yml` runs on the first push to main and creates the orphan branch `dist/claude-plugin`.
- [ ] Marketplace install end-to-end on a fresh user: `/plugin marketplace add Luis85/agentic-workflow` + `/plugin install specorator@specorator-marketplace` resolves the bundle from `dist/claude-plugin` and produces a functional plugin.
- [ ] Release workflow dry run: `gh workflow run release.yml -f version=<X.Y.Z> -f dry_run=true` — readiness gates pass with the freshly-built bundle.

## Transition note

Until the merge to develop → main → first publish-claude-plugin run completes, marketplace consumers will see a 404 on `dist/claude-plugin`. This is the unavoidable bootstrap window. Existing installs that already cached the bundle stay functional until they run `/plugin marketplace update`.

Closes [[474-redesign-claude-code-plugin-install-flow-to-support]]
Closes [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]]

🤖 Resolved via /issue:tackle 474
