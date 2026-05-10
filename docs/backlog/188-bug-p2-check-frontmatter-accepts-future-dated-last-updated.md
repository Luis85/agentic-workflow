---
number: 188
kind: issue
type: issue
type_locked: false
title: "bug(P2): check:frontmatter accepts future-dated last_updated/updated values"
aliases:
  - "bug(P2): check:frontmatter accepts future-dated last_updated/updated values"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/188
author: Luis85
labels:
  - bug
  - area:scripts
milestone: null
assignees: []
created_at: 2026-05-02T11:41:12Z
updated_at: 2026-05-02T13:33:39Z
closed_at: 2026-05-02T13:33:39Z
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

# bug(P2): check:frontmatter accepts future-dated last_updated/updated values

Source: https://github.com/Luis85/agentic-workflow/issues/188

## Body

**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.

## Symptom

`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.

Hand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).

## Impact

- `quality:metrics` and downstream traceability tools trust frontmatter dates.
- `git blame` vs `last_updated` divergence breaks audit narratives.
- v0.4 retro called out a similar class of issue; not yet fixed.

## Proposed fix

Tighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:

- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).
- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.
- Fail closed in `verify:content` tier; advisory in `verify:fast`.

## Acceptance

- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.
- [ ] Existing v0.5 plan dates corrected (or accept them as "predictive" with explicit waiver).
- [ ] `tools/automation-registry.yml` entry updated.

## Pointers

- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)
- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)
- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25094253416,
    "node_id": "CE_lADOSNUxQM8AAAABBGaRe88AAAAF17vraA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253416",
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
    "created_at": "2026-05-02T13:33:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
      "id": 4368798075,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
      "number": 188,
      "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
      "created_at": "2026-05-02T11:41:12Z",
      "updated_at": "2026-05-02T13:33:39Z",
      "closed_at": "2026-05-02T13:33:39Z",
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
      "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093249994,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRe88AAAAF16ybyg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093249994",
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
    "created_at": "2026-05-02T11:41:13Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
      "id": 4368798075,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
      "number": 188,
      "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
      "created_at": "2026-05-02T11:41:12Z",
      "updated_at": "2026-05-02T13:33:39Z",
      "closed_at": "2026-05-02T13:33:39Z",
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
      "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093249977,
    "node_id": "LE_lADOSNUxQM8AAAABBGaRe88AAAAF16ybuQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093249977",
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
    "created_at": "2026-05-02T11:41:13Z",
    "label": {
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
      "id": 4368798075,
      "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
      "number": 188,
      "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
      "created_at": "2026-05-02T11:41:12Z",
      "updated_at": "2026-05-02T13:33:39Z",
      "closed_at": "2026-05-02T13:33:39Z",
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
      "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
    "id": 4368798075,
    "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
    "number": 188,
    "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
    "created_at": "2026-05-02T11:41:12Z",
    "updated_at": "2026-05-02T13:33:39Z",
    "closed_at": "2026-05-02T13:33:39Z",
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
    "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25094253416,
      "node_id": "CE_lADOSNUxQM8AAAABBGaRe88AAAAF17vraA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094253416",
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
      "created_at": "2026-05-02T13:33:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
        "id": 4368798075,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
        "number": 188,
        "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
        "created_at": "2026-05-02T11:41:12Z",
        "updated_at": "2026-05-02T13:33:39Z",
        "closed_at": "2026-05-02T13:33:39Z",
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
        "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093249994,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRe88AAAAF16ybyg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093249994",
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
      "created_at": "2026-05-02T11:41:13Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
        "id": 4368798075,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
        "number": 188,
        "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
        "created_at": "2026-05-02T11:41:12Z",
        "updated_at": "2026-05-02T13:33:39Z",
        "closed_at": "2026-05-02T13:33:39Z",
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
        "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093249977,
      "node_id": "LE_lADOSNUxQM8AAAABBGaRe88AAAAF16ybuQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093249977",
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
      "created_at": "2026-05-02T11:41:13Z",
      "label": {
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/188",
        "id": 4368798075,
        "node_id": "I_kwDOSNUxQM8AAAABBGaRew",
        "number": 188,
        "title": "bug(P2): check:frontmatter accepts future-dated last_updated/updated values",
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
        "created_at": "2026-05-02T11:41:12Z",
        "updated_at": "2026-05-02T13:33:39Z",
        "closed_at": "2026-05-02T13:33:39Z",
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
        "body": "**Severity:** P2 — silent staleness in frontmatter `last_updated` / `updated` fields.\n\n## Symptom\n\n`specs/version-0-5-plan/workflow-state.md:6` and `…/implementation-log.md:12` carry `last_updated: 2026-05-04` / `updated: 2026-05-04`. Today is 2026-05-02 — these dates are 2 days in the future.\n\nHand-off log entries Stage 7 also show `2026-05-04` author timestamps written before that calendar date elapsed (likely operator clock drift or template autofill).\n\n## Impact\n\n- `quality:metrics` and downstream traceability tools trust frontmatter dates.\n- `git blame` vs `last_updated` divergence breaks audit narratives.\n- v0.4 retro called out a similar class of issue; not yet fixed.\n\n## Proposed fix\n\nTighten `scripts/check-frontmatter.ts` (or whichever script validates workflow-state frontmatter) to:\n\n- Reject `last_updated` / `updated` values strictly greater than `today + 0d` (UTC).\n- Emit stable diagnostic code `FRONTMATTER_FUTURE_DATE` with file:line.\n- Fail closed in `verify:content` tier; advisory in `verify:fast`.\n\n## Acceptance\n\n- [ ] New deterministic check, with one new test asserting future-dated frontmatter fails.\n- [ ] Existing v0.5 plan dates corrected (or accept them as \"predictive\" with explicit waiver).\n- [ ] `tools/automation-registry.yml` entry updated.\n\n## Pointers\n\n- [`specs/version-0-5-plan/workflow-state.md:6`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)\n- [`specs/version-0-5-plan/implementation-log.md:12`](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)\n- [`scripts/`](https://github.com/Luis85/agentic-workflow/tree/main/scripts) — locate the existing frontmatter checker\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/188/timeline",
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
