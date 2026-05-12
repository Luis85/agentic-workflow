---
number: 409
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote v0.7.0 to main"
aliases:
  - "chore(release): promote v0.7.0 to main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/409
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T12:40:45Z
updated_at: 2026-05-09T13:39:55Z
closed_at: 2026-05-09T13:39:53Z
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T13:39:53Z
merge_commit_sha: cbb3df3a2ef227079e0fdaad42319ed518a63ea3
base_ref: main
head_ref: release/v0.7.0
review_count: null
review_comments_count: null
commit_count: null
changed_files: 332
additions: 2643
deletions: 840
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/409

## Summary

Promotes develop → main for the v0.7.0 release.

## Included PRs

- [[402-feat-release-migrate-npm-publication-to-npmjs-com-as]] — feat(release): migrate npm publication to npmjs.com as specorator (v0.7.0)
- [[408-fix-feature-tracker-guard-readfile-against-enoent-race-in]] — fix(feature-tracker): guard readFile against ENOENT race in test suite

## What's in v0.7.0

- **Breaking:** npm package renamed from `@luis85/agentic-workflow` (GitHub Packages) to `specorator` (npmjs.com). No `.npmrc` or PAT needed for install.
- `release.yml` switches to npmjs.com Trusted Publishing (OIDC) with `npm publish --provenance`.
- ADR-0040 supersedes ADR-0024.
- Workflow permissions narrowed: `packages: write` dropped.
- Operator guide, readiness guide, package-contents doc, README, CHANGELOG updated.

## Post-merge operator checklist (manual — requires human authorisation)

1. Claim `specorator` name on npmjs.com via one-shot `NPM_TOKEN` publish (Task 12)
2. Configure Trusted Publisher on npmjs.com web UI: owner `Luis85`, repo `agentic-workflow`, workflow `release.yml` (Task 13)
3. Dispatch stable release via `release.yml` (Task 14)
4. Deprecate `@luis85/agentic-workflow@<=0.6.2` on GitHub Packages (Task 15)
5. Resume `docs/plugin-first-install` branch (Task 17)

## Test plan

- [x] All CI checks green on [[402-feat-release-migrate-npm-publication-to-npmjs-com-as]]
- [ ] CI green on this PR
- [ ] After merge + dispatch: `npm install -g specorator && specorator --version` prints `0.7.0`

🤖 Generated with [Claude Code](https://claude.com/claude-code)
