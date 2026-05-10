---
number: 302
kind: issue
type: issue
type_locked: false
title: "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
aliases:
  - "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/302
author: Luis85
labels:
  - enhancement
  - P2
  - roadmap:issue-draft-track
milestone: null
assignees: []
created_at: 2026-05-03T23:20:35Z
updated_at: 2026-05-05T21:14:05Z
closed_at: 2026-05-05T21:14:05Z
comments_count: 1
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
  - P2
  - roadmap:issue-draft-track
  - kind/issue
  - type/issue
  - status/cancelled
---

# feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea

Source: https://github.com/Luis85/agentic-workflow/issues/302

## Body

## Problem

Today, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.

The result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.

## Shipped

Implemented by PR #303 and merged into `develop` on 2026-05-05.

The shipped issue-draft track adds:

1. `/issue:draft <n>` conductor skill and slash command.
2. `.claude/agents/issue-draft.md` specialist agent.
3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.
4. `docs/issue-draft-track.md` methodology.
5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.
6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.
7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.

## Artifacts

- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`
- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`
- ADR: `docs/adr/0035-add-issue-draft-track.md`
- Methodology: `docs/issue-draft-track.md`
- PR: #303
- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8

## Verification

PR #303 passed local `npm run verify` before push and GitHub checks before merge.

## Status

Done.

## Comments

### Comment 4383095054

- Author: Luis85
- Created: 2026-05-05T21:14:04Z
- Updated: 2026-05-05T21:14:04Z
- URL: https://github.com/Luis85/agentic-workflow/issues/302#issuecomment-4383095054

Completed by PR #303, merged into develop at e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8. I updated the issue body with the shipped artifacts and verification summary.

## Issue Events

```json
[
  {
    "id": 25194487603,
    "node_id": "CE_lADOSNUxQM8AAAABBKqiYc8AAAAF3bVfMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194487603",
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
    "created_at": "2026-05-05T21:14:05Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
      "id": 4373258849,
      "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
      "number": 302,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T23:20:35Z",
      "updated_at": "2026-05-05T21:14:05Z",
      "closed_at": "2026-05-05T21:14:05Z",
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
      "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25189830347,
    "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF3W5Oyw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189830347",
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
    "created_at": "2026-05-05T18:49:07Z",
    "label": {
      "name": "roadmap:issue-draft-track",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
      "id": 4373258849,
      "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
      "number": 302,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T23:20:35Z",
      "updated_at": "2026-05-05T21:14:05Z",
      "closed_at": "2026-05-05T21:14:05Z",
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
      "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25114283605,
    "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF2O2OVQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283605",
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
    "created_at": "2026-05-03T23:56:47Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
      "id": 4373258849,
      "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
      "number": 302,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T23:20:35Z",
      "updated_at": "2026-05-05T21:14:05Z",
      "closed_at": "2026-05-05T21:14:05Z",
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
      "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113935620,
    "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF2Og_BA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113935620",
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
    "created_at": "2026-05-03T23:20:36Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
      "id": 4373258849,
      "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
      "number": 302,
      "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T23:20:35Z",
      "updated_at": "2026-05-05T21:14:05Z",
      "closed_at": "2026-05-05T21:14:05Z",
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
      "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
    "id": 4373258849,
    "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
    "number": 302,
    "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10872207631,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee",
        "default": false,
        "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-03T23:20:35Z",
    "updated_at": "2026-05-05T21:14:05Z",
    "closed_at": "2026-05-05T21:14:05Z",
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
    "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4383095054",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/302#issuecomment-4383095054",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
      "id": 4383095054,
      "node_id": "IC_kwDOSNUxQM8AAAABBUC5Dg",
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
      "created_at": "2026-05-05T21:14:04Z",
      "updated_at": "2026-05-05T21:14:04Z",
      "body": "Completed by PR #303, merged into develop at e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8. I updated the issue body with the shipped artifacts and verification summary.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4383095054/reactions",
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
      "id": 25194487603,
      "node_id": "CE_lADOSNUxQM8AAAABBKqiYc8AAAAF3bVfMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25194487603",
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
      "created_at": "2026-05-05T21:14:05Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
        "id": 4373258849,
        "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
        "number": 302,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T23:20:35Z",
        "updated_at": "2026-05-05T21:14:05Z",
        "closed_at": "2026-05-05T21:14:05Z",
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
        "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25189830347,
      "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF3W5Oyw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189830347",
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
      "created_at": "2026-05-05T18:49:07Z",
      "label": {
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
        "id": 4373258849,
        "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
        "number": 302,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T23:20:35Z",
        "updated_at": "2026-05-05T21:14:05Z",
        "closed_at": "2026-05-05T21:14:05Z",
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
        "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25114283605,
      "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF2O2OVQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25114283605",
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
      "created_at": "2026-05-03T23:56:47Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
        "id": 4373258849,
        "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
        "number": 302,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T23:20:35Z",
        "updated_at": "2026-05-05T21:14:05Z",
        "closed_at": "2026-05-05T21:14:05Z",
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
        "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113935620,
      "node_id": "LE_lADOSNUxQM8AAAABBKqiYc8AAAAF2Og_BA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113935620",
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
      "created_at": "2026-05-03T23:20:36Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/302",
        "id": 4373258849,
        "node_id": "I_kwDOSNUxQM8AAAABBKqiYQ",
        "number": 302,
        "title": "feat(workflow): add issue-draft track — early draft PR + living PRD from /spec:idea",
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
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T23:20:35Z",
        "updated_at": "2026-05-05T21:14:05Z",
        "closed_at": "2026-05-05T21:14:05Z",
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
        "body": "## Problem\n\nToday, a GitHub issue and its Specorator workflow (`specs/<slug>/`) are decoupled until `/issue:breakdown` runs post-Stage 6. The issue accumulates freeform discussion while specs, requirements, and design artifacts develop in isolation. There is no canonical accumulation point for early ideas, no forcing function toward a PRD-shaped issue, and no feedback loop that surfaces spec progress back to collaborators.\n\nThe result: contributors cannot see where a feature stands; external feedback arrives too late (post-spec, post-tasks); and the issue body remains informal prose rather than a living product requirements document.\n\n## Shipped\n\nImplemented by PR #303 and merged into `develop` on 2026-05-05.\n\nThe shipped issue-draft track adds:\n\n1. `/issue:draft <n>` conductor skill and slash command.\n2. `.claude/agents/issue-draft.md` specialist agent.\n3. `.claude/skills/issue-pr-sync/SKILL.md` shared sync skill.\n4. `docs/issue-draft-track.md` methodology.\n5. `templates/issue-prd-template.md` and `templates/issue-draft-pr-body-template.md`.\n6. Additive stage-conductor sync hooks for Stages 2-6 and `/issue:breakdown`.\n7. Optional workflow-state fields: `draft_pr`, `draft_pr_branch`, and `issue_number`.\n\n## Artifacts\n\n- Design spec: `docs/superpowers/specs/2026-05-04-issue-draft-track-design.md`\n- Implementation plan: `docs/superpowers/plans/2026-05-04-issue-draft-track.md`\n- ADR: `docs/adr/0035-add-issue-draft-track.md`\n- Methodology: `docs/issue-draft-track.md`\n- PR: #303\n- Merge commit: e11209df2a69f0c9bbddeb32f73a9a75e07fe4e8\n\n## Verification\n\nPR #303 passed local `npm run verify` before push and GitHub checks before merge.\n\n## Status\n\nDone.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/302/timeline",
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
