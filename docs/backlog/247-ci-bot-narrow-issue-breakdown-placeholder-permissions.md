---
number: 247
kind: issue
type: issue
type_locked: false
title: "ci(bot): narrow issue-breakdown placeholder permissions"
aliases:
  - "ci(bot): narrow issue-breakdown placeholder permissions"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/247
author: Luis85
labels:
  - enhancement
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:06:03Z
updated_at: 2026-05-03T17:12:08Z
closed_at: 2026-05-03T17:12:08Z
comments_count: 0
events_count: 4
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
  - enhancement
  - area:ci
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

# ci(bot): narrow issue-breakdown placeholder permissions

Source: https://github.com/Luis85/agentic-workflow/issues/247

## Body

Part of #243.

## Problem

`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.

## Scope

Either:

- Disable the label-triggered placeholder entirely until the real runner exists, OR
- Split the workflow into:
  - low-permission placeholder/comment job with only `issues: write`; and
  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.

Add a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.

## Acceptance criteria

- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.

## Suggested branch + commit

- Branch: `ci/issue-breakdown-bot-narrow-perms`
- Commit prefix: `ci(bot):`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25110103595,
    "node_id": "CE_lADOSNUxQM8AAAABBI8is88AAAAF2K3GKw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103595",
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
    "created_at": "2026-05-03T17:12:08Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
      "id": 4371456691,
      "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
      "number": 247,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:03Z",
      "updated_at": "2026-05-03T17:12:08Z",
      "closed_at": "2026-05-03T17:12:08Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105431999,
    "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9vw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431999",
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
    "created_at": "2026-05-03T10:06:04Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
      "id": 4371456691,
      "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
      "number": 247,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:03Z",
      "updated_at": "2026-05-03T17:12:08Z",
      "closed_at": "2026-05-03T17:12:08Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105431978,
    "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9qg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431978",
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
    "created_at": "2026-05-03T10:06:04Z",
    "label": {
      "name": "area:ci",
      "color": "1d76db"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
      "id": 4371456691,
      "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
      "number": 247,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:03Z",
      "updated_at": "2026-05-03T17:12:08Z",
      "closed_at": "2026-05-03T17:12:08Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105431950,
    "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431950",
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
    "created_at": "2026-05-03T10:06:04Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
      "id": 4371456691,
      "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
      "number": 247,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
        },
        {
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:03Z",
      "updated_at": "2026-05-03T17:12:08Z",
      "closed_at": "2026-05-03T17:12:08Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
    "id": 4371456691,
    "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
    "number": 247,
    "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10815538355,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
        "name": "area:ci",
        "color": "1d76db",
        "default": false,
        "description": "CI and automation workflows"
      },
      {
        "id": 10845759248,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
        "name": "P1",
        "color": "b60205",
        "default": false,
        "description": "Critical / blocks current release"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T10:06:03Z",
    "updated_at": "2026-05-03T17:12:08Z",
    "closed_at": "2026-05-03T17:12:08Z",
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
    "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25110103595,
      "node_id": "CE_lADOSNUxQM8AAAABBI8is88AAAAF2K3GKw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103595",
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
      "created_at": "2026-05-03T17:12:08Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
        "id": 4371456691,
        "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
        "number": 247,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:03Z",
        "updated_at": "2026-05-03T17:12:08Z",
        "closed_at": "2026-05-03T17:12:08Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105431999,
      "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9vw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431999",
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
      "created_at": "2026-05-03T10:06:04Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
        "id": 4371456691,
        "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
        "number": 247,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:03Z",
        "updated_at": "2026-05-03T17:12:08Z",
        "closed_at": "2026-05-03T17:12:08Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105431978,
      "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9qg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431978",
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
      "created_at": "2026-05-03T10:06:04Z",
      "label": {
        "name": "area:ci",
        "color": "1d76db"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
        "id": 4371456691,
        "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
        "number": 247,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:03Z",
        "updated_at": "2026-05-03T17:12:08Z",
        "closed_at": "2026-05-03T17:12:08Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105431950,
      "node_id": "LE_lADOSNUxQM8AAAABBI8is88AAAAF2GZ9jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105431950",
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
      "created_at": "2026-05-03T10:06:04Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/247",
        "id": 4371456691,
        "node_id": "I_kwDOSNUxQM8AAAABBI8isw",
        "number": 247,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
          },
          {
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:03Z",
        "updated_at": "2026-05-03T17:12:08Z",
        "closed_at": "2026-05-03T17:12:08Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but its job grants `contents: write`, `issues: write`, and `pull-requests: write` — far broader than the placeholder's actual behavior (it only comments on the issue). Until the model runner is wired, the workflow has more token capability than it needs.\n\n## Scope\n\nEither:\n\n- Disable the label-triggered placeholder entirely until the real runner exists, OR\n- Split the workflow into:\n  - low-permission placeholder/comment job with only `issues: write`; and\n  - future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.\n\nAdd a precondition that refuses to run branch/PR creation paths unless the runner secret/config is present.\n\n## Acceptance criteria\n\n- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.\n\n## Suggested branch + commit\n\n- Branch: `ci/issue-breakdown-bot-narrow-perms`\n- Commit prefix: `ci(bot):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/247/timeline",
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
