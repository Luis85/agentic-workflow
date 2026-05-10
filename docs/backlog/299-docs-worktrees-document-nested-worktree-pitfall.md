---
number: 299
kind: issue
type: issue
type_locked: false
title: "docs(worktrees): document nested-worktree pitfall"
aliases:
  - "docs(worktrees): document nested-worktree pitfall"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/299
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-03T23:15:38Z
updated_at: 2026-05-04T00:24:48Z
closed_at: 2026-05-04T00:24:48Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - P2
  - area:docs
  - kind/issue
  - type/issue
  - status/cancelled
---

# docs(worktrees): document nested-worktree pitfall

Source: https://github.com/Luis85/agentic-workflow/issues/299

## Body

## Context

Retrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem

Running `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.

This is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.

## Proposed change

Add a "Known pitfall: creating a worktree from inside another worktree" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).

Suggested text:

> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.

## Acceptance criteria

- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.
- No ADR required — advisory documentation only.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25114601301,
    "node_id": "CE_lADOSNUxQM8AAAABBKqAM88AAAAF2PJnVQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114601301",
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
    "created_at": "2026-05-04T00:24:49Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
      "id": 4373250099,
      "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
      "number": 299,
      "title": "docs(worktrees): document nested-worktree pitfall",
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
      "labels": [
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:38Z",
      "updated_at": "2026-05-04T00:24:48Z",
      "closed_at": "2026-05-04T00:24:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113889579,
    "node_id": "LE_lADOSNUxQM8AAAABBKqAM88AAAAF2OeLKw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113889579",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:15:40Z",
    "label": {
      "name": "area:docs",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
      "id": 4373250099,
      "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
      "number": 299,
      "title": "docs(worktrees): document nested-worktree pitfall",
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
      "labels": [
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:38Z",
      "updated_at": "2026-05-04T00:24:48Z",
      "closed_at": "2026-05-04T00:24:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113889569,
    "node_id": "LE_lADOSNUxQM8AAAABBKqAM88AAAAF2OeLIQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113889569",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T23:15:40Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
      "id": 4373250099,
      "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
      "number": 299,
      "title": "docs(worktrees): document nested-worktree pitfall",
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
      "labels": [
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10855322727,
          "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
          "name": "area:docs",
          "color": "ededed",
          "default": false,
          "description": null
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T23:15:38Z",
      "updated_at": "2026-05-04T00:24:48Z",
      "closed_at": "2026-05-04T00:24:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
    "id": 4373250099,
    "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
    "number": 299,
    "title": "docs(worktrees): document nested-worktree pitfall",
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
    "labels": [
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10855322727,
        "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
        "name": "area:docs",
        "color": "ededed",
        "default": false,
        "description": null
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T23:15:38Z",
    "updated_at": "2026-05-04T00:24:48Z",
    "closed_at": "2026-05-04T00:24:48Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
    "closed_by": {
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
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25114601301,
      "node_id": "CE_lADOSNUxQM8AAAABBKqAM88AAAAF2PJnVQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114601301",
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
      "created_at": "2026-05-04T00:24:49Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
        "id": 4373250099,
        "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
        "number": 299,
        "title": "docs(worktrees): document nested-worktree pitfall",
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
        "labels": [
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:38Z",
        "updated_at": "2026-05-04T00:24:48Z",
        "closed_at": "2026-05-04T00:24:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113889579,
      "node_id": "LE_lADOSNUxQM8AAAABBKqAM88AAAAF2OeLKw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113889579",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:15:40Z",
      "label": {
        "name": "area:docs",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
        "id": 4373250099,
        "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
        "number": 299,
        "title": "docs(worktrees): document nested-worktree pitfall",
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
        "labels": [
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:38Z",
        "updated_at": "2026-05-04T00:24:48Z",
        "closed_at": "2026-05-04T00:24:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113889569,
      "node_id": "LE_lADOSNUxQM8AAAABBKqAM88AAAAF2OeLIQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113889569",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T23:15:40Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/299",
        "id": 4373250099,
        "node_id": "I_kwDOSNUxQM8AAAABBKqAMw",
        "number": 299,
        "title": "docs(worktrees): document nested-worktree pitfall",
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
        "labels": [
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10855322727,
            "node_id": "LA_kwDOSNUxQM8AAAAChwcUZw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:docs",
            "name": "area:docs",
            "color": "ededed",
            "default": false,
            "description": null
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T23:15:38Z",
        "updated_at": "2026-05-04T00:24:48Z",
        "closed_at": "2026-05-04T00:24:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nRetrospective action item A-BRANCH-002 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem\n\nRunning `git worktree add` while the current working directory is `.worktrees/<slug>/` creates the new worktree under `.worktrees/<slug>/.worktrees/<new-slug>/` instead of the canonical `.worktrees/<new-slug>/` under the repo root. This is standard `git worktree` behaviour — the path argument is resolved relative to `cwd`, not the main tree root.\n\nThis is an undocumented pitfall that can cause confusion when agents or humans create worktrees from inside an existing worktree.\n\n## Proposed change\n\nAdd a \"Known pitfall: creating a worktree from inside another worktree\" entry to `docs/worktrees.md` §Common pitfalls (or create such a section if it doesn't exist).\n\nSuggested text:\n\n> **Creating a worktree from inside another worktree.** Running `git worktree add` while your cwd is `.worktrees/<slug>/` creates the new worktree as `.worktrees/<slug>/.worktrees/<new-slug>/`, not `.worktrees/<new-slug>/` under the repo root. The canonical path for all worktrees is `.worktrees/<slug>/` directly under the repo root. Always run worktree commands from the main repo root.\n\n## Acceptance criteria\n\n- `docs/worktrees.md` documents the nested-worktree pitfall with the canonical path rule.\n- No ADR required — advisory documentation only.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/299/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
