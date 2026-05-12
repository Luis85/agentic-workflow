---
number: 410
kind: pull-request
type: pull-request
type_locked: false
title: "docs(install): lead with plugin-first install path"
aliases:
  - "docs(install): lead with plugin-first install path"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/410
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T14:12:45Z
updated_at: 2026-05-09T16:38:19Z
closed_at: 2026-05-09T16:38:18Z
comments_count: 6
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T16:38:18Z
merge_commit_sha: d6289fc6af1f0e2621c99102d2fd0f7377da8179
base_ref: develop
head_ref: docs/plugin-first-install
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 627
deletions: 21
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/410

## Summary

PR 1 of the two-PR plugin-first install rollout. Restructures README and install docs so `npm install -g specorator` (CLI from npmjs.com via ADR-0040) plus `/plugin marketplace add Luis85/agentic-workflow` (Claude plugin from GitHub) is the canonical Specorator install for Claude Code. `git clone` is demoted to a contributor / non-Claude-tool path.

Implements `docs/superpowers/plans/2026-05-09-plugin-first-install.md`. PR 2 (secondary doc sweep — onboarding, tutorials, cross-tool framing) follows after this PR merges and the install path is verified.

### Pre-flight verified
- `npm view specorator version --registry https://registry.npmjs.org` returns `0.7.0`.
- `npm install -g specorator && specorator` from clean shell — banner prints `specorator v0.7.0`, exit 0.
- `npm run verify` green locally.
- Plugin smoke from fresh Claude Code session passed (operator confirmation, 2026-05-09).

### Bootstrap publish + provenance gap
v0.7.0 was published to npmjs.com via classic Automation token (manual one-time publish, `--provenance=false`) because Trusted Publisher could not be pre-configured before the package existed (npmjs.com Trusted Publishing is per-package and requires the package to exist first — chicken-and-egg). The OIDC publish step in `release.yml` did mint a token and sigstore accepted it, but npmjs.com returned `404 PUT` because no publisher was registered for `specorator`.

Post-bootstrap, configuring Trusted Publisher on the now-existing package is currently blocked. Tracked as **[[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]]**. Interim plan landed in **[[412-chore-release-fall-back-to-npm-token-defer-trusted]] / ADR-0041**: release.yml now publishes via NPM_TOKEN (no `--provenance`) under environment `release`. v0.7.0 ships **without a provenance attestation**; v0.7.1+ also no provenance until Trusted Publishing is unblocked.

### Out of scope
- Onboarding (personas, walkthrough), tutorials, cross-tool framing land in PR 2.
- Adding a real `--version` subcommand to the CLI (currently the version is shown via the banner on no-arg invocation; `specorator --version` exits 1). Track in v0.7.1.
- Reverting `release.yml` to NPM_TOKEN auth — handled in [[412-chore-release-fall-back-to-npm-token-defer-trusted]].

## Test plan
- [x] npm run verify green locally.
- [x] specorator@0.7.0 visible on npmjs.com.
- [x] CLI smoke: `npm install -g specorator && specorator` from clean shell.
- [x] CI green on this PR (Codex 👍 on 3d23b22, all 6 checks pass).
- [x] Plugin smoke from fresh Claude Code session: `/plugin marketplace add Luis85/agentic-workflow`, install, `/specorator:welcome`, `/specorator:init --dry-run`.
- [ ] Post-merge: re-run smoke tests against `main`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
