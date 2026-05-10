---
number: 246
kind: issue
type: issue
type_locked: false
title: "ci(security): enable Dependabot alerts + dependency-review workflow"
aliases:
  - "ci(security): enable Dependabot alerts + dependency-review workflow"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/246
author: Luis85
labels:
  - enhancement
  - dependencies
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:05:55Z
updated_at: 2026-05-03T18:04:17Z
closed_at: 2026-05-03T18:04:17Z
comments_count: 1
events_count: 6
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
  - dependencies
  - area:ci
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

# ci(security): enable Dependabot alerts + dependency-review workflow

Source: https://github.com/Luis85/agentic-workflow/issues/246

## Body

Part of #243.

## Problem

`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.

## Scope

- Enable Dependabot alerts in repository security settings.
- Decide whether to enable Dependabot security updates (notification volume tradeoff).
- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.
- Policy: fail on high/critical first; license rules deferred.
- Document policy in `docs/security-ci.md`.

## Acceptance criteria

- GitHub API no longer reports Dependabot alerts disabled.
- A PR introducing a known vulnerable npm dependency fails dependency review.

## Suggested branch + commit

- Branch: `ci/dependency-review`
- Commit prefix: `ci(security):`

## Comments

### Comment 4366814872

- Author: Luis85
- Created: 2026-05-03T18:04:17Z
- Updated: 2026-05-03T18:04:17Z
- URL: https://github.com/Luis85/agentic-workflow/issues/246#issuecomment-4366814872

Implemented on main. Evidence: .github/workflows/dependency-review.yml is present and fails high/critical vulnerable dependency diffs; docs/security-ci.md documents the dependency-review policy; docs/ci-automation.md documents Dependabot alerts vs dependency review. GitHub API check for /vulnerability-alerts returns 204 No Content, confirming Dependabot alerts are enabled.

## Issue Events

```json
[
  {
    "id": 25110653598,
    "node_id": "CE_lADOSNUxQM8AAAABBI8h088AAAAF2LYqng",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110653598",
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
    "created_at": "2026-05-03T18:04:17Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110236441,
    "node_id": "REFE_lADOSNUxQM8AAAABBI8h088AAAAF2K_NGQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110236441",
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
    "commit_id": "65552122faccf57f6420bd7399fa6057814963fa",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/65552122faccf57f6420bd7399fa6057814963fa",
    "created_at": "2026-05-03T17:24:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105430724,
    "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4xA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430724",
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
    "created_at": "2026-05-03T10:05:57Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105430706,
    "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4sg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430706",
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
    "created_at": "2026-05-03T10:05:57Z",
    "label": {
      "name": "area:ci",
      "color": "1d76db"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105430693,
    "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4pQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430693",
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
    "created_at": "2026-05-03T10:05:57Z",
    "label": {
      "name": "dependencies",
      "color": "0366d6"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105430670,
    "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4jg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430670",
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
    "created_at": "2026-05-03T10:05:56Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
      "id": 4371456467,
      "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
      "number": 246,
      "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
          "id": 10815538354,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
          "name": "dependencies",
          "color": "0366d6",
          "default": false,
          "description": "Dependency updates"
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
      "comments": 1,
      "created_at": "2026-05-03T10:05:55Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "closed_at": "2026-05-03T18:04:17Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
    "id": 4371456467,
    "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
    "number": 246,
    "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
        "id": 10815538354,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
        "name": "dependencies",
        "color": "0366d6",
        "default": false,
        "description": "Dependency updates"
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
    "comments": 1,
    "created_at": "2026-05-03T10:05:55Z",
    "updated_at": "2026-05-03T18:04:17Z",
    "closed_at": "2026-05-03T18:04:17Z",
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
    "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366814872",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/246#issuecomment-4366814872",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
      "id": 4366814872,
      "node_id": "IC_kwDOSNUxQM8AAAABBEhOmA",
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
      "created_at": "2026-05-03T18:04:17Z",
      "updated_at": "2026-05-03T18:04:17Z",
      "body": "Implemented on main. Evidence: .github/workflows/dependency-review.yml is present and fails high/critical vulnerable dependency diffs; docs/security-ci.md documents the dependency-review policy; docs/ci-automation.md documents Dependabot alerts vs dependency review. GitHub API check for /vulnerability-alerts returns 204 No Content, confirming Dependabot alerts are enabled.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366814872/reactions",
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
      "performed_via_github_app": null
    }
  ],
  "events": [
    {
      "id": 25110653598,
      "node_id": "CE_lADOSNUxQM8AAAABBI8h088AAAAF2LYqng",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110653598",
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
      "created_at": "2026-05-03T18:04:17Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110236441,
      "node_id": "REFE_lADOSNUxQM8AAAABBI8h088AAAAF2K_NGQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110236441",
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
      "commit_id": "65552122faccf57f6420bd7399fa6057814963fa",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/65552122faccf57f6420bd7399fa6057814963fa",
      "created_at": "2026-05-03T17:24:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105430724,
      "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4xA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430724",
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
      "created_at": "2026-05-03T10:05:57Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105430706,
      "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4sg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430706",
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
      "created_at": "2026-05-03T10:05:57Z",
      "label": {
        "name": "area:ci",
        "color": "1d76db"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105430693,
      "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4pQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430693",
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
      "created_at": "2026-05-03T10:05:57Z",
      "label": {
        "name": "dependencies",
        "color": "0366d6"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105430670,
      "node_id": "LE_lADOSNUxQM8AAAABBI8h088AAAAF2GZ4jg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105430670",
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
      "created_at": "2026-05-03T10:05:56Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/246",
        "id": 4371456467,
        "node_id": "I_kwDOSNUxQM8AAAABBI8h0w",
        "number": 246,
        "title": "ci(security): enable Dependabot alerts + dependency-review workflow",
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
            "id": 10815538354,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/dependencies",
            "name": "dependencies",
            "color": "0366d6",
            "default": false,
            "description": "Dependency updates"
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
        "comments": 1,
        "created_at": "2026-05-03T10:05:55Z",
        "updated_at": "2026-05-03T18:04:17Z",
        "closed_at": "2026-05-03T18:04:17Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`.github/dependabot.yml` runs version updates, but Dependabot alerts are **disabled** at the repo level. `npm audit` is local-only — gives no PR-diff signal before lockfile changes land.\n\n## Scope\n\n- Enable Dependabot alerts in repository security settings.\n- Decide whether to enable Dependabot security updates (notification volume tradeoff).\n- Add `.github/workflows/dependency-review.yml` triggered on `pull_request` for `package.json`, `package-lock.json`, and workflow dependency changes.\n- Policy: fail on high/critical first; license rules deferred.\n- Document policy in `docs/security-ci.md`.\n\n## Acceptance criteria\n\n- GitHub API no longer reports Dependabot alerts disabled.\n- A PR introducing a known vulnerable npm dependency fails dependency review.\n\n## Suggested branch + commit\n\n- Branch: `ci/dependency-review`\n- Commit prefix: `ci(security):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/246/timeline",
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
