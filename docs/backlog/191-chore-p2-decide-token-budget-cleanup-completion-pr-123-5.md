---
number: 191
kind: issue
type: issue
type_locked: false
title: "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)"
aliases:
  - "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/191
author: Luis85
labels:
  - enhancement
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T11:41:15Z
updated_at: 2026-05-02T14:23:55Z
closed_at: 2026-05-02T14:23:55Z
comments_count: 1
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
  - enhancement
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

# chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)

Source: https://github.com/Luis85/agentic-workflow/issues/191

## Body

**Severity:** P2 — stale work item; PR drifting in queue.

## Status

`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.

## Items

Per the continuation plan:

- [ ] Chunk 3 — examples trim
- [ ] Chunk 4 — README split
- [ ] Chunk 6 — ADR `## Summary` blocks
- [ ] Chunk 7 — templates sweep
- [ ] Chunk 9 — token-budget verify gate
- [ ] PR #123 — land the merge or close with a clear reason

## Decision needed

1. Resume work and land all 5 chunks before v1.0 freeze, OR
2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.

## Acceptance

- [ ] Either decision committed to the continuation plan.
- [ ] PR #123 either merged or closed.
- [ ] If deferred: items added to a v1.x backlog issue.

## Pointers

- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)
- PR #123
- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)

## Comments

### Comment 4364019282

- Author: Luis85
- Created: 2026-05-02T14:23:54Z
- Updated: 2026-05-02T14:23:54Z
- URL: https://github.com/Luis85/agentic-workflow/issues/191#issuecomment-4364019282

Closed by merged PR #220.

Acceptance review:
- Decision committed to `docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`: resume Chunks 3, 4, 6, and 7 before v1.0; keep Chunk 9 last pending budget-cap confirmation.
- PR #123 is merged.
- No v1.x backlog issue needed because the decision was to resume, not defer.

Verification on PR #220: `npm run verify:changed`, `npm run verify`, CI green.

## Issue Events

```json
[
  {
    "id": 25094736974,
    "node_id": "CE_lADOSNUxQM8AAAABBGaR4c8AAAAF18NMTg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094736974",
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
    "created_at": "2026-05-02T14:23:55Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
      "id": 4368798177,
      "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
      "number": 191,
      "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:15Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094319997,
    "node_id": "LE_lADOSNUxQM8AAAABBGaR4c8AAAAF17zvfQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319997",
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
    "created_at": "2026-05-02T13:41:30Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
      "id": 4368798177,
      "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
      "number": 191,
      "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:15Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250397,
    "node_id": "LE_lADOSNUxQM8AAAABBGaR4c8AAAAF16ydXQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250397",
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
    "created_at": "2026-05-02T11:41:17Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
      "id": 4368798177,
      "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
      "number": 191,
      "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T11:41:15Z",
      "updated_at": "2026-05-02T14:23:55Z",
      "closed_at": "2026-05-02T14:23:55Z",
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
      "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
    "id": 4368798177,
    "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
    "number": 191,
    "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-02T11:41:15Z",
    "updated_at": "2026-05-02T14:23:55Z",
    "closed_at": "2026-05-02T14:23:55Z",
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
    "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019282",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/191#issuecomment-4364019282",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
      "id": 4364019282,
      "node_id": "IC_kwDOSNUxQM8AAAABBB2mUg",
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
      "created_at": "2026-05-02T14:23:54Z",
      "updated_at": "2026-05-02T14:23:54Z",
      "body": "Closed by merged PR #220.\n\nAcceptance review:\n- Decision committed to `docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`: resume Chunks 3, 4, 6, and 7 before v1.0; keep Chunk 9 last pending budget-cap confirmation.\n- PR #123 is merged.\n- No v1.x backlog issue needed because the decision was to resume, not defer.\n\nVerification on PR #220: `npm run verify:changed`, `npm run verify`, CI green.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364019282/reactions",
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
      "id": 25094736974,
      "node_id": "CE_lADOSNUxQM8AAAABBGaR4c8AAAAF18NMTg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094736974",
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
      "created_at": "2026-05-02T14:23:55Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
        "id": 4368798177,
        "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
        "number": 191,
        "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:15Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094319997,
      "node_id": "LE_lADOSNUxQM8AAAABBGaR4c8AAAAF17zvfQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094319997",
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
      "created_at": "2026-05-02T13:41:30Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
        "id": 4368798177,
        "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
        "number": 191,
        "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:15Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250397,
      "node_id": "LE_lADOSNUxQM8AAAABBGaR4c8AAAAF16ydXQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250397",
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
      "created_at": "2026-05-02T11:41:17Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/191",
        "id": 4368798177,
        "node_id": "I_kwDOSNUxQM8AAAABBGaR4Q",
        "number": 191,
        "title": "chore(P2): Decide token-budget cleanup completion (PR #123 + 5 chunks)",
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
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T11:41:15Z",
        "updated_at": "2026-05-02T14:23:55Z",
        "closed_at": "2026-05-02T14:23:55Z",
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
        "body": "**Severity:** P2 — stale work item; PR drifting in queue.\n\n## Status\n\n`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md` lists 5 chunks still TODO (3, 4, 6, 7, 9). PR #123 is open with Chunk 10 contents and has been stale through the v0.5 release sprint.\n\n## Items\n\nPer the continuation plan:\n\n- [ ] Chunk 3 — examples trim\n- [ ] Chunk 4 — README split\n- [ ] Chunk 6 — ADR `## Summary` blocks\n- [ ] Chunk 7 — templates sweep\n- [ ] Chunk 9 — token-budget verify gate\n- [ ] PR #123 — land the merge or close with a clear reason\n\n## Decision needed\n\n1. Resume work and land all 5 chunks before v1.0 freeze, OR\n2. Close PR #123, mark chunks 3/4/6/7/9 as deferred to v1.x with rationale.\n\n## Acceptance\n\n- [ ] Either decision committed to the continuation plan.\n- [ ] PR #123 either merged or closed.\n- [ ] If deferred: items added to a v1.x backlog issue.\n\n## Pointers\n\n- [`docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-01-token-budget-cleanup-CONTINUATION.md)\n- PR #123\n- `.claude/skills/token-budget-review/SKILL.md` — already shipped (Chunk 10)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/191/timeline",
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
