---
number: 310
kind: issue
type: issue
type_locked: false
title: Adopt roadmap label standard for ecosystem hub visibility
aliases:
  - Adopt roadmap label standard for ecosystem hub visibility
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/310
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-05T18:31:53Z
updated_at: 2026-05-05T18:34:25Z
closed_at: 2026-05-05T18:34:25Z
comments_count: 1
events_count: 2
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
  - kind/issue
  - type/issue
  - status/cancelled
---

# Adopt roadmap label standard for ecosystem hub visibility

Source: https://github.com/Luis85/agentic-workflow/issues/310

## Body

## Context

The specorator-ecosystem hub now builds its roadmap dynamically from GitHub
issues and PRs across all four ecosystem projects. This is the one-time setup
this repo needs to participate.

At build time the hub queries:

    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all
    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all

Status is derived automatically:

| GitHub state | Is PR? | Hub shows    |
|--------------|--------|--------------|
| open         | no     | Planned      |
| open         | yes    | In Progress  |
| closed       | —      | Done         |

## Step 1 — Create the labels

    gh label create "roadmap:v3" --repo Luis85/agentic-workflow --color "22d3ee" --description "V3 Runtime Observability milestone"
    gh label create "roadmap:v4" --repo Luis85/agentic-workflow --color "a78bfa" --description "V4 Knowledge Graph milestone"

## Step 2 — Apply labels to existing issues and PRs

V3 scope for this repo: MCP server package exposing workflow.init,
workflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,
workflow.summary; `workflow init <project>` CLI command; explicit
standalone/no-Obsidian positioning in README.

V4 scope for this repo: event hook system (onStageTransition), structured JSON
log output for stage durations and gate pass/fail rates (feeds trajectory
learning), async quality gate triggers on stage transitions.

Review every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that
belong to those milestones.

## Step 3 — Ongoing

Add the label when opening future issues or PRs. Closing/merging updates
status automatically — nothing else needed.

## Acceptance criteria

- [ ] `roadmap:v3` label exists
- [ ] `roadmap:v4` label exists
- [ ] All V3-scope issues/PRs carry `roadmap:v3`
- [ ] All V4-scope issues/PRs carry `roadmap:v4`

Reference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*

## Comments

### Comment 4381977193

- Author: Luis85
- Created: 2026-05-05T18:34:25Z
- Updated: 2026-05-05T18:34:25Z
- URL: https://github.com/Luis85/agentic-workflow/issues/310#issuecomment-4381977193

Executed: `roadmap:v3` and `roadmap:v4` labels created. Triage of 14 open issues + 9 open PRs found no items matching V3 or V4 scope (open work is v0.5–v0.9 productization, Claude Code hook packs, and test tooling — distinct from the V3 MCP server / `workflow init` CLI and V4 onStageTransition / stage-duration log work). Acceptance criteria satisfied vacuously. Future issues/PRs in V3 or V4 scope should carry the labels at open time.

## Issue Events

