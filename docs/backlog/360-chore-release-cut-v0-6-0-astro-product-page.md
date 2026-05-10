---
number: 360
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): cut v0.6.0 — Astro product page"
aliases:
  - "chore(release): cut v0.6.0 — Astro product page"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/360
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:35:22Z
updated_at: 2026-05-08T09:38:02Z
closed_at: 2026-05-08T09:38:00Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:38:00Z
merge_commit_sha: bc91fa2af116cace5fc4bf4005a10d42490b44ca
base_ref: develop
head_ref: chore/release-v0.6.0
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 7
additions: 41
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(release): cut v0.6.0 — Astro product page

Source: https://github.com/Luis85/agentic-workflow/pull/360

## Body

## Summary

- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.
- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.
- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.

Outstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.

## Files touched

- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump
- `README.md` — version badge, status block, roadmap row
- `docs/specorator.md` — header version + status
- `docs/product-brief.md` — frontmatter + roadmap row
- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub

## Test plan

- [x] `npm run verify` green locally on this commit
- [ ] CI green on this PR
- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)
- [ ] After main merge: tag `v0.6.0` on main, push tag
- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)
- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25299849723,
    "node_id": "HRDE_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0R-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299849723",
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
    "created_at": "2026-05-08T09:38:02Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
      "id": 4405363929,
      "node_id": "PR_kwDOSNUxQM7Zekxo",
      "number": 360,
      "title": "chore(release): cut v0.6.0 — Astro product page",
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
      "created_at": "2026-05-08T09:35:22Z",
      "updated_at": "2026-05-08T09:38:02Z",
      "closed_at": "2026-05-08T09:38:00Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
        "merged_at": "2026-05-08T09:38:00Z"
      },
      "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299848412,
    "node_id": "CE_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0M3A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299848412",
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
    "created_at": "2026-05-08T09:38:00Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
      "id": 4405363929,
      "node_id": "PR_kwDOSNUxQM7Zekxo",
      "number": 360,
      "title": "chore(release): cut v0.6.0 — Astro product page",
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
      "created_at": "2026-05-08T09:35:22Z",
      "updated_at": "2026-05-08T09:38:02Z",
      "closed_at": "2026-05-08T09:38:00Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
        "merged_at": "2026-05-08T09:38:00Z"
      },
      "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25299848317,
    "node_id": "ME_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0MfQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299848317",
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
    "commit_id": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bc91fa2af116cace5fc4bf4005a10d42490b44ca",
    "created_at": "2026-05-08T09:38:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
      "id": 4405363929,
      "node_id": "PR_kwDOSNUxQM7Zekxo",
      "number": 360,
      "title": "chore(release): cut v0.6.0 — Astro product page",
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
      "created_at": "2026-05-08T09:35:22Z",
      "updated_at": "2026-05-08T09:38:02Z",
      "closed_at": "2026-05-08T09:38:00Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
        "merged_at": "2026-05-08T09:38:00Z"
      },
      "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
    "id": 3648670824,
    "node_id": "PR_kwDOSNUxQM7Zekxo",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
    "number": 360,
    "state": "closed",
    "locked": false,
    "title": "chore(release): cut v0.6.0 — Astro product page",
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
    "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-08T09:35:22Z",
    "updated_at": "2026-05-08T09:38:02Z",
    "closed_at": "2026-05-08T09:38:00Z",
    "merged_at": "2026-05-08T09:38:00Z",
    "merge_commit_sha": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d9550c8e8ffb704846690bd22d93bc75ddd8a0a4",
    "head": {
      "label": "Luis85:chore/release-v0.6.0",
      "ref": "chore/release-v0.6.0",
      "sha": "d9550c8e8ffb704846690bd22d93bc75ddd8a0a4",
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
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "df232de6e8afb3b67e15637c4bb59c03d4cc149c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/360"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d9550c8e8ffb704846690bd22d93bc75ddd8a0a4"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 7,
    "additions": 41,
    "deletions": 18
  },
  "comments": [],
  "events": [
    {
      "id": 25299849723,
      "node_id": "HRDE_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0R-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299849723",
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
      "created_at": "2026-05-08T09:38:02Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "id": 4405363929,
        "node_id": "PR_kwDOSNUxQM7Zekxo",
        "number": 360,
        "title": "chore(release): cut v0.6.0 — Astro product page",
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
        "created_at": "2026-05-08T09:35:22Z",
        "updated_at": "2026-05-08T09:38:02Z",
        "closed_at": "2026-05-08T09:38:00Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
          "merged_at": "2026-05-08T09:38:00Z"
        },
        "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299848412,
      "node_id": "CE_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0M3A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299848412",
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
      "created_at": "2026-05-08T09:38:00Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "id": 4405363929,
        "node_id": "PR_kwDOSNUxQM7Zekxo",
        "number": 360,
        "title": "chore(release): cut v0.6.0 — Astro product page",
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
        "created_at": "2026-05-08T09:35:22Z",
        "updated_at": "2026-05-08T09:38:02Z",
        "closed_at": "2026-05-08T09:38:00Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
          "merged_at": "2026-05-08T09:38:00Z"
        },
        "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25299848317,
      "node_id": "ME_lADOSNUxQM8AAAABBpSE2c8AAAAF4_0MfQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25299848317",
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
      "commit_id": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bc91fa2af116cace5fc4bf4005a10d42490b44ca",
      "created_at": "2026-05-08T09:38:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
        "id": 4405363929,
        "node_id": "PR_kwDOSNUxQM7Zekxo",
        "number": 360,
        "title": "chore(release): cut v0.6.0 — Astro product page",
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
        "created_at": "2026-05-08T09:35:22Z",
        "updated_at": "2026-05-08T09:38:02Z",
        "closed_at": "2026-05-08T09:38:00Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/360",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/360",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/360.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/360.patch",
          "merged_at": "2026-05-08T09:38:00Z"
        },
        "body": "## Summary\n\n- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.\n- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.\n- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.\n\nOutstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.\n\n## Files touched\n\n- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump\n- `README.md` — version badge, status block, roadmap row\n- `docs/specorator.md` — header version + status\n- `docs/product-brief.md` — frontmatter + roadmap row\n- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub\n\n## Test plan\n\n- [x] `npm run verify` green locally on this commit\n- [ ] CI green on this PR\n- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)\n- [ ] After main merge: tag `v0.6.0` on main, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/360/timeline",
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
