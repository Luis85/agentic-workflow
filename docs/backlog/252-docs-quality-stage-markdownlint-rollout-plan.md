---
number: 252
kind: issue
type: issue
type_locked: false
title: "docs(quality): stage markdownlint rollout plan"
aliases:
  - "docs(quality): stage markdownlint rollout plan"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/252
author: Luis85
labels:
  - documentation
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-03T10:06:47Z
updated_at: 2026-05-03T21:43:33Z
closed_at: 2026-05-03T21:43:33Z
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
  - documentation
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# docs(quality): stage markdownlint rollout plan

Source: https://github.com/Luis85/agentic-workflow/issues/252

## Body

Part of #243.

## Problem

`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.

## Scope

- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.
- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.
- Promote to a blocking gate after the baseline is clean enough.
- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.

## Acceptance criteria

- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.

## Suggested branch + commit

- Branch: `docs/markdownlint-rollout`
- Commit prefix: `docs(quality):`

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25112993276,
    "node_id": "CE_lADOSNUxQM8AAAABBI8oE88AAAAF2Nnd_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993276",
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
    "created_at": "2026-05-03T21:43:33Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
      "id": 4371458067,
      "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
      "number": 252,
      "title": "docs(quality): stage markdownlint rollout plan",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:47Z",
      "updated_at": "2026-05-03T21:43:33Z",
      "closed_at": "2026-05-03T21:43:33Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105438257,
    "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWMQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438257",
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
    "created_at": "2026-05-03T10:06:48Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
      "id": 4371458067,
      "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
      "number": 252,
      "title": "docs(quality): stage markdownlint rollout plan",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:47Z",
      "updated_at": "2026-05-03T21:43:33Z",
      "closed_at": "2026-05-03T21:43:33Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105438232,
    "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWGA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438232",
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
    "created_at": "2026-05-03T10:06:48Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
      "id": 4371458067,
      "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
      "number": 252,
      "title": "docs(quality): stage markdownlint rollout plan",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:47Z",
      "updated_at": "2026-05-03T21:43:33Z",
      "closed_at": "2026-05-03T21:43:33Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25105438214,
    "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438214",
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
    "created_at": "2026-05-03T10:06:48Z",
    "label": {
      "name": "documentation",
      "color": "0075ca"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
      "id": 4371458067,
      "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
      "number": 252,
      "title": "docs(quality): stage markdownlint rollout plan",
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
          "id": 10796282324,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
          "name": "documentation",
          "color": "0075ca",
          "default": true,
          "description": "Improvements or additions to documentation"
        },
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T10:06:47Z",
      "updated_at": "2026-05-03T21:43:33Z",
      "closed_at": "2026-05-03T21:43:33Z",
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
      "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
    "id": 4371458067,
    "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
    "number": 252,
    "title": "docs(quality): stage markdownlint rollout plan",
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
        "id": 10796282324,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
        "name": "documentation",
        "color": "0075ca",
        "default": true,
        "description": "Improvements or additions to documentation"
      },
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
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T10:06:47Z",
    "updated_at": "2026-05-03T21:43:33Z",
    "closed_at": "2026-05-03T21:43:33Z",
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
    "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25112993276,
      "node_id": "CE_lADOSNUxQM8AAAABBI8oE88AAAAF2Nnd_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112993276",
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
      "created_at": "2026-05-03T21:43:33Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
        "id": 4371458067,
        "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
        "number": 252,
        "title": "docs(quality): stage markdownlint rollout plan",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:47Z",
        "updated_at": "2026-05-03T21:43:33Z",
        "closed_at": "2026-05-03T21:43:33Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105438257,
      "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWMQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438257",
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
      "created_at": "2026-05-03T10:06:48Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
        "id": 4371458067,
        "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
        "number": 252,
        "title": "docs(quality): stage markdownlint rollout plan",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:47Z",
        "updated_at": "2026-05-03T21:43:33Z",
        "closed_at": "2026-05-03T21:43:33Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105438232,
      "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWGA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438232",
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
      "created_at": "2026-05-03T10:06:48Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
        "id": 4371458067,
        "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
        "number": 252,
        "title": "docs(quality): stage markdownlint rollout plan",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:47Z",
        "updated_at": "2026-05-03T21:43:33Z",
        "closed_at": "2026-05-03T21:43:33Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25105438214,
      "node_id": "LE_lADOSNUxQM8AAAABBI8oE88AAAAF2GaWBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25105438214",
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
      "created_at": "2026-05-03T10:06:48Z",
      "label": {
        "name": "documentation",
        "color": "0075ca"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/252",
        "id": 4371458067,
        "node_id": "I_kwDOSNUxQM8AAAABBI8oEw",
        "number": 252,
        "title": "docs(quality): stage markdownlint rollout plan",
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
            "id": 10796282324,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix1A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/documentation",
            "name": "documentation",
            "color": "0075ca",
            "default": true,
            "description": "Improvements or additions to documentation"
          },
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T10:06:47Z",
        "updated_at": "2026-05-03T21:43:33Z",
        "closed_at": "2026-05-03T21:43:33Z",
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
        "body": "Part of #243.\n\n## Problem\n\n`docs/ci-automation.md` records why `markdownlint-cli2` was deferred: ~2000 findings on first trial. Now a tractable cleanup epic, but flipping the gate on all at once is still wrong.\n\n## Scope\n\n- Add a non-blocking markdownlint report workflow first, OR run it only against changed files.\n- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, table spacing.\n- Promote to a blocking gate after the baseline is clean enough.\n- File rule-by-rule rollout plan in `docs/quality-framework.md` or a new `docs/markdownlint-rollout.md`.\n\n## Acceptance criteria\n\n- Repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.\n\n## Suggested branch + commit\n\n- Branch: `docs/markdownlint-rollout`\n- Commit prefix: `docs(quality):`",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/252/timeline",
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
