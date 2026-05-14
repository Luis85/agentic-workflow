---
number: 399
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote v0.6.2 to main"
aliases:
  - "chore(release): promote v0.6.2 to main"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/399
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T22:49:44Z
updated_at: 2026-05-08T22:53:26Z
closed_at: 2026-05-08T22:53:26Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: false
merged_at: null
merge_commit_sha: 92bdb568931a986835e332b7217e8c6e5b382099
base_ref: main
head_ref: develop
review_count: null
review_comments_count: null
commit_count: null
changed_files: 7
additions: 78
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/399

## Summary

Promote `develop` to `main` so `v0.6.2` can be tagged and published via the manual `release.yml` dispatch path.

### Commits in this promotion

- **[[398-chore-release-bump-0-6-1-0-6-2]]** `chore(release): bump 0.6.1 -> 0.6.2` — patch release bundle (CLI version drift fix, init-project caller-cwd fix, product-page check regex, readiness main-ref fix).
- **[[397-fix-readiness-resolve-main-via-refs-remotes-origin-main-on]]** `fix(readiness): resolve main via refs/remotes/origin/main on workflow runner` — unblocks Layer 1 dispatch (the v0.6.1 attempt failed `RELEASE_READINESS_TAG_NOT_AT_MAIN`).

### Post-merge release path

Per `docs/release-operator-guide.md`:

1. Resolve this PR's merge commit SHA on `main`; `git tag v0.6.2 <SHA>` and `git push origin v0.6.2`.
2. Local pre-flight: `RELEASE_VERSION=0.6.2 RELEASE_CI_STATUS=green RELEASE_VALIDATION_STATUS=pass npm run check:release-readiness -- --json`.
3. Verify Repo Settings → Releases → "Immutable releases" is **disabled** (`gh api repos/Luis85/agentic-workflow/immutable-releases` should 404).
4. Dispatch `release.yml` with `dry_run=true`, `version=0.6.2`.
5. After green dry-run: dispatch with `dry_run=false`, `confirm=0.6.2`, `publish_package=true`.

## Test plan

- [x] `verify` green on develop (PR [[398-chore-release-bump-0-6-1-0-6-2]]).
- [ ] CI green on this promotion PR.
- [ ] `v0.6.2` tag cut on the `main` merge commit of this PR.
- [ ] Dry-run dispatch green (Layer 1 + Layer 2 fresh-surface).
- [ ] Stable publish dispatch creates Release + attaches tarball + publishes `@luis85/agentic-workflow@0.6.2`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
