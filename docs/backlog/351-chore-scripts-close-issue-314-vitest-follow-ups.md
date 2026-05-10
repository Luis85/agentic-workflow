---
number: 351
kind: pull-request
type: pull-request
type_locked: false
title: "chore(scripts): close issue #314 Vitest follow-ups"
aliases:
  - "chore(scripts): close issue #314 Vitest follow-ups"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/351
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-07T20:54:19Z
updated_at: 2026-05-07T21:03:44Z
closed_at: 2026-05-07T21:03:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-07T21:03:41Z
merge_commit_sha: d50c6adc8dc556ced1a97bf569494683cc9f1fd4
base_ref: develop
head_ref: chore/issue-314-vitest-followups
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 39
additions: 1020
deletions: 1091
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(scripts): close issue #314 Vitest follow-ups

Source: https://github.com/Luis85/agentic-workflow/pull/351

## Body

## Summary

- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.
- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.
- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.

Closes #314.

## Verification

- `npm run test:scripts` -> 29 files / 319 tests passing
- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`
- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s
- `npm run check:automation-registry` -> ok
- `npm run check:workflow-docs` -> ok
- `npm run verify` -> ok

## Notes

Coverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25280226051,
    "node_id": "HRDE_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGjAw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280226051",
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
    "created_at": "2026-05-07T21:03:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
      "id": 4401943992,
      "node_id": "PR_kwDOSNUxQM7ZTi6U",
      "number": 351,
      "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
      "created_at": "2026-05-07T20:54:19Z",
      "updated_at": "2026-05-07T21:03:44Z",
      "closed_at": "2026-05-07T21:03:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
        "merged_at": "2026-05-07T21:03:41Z"
      },
      "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25280224738,
    "node_id": "CE_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGd4g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280224738",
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
    "created_at": "2026-05-07T21:03:42Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
      "id": 4401943992,
      "node_id": "PR_kwDOSNUxQM7ZTi6U",
      "number": 351,
      "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
      "created_at": "2026-05-07T20:54:19Z",
      "updated_at": "2026-05-07T21:03:44Z",
      "closed_at": "2026-05-07T21:03:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
        "merged_at": "2026-05-07T21:03:41Z"
      },
      "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25280224662,
    "node_id": "ME_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGdlg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280224662",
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
    "commit_id": "d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
    "created_at": "2026-05-07T21:03:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
      "id": 4401943992,
      "node_id": "PR_kwDOSNUxQM7ZTi6U",
      "number": 351,
      "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
      "created_at": "2026-05-07T20:54:19Z",
      "updated_at": "2026-05-07T21:03:44Z",
      "closed_at": "2026-05-07T21:03:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
        "merged_at": "2026-05-07T21:03:41Z"
      },
      "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
    "id": 3645779604,
    "node_id": "PR_kwDOSNUxQM7ZTi6U",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
    "number": 351,
    "state": "closed",
    "locked": false,
    "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
    "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
    "created_at": "2026-05-07T20:54:19Z",
    "updated_at": "2026-05-07T21:03:44Z",
    "closed_at": "2026-05-07T21:03:42Z",
    "merged_at": "2026-05-07T21:03:41Z",
    "merge_commit_sha": "d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/dd0fe15165d2e640b47d3dcb3c62df9dc2012018",
    "head": {
      "label": "Luis85:chore/issue-314-vitest-followups",
      "ref": "chore/issue-314-vitest-followups",
      "sha": "dd0fe15165d2e640b47d3dcb3c62df9dc2012018",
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
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "60b34b6a70cb67e39e0aef4f4be49b37615ef650",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/351"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/dd0fe15165d2e640b47d3dcb3c62df9dc2012018"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 39,
    "additions": 1020,
    "deletions": 1091
  },
  "comments": [],
  "events": [
    {
      "id": 25280226051,
      "node_id": "HRDE_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGjAw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280226051",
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
      "created_at": "2026-05-07T21:03:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "id": 4401943992,
        "node_id": "PR_kwDOSNUxQM7ZTi6U",
        "number": 351,
        "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
        "created_at": "2026-05-07T20:54:19Z",
        "updated_at": "2026-05-07T21:03:44Z",
        "closed_at": "2026-05-07T21:03:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
          "merged_at": "2026-05-07T21:03:41Z"
        },
        "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25280224738,
      "node_id": "CE_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGd4g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280224738",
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
      "created_at": "2026-05-07T21:03:42Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "id": 4401943992,
        "node_id": "PR_kwDOSNUxQM7ZTi6U",
        "number": 351,
        "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
        "created_at": "2026-05-07T20:54:19Z",
        "updated_at": "2026-05-07T21:03:44Z",
        "closed_at": "2026-05-07T21:03:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
          "merged_at": "2026-05-07T21:03:41Z"
        },
        "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25280224662,
      "node_id": "ME_lADOSNUxQM8AAAABBmBVuM8AAAAF4tGdlg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25280224662",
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
      "commit_id": "d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d50c6adc8dc556ced1a97bf569494683cc9f1fd4",
      "created_at": "2026-05-07T21:03:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
        "id": 4401943992,
        "node_id": "PR_kwDOSNUxQM7ZTi6U",
        "number": 351,
        "title": "chore(scripts): close issue #314 Vitest follow-ups",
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
        "created_at": "2026-05-07T20:54:19Z",
        "updated_at": "2026-05-07T21:03:44Z",
        "closed_at": "2026-05-07T21:03:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/351",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/351",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/351.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/351.patch",
          "merged_at": "2026-05-07T21:03:41Z"
        },
        "body": "## Summary\n\n- Migrates all `tests/scripts/*.test.ts` assertions from `node:assert/strict` to Vitest `expect` and removes all `assert` imports from the script test suite.\n- Adds opt-in Vitest coverage reporting via `npm run test:scripts:coverage` with text + lcov output, plus docs and automation-registry coverage.\n- Completes the NFR-VITEST-002 10-run stability evidence loop and updates related Vitest release/traceability artifacts.\n\nCloses #314.\n\n## Verification\n\n- `npm run test:scripts` -> 29 files / 319 tests passing\n- `npm run test:scripts:coverage` -> 29 files / 319 tests passing; text coverage printed; lcov generated under `coverage/`\n- Five additional consecutive `npm run test:scripts` stability runs -> all green, 29 files / 319 tests, durations 7.34-7.60s\n- `npm run check:automation-registry` -> ok\n- `npm run check:workflow-docs` -> ok\n- `npm run verify` -> ok\n\n## Notes\n\nCoverage remains opt-in and is not promoted into `verify`, so the existing quality gate is not slowed or weakened.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/351/timeline",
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