```json
[
  {
    "id": 25189386735,
    "node_id": "CE_lADOSNUxQM8AAAABBXFAfs8AAAAF3WeJ7w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189386735",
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
    "created_at": "2026-05-05T18:34:26Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/310",
      "id": 4386275454,
      "node_id": "I_kwDOSNUxQM8AAAABBXFAfg",
      "number": 310,
      "title": "Adopt roadmap label standard for ecosystem hub visibility",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-05T18:31:53Z",
      "updated_at": "2026-05-05T18:34:25Z",
      "closed_at": "2026-05-05T18:34:25Z",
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
      "body": "## Context\n\nThe specorator-ecosystem hub now builds its roadmap dynamically from GitHub\nissues and PRs across all four ecosystem projects. This is the one-time setup\nthis repo needs to participate.\n\nAt build time the hub queries:\n\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all\n\nStatus is derived automatically:\n\n| GitHub state | Is PR? | Hub shows    |\n|--------------|--------|--------------|\n| open         | no     | Planned      |\n| open         | yes    | In Progress  |\n| closed       | —      | Done         |\n\n## Step 1 — Create the labels\n\n    gh label create \"roadmap:v3\" --repo Luis85/agentic-workflow --color \"22d3ee\" --description \"V3 Runtime Observability milestone\"\n    gh label create \"roadmap:v4\" --repo Luis85/agentic-workflow --color \"a78bfa\" --description \"V4 Knowledge Graph milestone\"\n\n## Step 2 — Apply labels to existing issues and PRs\n\nV3 scope for this repo: MCP server package exposing workflow.init,\nworkflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,\nworkflow.summary; `workflow init <project>` CLI command; explicit\nstandalone/no-Obsidian positioning in README.\n\nV4 scope for this repo: event hook system (onStageTransition), structured JSON\nlog output for stage durations and gate pass/fail rates (feeds trajectory\nlearning), async quality gate triggers on stage transitions.\n\nReview every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that\nbelong to those milestones.\n\n## Step 3 — Ongoing\n\nAdd the label when opening future issues or PRs. Closing/merging updates\nstatus automatically — nothing else needed.\n\n## Acceptance criteria\n\n- [ ] `roadmap:v3` label exists\n- [ ] `roadmap:v4` label exists\n- [ ] All V3-scope issues/PRs carry `roadmap:v3`\n- [ ] All V4-scope issues/PRs carry `roadmap:v4`\n\nReference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189307698,
    "node_id": "LE_lADOSNUxQM8AAAABBXFAfs8AAAAF3WZVMg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189307698",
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
    "created_at": "2026-05-05T18:31:54Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/310",
      "id": 4386275454,
      "node_id": "I_kwDOSNUxQM8AAAABBXFAfg",
      "number": 310,
      "title": "Adopt roadmap label standard for ecosystem hub visibility",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-05T18:31:53Z",
      "updated_at": "2026-05-05T18:34:25Z",
      "closed_at": "2026-05-05T18:34:25Z",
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
      "body": "## Context\n\nThe specorator-ecosystem hub now builds its roadmap dynamically from GitHub\nissues and PRs across all four ecosystem projects. This is the one-time setup\nthis repo needs to participate.\n\nAt build time the hub queries:\n\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all\n\nStatus is derived automatically:\n\n| GitHub state | Is PR? | Hub shows    |\n|--------------|--------|--------------|\n| open         | no     | Planned      |\n| open         | yes    | In Progress  |\n| closed       | —      | Done         |\n\n## Step 1 — Create the labels\n\n    gh label create \"roadmap:v3\" --repo Luis85/agentic-workflow --color \"22d3ee\" --description \"V3 Runtime Observability milestone\"\n    gh label create \"roadmap:v4\" --repo Luis85/agentic-workflow --color \"a78bfa\" --description \"V4 Knowledge Graph milestone\"\n\n## Step 2 — Apply labels to existing issues and PRs\n\nV3 scope for this repo: MCP server package exposing workflow.init,\nworkflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,\nworkflow.summary; `workflow init <project>` CLI command; explicit\nstandalone/no-Obsidian positioning in README.\n\nV4 scope for this repo: event hook system (onStageTransition), structured JSON\nlog output for stage durations and gate pass/fail rates (feeds trajectory\nlearning), async quality gate triggers on stage transitions.\n\nReview every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that\nbelong to those milestones.\n\n## Step 3 — Ongoing\n\nAdd the label when opening future issues or PRs. Closing/merging updates\nstatus automatically — nothing else needed.\n\n## Acceptance criteria\n\n- [ ] `roadmap:v3` label exists\n- [ ] `roadmap:v4` label exists\n- [ ] All V3-scope issues/PRs carry `roadmap:v3`\n- [ ] All V4-scope issues/PRs carry `roadmap:v4`\n\nReference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/310",
    "id": 4386275454,
    "node_id": "I_kwDOSNUxQM8AAAABBXFAfg",
    "number": 310,
    "title": "Adopt roadmap label standard for ecosystem hub visibility",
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
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-05T18:31:53Z",
    "updated_at": "2026-05-05T18:34:25Z",
    "closed_at": "2026-05-05T18:34:25Z",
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
    "body": "## Context\n\nThe specorator-ecosystem hub now builds its roadmap dynamically from GitHub\nissues and PRs across all four ecosystem projects. This is the one-time setup\nthis repo needs to participate.\n\nAt build time the hub queries:\n\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all\n\nStatus is derived automatically:\n\n| GitHub state | Is PR? | Hub shows    |\n|--------------|--------|--------------|\n| open         | no     | Planned      |\n| open         | yes    | In Progress  |\n| closed       | —      | Done         |\n\n## Step 1 — Create the labels\n\n    gh label create \"roadmap:v3\" --repo Luis85/agentic-workflow --color \"22d3ee\" --description \"V3 Runtime Observability milestone\"\n    gh label create \"roadmap:v4\" --repo Luis85/agentic-workflow --color \"a78bfa\" --description \"V4 Knowledge Graph milestone\"\n\n## Step 2 — Apply labels to existing issues and PRs\n\nV3 scope for this repo: MCP server package exposing workflow.init,\nworkflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,\nworkflow.summary; `workflow init <project>` CLI command; explicit\nstandalone/no-Obsidian positioning in README.\n\nV4 scope for this repo: event hook system (onStageTransition), structured JSON\nlog output for stage durations and gate pass/fail rates (feeds trajectory\nlearning), async quality gate triggers on stage transitions.\n\nReview every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that\nbelong to those milestones.\n\n## Step 3 — Ongoing\n\nAdd the label when opening future issues or PRs. Closing/merging updates\nstatus automatically — nothing else needed.\n\n## Acceptance criteria\n\n- [ ] `roadmap:v3` label exists\n- [ ] `roadmap:v4` label exists\n- [ ] All V3-scope issues/PRs carry `roadmap:v3`\n- [ ] All V4-scope issues/PRs carry `roadmap:v4`\n\nReference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4381977193",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/310#issuecomment-4381977193",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
      "id": 4381977193,
      "node_id": "IC_kwDOSNUxQM8AAAABBS-qaQ",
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
      "created_at": "2026-05-05T18:34:25Z",
      "updated_at": "2026-05-05T18:34:25Z",
      "body": "Executed: `roadmap:v3` and `roadmap:v4` labels created. Triage of 14 open issues + 9 open PRs found no items matching V3 or V4 scope (open work is v0.5–v0.9 productization, Claude Code hook packs, and test tooling — distinct from the V3 MCP server / `workflow init` CLI and V4 onStageTransition / stage-duration log work). Acceptance criteria satisfied vacuously. Future issues/PRs in V3 or V4 scope should carry the labels at open time.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4381977193/reactions",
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
      "id": 25189386735,
      "node_id": "CE_lADOSNUxQM8AAAABBXFAfs8AAAAF3WeJ7w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189386735",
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
      "created_at": "2026-05-05T18:34:26Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/310",
        "id": 4386275454,
        "node_id": "I_kwDOSNUxQM8AAAABBXFAfg",
        "number": 310,
        "title": "Adopt roadmap label standard for ecosystem hub visibility",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-05T18:31:53Z",
        "updated_at": "2026-05-05T18:34:25Z",
        "closed_at": "2026-05-05T18:34:25Z",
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
        "body": "## Context\n\nThe specorator-ecosystem hub now builds its roadmap dynamically from GitHub\nissues and PRs across all four ecosystem projects. This is the one-time setup\nthis repo needs to participate.\n\nAt build time the hub queries:\n\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all\n\nStatus is derived automatically:\n\n| GitHub state | Is PR? | Hub shows    |\n|--------------|--------|--------------|\n| open         | no     | Planned      |\n| open         | yes    | In Progress  |\n| closed       | —      | Done         |\n\n## Step 1 — Create the labels\n\n    gh label create \"roadmap:v3\" --repo Luis85/agentic-workflow --color \"22d3ee\" --description \"V3 Runtime Observability milestone\"\n    gh label create \"roadmap:v4\" --repo Luis85/agentic-workflow --color \"a78bfa\" --description \"V4 Knowledge Graph milestone\"\n\n## Step 2 — Apply labels to existing issues and PRs\n\nV3 scope for this repo: MCP server package exposing workflow.init,\nworkflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,\nworkflow.summary; `workflow init <project>` CLI command; explicit\nstandalone/no-Obsidian positioning in README.\n\nV4 scope for this repo: event hook system (onStageTransition), structured JSON\nlog output for stage durations and gate pass/fail rates (feeds trajectory\nlearning), async quality gate triggers on stage transitions.\n\nReview every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that\nbelong to those milestones.\n\n## Step 3 — Ongoing\n\nAdd the label when opening future issues or PRs. Closing/merging updates\nstatus automatically — nothing else needed.\n\n## Acceptance criteria\n\n- [ ] `roadmap:v3` label exists\n- [ ] `roadmap:v4` label exists\n- [ ] All V3-scope issues/PRs carry `roadmap:v3`\n- [ ] All V4-scope issues/PRs carry `roadmap:v4`\n\nReference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189307698,
      "node_id": "LE_lADOSNUxQM8AAAABBXFAfs8AAAAF3WZVMg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189307698",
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
      "created_at": "2026-05-05T18:31:54Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/310",
        "id": 4386275454,
        "node_id": "I_kwDOSNUxQM8AAAABBXFAfg",
        "number": 310,
        "title": "Adopt roadmap label standard for ecosystem hub visibility",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-05T18:31:53Z",
        "updated_at": "2026-05-05T18:34:25Z",
        "closed_at": "2026-05-05T18:34:25Z",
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
        "body": "## Context\n\nThe specorator-ecosystem hub now builds its roadmap dynamically from GitHub\nissues and PRs across all four ecosystem projects. This is the one-time setup\nthis repo needs to participate.\n\nAt build time the hub queries:\n\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v3&state=all\n    GET /repos/Luis85/agentic-workflow/issues?labels=roadmap:v4&state=all\n\nStatus is derived automatically:\n\n| GitHub state | Is PR? | Hub shows    |\n|--------------|--------|--------------|\n| open         | no     | Planned      |\n| open         | yes    | In Progress  |\n| closed       | —      | Done         |\n\n## Step 1 — Create the labels\n\n    gh label create \"roadmap:v3\" --repo Luis85/agentic-workflow --color \"22d3ee\" --description \"V3 Runtime Observability milestone\"\n    gh label create \"roadmap:v4\" --repo Luis85/agentic-workflow --color \"a78bfa\" --description \"V4 Knowledge Graph milestone\"\n\n## Step 2 — Apply labels to existing issues and PRs\n\nV3 scope for this repo: MCP server package exposing workflow.init,\nworkflow.status, workflow.advance, workflow.gate.check, workflow.stage.context,\nworkflow.summary; `workflow init <project>` CLI command; explicit\nstandalone/no-Obsidian positioning in README.\n\nV4 scope for this repo: event hook system (onStageTransition), structured JSON\nlog output for stage durations and gate pass/fail rates (feeds trajectory\nlearning), async quality gate triggers on stage transitions.\n\nReview every open issue and PR; add `roadmap:v3` or `roadmap:v4` to any that\nbelong to those milestones.\n\n## Step 3 — Ongoing\n\nAdd the label when opening future issues or PRs. Closing/merging updates\nstatus automatically — nothing else needed.\n\n## Acceptance criteria\n\n- [ ] `roadmap:v3` label exists\n- [ ] `roadmap:v4` label exists\n- [ ] All V3-scope issues/PRs carry `roadmap:v3`\n- [ ] All V4-scope issues/PRs carry `roadmap:v4`\n\nReference: luis85/specorator-ecosystem PR #36 · CLAUDE.md → *Cross-ecosystem roadmap label standard*\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/310/timeline",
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
