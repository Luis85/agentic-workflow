---
number: 400
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote v0.6.2 to main"
aliases:
  - "chore(release): promote v0.6.2 to main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/400
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T22:54:19Z
updated_at: 2026-05-08T22:57:05Z
closed_at: 2026-05-08T22:57:04Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-08T22:57:04Z
merge_commit_sha: b006bbbf703cf14b1b51bdb4ca49850ddaf882f6
base_ref: main
head_ref: release/v0.6.2
review_count: null
review_comments_count: null
commit_count: null
changed_files: 7
additions: 78
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/400

## Summary

Release branch for `v0.6.2` per [ADR-0020](../blob/main/docs/adr/0020-v05-release-branch-strategy.md). Promotes the v0.6.2 bundle from `develop` and resolves divergence with `main`.

Supersedes [[399-chore-release-promote-v0-6-2-to-main]] (which was a direct `develop` → `main` PR; closed in favor of the canonical release-branch flow).

### Commits in this promotion

- **[[398-chore-release-bump-0-6-1-0-6-2]]** `chore(release): bump 0.6.1 -> 0.6.2` — patch release bundle.
- **[[397-fix-readiness-resolve-main-via-refs-remotes-origin-main-on]]** `fix(readiness): resolve main via refs/remotes/origin/main on workflow runner` — unblocks the v0.6.1 dispatch failure (`RELEASE_READINESS_TAG_NOT_AT_MAIN`).
- Sync merge of `main` (`#396` init-project caller-cwd fix etc.) into the release branch.

### Post-merge release path

Per [`docs/release-operator-guide.md`](../blob/main/docs/release-operator-guide.md):

1. Resolve this PR's merge commit on `main`; `git tag v0.6.2 <SHA>` and `git push origin v0.6.2`.
2. Local pre-flight: `RELEASE_VERSION=0.6.2 RELEASE_CI_STATUS=green RELEASE_VALIDATION_STATUS=pass npm run check:release-readiness -- --json` → `{"diagnostics": []}`.
3. Verify Repo Settings → Releases → "Immutable releases" disabled (`gh api repos/Luis85/agentic-workflow/immutable-releases` → 404).
4. Dispatch `release.yml` with `version=0.6.2`, `dry_run=true`.
5. After green dry-run: `dry_run=false`, `confirm=0.6.2`, `publish_package=true`.

## Test plan

- [ ] CI green on this PR.
- [ ] `v0.6.2` tag cut on the `main` merge commit.
- [ ] Dry-run dispatch green (Layer 1 + Layer 2 fresh-surface).
- [ ] Stable publish creates Release, attaches tarball, publishes `@luis85/agentic-workflow@0.6.2`.
- [ ] `release/v0.6.2` branch deleted post-publish per `docs/branching.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
