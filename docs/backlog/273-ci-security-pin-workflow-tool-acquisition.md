---
number: 273
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): pin workflow tool acquisition"
aliases:
  - "ci(security): pin workflow tool acquisition"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/273
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:50:38Z
updated_at: 2026-05-03T17:56:17Z
closed_at: 2026-05-03T17:56:16Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:56:16Z
merge_commit_sha: 83b37cde672f69f2fb891d45e221ef2cd04a122d
base_ref: main
head_ref: ci/security-tool-pins
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 3
additions: 17
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# ci(security): pin workflow tool acquisition

Source: https://github.com/Luis85/agentic-workflow/pull/273

## Body

## Summary

- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.
- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.
- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.

## Verification

- `npm ci`
- `npm run verify`
- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`
- `git diff --check`

Skipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.

## Linked issue

- Addresses the P2 tool-acquisition recommendation in #243.

## Known limitations

- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25110566846,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTXvg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566846",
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
    "created_at": "2026-05-03T17:56:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
      "id": 4372529039,
      "node_id": "PR_kwDOSNUxQM7Xzixj",
      "number": 273,
      "title": "ci(security): pin workflow tool acquisition",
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
      "created_at": "2026-05-03T17:50:38Z",
      "updated_at": "2026-05-03T17:56:17Z",
      "closed_at": "2026-05-03T17:56:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
        "merged_at": "2026-05-03T17:56:16Z"
      },
      "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110566492,
    "node_id": "CE_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTWXA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566492",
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
    "created_at": "2026-05-03T17:56:16Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
      "id": 4372529039,
      "node_id": "PR_kwDOSNUxQM7Xzixj",
      "number": 273,
      "title": "ci(security): pin workflow tool acquisition",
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
      "created_at": "2026-05-03T17:50:38Z",
      "updated_at": "2026-05-03T17:56:17Z",
      "closed_at": "2026-05-03T17:56:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
        "merged_at": "2026-05-03T17:56:16Z"
      },
      "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110566470,
    "node_id": "ME_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTWRg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566470",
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
    "commit_id": "83b37cde672f69f2fb891d45e221ef2cd04a122d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/83b37cde672f69f2fb891d45e221ef2cd04a122d",
    "created_at": "2026-05-03T17:56:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
      "id": 4372529039,
      "node_id": "PR_kwDOSNUxQM7Xzixj",
      "number": 273,
      "title": "ci(security): pin workflow tool acquisition",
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
      "created_at": "2026-05-03T17:50:38Z",
      "updated_at": "2026-05-03T17:56:17Z",
      "closed_at": "2026-05-03T17:56:16Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
        "merged_at": "2026-05-03T17:56:16Z"
      },
      "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
    "id": 3620613219,
    "node_id": "PR_kwDOSNUxQM7Xzixj",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
    "number": 273,
    "state": "closed",
    "locked": false,
    "title": "ci(security): pin workflow tool acquisition",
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
    "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
    "created_at": "2026-05-03T17:50:38Z",
    "updated_at": "2026-05-03T17:56:17Z",
    "closed_at": "2026-05-03T17:56:16Z",
    "merged_at": "2026-05-03T17:56:16Z",
    "merge_commit_sha": "83b37cde672f69f2fb891d45e221ef2cd04a122d",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/8401579d11b2b46cd9eac50512da4cff750ae5bd",
    "head": {
      "label": "Luis85:ci/security-tool-pins",
      "ref": "ci/security-tool-pins",
      "sha": "8401579d11b2b46cd9eac50512da4cff750ae5bd",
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
      "sha": "92991c2015af51aaf02d2bba5095a1ea446eabdf",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/273"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/8401579d11b2b46cd9eac50512da4cff750ae5bd"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 3,
    "additions": 17,
    "deletions": 5
  },
  "comments": [],
  "events": [
    {
      "id": 25110566846,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTXvg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566846",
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
      "created_at": "2026-05-03T17:56:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "id": 4372529039,
        "node_id": "PR_kwDOSNUxQM7Xzixj",
        "number": 273,
        "title": "ci(security): pin workflow tool acquisition",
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
        "created_at": "2026-05-03T17:50:38Z",
        "updated_at": "2026-05-03T17:56:17Z",
        "closed_at": "2026-05-03T17:56:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
          "merged_at": "2026-05-03T17:56:16Z"
        },
        "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110566492,
      "node_id": "CE_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTWXA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566492",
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
      "created_at": "2026-05-03T17:56:16Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "id": 4372529039,
        "node_id": "PR_kwDOSNUxQM7Xzixj",
        "number": 273,
        "title": "ci(security): pin workflow tool acquisition",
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
        "created_at": "2026-05-03T17:50:38Z",
        "updated_at": "2026-05-03T17:56:17Z",
        "closed_at": "2026-05-03T17:56:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
          "merged_at": "2026-05-03T17:56:16Z"
        },
        "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110566470,
      "node_id": "ME_lADOSNUxQM8AAAABBJ9_j88AAAAF2LTWRg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110566470",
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
      "commit_id": "83b37cde672f69f2fb891d45e221ef2cd04a122d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/83b37cde672f69f2fb891d45e221ef2cd04a122d",
      "created_at": "2026-05-03T17:56:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
        "id": 4372529039,
        "node_id": "PR_kwDOSNUxQM7Xzixj",
        "number": 273,
        "title": "ci(security): pin workflow tool acquisition",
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
        "created_at": "2026-05-03T17:50:38Z",
        "updated_at": "2026-05-03T17:56:17Z",
        "closed_at": "2026-05-03T17:56:16Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/273",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/273",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/273.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/273.patch",
          "merged_at": "2026-05-03T17:56:16Z"
        },
        "body": "## Summary\n\n- Pin actionlint installer retrieval to the upstream `rhysd/actionlint` v1.7.12 commit and request actionlint `1.7.12` explicitly.\n- Pin zizmor CI invocations to `zizmor==1.24.1` instead of floating through latest `uvx` resolution.\n- Update `docs/security-ci.md` local commands and bump guidance to match the pinned CI behavior.\n\n## Verification\n\n- `npm ci`\n- `npm run verify`\n- `actionlint.exe -color` against the repository workflows using actionlint `1.7.12`\n- `git diff --check`\n\nSkipped: local `uvx zizmor==1.24.1 .` because `uvx` is not installed in this Windows shell; the pinned command is exercised by the zizmor GitHub Actions workflow.\n\n## Linked issue\n\n- Addresses the P2 tool-acquisition recommendation in #243.\n\n## Known limitations\n\n- This pins the actionlint installer script and requested release version, but does not add a checksum verification step for the downloaded actionlint release archive.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/273/timeline",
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
