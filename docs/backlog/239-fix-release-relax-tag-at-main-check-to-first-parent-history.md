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

# fix(release): relax tag-at-main check to first-parent history (#233)

Source: https://github.com/Luis85/agentic-workflow/pull/239

## Body

## Summary

Prevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance ("the tag commit is reachable from `main`") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.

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

Refs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25098185336,
    "node_id": "HRDE_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fqeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185336",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T20:17:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
      "id": 4369893053,
      "node_id": "PR_kwDOSNUxQM7XrxGE",
      "number": 239,
      "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T20:05:04Z",
      "updated_at": "2026-05-02T20:17:19Z",
      "closed_at": "2026-05-02T20:17:17Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
        "merged_at": "2026-05-02T20:17:17Z"
      },
      "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098185131,
    "node_id": "CE_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fpqw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185131",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T20:17:17Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
      "id": 4369893053,
      "node_id": "PR_kwDOSNUxQM7XrxGE",
      "number": 239,
      "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T20:05:04Z",
      "updated_at": "2026-05-02T20:17:19Z",
      "closed_at": "2026-05-02T20:17:17Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
        "merged_at": "2026-05-02T20:17:17Z"
      },
      "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25098185121,
    "node_id": "ME_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fpoQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185121",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "merged",
    "commit_id": "c27c2f3d8aceae2907d510d561af665c3f19d652",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c27c2f3d8aceae2907d510d561af665c3f19d652",
    "created_at": "2026-05-02T20:17:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
      "id": 4369893053,
      "node_id": "PR_kwDOSNUxQM7XrxGE",
      "number": 239,
      "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T20:05:04Z",
      "updated_at": "2026-05-02T20:17:19Z",
      "closed_at": "2026-05-02T20:17:17Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
        "merged_at": "2026-05-02T20:17:17Z"
      },
      "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
    "id": 3618574724,
    "node_id": "PR_kwDOSNUxQM7XrxGE",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
    "number": 239,
    "state": "closed",
    "locked": false,
    "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T20:05:04Z",
    "updated_at": "2026-05-02T20:17:19Z",
    "closed_at": "2026-05-02T20:17:17Z",
    "merged_at": "2026-05-02T20:17:17Z",
    "merge_commit_sha": "c27c2f3d8aceae2907d510d561af665c3f19d652",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/870a2dbf3efb16a73708e77e12abb123ae042d5b",
    "head": {
      "label": "Luis85:fix/release-readiness-tag-on-main-history",
      "ref": "fix/release-readiness-tag-on-main-history",
      "sha": "870a2dbf3efb16a73708e77e12abb123ae042d5b",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "2bac95d80b61bf4aadbcef1ec9dc090670b9cfe1",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/239"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/870a2dbf3efb16a73708e77e12abb123ae042d5b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 6,
    "additions": 180,
    "deletions": 13
  },
  "comments": [],
  "events": [
    {
      "id": 25098185336,
      "node_id": "HRDE_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fqeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185336",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T20:17:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "id": 4369893053,
        "node_id": "PR_kwDOSNUxQM7XrxGE",
        "number": 239,
        "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T20:05:04Z",
        "updated_at": "2026-05-02T20:17:19Z",
        "closed_at": "2026-05-02T20:17:17Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
          "merged_at": "2026-05-02T20:17:17Z"
        },
        "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098185131,
      "node_id": "CE_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fpqw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185131",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T20:17:17Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "id": 4369893053,
        "node_id": "PR_kwDOSNUxQM7XrxGE",
        "number": 239,
        "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T20:05:04Z",
        "updated_at": "2026-05-02T20:17:19Z",
        "closed_at": "2026-05-02T20:17:17Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
          "merged_at": "2026-05-02T20:17:17Z"
        },
        "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25098185121,
      "node_id": "ME_lADOSNUxQM8AAAABBHdGvc8AAAAF1_fpoQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25098185121",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "merged",
      "commit_id": "c27c2f3d8aceae2907d510d561af665c3f19d652",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c27c2f3d8aceae2907d510d561af665c3f19d652",
      "created_at": "2026-05-02T20:17:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
        "id": 4369893053,
        "node_id": "PR_kwDOSNUxQM7XrxGE",
        "number": 239,
        "title": "fix(release): relax tag-at-main check to first-parent history (#233)",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T20:05:04Z",
        "updated_at": "2026-05-02T20:17:19Z",
        "closed_at": "2026-05-02T20:17:17Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/239",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/239",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/239.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/239.patch",
          "merged_at": "2026-05-02T20:17:17Z"
        },
        "body": "## Summary\n\nPrevention **F** from the #233 punch list. Brings the release-readiness Layer 1 tag check into line with ADR-0020 §Compliance (\"the tag commit is reachable from `main`\") instead of the stricter `tag SHA == main HEAD SHA` reading the original implementation used.\n\nThe strict reading tripped twice during the v0.5.1 recovery alone — once when an unrelated PR merged into `main` between the tag cut and the dispatch, and once when a follow-up direct commit landed on `main` between the draft and stable dispatches.\n\n## Why first-parent ancestry, not full reachability\n\nA tag on a feature-branch tip merged into `main` via a PR is reachable from `main` HEAD, but lives on the **second-parent** edge of the merge commit. We still want to reject that — the rule \"tags originate on `main` proper\" is what `release/vX.Y.Z`-then-tag is supposed to enforce.\n\n`git rev-list --first-parent <ref>` walks merge commits via their **left** parent only, which gives exactly the chain a release tag may legitimately sit on:\n\n- merge commit on main → tag here ✓ (first-parent)\n- direct commit on main → tag here ✓ (first-parent)\n- feature-branch tip merged in → tag here ✗ (reached via second parent)\n\n## Changes\n\n- `scripts/lib/release-readiness.ts`\n  - `GitInterface` gains `firstParentChain(ref): readonly string[] | null`.\n  - `checkTagAtMain` renamed to `checkTagOnMainHistory`; body walks the chain and asserts membership instead of strict equality.\n  - Diagnostic-code key `RELEASE_READINESS_TAG_NOT_AT_MAIN` and its string value stay stable so operator alerts, dashboards, and grep patterns are unaffected. Only the message is reworded (\"first-parent history\" instead of \"main HEAD\").\n- `scripts/check-release-readiness.ts`\n  - `realGit().firstParentChain` wires `git rev-list --first-parent <ref>`, mirroring the pattern of the existing `resolveRef`.\n- `tests/scripts/release-readiness.test.ts`\n  - Stub `STUB_GIT` gains a default-passing `firstParentChain`.\n  - Existing `tag SHA differs from main HEAD` failure test reframed to cover the off-history case.\n  - New test: tag on first-parent ancestry but not at HEAD passes — this is the v0.5.1 case the strict check rejected.\n  - New test: unresolvable chain fails closed.\n- `docs/adr/0020-v05-release-branch-strategy.md` §Errata records the correction. ADR body remains immutable; the decision is unchanged.\n- Regenerated `docs/scripts/lib/release-readiness/{functions,interfaces}/...` typedoc.\n\n## Test plan\n\n- [x] `npm run test:scripts` — 4 tag-readiness tests pass.\n- [x] `npm run verify` — green locally (18.0s).\n- [ ] After merge: when v0.5.2 / v0.6 dispatch, the readiness check must accept a tag at any first-parent ancestor of `main` HEAD without an interstitial tag advance.\n\nRefs #233 prevention F · ADR-0020 §Compliance · SPEC-V05-005.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/239/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
