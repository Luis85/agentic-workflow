---
number: 366
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote main -> demo for v0.6.0"
aliases:
  - "chore(release): promote main -> demo for v0.6.0"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/366
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:38:44Z
updated_at: 2026-05-08T12:20:53Z
closed_at: 2026-05-08T12:20:53Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:20:53Z
merge_commit_sha: 34fba765a95155dcf67def99b69d70e2665ffb2b
base_ref: demo
head_ref: main
review_count: 3
review_comments_count: 4
commit_count: 247
changed_files: 308
additions: 46066
deletions: 9862
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(release): promote main -> demo for v0.6.0

Source: https://github.com/Luis85/agentic-workflow/pull/366

## Body

## Summary

Standard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.

Maintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.

On merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.

## Verification post-deploy

- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/
- [ ] All four sections render: landing, product tour, feature tracker, info hub
- [ ] Status pill shows `v0.6.0 · Active`
- [ ] Brand tokens applied (no FOUC, fonts loaded)
- [ ] Lighthouse LCP <= 2.5s
- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25305110577,
    "node_id": "CE_lADOSNUxQM8AAAABBppSX88AAAAF5E1YMQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25305110577",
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
    "created_at": "2026-05-08T12:20:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
      "id": 4405744223,
      "node_id": "PR_kwDOSNUxQM7Zf2Cz",
      "number": 366,
      "title": "chore(release): promote main -> demo for v0.6.0",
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
      "created_at": "2026-05-08T10:38:44Z",
      "updated_at": "2026-05-08T12:20:53Z",
      "closed_at": "2026-05-08T12:20:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
        "merged_at": "2026-05-08T12:20:53Z"
      },
      "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25305110554,
    "node_id": "ME_lADOSNUxQM8AAAABBppSX88AAAAF5E1YGg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25305110554",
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
    "commit_id": "34fba765a95155dcf67def99b69d70e2665ffb2b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/34fba765a95155dcf67def99b69d70e2665ffb2b",
    "created_at": "2026-05-08T12:20:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
      "id": 4405744223,
      "node_id": "PR_kwDOSNUxQM7Zf2Cz",
      "number": 366,
      "title": "chore(release): promote main -> demo for v0.6.0",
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
      "created_at": "2026-05-08T10:38:44Z",
      "updated_at": "2026-05-08T12:20:53Z",
      "closed_at": "2026-05-08T12:20:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
        "merged_at": "2026-05-08T12:20:53Z"
      },
      "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25304827669,
    "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5EkHFQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304827669",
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
    "event": "referenced",
    "commit_id": "d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
    "created_at": "2026-05-08T12:12:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
      "id": 4405744223,
      "node_id": "PR_kwDOSNUxQM7Zf2Cz",
      "number": 366,
      "title": "chore(release): promote main -> demo for v0.6.0",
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
      "created_at": "2026-05-08T10:38:44Z",
      "updated_at": "2026-05-08T12:20:53Z",
      "closed_at": "2026-05-08T12:20:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
        "merged_at": "2026-05-08T12:20:53Z"
      },
      "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25304204223,
    "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5D-Dvw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304204223",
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
    "event": "referenced",
    "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d4a6712a86609359cc1d9eecaac6f3b77471ef",
    "created_at": "2026-05-08T11:53:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
      "id": 4405744223,
      "node_id": "PR_kwDOSNUxQM7Zf2Cz",
      "number": 366,
      "title": "chore(release): promote main -> demo for v0.6.0",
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
      "created_at": "2026-05-08T10:38:44Z",
      "updated_at": "2026-05-08T12:20:53Z",
      "closed_at": "2026-05-08T12:20:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
        "merged_at": "2026-05-08T12:20:53Z"
      },
      "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25302218248,
    "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5CE2CA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302218248",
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
    "event": "referenced",
    "commit_id": "720014488c9c1adb7db60c975dcb69b20d60d928",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/720014488c9c1adb7db60c975dcb69b20d60d928",
    "created_at": "2026-05-08T10:49:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
      "id": 4405744223,
      "node_id": "PR_kwDOSNUxQM7Zf2Cz",
      "number": 366,
      "title": "chore(release): promote main -> demo for v0.6.0",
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
      "created_at": "2026-05-08T10:38:44Z",
      "updated_at": "2026-05-08T12:20:53Z",
      "closed_at": "2026-05-08T12:20:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
        "merged_at": "2026-05-08T12:20:53Z"
      },
      "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4251607791

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: afd5cb728895d4e62fa80a6a315ff893d72f7d8c
- Submitted: 2026-05-08T10:39:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251607791

_No body._

