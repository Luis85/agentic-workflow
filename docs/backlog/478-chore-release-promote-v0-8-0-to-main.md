---
number: 478
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote v0.8.0 to main"
aliases:
  - "chore(release): promote v0.8.0 to main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/478
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T20:08:42Z
updated_at: 2026-05-10T20:47:40Z
closed_at: 2026-05-10T20:47:38Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T20:47:38Z
merge_commit_sha: 91bd0929d9bd1c1850ef61e030980d4d2923cdc8
base_ref: main
head_ref: release/v0.8.0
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

Source: https://github.com/Luis85/agentic-workflow/pull/478

## Summary

Promotes develop → main for the v0.8.0 release.

## Headline

- **Claude Code plugin bundle moves to orphan branch `dist/claude-plugin`** + `git-subdir` marketplace source ([ADR-0043](https://github.com/Luis85/agentic-workflow/blob/release/v0.8.0/docs/adr/0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md)). Bundle is now gitignored on `develop` and `main`; PR diffs stop carrying generated-artifact churn. Closes [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] + [[474-redesign-claude-code-plugin-install-flow-to-support]].
- New `/issue:tackle` conductor skill, `/specorator:onboard` guided series, GitHub remote MCP server in project default, conductor-driven model-tier injection, `specorator --version` flag.

## Included PRs (since v0.7.0)

Headliners:

- [[477-feat-plugin-distribute-bundle-from-dist-claude-plugin-via]] — feat(plugin): distribute bundle from dist/claude-plugin via git-subdir
- [[471-feat-add-github-remote-mcp-server-to-project-config]] — feat: add GitHub remote MCP server to project config
- [[460-feat-onboarding-add-specorator-onboard-guided-issue-series]] — feat(onboarding): add /specorator:onboard guided issue series
- [[443-feat-workflow-add-issue-tackle-conductor-skill]] — feat(workflow): add /issue:tackle conductor skill
- [[440-feat-agents-conductor-driven-model-tier-injection-for]] — feat(agents): conductor-driven model-tier injection for subagents
- [[424-feat-cli-add-version-v-flag-to-specorator-cli]] — feat(cli): add --version / -v flag to specorator CLI

Other features + fixes:

- [[467-docs-plugin-document-marketplace-install-constraint]], [[469-chore-github-archive-sync-issues-and-pull-requests]], [[473-chore-ci-bump-actions-setup-node-to-v6-4-0-in-remaining]], [[468-fix-ci-set-git-identity-before-merge-in-archive-sync]], [[463-chore-adoption-withdraw-adr-0030-mark-repo-adoption-track]], [[456-fix-pages-dedicated-product-page-branch-fix-broken-images]], [[438-test-automation-add-operational-bot-dry-run-and-drift-checks]], [[442-docs-adr-adr-0042-adopt-typed-artifact-reader-seam]], [[439-fix-quality-normalize-historical-status-values-to-silence]], [[437-docs-security-add-agentic-control-plane-threat-model]], [[436-docs-product-add-proof-loop-asset-and-link-it]], [[435-docs-product-define-specorator-product-ladder]], [[434-docs-add-automation-contract-entry-point-and-cross]], [[432-chore-specs-backfill-v0-7-spec-stub]], [[431-docs-add-plugin-user-manual]], [[429-fix-agents-remove-hardcoded-opus-model-from-architect-dev]], [[428-fix-quality-use-specorator-cli-in-quality-status-command]], [[427-ci-smoke-test-add-plugin-install-smoke-test-and-version-flag]], [[426-fix-quality-use-specorator-cmd-in-agents-and-skills]], [[421-fix-init-warn-when-no-git-found-after-specorator-init]], [[420-fix-plugin-strip-specorator-prefix-from-commands-during]], [[419-fix-cli-version-and-v-flags-exit-0-instead-of-unknown]], [[410-docs-install-lead-with-plugin-first-install-path]]

Internal / merge-of-merges:

- [[413-chore-merge-main-into-develop-after-v0-7-0-promotion]] — chore: merge main into develop after v0.7.0 promotion

Full list: 30 PRs merged into develop between 2026-05-09 (v0.7.0) and 2026-05-10.

## What's in v0.8.0

### Changed

- Plugin distribution: orphan `dist/claude-plugin` branch + `git-subdir` marketplace source (ADR-0043).
- `npm run check:claude-plugin` is structural-only on a clean checkout — generated-output checks are conditional on file presence.
- `build:claude-plugin --check` drift check dropped from the verify gate.
- `release.yml` runs `npm run build:claude-plugin` before the readiness gate so the npm tarball still ships the bundle.
- ADR-0030 (repo-adoption track) withdrawn — superseded by plugin packaging.

### Added

- `/issue:tackle` triage-first conductor ([[443-feat-workflow-add-issue-tackle-conductor-skill]]).
- `/specorator:onboard` guided 5-step onboarding ([[460-feat-onboarding-add-specorator-onboard-guided-issue-series]]).
- GitHub remote MCP server in default `.mcp.json` ([[471-feat-add-github-remote-mcp-server-to-project-config]]).
- Conductor-driven model-tier injection for subagents ([[440-feat-agents-conductor-driven-model-tier-injection-for]]).
- `specorator --version` / `-v` flag, exit code fixes ([[424-feat-cli-add-version-v-flag-to-specorator-cli]], [[419-fix-cli-version-and-v-flags-exit-0-instead-of-unknown]]).
- ADR-0042 typed-artifact reader seam.
- ADR-0043 plugin distribution decision.
- Plugin install smoke test in CI ([[427-ci-smoke-test-add-plugin-install-smoke-test-and-version-flag]]).

### Fixed

- Plugin build strips `specorator/` prefix from command paths ([[420-fix-plugin-strip-specorator-prefix-from-commands-during]]).
- `specorator init` warns when no `.git` is found ([[421-fix-init-warn-when-no-git-found-after-specorator-init]]).
- `/quality:status` and quality agents/skills use the `specorator` CLI ([[426-fix-quality-use-specorator-cmd-in-agents-and-skills]], [[428-fix-quality-use-specorator-cli-in-quality-status-command]]).
- `architect`, `dev`, `reviewer` no longer hardcode `model: opus` ([[429-fix-agents-remove-hardcoded-opus-model-from-architect-dev]]).
- Product page on a dedicated `gh-pages` branch — broken images fixed ([[456-fix-pages-dedicated-product-page-branch-fix-broken-images]]).
- Archive-sync workflow sets git identity before merge ([[468-fix-ci-set-git-identity-before-merge-in-archive-sync]]).
- Feature-tracker test guards against `readFile` ENOENT race ([[408-fix-feature-tracker-guard-readfile-against-enoent-race-in]]).
- Quality status loader normalises legacy status values ([[439-fix-quality-normalize-historical-status-values-to-silence]]).

## Post-merge operator checklist (manual — requires human authorisation)

1. **Create the `dist/claude-plugin` orphan branch.** First push to `main` after this merge fires `.github/workflows/publish-claude-plugin.yml`, which builds the bundle and force-pushes it to `dist/claude-plugin`. Marketplace consumers then resolve the `git-subdir` source successfully on `/plugin marketplace update`.
2. **Smoke-test `/plugin marketplace add Luis85/agentic-workflow` + `/plugin install specorator@specorator-marketplace`** on a fresh Claude Code session — verify the bundle materialises and `/specorator:welcome` resolves.
3. **Dispatch the v0.8.0 release** via `release.yml` once the orphan branch is in place: `gh workflow run release.yml -f version=0.8.0 -f dry_run=true` first; then non-dry-run with `confirm=0.8.0` and `publish_package=true`.
4. **Merge `main` → `develop`** to keep them in sync after the release tag is cut.

## Test plan

- [x] `npm run verify` green locally (sequential run; the parallel test-pool flake on `tests/scripts/cli.test.ts` is the same pre-existing Windows-only issue, all 443 tests pass under `--no-file-parallelism`).
- [x] `npm run check:public-surfaces` green — README badge, README status line, and `docs/specorator.md` version match `package.json#version` 0.8.0.
- [ ] CI green on this PR.
- [ ] Post-merge: `publish-claude-plugin.yml` runs successfully on first push to main and creates `dist/claude-plugin`.
- [ ] Post-publish: `npm install -g specorator && specorator --version` prints `0.8.0`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
