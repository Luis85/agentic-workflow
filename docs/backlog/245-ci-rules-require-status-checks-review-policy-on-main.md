---
number: 245
kind: issue
type: issue
type_locked: false
title: "ci(rules): require status checks + review policy on main"
aliases:
  - "ci(rules): require status checks + review policy on main"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/245
author: Luis85
labels:
  - enhancement
  - area:ci
  - P1
milestone: null
assignees: []
created_at: 2026-05-03T10:05:51Z
updated_at: 2026-05-03T18:42:43Z
closed_at: 2026-05-03T18:42:43Z
comments_count: 0
events_count: 5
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

# ci(rules): require status checks + review policy on main

Source: https://github.com/Luis85/agentic-workflow/issues/245

## Body

Part of #243.

## Problem

Active `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.

## Scope

Update the `main` ruleset to require:

- `Verify`
- `pr-title`
- `typos`
- `gitleaks`
- `zizmor`
- `actionlint` (path-scoped to workflow files if supported)

Decide and document:

- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).
- Review-thread resolution before merge.
- Last-push approval requirement.
- Stale-review dismissal on new commits.

Update `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.

## Acceptance criteria

- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.
- A PR cannot merge while `npm run verify` CI is red.

## Suggested branch + commit

- Branch: `ci/main-ruleset-required-checks`
- Commit prefix: `ci(rules):`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25111046164,
    "node_id": "CE_lADOSNUxQM8AAAABBI8hUM8AAAAF2LwoFA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111046164",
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
    "created_at": "2026-05-03T18:42:43Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
      "id": 4371456336,
      "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
      "number": 245,
      "title": "ci(rules): require status checks + review policy on main",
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
      "created_at": "2026-05-03T10:05:51Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:43Z",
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
      "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110958466,
    "node_id": "REFE_lADOSNUxQM8AAAABBI8hUM8AAAAF2LrRgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110958466",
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
    "commit_id": "f5880c44f432b8db786488d3a21c9345ee41f950",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f5880c44f432b8db786488d3a21c9345ee41f950",
    "created_at": "2026-05-03T18:34:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
      "id": 4371456336,
      "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
      "number": 245,
      "title": "ci(rules): require status checks + review policy on main",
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
      "created_at": "2026-05-03T10:05:51Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:43Z",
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
      "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105429983,
    "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ13w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429983",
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
    "created_at": "2026-05-03T10:05:52Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
      "id": 4371456336,
      "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
      "number": 245,
      "title": "ci(rules): require status checks + review policy on main",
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
      "created_at": "2026-05-03T10:05:51Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:43Z",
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
      "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105429965,
    "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ1zQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429965",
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
    "created_at": "2026-05-03T10:05:52Z",
    "label": {
      "name": "area:ci",
      "color": "1d76db"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
      "id": 4371456336,
      "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
      "number": 245,
      "title": "ci(rules): require status checks + review policy on main",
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
      "created_at": "2026-05-03T10:05:51Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:43Z",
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
      "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105429946,
    "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ1ug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429946",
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
    "created_at": "2026-05-03T10:05:52Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
      "id": 4371456336,
      "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
      "number": 245,
      "title": "ci(rules): require status checks + review policy on main",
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
      "created_at": "2026-05-03T10:05:51Z",
      "updated_at": "2026-05-03T18:42:43Z",
      "closed_at": "2026-05-03T18:42:43Z",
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
      "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
    "id": 4371456336,
    "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
    "number": 245,
    "title": "ci(rules): require status checks + review policy on main",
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
    "created_at": "2026-05-03T10:05:51Z",
    "updated_at": "2026-05-03T18:42:43Z",
    "closed_at": "2026-05-03T18:42:43Z",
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
    "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25111046164,
      "node_id": "CE_lADOSNUxQM8AAAABBI8hUM8AAAAF2LwoFA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111046164",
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
      "created_at": "2026-05-03T18:42:43Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
        "id": 4371456336,
        "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
        "number": 245,
        "title": "ci(rules): require status checks + review policy on main",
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
        "created_at": "2026-05-03T10:05:51Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:43Z",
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
        "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110958466,
      "node_id": "REFE_lADOSNUxQM8AAAABBI8hUM8AAAAF2LrRgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110958466",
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
      "commit_id": "f5880c44f432b8db786488d3a21c9345ee41f950",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f5880c44f432b8db786488d3a21c9345ee41f950",
      "created_at": "2026-05-03T18:34:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
        "id": 4371456336,
        "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
        "number": 245,
        "title": "ci(rules): require status checks + review policy on main",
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
        "created_at": "2026-05-03T10:05:51Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:43Z",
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
        "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105429983,
      "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ13w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429983",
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
      "created_at": "2026-05-03T10:05:52Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
        "id": 4371456336,
        "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
        "number": 245,
        "title": "ci(rules): require status checks + review policy on main",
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
        "created_at": "2026-05-03T10:05:51Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:43Z",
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
        "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105429965,
      "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ1zQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429965",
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
      "created_at": "2026-05-03T10:05:52Z",
      "label": {
        "name": "area:ci",
        "color": "1d76db"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
        "id": 4371456336,
        "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
        "number": 245,
        "title": "ci(rules): require status checks + review policy on main",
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
        "created_at": "2026-05-03T10:05:51Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:43Z",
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
        "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105429946,
      "node_id": "LE_lADOSNUxQM8AAAABBI8hUM8AAAAF2GZ1ug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105429946",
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
      "created_at": "2026-05-03T10:05:52Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/245",
        "id": 4371456336,
        "node_id": "I_kwDOSNUxQM8AAAABBI8hUA",
        "number": 245,
        "title": "ci(rules): require status checks + review policy on main",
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
        "created_at": "2026-05-03T10:05:51Z",
        "updated_at": "2026-05-03T18:42:43Z",
        "closed_at": "2026-05-03T18:42:43Z",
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
        "body": "Part of #243.\n\n## Problem\n\nActive `main` ruleset blocks deletion + non-fast-forward push and requires PR — but does **not** require any status check or approving review before merge. Repo docs and PR template imply CI must be green; the ruleset does not enforce it.\n\n## Scope\n\nUpdate the `main` ruleset to require:\n\n- `Verify`\n- `pr-title`\n- `typos`\n- `gitleaks`\n- `zizmor`\n- `actionlint` (path-scoped to workflow files if supported)\n\nDecide and document:\n\n- Approving review count (≥ 1, or explicit ADR justifying 0-review solo merges).\n- Review-thread resolution before merge.\n- Last-push approval requirement.\n- Stale-review dismissal on new commits.\n\nUpdate `docs/branching.md`, `docs/security-ci.md`, and PR template so docs match the ruleset.\n\n## Acceptance criteria\n\n- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.\n- A PR cannot merge while `npm run verify` CI is red.\n\n## Suggested branch + commit\n\n- Branch: `ci/main-ruleset-required-checks`\n- Commit prefix: `ci(rules):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/245/timeline",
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
