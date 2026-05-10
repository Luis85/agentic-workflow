---
number: 266
kind: issue
type: issue
type_locked: false
title: Add a project-review workflow for project learnings and improvement PRs
aliases:
  - Add a project-review workflow for project learnings and improvement PRs
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/266
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T14:40:11Z
updated_at: 2026-05-03T16:58:36Z
closed_at: 2026-05-03T16:58:36Z
comments_count: 1
events_count: 1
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
  - kind/issue
  - type/issue
  - status/cancelled
---

# Add a project-review workflow for project learnings and improvement PRs

Source: https://github.com/Luis85/agentic-workflow/issues/266

## Body

## Idea

Add a Project-review workflow that reviews a project as a delivery system: project artifacts, git history, merged PRs, issues, CI signals, retrospectives, and review feedback.

## Desired workflow

The workflow should:

- review the project and its git history;
- capture and summarize learnings;
- make evidence-backed improvement proposals;
- document findings in durable repository artifacts;
- open a corresponding tracking issue; and
- create a first draft PR from its own dedicated worktree.

## First draft proposal

The first draft PR should add the workflow documentation, templates, slash commands, agent boundary, skill entry point, and discoverability updates needed to run the workflow.

## Traceability

Initial owning artifacts: `specs/project-review-workflow/` with `IDEA-PRV-001`, `REQ-PRV-*`, and `T-PRV-*`.

## Verification target

The first PR should pass `npm run verify` locally before handoff.

## Comments

### Comment 4366420753

- Author: Luis85
- Created: 2026-05-03T14:41:20Z
- Updated: 2026-05-03T14:41:20Z
- URL: https://github.com/Luis85/agentic-workflow/issues/266#issuecomment-4366420753

First draft PR opened: https://github.com/Luis85/agentic-workflow/pull/267

Branch: `docs/project-review-workflow`
Commit: `58293134857645757fd19bd06313c0e76e84a1f1`
Local verification: `npm run verify` passed.

## Issue Events

