---
number: 479
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): cut v0.8.0-rc.1 — Trusted Publishing smoke test"
aliases:
  - "chore(release): cut v0.8.0-rc.1 — Trusted Publishing smoke test"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/479
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T21:03:44Z
updated_at: 2026-05-10T21:10:04Z
closed_at: 2026-05-10T21:10:02Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T21:10:02Z
merge_commit_sha: c7fc549c25c23315c6cbb6a128b83ec413d16dd7
base_ref: main
head_ref: chore/release-v0.8.0-rc.1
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

Source: https://github.com/Luis85/agentic-workflow/pull/479

## Summary

Bump package.json + README + docs/specorator.md + CHANGELOG to `v0.8.0-rc.1` so the next release dispatch exercises npmjs.com Trusted Publishing on a low-stakes version before we cut `v0.8.0` final.

## Why

ADR-0041's NPM_TOKEN fallback shipped v0.7.0 / v0.7.1. ADR-0044 (landed in [[478-chore-release-promote-v0-8-0-to-main]]) restored the OIDC + `--provenance` path after the npmjs.com Trusted Publisher was activated against `release.yml` on the `release` deployment environment (closes [[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]]). The first dispatch under the new auth is the v0.8.0 release. If the Trusted Publisher configuration is misaligned (wrong workflow ref, wrong environment, wrong repo) the publish step fails closed, and recovery either repairs the config + re-dispatches or reverts ADR-0044 with a one-line PR re-adding `NODE_AUTH_TOKEN` and falling back to NPM_TOKEN.

Cutting `v0.8.0-rc.1` first burns the RC slot rather than `0.8.0` if the validation fails. If the RC dispatch succeeds, we follow up with a back-bump PR (`0.8.0-rc.1 -> 0.8.0`), tag, and dispatch.

## Surface content

Unchanged from v0.8.0 — this is a TP smoke test, not new feature work. README banner and `docs/specorator.md` version line reframe as RC; CHANGELOG adds a one-paragraph `[v0.8.0-rc.1]` section above the planned `[v0.8.0]` entry.

## Test plan

- [x] `npm run check:fast` (with sites workspace installed) — 445 tests pass under sequential pool.
- [x] `npm run check:public-surfaces` — README badge + status line and `docs/specorator.md` version line match `package.json#version` `0.8.0-rc.1`.
- [x] `npm run check:claude-plugin` — bundle absent on this branch (gitignored), so structural-only.
- [ ] CI green on this PR.
- [ ] After merge: tag `v0.8.0-rc.1`, dispatch `release.yml -f version=0.8.0-rc.1 -f dry_run=false -f prerelease=true -f publish_package=true -f confirm=0.8.0-rc.1`. Expected: OIDC mints, `npm publish --provenance` succeeds, `npm view specorator@0.8.0-rc.1 --json | jq '.dist.attestations'` returns a sigstore provenance URL.
- [ ] If RC publish succeeds: open back-bump PR `0.8.0-rc.1 -> 0.8.0` and proceed with v0.8.0 final dispatch.

## Out of scope

- v0.8.0 final dispatch (handled separately after RC validates).
- Decommissioning the `NPM_TOKEN` repo secret (handled after first successful OIDC publish per ADR-0044).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