### Review 4251624321

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: afd5cb728895d4e62fa80a6a315ff893d72f7d8c
- Submitted: 2026-05-08T10:42:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251624321


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `afd5cb7288`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4252021340

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 56d4a6712a86609359cc1d9eecaac6f3b77471ef
- Submitted: 2026-05-08T11:57:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4252021340


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `56d4a6712a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3208104156

- Author: github-advanced-security[bot]
- Path: tests/scripts/sites-no-hex-literals.test.ts
- Line: 62
- Commit: afd5cb728895d4e62fa80a6a315ff893d72f7d8c
- Created: 2026-05-08T10:39:09Z
- Updated: 2026-05-08T10:39:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208104156

```diff
@@ -0,0 +1,107 @@
+/**
+ * TEST-SITE-024 / TEST-SITE-010 — `sites/src/` contains zero hex literals
+ * outside CSS comments, and the brand-token bridge in `global.css` references
+ * `var(--ink)` (proves canonical brand tokens flow through the bridge).
+ *
+ * Verifies REQ-SITE-008: brand tokens at
+ * `.claude/skills/specorator-design/colors_and_type.css` are the single source
+ * of truth — no Astro file or stylesheet under `sites/src/` may declare a hex
+ * literal at a value site (only `var(--…)` references are permitted).
+ *
+ *   1. Walk `sites/src/` for `.astro`, `.css`, `.ts`, `.tsx` files.
+ *   2. Strip CSS / JS / Astro frontmatter comments.
+ *   3. Match `#[0-9a-fA-F]{3,8}\b` on the remainder; fail when any hit found.
+ *   4. Independently assert `sites/src/styles/global.css` contains
+ *      `var(--ink)` (TEST-SITE-010).
+ *
+ * Owned by T-SITE-004 (qa scope; written by dev per the Batch B prompt's
+ * TDD discipline directive). Goes red on a stub `global.css` that contains
+ * a hex literal; goes green once T-SITE-005 lands the `@theme inline` bridge.
+ */
+import fs from "node:fs";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
+import { describe, test } from "vitest";
+import assert from "node:assert/strict";
+
+const here = path.dirname(fileURLToPath(import.meta.url));
+const repoRoot = path.resolve(here, "..", "..");
+const sitesSrc = path.join(repoRoot, "sites", "src");
+const globalCssPath = path.join(sitesSrc, "styles", "global.css");
+
+const HEX_PATTERN = /#[0-9a-fA-F]{3,8}\b/;
+
+const SCAN_EXTENSIONS = new Set([".astro", ".css", ".ts", ".tsx"]);
+
+function listFiles(dir: string): string[] {
+  const out: string[] = [];
+  if (!fs.existsSync(dir)) return out;
+  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
+    const full = path.join(dir, entry.name);
+    if (entry.isDirectory()) {
+      out.push(...listFiles(full));
+    } else if (entry.isFile() && SCAN_EXTENSIONS.has(path.extname(entry.name))) {
+      out.push(full);
+    }
+  }
+  return out;
+}
+
+/**
+ * Strip comments where hex literals are tolerated:
+ *   - CSS / JS block comments `/* … *​/`
+ *   - JS / TS line comments `// …`
+ *   - Astro / HTML comments `<!-- … -->`
+ * Astro frontmatter (between `---` fences) is treated as JS/TS for stripping.
+ */
+function stripComments(text: string): string {
+  let out = text;
+  // Block comments (CSS, JS, TS).
+  out = out.replace(/\/\*[\s\S]*?\*\//g, "");
+  // HTML / Astro template comments.
+  out = out.replace(/<!--[\s\S]*?-->/g, "");
```

## CodeQL / Incomplete multi-character sanitization

This string may still contain [<!--](1), which may cause an HTML element injection vulnerability.

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/59)

### Review Comment 3208120422

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/find-repo-root.ts
- Line: 16
- Commit: 720014488c9c1adb7db60c975dcb69b20d60d928
- Created: 2026-05-08T10:42:31Z
- Updated: 2026-05-08T10:42:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208120422

```diff
@@ -0,0 +1,26 @@
+import fs from "node:fs";
+import path from "node:path";
+
+/**
+ * Walk up from `startDir` until a directory containing `package.json` or `.git`
+ * is found. Returns the absolute path to that directory.
+ *
+ * @param {string} [startDir] - Starting directory (defaults to `process.cwd()`).
+ * @returns {string} Absolute path to the project root.
+ * @throws {Error} When no sentinel is found before the filesystem root.
+ */
+export function findRepoRoot(startDir?: string): string {
+  let dir = path.resolve(startDir ?? process.cwd());
+  while (true) {
+    if (fs.existsSync(path.join(dir, "package.json")) || fs.existsSync(path.join(dir, ".git"))) {
+      return dir;
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prefer VCS root over nested package roots**

`findRepoRoot()` stops at the first `package.json`, which makes it resolve to `sites/` when a user runs CLI commands from that subdirectory. In this repo that breaks root-level commands (for example, `specorator verify` ends up running `npm run verify` in `sites/`, where that script does not exist) even though the caller is inside the same repository. The root resolver should not treat nested workspace `package.json` files as the project root when a higher-level repository root exists.

Useful? React with 👍 / 👎.

### Review Comment 3208477394

- Author: chatgpt-codex-connector[bot]
- Path: scripts/cli.ts
- Line: 115
- Commit: 56d4a6712a86609359cc1d9eecaac6f3b77471ef
- Created: 2026-05-08T11:57:08Z
- Updated: 2026-05-08T11:57:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477394

```diff
@@ -0,0 +1,124 @@
+#!/usr/bin/env tsx
+import { spawnSync } from "node:child_process";
+import path from "node:path";
+import { findRepoRoot } from "./lib/find-repo-root.js";
+import { checkTasks, fixTasks } from "./lib/tasks.js";
+
+const VERSION = "0.6.0";
+
+// Full command registry: tasks + top-level aggregate commands
+const COMMANDS: Record<string, { description: string; script?: string; aggregate?: string }> = {
+  verify: { description: "Run the full verify gate (typecheck → tests → all checks)" },
+  "check:fast": { description: "Fast subset: typecheck, tests, automation registry, agents" },
+  "check:content": { description: "Content checks: links, ADR index, commands, docs, product page" },
+  "check:workflow": { description: "Domain checks: specs, roadmaps, traceability, agents" },
+  "self-check": { description: "Quality self-review of the template", script: "scripts/self-check.ts" },
+  doctor: { description: "Diagnose common repository setup issues", script: "scripts/doctor.ts" },
+  "quality:metrics": { description: "Emit deterministic quality KPIs", script: "scripts/quality-metrics.ts" },
+  "roadmap:digest": { description: "Produce a roadmap digest report", script: "scripts/roadmap-digest.ts" },
+  "roadmap:evidence": { description: "Produce roadmap evidence links", script: "scripts/roadmap-evidence.ts" },
+  fix: { description: "Run all deterministic generated-content fixers" },
+  ...Object.fromEntries(
+    fixTasks.map((t) => [t.name, { description: t.label, script: t.script }]),
+  ),
+  ...Object.fromEntries(
+    checkTasks
+      .filter((t) => t.script)
+      .map((t) => [t.name, { description: t.label, script: t.script }]),
+  ),
+};
+
+function printHelp(): void {
+  console.log(`specorator v${VERSION} — Specorator workflow CLI\n`);
+  console.log("Usage:");
+  console.log("  specorator <subcommand> [options]");
+  console.log("  specorator --help\n");
+  console.log("Global flags:");
+  console.log("  --cwd <path>    Treat <path> as the project root (overrides walk-up discovery)\n");
+  console.log("Subcommands:");
+  const maxLen = Math.max(...Object.keys(COMMANDS).map((k) => k.length));
+  for (const [name, meta] of Object.entries(COMMANDS)) {
+    console.log(`  ${name.padEnd(maxLen + 2)}${meta.description}`);
+  }
+  console.log("\nRun `specorator <subcommand> --help` for subcommand-specific options.");
+}
+
+function main(): void {
+  const argv = process.argv.slice(2);
+
+  // Parse --cwd first so it is stripped before --help / subcommand checks
+  let cwd: string | undefined;
+  const filteredArgv: string[] = [];
+  for (let i = 0; i < argv.length; i++) {
+    if (argv[i] === "--cwd" && i + 1 < argv.length) {
+      cwd = argv[++i];
+    } else {
+      filteredArgv.push(argv[i]!);
+    }
+  }
+
+  if (filteredArgv.length === 0 || filteredArgv[0] === "--help" || filteredArgv[0] === "-h") {
+    printHelp();
+    process.exit(0);
+  }
+
+  const subcommand = filteredArgv[0];
+  const rest = filteredArgv.slice(1);
+
+  if (!subcommand || !(subcommand in COMMANDS)) {
+    if (subcommand) {
+      console.error(`specorator: unknown subcommand '${subcommand}'\n`);
+    }
+    printHelp();
+    process.exit(1);
+  }
+
+  // Resolve project root and inject as env var so all child scripts pick it up
+  let repoRoot: string;
+  try {
+    repoRoot = findRepoRoot(cwd);
+  } catch (err) {
+    console.error(err instanceof Error ? err.message : String(err));
+    process.exit(1);
+  }
+
+  const env = { ...process.env, SPECORATOR_ROOT: repoRoot };
+
+  // Aggregate commands delegate to npm run so they reuse the existing orchestration
+  const aggregates: Record<string, string> = {
+    verify: "verify",
+    "check:fast": "check:fast",
+    "check:content": "check:content",
+    "check:workflow": "check:workflow",
+    fix: "fix",
+  };
+
+  if (subcommand in aggregates) {
+    const npmScript = aggregates[subcommand]!;
+    const result = spawnSync("npm", ["run", npmScript, "--", ...rest], {
+      stdio: "inherit",
+      cwd: repoRoot,
+      env,
+      windowsHide: true,
+    });
+    process.exit(result.status ?? 1);
+  }
+
+  // Script-backed commands: spawn tsx directly
+  const meta = COMMANDS[subcommand]!;
+  if (!meta.script) {
+    console.error(`specorator: subcommand '${subcommand}' has no script entry`);
+    process.exit(1);
+  }
+
+  const scriptPath = path.join(repoRoot, meta.script);
+  const result = spawnSync("tsx", [scriptPath, ...rest], {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Resolve tsx from package before spawning script subcommands**

`specorator-bin.mjs` resolves `tsx` from this package so the top-level CLI can run without relying on the caller’s PATH, but `cli.ts` then launches script-backed subcommands with a bare `spawnSync("tsx", ...)`. In environments where `tsx` is not globally installed (e.g., consumers running the published `specorator` binary), those subcommands fail immediately with exit 1 even though `tsx` is installed as a dependency, so commands like `specorator doctor` and `specorator self-check` are unusable.

Useful? React with 👍 / 👎.

### Review Comment 3208477400

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-product-page.ts
- Line: 81
- Commit: 56d4a6712a86609359cc1d9eecaac6f3b77471ef
- Created: 2026-05-08T11:57:08Z
- Updated: 2026-05-08T11:57:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477400

```diff
@@ -1,115 +1,186 @@
+/**
+ * check:product-page — verify the Astro product page contract.
+ *
+ * Implements SPEC-SITE-006 (REQ-SITE-014, REQ-SITE-020, NFR-SITE-006).
+ *
+ * Behaviour:
+ *   1. Sites-absent skip (REQ-SITE-020) — if `sites/` is missing, log and exit 0.
+ *   2. Assert four required artefacts exist:
+ *        - sites/src/pages/index.astro
+ *        - sites/astro.config.ts
+ *        - sites/src/styles/global.css
+ *        - .github/workflows/pages.yml
+ *      Also assert the public-asset existence check delegated by T-SITE-039:
+ *        - sites/public/assets/specorator-mark.svg
+ *   3. Astro layout check — `pages.yml` must contain `path: sites/dist`
+ *      under any `actions/upload-pages-artifact` step, and must NOT contain
+ *      a `path: sites` line that does not continue with `/dist`.
+ *   4. Build-artefact check — when `CHECK_REQUIRE_BUILT=1`, additionally
+ *      assert `sites/dist/index.html` exists and is non-empty.
+ *   5. Snapshot-freshness warning (NFR-SITE-006) — if
+ *      `sites/src/data/issues.json` exists and `generated_at` is older than
+ *      seven days, emit a non-blocking WARNING; do not fail.
+ *   6. Token-bridge sanity — assert `sites/src/styles/global.css` contains
+ *      an `@import` line resolving to
+ *      `.claude/skills/specorator-design/colors_and_type.css`.
+ *
+ * Stable log-line contracts (grep-tested by `tests/scripts/check-product-page.test.ts`):
+ *   - `[check:product-page] sites/ not present, skipping product-page checks` (stdout)
+ *   - `[check:product-page] missing required artefact: <path>`                 (stderr)
+ *   - `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist` (stderr)
+ *   - `[check:product-page] WARNING: snapshot at sites/src/data/issues.json is <n> days old (>7 day threshold)` (stderr)
+ *   - `[check:product-page] global.css does not @import canonical brand tokens` (stderr)
+ *   - `[check:product-page] OK`                                                (stdout)
+ *
+ * Exit 0 on all-pass (with optional warnings); exit 1 on any required-artefact
+ * miss or pages.yml upload-path mismatch.
+ */
 import fs from "node:fs";
 import path from "node:path";
-import { failIfErrors, readText, repoRoot } from "./lib/repo.js";
-
-const errors: string[] = [];
-const siteDir = path.join(repoRoot, "sites");
-const indexPath = path.join(siteDir, "index.html");
-const cssPath = path.join(siteDir, "styles.css");
-const pagesWorkflowPath = path.join(repoRoot, ".github/workflows/pages.yml");
-const prTemplatePath = path.join(repoRoot, ".github/PULL_REQUEST_TEMPLATE.md");
-
-assertFile("sites/index.html", indexPath);
-assertFile("sites/styles.css", cssPath);
-assertFile("sites/README.md", path.join(siteDir, "README.md"));
-assertFile(".github/workflows/pages.yml", pagesWorkflowPath);
-
-const index = fs.existsSync(indexPath) ? readText(indexPath) : "";
-const css = fs.existsSync(cssPath) ? readText(cssPath) : "";
-const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : "";
-const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : "";
-
-requireIndexMarkup(index);
-checkLocalReferences(index);
-checkCss(css);
-checkPagesWorkflow(pagesWorkflow);
-checkPrTemplate(prTemplate);
-
-failIfErrors(errors, "check:product-page");
-
-function assertFile(label: string, filePath: string) {
-  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);
-  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);
+import { repoRoot } from "./lib/repo.js";
+
+const HEADING = "check:product-page";
+const sitesDir = path.join(repoRoot, "sites");
+const REQUIRED_ARTEFACTS = [
+  "sites/src/pages/index.astro",
+  "sites/astro.config.ts",
+  "sites/src/styles/global.css",
+  ".github/workflows/pages.yml",
+  "sites/public/assets/specorator-mark.svg",
+] as const;
+const SNAPSHOT_REL = "sites/src/data/issues.json";
+const STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;
+
+function logOut(line: string): void {
+  process.stdout.write(line + "\n");
 }
 
-function requireIndexMarkup(html: string) {
-  const required: Array<[string, string]> = [
-    ['<main id="main">', "sites/index.html must expose main content as #main"],
-    ['class="skip-link"', "sites/index.html must include a skip link"],
-    ['rel="icon"', "sites/index.html must include a favicon"],
-    ['property="og:title"', "sites/index.html must include Open Graph metadata"],
-    ['name="twitter:card"', "sites/index.html must include Twitter card metadata"],
-    ['class="artifact-chain"', "sites/index.html should include the artifact-chain example block"],
-    ["Quickstart", "sites/index.html should include a quickstart section"],
-  ];
-  for (const [needle, message] of required) {
-    if (!html.includes(needle)) errors.push(message);
-  }
-  const hrefs = getAttributeValues(html, "href");
-  if (hrefs.some((href) => /^https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/generate\/?$/.test(href))) {
-    errors.push("sites/index.html must not link to a GitHub template generator URL");
-  }
-  if (!hrefs.some((href) => /\/docs\/specorator\.md$/.test(href))) {
-    errors.push("primary CTA should point to the workflow documentation");
-  }
-  if (!hrefs.some((href) => /(^|\/)examples\//.test(href))) {
-    errors.push("sites/index.html should link to an example artifact tree");
-  }
+function logErr(line: string): void {
+  process.stderr.write(line + "\n");
 }
 
-function checkLocalReferences(html: string) {
-  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
-  for (const target of getAttributeValues(html, "href").concat(getAttributeValues(html, "src"))) {
-    if (target.startsWith("#")) {
-      const id = target.slice(1);
-      if (!ids.has(id)) errors.push(`sites/index.html references missing anchor #${id}`);
+function checkPagesUploadPath(yamlText: string): "ok" | "wrong-path" {
+  // Two-part contract: pages.yml must contain at least one `path: sites/dist`
+  // line AND must NOT contain any `path: sites...` line whose value is not
+  // exactly `sites/dist`. The earlier presence-only check let a mixed-path
+  // file pass when a legacy `path: sites` line still sat alongside the
+  // correct one — see Codex review on PR #337.
+  const PATH_LINE = /^\s*path:\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))\s*(?:#.*)?$/;
+  let foundExact = false;
+  for (const line of yamlText.split(/\r?\n/)) {
+    const match = line.match(PATH_LINE);
+    if (!match) continue;
+    const value = match[1] ?? match[2] ?? match[3] ?? "";
+    // Ignore `path:` keys whose value is unrelated to the Pages artifact
+    // root (e.g. checkout `path: src/foo`, cache-dependency-path).
+    if (!/^sites($|\/)/.test(value)) continue;
+    if (value === "sites/dist") {
+      foundExact = true;
       continue;
     }
-    if (/^(https?:|mailto:|tel:)/.test(target)) continue;
-    const targetPath = path.resolve(siteDir, target);
-    if (!targetPath.startsWith(siteDir + path.sep)) {
-      errors.push(`sites/index.html local reference escapes sites/: ${target}`);
-      continue;
-    }
-    if (!fs.existsSync(targetPath)) errors.push(`sites/index.html references missing local asset: ${target}`);
+    return "wrong-path";
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Limit pages path check to the artifact upload step**

`checkPagesUploadPath()` treats any YAML `path:` value under `sites/` as an error unless it is exactly `sites/dist`, without checking whether that `path:` belongs to `actions/upload-pages-artifact`. This creates false failures as soon as the workflow adds unrelated steps that legitimately use `path: sites/...` (for example cache or artifact steps), causing `check:product-page` to fail even when Pages upload is correctly configured.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
    "id": 3649003699,
    "node_id": "PR_kwDOSNUxQM7Zf2Cz",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
    "number": 366,
    "state": "closed",
    "locked": false,
    "title": "chore(release): promote main -> demo for v0.6.0",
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
    "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-08T10:38:44Z",
    "updated_at": "2026-05-08T12:20:53Z",
    "closed_at": "2026-05-08T12:20:53Z",
    "merged_at": "2026-05-08T12:20:53Z",
    "merge_commit_sha": "34fba765a95155dcf67def99b69d70e2665ffb2b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
    "head": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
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
      "label": "Luis85:demo",
      "ref": "demo",
      "sha": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/366"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d40c807666d1629d0b7b1e320fa0b5ca94389cb9"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 247,
    "changed_files": 308,
    "additions": 46066,
    "deletions": 9862
  },
  "comments": [],
  "events": [
    {
      "id": 25305110577,
      "node_id": "CE_lADOSNUxQM8AAAABBppSX88AAAAF5E1YMQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25305110577",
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
      "created_at": "2026-05-08T12:20:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "id": 4405744223,
        "node_id": "PR_kwDOSNUxQM7Zf2Cz",
        "number": 366,
        "title": "chore(release): promote main -> demo for v0.6.0",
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
        "created_at": "2026-05-08T10:38:44Z",
        "updated_at": "2026-05-08T12:20:53Z",
        "closed_at": "2026-05-08T12:20:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
          "merged_at": "2026-05-08T12:20:53Z"
        },
        "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25305110554,
      "node_id": "ME_lADOSNUxQM8AAAABBppSX88AAAAF5E1YGg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25305110554",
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
      "commit_id": "34fba765a95155dcf67def99b69d70e2665ffb2b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/34fba765a95155dcf67def99b69d70e2665ffb2b",
      "created_at": "2026-05-08T12:20:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "id": 4405744223,
        "node_id": "PR_kwDOSNUxQM7Zf2Cz",
        "number": 366,
        "title": "chore(release): promote main -> demo for v0.6.0",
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
        "created_at": "2026-05-08T10:38:44Z",
        "updated_at": "2026-05-08T12:20:53Z",
        "closed_at": "2026-05-08T12:20:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
          "merged_at": "2026-05-08T12:20:53Z"
        },
        "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25304827669,
      "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5EkHFQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304827669",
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
      "event": "referenced",
      "commit_id": "d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d40c807666d1629d0b7b1e320fa0b5ca94389cb9",
      "created_at": "2026-05-08T12:12:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "id": 4405744223,
        "node_id": "PR_kwDOSNUxQM7Zf2Cz",
        "number": 366,
        "title": "chore(release): promote main -> demo for v0.6.0",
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
        "created_at": "2026-05-08T10:38:44Z",
        "updated_at": "2026-05-08T12:20:53Z",
        "closed_at": "2026-05-08T12:20:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
          "merged_at": "2026-05-08T12:20:53Z"
        },
        "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25304204223,
      "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5D-Dvw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25304204223",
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
      "event": "referenced",
      "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "created_at": "2026-05-08T11:53:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "id": 4405744223,
        "node_id": "PR_kwDOSNUxQM7Zf2Cz",
        "number": 366,
        "title": "chore(release): promote main -> demo for v0.6.0",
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
        "created_at": "2026-05-08T10:38:44Z",
        "updated_at": "2026-05-08T12:20:53Z",
        "closed_at": "2026-05-08T12:20:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
          "merged_at": "2026-05-08T12:20:53Z"
        },
        "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25302218248,
      "node_id": "REFE_lADOSNUxQM8AAAABBppSX88AAAAF5CE2CA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25302218248",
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
      "event": "referenced",
      "commit_id": "720014488c9c1adb7db60c975dcb69b20d60d928",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/720014488c9c1adb7db60c975dcb69b20d60d928",
      "created_at": "2026-05-08T10:49:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
        "id": 4405744223,
        "node_id": "PR_kwDOSNUxQM7Zf2Cz",
        "number": 366,
        "title": "chore(release): promote main -> demo for v0.6.0",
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
        "created_at": "2026-05-08T10:38:44Z",
        "updated_at": "2026-05-08T12:20:53Z",
        "closed_at": "2026-05-08T12:20:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/366",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/366.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/366.patch",
          "merged_at": "2026-05-08T12:20:53Z"
        },
        "body": "## Summary\n\nStandard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.\n\nMaintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.\n\nOn merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.\n\n## Verification post-deploy\n\n- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/\n- [ ] All four sections render: landing, product tour, feature tracker, info hub\n- [ ] Status pill shows `v0.6.0 · Active`\n- [ ] Brand tokens applied (no FOUC, fonts loaded)\n- [ ] Lighthouse LCP <= 2.5s\n- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/366/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4251607791,
      "node_id": "PRR_kwDOSNUxQM79amLv",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251607791",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251607791"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "submitted_at": "2026-05-08T10:39:09Z",
      "commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c"
    },
    {
      "id": 4251624321,
      "node_id": "PRR_kwDOSNUxQM79aqOB",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `afd5cb7288`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251624321",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4251624321"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "submitted_at": "2026-05-08T10:42:31Z",
      "commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c"
    },
    {
      "id": 4252021340,
      "node_id": "PRR_kwDOSNUxQM79cLJc",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `56d4a6712a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4252021340",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#pullrequestreview-4252021340"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "submitted_at": "2026-05-08T11:57:08Z",
      "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208104156",
      "pull_request_review_id": 4251607791,
      "id": 3208104156,
      "node_id": "PRRC_kwDOSNUxQM6_N8jc",
      "diff_hunk": "@@ -0,0 +1,107 @@\n+/**\n+ * TEST-SITE-024 / TEST-SITE-010 — `sites/src/` contains zero hex literals\n+ * outside CSS comments, and the brand-token bridge in `global.css` references\n+ * `var(--ink)` (proves canonical brand tokens flow through the bridge).\n+ *\n+ * Verifies REQ-SITE-008: brand tokens at\n+ * `.claude/skills/specorator-design/colors_and_type.css` are the single source\n+ * of truth — no Astro file or stylesheet under `sites/src/` may declare a hex\n+ * literal at a value site (only `var(--…)` references are permitted).\n+ *\n+ *   1. Walk `sites/src/` for `.astro`, `.css`, `.ts`, `.tsx` files.\n+ *   2. Strip CSS / JS / Astro frontmatter comments.\n+ *   3. Match `#[0-9a-fA-F]{3,8}\\b` on the remainder; fail when any hit found.\n+ *   4. Independently assert `sites/src/styles/global.css` contains\n+ *      `var(--ink)` (TEST-SITE-010).\n+ *\n+ * Owned by T-SITE-004 (qa scope; written by dev per the Batch B prompt's\n+ * TDD discipline directive). Goes red on a stub `global.css` that contains\n+ * a hex literal; goes green once T-SITE-005 lands the `@theme inline` bridge.\n+ */\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { fileURLToPath } from \"node:url\";\n+import { describe, test } from \"vitest\";\n+import assert from \"node:assert/strict\";\n+\n+const here = path.dirname(fileURLToPath(import.meta.url));\n+const repoRoot = path.resolve(here, \"..\", \"..\");\n+const sitesSrc = path.join(repoRoot, \"sites\", \"src\");\n+const globalCssPath = path.join(sitesSrc, \"styles\", \"global.css\");\n+\n+const HEX_PATTERN = /#[0-9a-fA-F]{3,8}\\b/;\n+\n+const SCAN_EXTENSIONS = new Set([\".astro\", \".css\", \".ts\", \".tsx\"]);\n+\n+function listFiles(dir: string): string[] {\n+  const out: string[] = [];\n+  if (!fs.existsSync(dir)) return out;\n+  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {\n+    const full = path.join(dir, entry.name);\n+    if (entry.isDirectory()) {\n+      out.push(...listFiles(full));\n+    } else if (entry.isFile() && SCAN_EXTENSIONS.has(path.extname(entry.name))) {\n+      out.push(full);\n+    }\n+  }\n+  return out;\n+}\n+\n+/**\n+ * Strip comments where hex literals are tolerated:\n+ *   - CSS / JS block comments `/* … *​/`\n+ *   - JS / TS line comments `// …`\n+ *   - Astro / HTML comments `<!-- … -->`\n+ * Astro frontmatter (between `---` fences) is treated as JS/TS for stripping.\n+ */\n+function stripComments(text: string): string {\n+  let out = text;\n+  // Block comments (CSS, JS, TS).\n+  out = out.replace(/\\/\\*[\\s\\S]*?\\*\\//g, \"\");\n+  // HTML / Astro template comments.\n+  out = out.replace(/<!--[\\s\\S]*?-->/g, \"\");",
      "path": "tests/scripts/sites-no-hex-literals.test.ts",
      "commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
      "original_commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## CodeQL / Incomplete multi-character sanitization\n\nThis string may still contain [<!--](1), which may cause an HTML element injection vulnerability.\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/59)",
      "created_at": "2026-05-08T10:39:09Z",
      "updated_at": "2026-05-08T10:39:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208104156",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208104156"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208104156"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208104156/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 62,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208120422",
      "pull_request_review_id": 4251624321,
      "id": 3208120422,
      "node_id": "PRRC_kwDOSNUxQM6_OAhm",
      "diff_hunk": "@@ -0,0 +1,26 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+\n+/**\n+ * Walk up from `startDir` until a directory containing `package.json` or `.git`\n+ * is found. Returns the absolute path to that directory.\n+ *\n+ * @param {string} [startDir] - Starting directory (defaults to `process.cwd()`).\n+ * @returns {string} Absolute path to the project root.\n+ * @throws {Error} When no sentinel is found before the filesystem root.\n+ */\n+export function findRepoRoot(startDir?: string): string {\n+  let dir = path.resolve(startDir ?? process.cwd());\n+  while (true) {\n+    if (fs.existsSync(path.join(dir, \"package.json\")) || fs.existsSync(path.join(dir, \".git\"))) {\n+      return dir;",
      "path": "scripts/lib/find-repo-root.ts",
      "commit_id": "720014488c9c1adb7db60c975dcb69b20d60d928",
      "original_commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prefer VCS root over nested package roots**\n\n`findRepoRoot()` stops at the first `package.json`, which makes it resolve to `sites/` when a user runs CLI commands from that subdirectory. In this repo that breaks root-level commands (for example, `specorator verify` ends up running `npm run verify` in `sites/`, where that script does not exist) even though the caller is inside the same repository. The root resolver should not treat nested workspace `package.json` files as the project root when a higher-level repository root exists.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T10:42:31Z",
      "updated_at": "2026-05-08T10:42:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208120422",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208120422"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208120422"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208120422/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 15,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 16,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 16,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477394",
      "pull_request_review_id": 4252021340,
      "id": 3208477394,
      "node_id": "PRRC_kwDOSNUxQM6_PXrS",
      "diff_hunk": "@@ -0,0 +1,124 @@\n+#!/usr/bin/env tsx\n+import { spawnSync } from \"node:child_process\";\n+import path from \"node:path\";\n+import { findRepoRoot } from \"./lib/find-repo-root.js\";\n+import { checkTasks, fixTasks } from \"./lib/tasks.js\";\n+\n+const VERSION = \"0.6.0\";\n+\n+// Full command registry: tasks + top-level aggregate commands\n+const COMMANDS: Record<string, { description: string; script?: string; aggregate?: string }> = {\n+  verify: { description: \"Run the full verify gate (typecheck → tests → all checks)\" },\n+  \"check:fast\": { description: \"Fast subset: typecheck, tests, automation registry, agents\" },\n+  \"check:content\": { description: \"Content checks: links, ADR index, commands, docs, product page\" },\n+  \"check:workflow\": { description: \"Domain checks: specs, roadmaps, traceability, agents\" },\n+  \"self-check\": { description: \"Quality self-review of the template\", script: \"scripts/self-check.ts\" },\n+  doctor: { description: \"Diagnose common repository setup issues\", script: \"scripts/doctor.ts\" },\n+  \"quality:metrics\": { description: \"Emit deterministic quality KPIs\", script: \"scripts/quality-metrics.ts\" },\n+  \"roadmap:digest\": { description: \"Produce a roadmap digest report\", script: \"scripts/roadmap-digest.ts\" },\n+  \"roadmap:evidence\": { description: \"Produce roadmap evidence links\", script: \"scripts/roadmap-evidence.ts\" },\n+  fix: { description: \"Run all deterministic generated-content fixers\" },\n+  ...Object.fromEntries(\n+    fixTasks.map((t) => [t.name, { description: t.label, script: t.script }]),\n+  ),\n+  ...Object.fromEntries(\n+    checkTasks\n+      .filter((t) => t.script)\n+      .map((t) => [t.name, { description: t.label, script: t.script }]),\n+  ),\n+};\n+\n+function printHelp(): void {\n+  console.log(`specorator v${VERSION} — Specorator workflow CLI\\n`);\n+  console.log(\"Usage:\");\n+  console.log(\"  specorator <subcommand> [options]\");\n+  console.log(\"  specorator --help\\n\");\n+  console.log(\"Global flags:\");\n+  console.log(\"  --cwd <path>    Treat <path> as the project root (overrides walk-up discovery)\\n\");\n+  console.log(\"Subcommands:\");\n+  const maxLen = Math.max(...Object.keys(COMMANDS).map((k) => k.length));\n+  for (const [name, meta] of Object.entries(COMMANDS)) {\n+    console.log(`  ${name.padEnd(maxLen + 2)}${meta.description}`);\n+  }\n+  console.log(\"\\nRun `specorator <subcommand> --help` for subcommand-specific options.\");\n+}\n+\n+function main(): void {\n+  const argv = process.argv.slice(2);\n+\n+  // Parse --cwd first so it is stripped before --help / subcommand checks\n+  let cwd: string | undefined;\n+  const filteredArgv: string[] = [];\n+  for (let i = 0; i < argv.length; i++) {\n+    if (argv[i] === \"--cwd\" && i + 1 < argv.length) {\n+      cwd = argv[++i];\n+    } else {\n+      filteredArgv.push(argv[i]!);\n+    }\n+  }\n+\n+  if (filteredArgv.length === 0 || filteredArgv[0] === \"--help\" || filteredArgv[0] === \"-h\") {\n+    printHelp();\n+    process.exit(0);\n+  }\n+\n+  const subcommand = filteredArgv[0];\n+  const rest = filteredArgv.slice(1);\n+\n+  if (!subcommand || !(subcommand in COMMANDS)) {\n+    if (subcommand) {\n+      console.error(`specorator: unknown subcommand '${subcommand}'\\n`);\n+    }\n+    printHelp();\n+    process.exit(1);\n+  }\n+\n+  // Resolve project root and inject as env var so all child scripts pick it up\n+  let repoRoot: string;\n+  try {\n+    repoRoot = findRepoRoot(cwd);\n+  } catch (err) {\n+    console.error(err instanceof Error ? err.message : String(err));\n+    process.exit(1);\n+  }\n+\n+  const env = { ...process.env, SPECORATOR_ROOT: repoRoot };\n+\n+  // Aggregate commands delegate to npm run so they reuse the existing orchestration\n+  const aggregates: Record<string, string> = {\n+    verify: \"verify\",\n+    \"check:fast\": \"check:fast\",\n+    \"check:content\": \"check:content\",\n+    \"check:workflow\": \"check:workflow\",\n+    fix: \"fix\",\n+  };\n+\n+  if (subcommand in aggregates) {\n+    const npmScript = aggregates[subcommand]!;\n+    const result = spawnSync(\"npm\", [\"run\", npmScript, \"--\", ...rest], {\n+      stdio: \"inherit\",\n+      cwd: repoRoot,\n+      env,\n+      windowsHide: true,\n+    });\n+    process.exit(result.status ?? 1);\n+  }\n+\n+  // Script-backed commands: spawn tsx directly\n+  const meta = COMMANDS[subcommand]!;\n+  if (!meta.script) {\n+    console.error(`specorator: subcommand '${subcommand}' has no script entry`);\n+    process.exit(1);\n+  }\n+\n+  const scriptPath = path.join(repoRoot, meta.script);\n+  const result = spawnSync(\"tsx\", [scriptPath, ...rest], {",
      "path": "scripts/cli.ts",
      "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "original_commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Resolve tsx from package before spawning script subcommands**\n\n`specorator-bin.mjs` resolves `tsx` from this package so the top-level CLI can run without relying on the caller’s PATH, but `cli.ts` then launches script-backed subcommands with a bare `spawnSync(\"tsx\", ...)`. In environments where `tsx` is not globally installed (e.g., consumers running the published `specorator` binary), those subcommands fail immediately with exit 1 even though `tsx` is installed as a dependency, so commands like `specorator doctor` and `specorator self-check` are unusable.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T11:57:08Z",
      "updated_at": "2026-05-08T11:57:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477394",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477394"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477394"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477394/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 115,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 115,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477400",
      "pull_request_review_id": 4252021340,
      "id": 3208477400,
      "node_id": "PRRC_kwDOSNUxQM6_PXrY",
      "diff_hunk": "@@ -1,115 +1,186 @@\n+/**\n+ * check:product-page — verify the Astro product page contract.\n+ *\n+ * Implements SPEC-SITE-006 (REQ-SITE-014, REQ-SITE-020, NFR-SITE-006).\n+ *\n+ * Behaviour:\n+ *   1. Sites-absent skip (REQ-SITE-020) — if `sites/` is missing, log and exit 0.\n+ *   2. Assert four required artefacts exist:\n+ *        - sites/src/pages/index.astro\n+ *        - sites/astro.config.ts\n+ *        - sites/src/styles/global.css\n+ *        - .github/workflows/pages.yml\n+ *      Also assert the public-asset existence check delegated by T-SITE-039:\n+ *        - sites/public/assets/specorator-mark.svg\n+ *   3. Astro layout check — `pages.yml` must contain `path: sites/dist`\n+ *      under any `actions/upload-pages-artifact` step, and must NOT contain\n+ *      a `path: sites` line that does not continue with `/dist`.\n+ *   4. Build-artefact check — when `CHECK_REQUIRE_BUILT=1`, additionally\n+ *      assert `sites/dist/index.html` exists and is non-empty.\n+ *   5. Snapshot-freshness warning (NFR-SITE-006) — if\n+ *      `sites/src/data/issues.json` exists and `generated_at` is older than\n+ *      seven days, emit a non-blocking WARNING; do not fail.\n+ *   6. Token-bridge sanity — assert `sites/src/styles/global.css` contains\n+ *      an `@import` line resolving to\n+ *      `.claude/skills/specorator-design/colors_and_type.css`.\n+ *\n+ * Stable log-line contracts (grep-tested by `tests/scripts/check-product-page.test.ts`):\n+ *   - `[check:product-page] sites/ not present, skipping product-page checks` (stdout)\n+ *   - `[check:product-page] missing required artefact: <path>`                 (stderr)\n+ *   - `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist` (stderr)\n+ *   - `[check:product-page] WARNING: snapshot at sites/src/data/issues.json is <n> days old (>7 day threshold)` (stderr)\n+ *   - `[check:product-page] global.css does not @import canonical brand tokens` (stderr)\n+ *   - `[check:product-page] OK`                                                (stdout)\n+ *\n+ * Exit 0 on all-pass (with optional warnings); exit 1 on any required-artefact\n+ * miss or pages.yml upload-path mismatch.\n+ */\n import fs from \"node:fs\";\n import path from \"node:path\";\n-import { failIfErrors, readText, repoRoot } from \"./lib/repo.js\";\n-\n-const errors: string[] = [];\n-const siteDir = path.join(repoRoot, \"sites\");\n-const indexPath = path.join(siteDir, \"index.html\");\n-const cssPath = path.join(siteDir, \"styles.css\");\n-const pagesWorkflowPath = path.join(repoRoot, \".github/workflows/pages.yml\");\n-const prTemplatePath = path.join(repoRoot, \".github/PULL_REQUEST_TEMPLATE.md\");\n-\n-assertFile(\"sites/index.html\", indexPath);\n-assertFile(\"sites/styles.css\", cssPath);\n-assertFile(\"sites/README.md\", path.join(siteDir, \"README.md\"));\n-assertFile(\".github/workflows/pages.yml\", pagesWorkflowPath);\n-\n-const index = fs.existsSync(indexPath) ? readText(indexPath) : \"\";\n-const css = fs.existsSync(cssPath) ? readText(cssPath) : \"\";\n-const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : \"\";\n-const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : \"\";\n-\n-requireIndexMarkup(index);\n-checkLocalReferences(index);\n-checkCss(css);\n-checkPagesWorkflow(pagesWorkflow);\n-checkPrTemplate(prTemplate);\n-\n-failIfErrors(errors, \"check:product-page\");\n-\n-function assertFile(label: string, filePath: string) {\n-  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);\n-  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);\n+import { repoRoot } from \"./lib/repo.js\";\n+\n+const HEADING = \"check:product-page\";\n+const sitesDir = path.join(repoRoot, \"sites\");\n+const REQUIRED_ARTEFACTS = [\n+  \"sites/src/pages/index.astro\",\n+  \"sites/astro.config.ts\",\n+  \"sites/src/styles/global.css\",\n+  \".github/workflows/pages.yml\",\n+  \"sites/public/assets/specorator-mark.svg\",\n+] as const;\n+const SNAPSHOT_REL = \"sites/src/data/issues.json\";\n+const STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;\n+\n+function logOut(line: string): void {\n+  process.stdout.write(line + \"\\n\");\n }\n \n-function requireIndexMarkup(html: string) {\n-  const required: Array<[string, string]> = [\n-    ['<main id=\"main\">', \"sites/index.html must expose main content as #main\"],\n-    ['class=\"skip-link\"', \"sites/index.html must include a skip link\"],\n-    ['rel=\"icon\"', \"sites/index.html must include a favicon\"],\n-    ['property=\"og:title\"', \"sites/index.html must include Open Graph metadata\"],\n-    ['name=\"twitter:card\"', \"sites/index.html must include Twitter card metadata\"],\n-    ['class=\"artifact-chain\"', \"sites/index.html should include the artifact-chain example block\"],\n-    [\"Quickstart\", \"sites/index.html should include a quickstart section\"],\n-  ];\n-  for (const [needle, message] of required) {\n-    if (!html.includes(needle)) errors.push(message);\n-  }\n-  const hrefs = getAttributeValues(html, \"href\");\n-  if (hrefs.some((href) => /^https:\\/\\/github\\.com\\/[^/\\s]+\\/[^/\\s]+\\/generate\\/?$/.test(href))) {\n-    errors.push(\"sites/index.html must not link to a GitHub template generator URL\");\n-  }\n-  if (!hrefs.some((href) => /\\/docs\\/specorator\\.md$/.test(href))) {\n-    errors.push(\"primary CTA should point to the workflow documentation\");\n-  }\n-  if (!hrefs.some((href) => /(^|\\/)examples\\//.test(href))) {\n-    errors.push(\"sites/index.html should link to an example artifact tree\");\n-  }\n+function logErr(line: string): void {\n+  process.stderr.write(line + \"\\n\");\n }\n \n-function checkLocalReferences(html: string) {\n-  const ids = new Set([...html.matchAll(/\\sid=\"([^\"]+)\"/g)].map((match) => match[1]));\n-  for (const target of getAttributeValues(html, \"href\").concat(getAttributeValues(html, \"src\"))) {\n-    if (target.startsWith(\"#\")) {\n-      const id = target.slice(1);\n-      if (!ids.has(id)) errors.push(`sites/index.html references missing anchor #${id}`);\n+function checkPagesUploadPath(yamlText: string): \"ok\" | \"wrong-path\" {\n+  // Two-part contract: pages.yml must contain at least one `path: sites/dist`\n+  // line AND must NOT contain any `path: sites...` line whose value is not\n+  // exactly `sites/dist`. The earlier presence-only check let a mixed-path\n+  // file pass when a legacy `path: sites` line still sat alongside the\n+  // correct one — see Codex review on PR #337.\n+  const PATH_LINE = /^\\s*path:\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s#]+))\\s*(?:#.*)?$/;\n+  let foundExact = false;\n+  for (const line of yamlText.split(/\\r?\\n/)) {\n+    const match = line.match(PATH_LINE);\n+    if (!match) continue;\n+    const value = match[1] ?? match[2] ?? match[3] ?? \"\";\n+    // Ignore `path:` keys whose value is unrelated to the Pages artifact\n+    // root (e.g. checkout `path: src/foo`, cache-dependency-path).\n+    if (!/^sites($|\\/)/.test(value)) continue;\n+    if (value === \"sites/dist\") {\n+      foundExact = true;\n       continue;\n     }\n-    if (/^(https?:|mailto:|tel:)/.test(target)) continue;\n-    const targetPath = path.resolve(siteDir, target);\n-    if (!targetPath.startsWith(siteDir + path.sep)) {\n-      errors.push(`sites/index.html local reference escapes sites/: ${target}`);\n-      continue;\n-    }\n-    if (!fs.existsSync(targetPath)) errors.push(`sites/index.html references missing local asset: ${target}`);\n+    return \"wrong-path\";",
      "path": "scripts/check-product-page.ts",
      "commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "original_commit_id": "56d4a6712a86609359cc1d9eecaac6f3b77471ef",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Limit pages path check to the artifact upload step**\n\n`checkPagesUploadPath()` treats any YAML `path:` value under `sites/` as an error unless it is exactly `sites/dist`, without checking whether that `path:` belongs to `actions/upload-pages-artifact`. This creates false failures as soon as the workflow adds unrelated steps that legitimately use `path: sites/...` (for example cache or artifact steps), causing `check:product-page` to fail even when Pages upload is correctly configured.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T11:57:08Z",
      "updated_at": "2026-05-08T11:57:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477400",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477400"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/366#discussion_r3208477400"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/366"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208477400/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 77,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 81,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 147,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