```json
[
  {
    "id": 25109922365,
    "node_id": "CE_lADOSNUxQM8AAAABBJio-c8AAAAF2KsCPQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922365",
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
    "created_at": "2026-05-03T16:58:36Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/266",
      "id": 4372080889,
      "node_id": "I_kwDOSNUxQM8AAAABBJio-Q",
      "number": 266,
      "title": "Add a project-review workflow for project learnings and improvement PRs",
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
      "comments": 1,
      "created_at": "2026-05-03T14:40:11Z",
      "updated_at": "2026-05-03T16:58:36Z",
      "closed_at": "2026-05-03T16:58:36Z",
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
      "body": "## Idea\n\nAdd a Project-review workflow that reviews a project as a delivery system: project artifacts, git history, merged PRs, issues, CI signals, retrospectives, and review feedback.\n\n## Desired workflow\n\nThe workflow should:\n\n- review the project and its git history;\n- capture and summarize learnings;\n- make evidence-backed improvement proposals;\n- document findings in durable repository artifacts;\n- open a corresponding tracking issue; and\n- create a first draft PR from its own dedicated worktree.\n\n## First draft proposal\n\nThe first draft PR should add the workflow documentation, templates, slash commands, agent boundary, skill entry point, and discoverability updates needed to run the workflow.\n\n## Traceability\n\nInitial owning artifacts: `specs/project-review-workflow/` with `IDEA-PRV-001`, `REQ-PRV-*`, and `T-PRV-*`.\n\n## Verification target\n\nThe first PR should pass `npm run verify` locally before handoff.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/timeline",
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      },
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/266",
    "id": 4372080889,
    "node_id": "I_kwDOSNUxQM8AAAABBJio-Q",
    "number": 266,
    "title": "Add a project-review workflow for project learnings and improvement PRs",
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
    "comments": 1,
    "created_at": "2026-05-03T14:40:11Z",
    "updated_at": "2026-05-03T16:58:36Z",
    "closed_at": "2026-05-03T16:58:36Z",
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
    "body": "## Idea\n\nAdd a Project-review workflow that reviews a project as a delivery system: project artifacts, git history, merged PRs, issues, CI signals, retrospectives, and review feedback.\n\n## Desired workflow\n\nThe workflow should:\n\n- review the project and its git history;\n- capture and summarize learnings;\n- make evidence-backed improvement proposals;\n- document findings in durable repository artifacts;\n- open a corresponding tracking issue; and\n- create a first draft PR from its own dedicated worktree.\n\n## First draft proposal\n\nThe first draft PR should add the workflow documentation, templates, slash commands, agent boundary, skill entry point, and discoverability updates needed to run the workflow.\n\n## Traceability\n\nInitial owning artifacts: `specs/project-review-workflow/` with `IDEA-PRV-001`, `REQ-PRV-*`, and `T-PRV-*`.\n\n## Verification target\n\nThe first PR should pass `npm run verify` locally before handoff.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/timeline",
    "performed_via_github_app": {
      "id": 1144995,
      "client_id": "Iv23liVemv8A9if9v0F2",
      "slug": "chatgpt-codex-connector",
      "node_id": "A_kwHOAOQ6Gs4AEXij",
      "owner": {
        "login": "openai",
        "id": 14957082,
        "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
        "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/openai",
        "html_url": "https://github.com/openai",
        "followers_url": "https://api.github.com/users/openai/followers",
        "following_url": "https://api.github.com/users/openai/following{/other_user}",
        "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
        "organizations_url": "https://api.github.com/users/openai/orgs",
        "repos_url": "https://api.github.com/users/openai/repos",
        "events_url": "https://api.github.com/users/openai/events{/privacy}",
        "received_events_url": "https://api.github.com/users/openai/received_events",
        "type": "Organization",
        "user_view_type": "public",
        "site_admin": false
      },
      "name": "ChatGPT Codex Connector",
      "description": "Bring ChatGPT and Codex to your GitHub repositories.",
      "external_url": "https://www.chatgpt.com",
      "html_url": "https://github.com/apps/chatgpt-codex-connector",
      "created_at": "2025-02-14T01:37:05Z",
      "updated_at": "2026-04-20T16:37:15Z",
      "permissions": {
        "actions": "write",
        "checks": "read",
        "contents": "write",
        "emails": "read",
        "issues": "write",
        "metadata": "read",
        "pull_requests": "write",
        "statuses": "read",
        "workflows": "write"
      },
      "events": [
        "check_run",
        "check_suite",
        "commit_comment",
        "issues",
        "issue_comment",
        "pull_request",
        "pull_request_review",
        "pull_request_review_comment",
        "pull_request_review_thread",
        "repository",
        "status",
        "sub_issues"
      ]
    },
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366420753",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/266#issuecomment-4366420753",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266",
      "id": 4366420753,
      "node_id": "IC_kwDOSNUxQM8AAAABBEJLEQ",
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
      "created_at": "2026-05-03T14:41:20Z",
      "updated_at": "2026-05-03T14:41:20Z",
      "body": "First draft PR opened: https://github.com/Luis85/agentic-workflow/pull/267\n\nBranch: `docs/project-review-workflow`\nCommit: `58293134857645757fd19bd06313c0e76e84a1f1`\nLocal verification: `npm run verify` passed.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366420753/reactions",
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
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25109922365,
      "node_id": "CE_lADOSNUxQM8AAAABBJio-c8AAAAF2KsCPQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109922365",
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
      "created_at": "2026-05-03T16:58:36Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/266",
        "id": 4372080889,
        "node_id": "I_kwDOSNUxQM8AAAABBJio-Q",
        "number": 266,
        "title": "Add a project-review workflow for project learnings and improvement PRs",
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
        "comments": 1,
        "created_at": "2026-05-03T14:40:11Z",
        "updated_at": "2026-05-03T16:58:36Z",
        "closed_at": "2026-05-03T16:58:36Z",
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
        "body": "## Idea\n\nAdd a Project-review workflow that reviews a project as a delivery system: project artifacts, git history, merged PRs, issues, CI signals, retrospectives, and review feedback.\n\n## Desired workflow\n\nThe workflow should:\n\n- review the project and its git history;\n- capture and summarize learnings;\n- make evidence-backed improvement proposals;\n- document findings in durable repository artifacts;\n- open a corresponding tracking issue; and\n- create a first draft PR from its own dedicated worktree.\n\n## First draft proposal\n\nThe first draft PR should add the workflow documentation, templates, slash commands, agent boundary, skill entry point, and discoverability updates needed to run the workflow.\n\n## Traceability\n\nInitial owning artifacts: `specs/project-review-workflow/` with `IDEA-PRV-001`, `REQ-PRV-*`, and `T-PRV-*`.\n\n## Verification target\n\nThe first PR should pass `npm run verify` locally before handoff.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/266/timeline",
        "performed_via_github_app": {
          "id": 1144995,
          "client_id": "Iv23liVemv8A9if9v0F2",
          "slug": "chatgpt-codex-connector",
          "node_id": "A_kwHOAOQ6Gs4AEXij",
          "owner": {
            "login": "openai",
            "id": 14957082,
            "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
            "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/openai",
            "html_url": "https://github.com/openai",
            "followers_url": "https://api.github.com/users/openai/followers",
            "following_url": "https://api.github.com/users/openai/following{/other_user}",
            "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
            "organizations_url": "https://api.github.com/users/openai/orgs",
            "repos_url": "https://api.github.com/users/openai/repos",
            "events_url": "https://api.github.com/users/openai/events{/privacy}",
            "received_events_url": "https://api.github.com/users/openai/received_events",
            "type": "Organization",
            "user_view_type": "public",
            "site_admin": false
          },
          "name": "ChatGPT Codex Connector",
          "description": "Bring ChatGPT and Codex to your GitHub repositories.",
          "external_url": "https://www.chatgpt.com",
          "html_url": "https://github.com/apps/chatgpt-codex-connector",
          "created_at": "2025-02-14T01:37:05Z",
          "updated_at": "2026-04-20T16:37:15Z",
          "permissions": {
            "actions": "write",
            "checks": "read",
            "contents": "write",
            "emails": "read",
            "issues": "write",
            "metadata": "read",
            "pull_requests": "write",
            "statuses": "read",
            "workflows": "write"
          },
          "events": [
            "check_run",
            "check_suite",
            "commit_comment",
            "issues",
            "issue_comment",
            "pull_request",
            "pull_request_review",
            "pull_request_review_comment",
            "pull_request_review_thread",
            "repository",
            "status",
            "sub_issues"
          ]
        },
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
