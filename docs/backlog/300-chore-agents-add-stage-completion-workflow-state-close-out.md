---
number: 300
kind: issue
type: issue
type_locked: false
title: "chore(agents): add stage-completion workflow-state close-out step to dev agent"
aliases:
  - "chore(agents): add stage-completion workflow-state close-out step to dev agent"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/300
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-03T23:15:51Z
updated_at: 2026-05-04T00:15:52Z
closed_at: 2026-05-04T00:15:52Z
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

# chore(agents): add stage-completion workflow-state close-out step to dev agent

Source: https://github.com/Luis85/agentic-workflow/issues/300

## Body

## Context

Retrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).

## Problem (F-001 pattern)

At review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.

This is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.

## Proposed change

Add an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:

> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.

## Acceptance criteria

- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.
- The step distinguishes between "all tasks complete" (→ `complete`) and "human-owned tasks pending" (→ `in-progress`).
- Template PR — no ADR required.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25114490006,
    "node_id": "CE_lADOSNUxQM8AAAABBKqBzc8AAAAF2PC0lg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114490006",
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
    "created_at": "2026-05-04T00:15:52Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
      "id": 4373250509,
      "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
      "number": 300,
      "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
      "created_at": "2026-05-03T23:15:51Z",
      "updated_at": "2026-05-04T00:15:52Z",
      "closed_at": "2026-05-04T00:15:52Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113891417,
    "node_id": "LE_lADOSNUxQM8AAAABBKqBzc8AAAAF2OeSWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113891417",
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
    "created_at": "2026-05-03T23:15:52Z",
    "label": {
      "name": "area:docs",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
      "id": 4373250509,
      "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
      "number": 300,
      "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
      "created_at": "2026-05-03T23:15:51Z",
      "updated_at": "2026-05-04T00:15:52Z",
      "closed_at": "2026-05-04T00:15:52Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113891400,
    "node_id": "LE_lADOSNUxQM8AAAABBKqBzc8AAAAF2OeSSA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113891400",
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
    "created_at": "2026-05-03T23:15:52Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
      "id": 4373250509,
      "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
      "number": 300,
      "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
      "created_at": "2026-05-03T23:15:51Z",
      "updated_at": "2026-05-04T00:15:52Z",
      "closed_at": "2026-05-04T00:15:52Z",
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
      "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
    "id": 4373250509,
    "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
    "number": 300,
    "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
    "created_at": "2026-05-03T23:15:51Z",
    "updated_at": "2026-05-04T00:15:52Z",
    "closed_at": "2026-05-04T00:15:52Z",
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
    "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25114490006,
      "node_id": "CE_lADOSNUxQM8AAAABBKqBzc8AAAAF2PC0lg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114490006",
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
      "created_at": "2026-05-04T00:15:52Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
        "id": 4373250509,
        "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
        "number": 300,
        "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
        "created_at": "2026-05-03T23:15:51Z",
        "updated_at": "2026-05-04T00:15:52Z",
        "closed_at": "2026-05-04T00:15:52Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113891417,
      "node_id": "LE_lADOSNUxQM8AAAABBKqBzc8AAAAF2OeSWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113891417",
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
      "created_at": "2026-05-03T23:15:52Z",
      "label": {
        "name": "area:docs",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
        "id": 4373250509,
        "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
        "number": 300,
        "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
        "created_at": "2026-05-03T23:15:51Z",
        "updated_at": "2026-05-04T00:15:52Z",
        "closed_at": "2026-05-04T00:15:52Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113891400,
      "node_id": "LE_lADOSNUxQM8AAAABBKqBzc8AAAAF2OeSSA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113891400",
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
      "created_at": "2026-05-03T23:15:52Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/300",
        "id": 4373250509,
        "node_id": "I_kwDOSNUxQM8AAAABBKqBzQ",
        "number": 300,
        "title": "chore(agents): add stage-completion workflow-state close-out step to dev agent",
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
        "created_at": "2026-05-03T23:15:51Z",
        "updated_at": "2026-05-04T00:15:52Z",
        "closed_at": "2026-05-04T00:15:52Z",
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
        "body": "## Context\n\nRetrospective action item A-BRANCH-003 from the shape-b-branching-adoption feature (retro: `specs/shape-b-branching-adoption/retrospective.md`).\n\n## Problem (F-001 pattern)\n\nAt review time for the shape-b-branching-adoption feature, `workflow-state.md` still showed `implementation-log.md: pending` even though the dev agent had produced a complete, detailed log. The dev agent's procedure did not include a final step to update the artifact status on stage completion.\n\nThis is a recurring pattern: agents complete their primary artifact but do not close the loop on the workflow-state file. The F-001 status-drift finding has appeared in multiple features.\n\n## Proposed change\n\nAdd an explicit close-out step to `.claude/agents/dev.md` (Stage 7 completion procedure) and/or `templates/implementation-log.md`:\n\n> **Stage 7 close-out:** After the final verify run, update `workflow-state.md` artifact entry for `implementation-log.md` to `in-progress` (if human-owned tasks remain) or `complete` (if all tasks executed). Record the hand-off date and the next agent in `## Hand-off notes`. The stage is not done until this step is complete.\n\n## Acceptance criteria\n\n- `.claude/agents/dev.md` includes an explicit step to update `workflow-state.md` on stage completion.\n- The step distinguishes between \"all tasks complete\" (→ `complete`) and \"human-owned tasks pending\" (→ `in-progress`).\n- Template PR — no ADR required.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/300/timeline",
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
