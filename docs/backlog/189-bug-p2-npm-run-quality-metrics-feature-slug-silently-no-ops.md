---
number: 189
kind: issue
type: issue
type_locked: false
title: "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops"
aliases:
  - "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/189
author: Luis85
labels:
  - bug
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:41:13Z
updated_at: 2026-05-02T13:34:06Z
closed_at: 2026-05-02T13:34:06Z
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
  - bug
  - area:scripts
  - kind/issue
  - type/issue
  - status/cancelled
---

# bug(P2): npm run quality:metrics --feature=<slug> silently no-ops

Source: https://github.com/Luis85/agentic-workflow/issues/189

## Body

**Severity:** P2 — documented v0.4 retro action that hasn't shipped.

## Symptom

`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.

Workaround: `npm run quality:metrics -- --feature <slug>`.

## Source

`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.

## Proposed fix

- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR
- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).
- Add a regression test in `tests/scripts/quality-metrics.test.ts`.

## Acceptance

- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.
- [ ] Documented in `scripts/quality-metrics.ts` header comment.
- [ ] v0.4 retro entry marked done.

## Pointers

- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63
- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094257169,
    "node_id": "CE_lADOSNUxQM8AAAABBGaRl88AAAAF17v6EQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094257169",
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
    "created_at": "2026-05-02T13:34:06Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
      "id": 4368798103,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
      "number": 189,
      "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:13Z",
      "updated_at": "2026-05-02T13:34:06Z",
      "closed_at": "2026-05-02T13:34:06Z",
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
      "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250053,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRl88AAAAF16ycBQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250053",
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
    "created_at": "2026-05-02T11:41:14Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
      "id": 4368798103,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
      "number": 189,
      "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:13Z",
      "updated_at": "2026-05-02T13:34:06Z",
      "closed_at": "2026-05-02T13:34:06Z",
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
      "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093250039,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRl88AAAAF16yb9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250039",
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
    "created_at": "2026-05-02T11:41:14Z",
    "label": {
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
      "id": 4368798103,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
      "number": 189,
      "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-02T11:41:13Z",
      "updated_at": "2026-05-02T13:34:06Z",
      "closed_at": "2026-05-02T13:34:06Z",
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
      "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
    "id": 4368798103,
    "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
    "number": 189,
    "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
        "id": 10796282314,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
        "name": "bug",
        "color": "d73a4a",
        "default": true,
        "description": "Something isn't working"
      },
      {
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-02T11:41:13Z",
    "updated_at": "2026-05-02T13:34:06Z",
    "closed_at": "2026-05-02T13:34:06Z",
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
    "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094257169,
      "node_id": "CE_lADOSNUxQM8AAAABBGaRl88AAAAF17v6EQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094257169",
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
      "created_at": "2026-05-02T13:34:06Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
        "id": 4368798103,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
        "number": 189,
        "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:13Z",
        "updated_at": "2026-05-02T13:34:06Z",
        "closed_at": "2026-05-02T13:34:06Z",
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
        "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250053,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRl88AAAAF16ycBQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250053",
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
      "created_at": "2026-05-02T11:41:14Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
        "id": 4368798103,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
        "number": 189,
        "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:13Z",
        "updated_at": "2026-05-02T13:34:06Z",
        "closed_at": "2026-05-02T13:34:06Z",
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
        "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093250039,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRl88AAAAF16yb9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093250039",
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
      "created_at": "2026-05-02T11:41:14Z",
      "label": {
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/189",
        "id": 4368798103,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRlw",
        "number": 189,
        "title": "bug(P2): npm run quality:metrics --feature=<slug> silently no-ops",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-02T11:41:13Z",
        "updated_at": "2026-05-02T13:34:06Z",
        "closed_at": "2026-05-02T13:34:06Z",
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
        "body": "**Severity:** P2 — documented v0.4 retro action that hasn't shipped.\n\n## Symptom\n\n`npm run quality:metrics --feature=<slug>` silently no-ops because npm CLI swallows the `--feature` argument before it reaches `scripts/quality-metrics.ts`.\n\nWorkaround: `npm run quality:metrics -- --feature <slug>`.\n\n## Source\n\n`specs/version-0-4-plan/retrospective.md:63` flagged this and assigned an owner (dev) with due date 2026-06-15. Not yet shipped.\n\n## Proposed fix\n\n- Detect the bare `--feature=` form and emit a clear error guiding to the `-- --feature` form, OR\n- Pre-parse `process.env.npm_config_feature` (npm sets this when args follow the flag form).\n- Add a regression test in `tests/scripts/quality-metrics.test.ts`.\n\n## Acceptance\n\n- [ ] Running `npm run quality:metrics --feature=v05` fails clearly (not silently) with a one-line fix instruction.\n- [ ] Documented in `scripts/quality-metrics.ts` header comment.\n- [ ] v0.4 retro entry marked done.\n\n## Pointers\n\n- [`specs/version-0-4-plan/retrospective.md`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) — line 63\n- [`scripts/quality-metrics.ts`](https://github.com/Luis85/agentic-workflow/blob/main/scripts/quality-metrics.ts)\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/189/timeline",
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
