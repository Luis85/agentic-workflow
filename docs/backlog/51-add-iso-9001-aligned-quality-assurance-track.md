---
number: 51
kind: pull-request
type: pull-request
type_locked: false
title: Add ISO 9001-aligned quality assurance track
aliases:
  - Add ISO 9001-aligned quality assurance track
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/51
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:46:33Z
updated_at: 2026-04-28T20:53:05Z
closed_at: 2026-04-28T20:53:03Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T20:53:03Z
merge_commit_sha: 51307a034bd63e8d217442b7fa89570c9005d155
base_ref: main
head_ref: feat/quality-assurance-workflow
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 35
additions: 1201
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Add ISO 9001-aligned quality assurance track

Source: https://github.com/Luis85/agentic-workflow/pull/51

## Body

## Summary
- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.
- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.
- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.
- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.
- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.

## Verification
- `npm run check:commands`
- `npm run check:specs`
- `npm run check:traceability`
- `npm run check:links`
- `npm run verify`

## Traceability
- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.
- Requirements and RTM live under `specs/quality-assurance-workflow/`.

## Notes
- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.
- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24965187646,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqIPg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965187646",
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
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-28T20:53:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
      "id": 4346111764,
      "node_id": "PR_kwDOSNUxQM7We_q9",
      "number": 51,
      "title": "Add ISO 9001-aligned quality assurance track",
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
      "comments": 0,
      "created_at": "2026-04-28T20:46:33Z",
      "updated_at": "2026-04-28T20:53:05Z",
      "closed_at": "2026-04-28T20:53:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
        "merged_at": "2026-04-28T20:53:03Z"
      },
      "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24965186951,
    "node_id": "CE_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqFhw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965186951",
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
    "created_at": "2026-04-28T20:53:03Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
      "id": 4346111764,
      "node_id": "PR_kwDOSNUxQM7We_q9",
      "number": 51,
      "title": "Add ISO 9001-aligned quality assurance track",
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
      "comments": 0,
      "created_at": "2026-04-28T20:46:33Z",
      "updated_at": "2026-04-28T20:53:05Z",
      "closed_at": "2026-04-28T20:53:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
        "merged_at": "2026-04-28T20:53:03Z"
      },
      "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24965186874,
    "node_id": "ME_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqFOg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965186874",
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
    "event": "merged",
    "commit_id": "51307a034bd63e8d217442b7fa89570c9005d155",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/51307a034bd63e8d217442b7fa89570c9005d155",
    "created_at": "2026-04-28T20:53:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
      "id": 4346111764,
      "node_id": "PR_kwDOSNUxQM7We_q9",
      "number": 51,
      "title": "Add ISO 9001-aligned quality assurance track",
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
      "comments": 0,
      "created_at": "2026-04-28T20:46:33Z",
      "updated_at": "2026-04-28T20:53:05Z",
      "closed_at": "2026-04-28T20:53:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
        "merged_at": "2026-04-28T20:53:03Z"
      },
      "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
    "id": 3598449341,
    "node_id": "PR_kwDOSNUxQM7We_q9",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
    "number": 51,
    "state": "closed",
    "locked": false,
    "title": "Add ISO 9001-aligned quality assurance track",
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
    "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
    "created_at": "2026-04-28T20:46:33Z",
    "updated_at": "2026-04-28T20:53:05Z",
    "closed_at": "2026-04-28T20:53:03Z",
    "merged_at": "2026-04-28T20:53:03Z",
    "merge_commit_sha": "51307a034bd63e8d217442b7fa89570c9005d155",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6dda3ee475ef001ba8426bf058dffdabd1614cd1",
    "head": {
      "label": "Luis85:feat/quality-assurance-workflow",
      "ref": "feat/quality-assurance-workflow",
      "sha": "6dda3ee475ef001ba8426bf058dffdabd1614cd1",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "6003e08a90b16b05fedfddf965817b6b6e99bcf1",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/51"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6dda3ee475ef001ba8426bf058dffdabd1614cd1"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 35,
    "additions": 1201,
    "deletions": 3
  },
  "comments": [],
  "events": [
    {
      "id": 24965187646,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqIPg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965187646",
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
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-28T20:53:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "id": 4346111764,
        "node_id": "PR_kwDOSNUxQM7We_q9",
        "number": 51,
        "title": "Add ISO 9001-aligned quality assurance track",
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
        "comments": 0,
        "created_at": "2026-04-28T20:46:33Z",
        "updated_at": "2026-04-28T20:53:05Z",
        "closed_at": "2026-04-28T20:53:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
          "merged_at": "2026-04-28T20:53:03Z"
        },
        "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24965186951,
      "node_id": "CE_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqFhw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965186951",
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
      "created_at": "2026-04-28T20:53:03Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "id": 4346111764,
        "node_id": "PR_kwDOSNUxQM7We_q9",
        "number": 51,
        "title": "Add ISO 9001-aligned quality assurance track",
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
        "comments": 0,
        "created_at": "2026-04-28T20:46:33Z",
        "updated_at": "2026-04-28T20:53:05Z",
        "closed_at": "2026-04-28T20:53:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
          "merged_at": "2026-04-28T20:53:03Z"
        },
        "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24965186874,
      "node_id": "ME_lADOSNUxQM8AAAABAwxnFM8AAAAF0AqFOg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965186874",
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
      "event": "merged",
      "commit_id": "51307a034bd63e8d217442b7fa89570c9005d155",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/51307a034bd63e8d217442b7fa89570c9005d155",
      "created_at": "2026-04-28T20:53:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
        "id": 4346111764,
        "node_id": "PR_kwDOSNUxQM7We_q9",
        "number": 51,
        "title": "Add ISO 9001-aligned quality assurance track",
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
        "comments": 0,
        "created_at": "2026-04-28T20:46:33Z",
        "updated_at": "2026-04-28T20:53:05Z",
        "closed_at": "2026-04-28T20:53:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/51",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/51",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/51.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/51.patch",
          "merged_at": "2026-04-28T20:53:03Z"
        },
        "body": "## Summary\n- Add an opt-in Quality Assurance Track with `/quality:start`, `/quality:plan`, `/quality:check`, `/quality:review`, and `/quality:improve`.\n- Add the `quality-assurance` skill for ISO 9001-aligned readiness review, checklist execution, readiness verdicts, and corrective actions.\n- Add QA templates for state, plan, evidence checklist, review report, and improvement plan.\n- Update Specorator docs, workflow overview, README, docs hub, sink, AGENTS, skill catalog, and generated command inventories.\n- Add traceable lifecycle artifacts under `specs/quality-assurance-workflow/`.\n\n## Verification\n- `npm run check:commands`\n- `npm run check:specs`\n- `npm run check:traceability`\n- `npm run check:links`\n- `npm run verify`\n\n## Traceability\n- Owns `T-QAW-001` through `T-QAW-005` in `specs/quality-assurance-workflow/tasks.md`.\n- Requirements and RTM live under `specs/quality-assurance-workflow/`.\n\n## Notes\n- The track is ISO 9001-aligned for readiness and evidence gathering. It explicitly does not claim certification or replace an accredited auditor.\n- ISO baseline was checked against official ISO pages on 2026-04-28: ISO 9001:2015 remains the current published requirements edition, with ISO/FDIS 9001 under development.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/51/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
