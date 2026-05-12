---
number: 239
kind: pull-request
type: pull-request
type_locked: false
title: "fix(release): relax tag-at-main check to first-parent history (#233)"
aliases:
  - "fix(release): relax tag-at-main check to first-parent history (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/239
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:05:04Z
updated_at: 2026-05-02T20:17:19Z
closed_at: 2026-05-02T20:17:17Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T20:17:17Z
merge_commit_sha: c27c2f3d8aceae2907d510d561af665c3f19d652
base_ref: main
head_ref: fix/release-readiness-tag-on-main-history
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 6
additions: 180
deletions: 13
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/239

## Summary

Prevention **F** from the [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance ("the tag commit is reachable from `main`") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.

The strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.

## Why first-parent ancestry, not full reachability

A tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule "tags originate on `main` proper" is what `release/vX.Y.Z`-then-tag is supposed to enforce.

`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:

- merge commit on main → tag here ✓ (first-parent)
- direct commit on main → tag here ✓ (first-parent)
- feature-branch tip merged in → tag here ✗ (reached via second parent)

## Changes

- `scripts/lib/release-readiness.ts`
  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.
  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.
  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded ("first-parent history" instead of "main HEAD").
- `scripts/check-release-readiness.ts`
  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.
- `tests/scripts/release-readiness.test.ts`
  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.
  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.
  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.
  - New test: unresolvable chain fails closed.
- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.
- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.

## Test plan

- [x] `npm run test:scripts` — 4 tag-readiness tests pass.
- [x] `npm run verify` — green locally (18.0s).
- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.

Refs [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] prevention F · ADR-0020 §Compliance · SPEC-V05-005.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
