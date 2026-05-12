---
number: 385
kind: pull-request
type: pull-request
type_locked: false
title: "feat(plugin): add Claude Code plugin package skeleton"
aliases:
  - "feat(plugin): add Claude Code plugin package skeleton"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/385
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T17:04:55Z
updated_at: 2026-05-08T18:12:28Z
closed_at: 2026-05-08T18:09:45Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T18:09:45Z
merge_commit_sha: 3fe474f8257a449c4b4090ebfdce3dc38f3c2e6b
base_ref: develop
head_ref: feat/claude-plugin-skeleton
review_count: null
review_comments_count: null
commit_count: null
changed_files: 252
additions: 14694
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/385

## Summary

- Add a local Claude plugin marketplace entry and generated `claude-plugin/specorator` package containing Specorator agents, skills, and slash commands.
- Add `build:claude-plugin` and `check:claude-plugin` automation, including drift detection, manifest/package validation, registry integration, and focused script tests.
- Add `specorator init` and `/specorator:init` to create a non-destructive downstream project shell: missing files are created, existing files are skipped, and `.specorator/install-report-*.md` records the result.
- Add `/specorator:welcome` as the first-run guide after plugin installation; it dry-runs initialization, summarizes the report, points to the checklist, and recommends the next workflow entry point.
- Add an Obsidian-friendly `docs/specorator-plugin-experience-checklist.md` working checklist, copied by the initializer only when missing.
- Record runtime/plugin packaging boundaries in `docs/specorator-product/tech.md` so Markdown workflow core, CLI runtime, Claude plugin, MCP, plugin contracts, and Obsidian plugin direction stay distinct.
- Fix the published `specorator` CLI dispatcher so installed package scripts resolve from the package root while targeting the opened project folder.
- Include `.claude-plugin/` and `claude-plugin/` in release package expectations and document plugin install/init behavior.

## Issue References

- Closes [[349-docs-product-record-runtime-and-plugin-packaging-boundaries]] — records runtime/plugin packaging boundaries and links the MCP and plugin-architecture follow-ups.
- Refs [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] — contributes to v0.6 productization and cross-tool adoption packaging.
- Refs [[96-v2-0-planning-obsidian-plugin-for-user-friendly-workflow]] — distinguishes this Markdown checklist from the future Obsidian plugin direction.
- Refs [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]] — identifies MCP as future capability-broker work, not part of this PR.
- Refs [[317-feat-define-plugin-architecture-slicing-grouping-and]] — keeps the existing plugin architecture contract distinct from the Claude Code plugin package.
- Refs [[382-documentation-and-chore-cleanup-umbrella]] — completes one child item from the v0.6.2 documentation/chore cleanup umbrella.
- Refs T-V06-006.

## Verification

- Rebased onto `origin/develop` at `eac193dbb32bc920a180d757ec4a87d6d0fefbf2`.
- `npm run typecheck:scripts`
- `npm run test:scripts -- tests/scripts/project-init.test.ts tests/scripts/cli.test.ts tests/scripts/claude-plugin.test.ts tests/scripts/release-readiness.test.ts`
- `npm run test:scripts -- tests/scripts/project-init.test.ts`
- `npm run test:scripts -- tests/scripts/claude-plugin.test.ts`
- `npm run check:claude-plugin`
- `npm run check:automation-registry`
- `npm run check:script-docs`
- `npm run check:links`
- `npm run check:frontmatter`
- `npm run check:obsidian`
- `npm run check:commands`
- `npm run check:content`
- `npm pack --dry-run --json --ignore-scripts` confirmed `.claude-plugin/`, `claude-plugin/`, and `scripts/init-project.ts` are in the publish file list.
- `npm run build:release-archive -- --out .release-staging-test`
- `npm run check:release-package-contents -- --archive .release-staging-test`
- `npm run verify` passed after the rebase and welcome-command update.

## Notes

Claude Code does not currently expose a documented plugin post-install hook for automatically running setup. This PR treats installation as part of the experience by adding `/specorator:welcome` as the explicit first-run guide immediately after `/reload-plugins`.

The initializer is deliberately additive. It does not overwrite existing `AGENTS.md`, `CLAUDE.md`, docs, templates, checklists, or project directories. Existing projects get a report of skipped paths so a human can merge guidance intentionally.

This still needs a real Claude CLI smoke test after install, because local checks validate package shape and command generation but do not exercise Claude Code's plugin loader end to end.
