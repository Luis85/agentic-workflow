---
number: 64
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add state checker"
aliases:
  - "feat(roadmap): add state checker"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/64
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:02:21Z
updated_at: 2026-04-28T22:12:53Z
closed_at: 2026-04-28T22:12:52Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:12:51Z
merge_commit_sha: a8e452718dcb79ac0800411ad518e5fcb6f434ab
base_ref: main
head_ref: feat/roadmap-polish
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 21
additions: 481
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(roadmap): add state checker

Source: https://github.com/Luis85/agentic-workflow/pull/64

## Body

## Summary
- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.
- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.
- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.

## Verification
- `npm run check:roadmaps -- --json`
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify`

## Notes
- This is the first automation item from the Roadmap Management Track's automation opportunities list.
- The check passes when no `roadmaps/` directory exists so the track remains opt-in.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24967530716,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5I3A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530716",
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
    "created_at": "2026-04-28T22:12:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
      "id": 4346520234,
      "node_id": "PR_kwDOSNUxQM7WgWPZ",
      "number": 64,
      "title": "feat(roadmap): add state checker",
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
      "created_at": "2026-04-28T22:02:21Z",
      "updated_at": "2026-04-28T22:12:53Z",
      "closed_at": "2026-04-28T22:12:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
        "merged_at": "2026-04-28T22:12:51Z"
      },
      "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967530075,
    "node_id": "CE_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5GWw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530075",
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
    "created_at": "2026-04-28T22:12:52Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
      "id": 4346520234,
      "node_id": "PR_kwDOSNUxQM7WgWPZ",
      "number": 64,
      "title": "feat(roadmap): add state checker",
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
      "created_at": "2026-04-28T22:02:21Z",
      "updated_at": "2026-04-28T22:12:53Z",
      "closed_at": "2026-04-28T22:12:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
        "merged_at": "2026-04-28T22:12:51Z"
      },
      "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967530033,
    "node_id": "ME_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5GMQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530033",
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
    "commit_id": "a8e452718dcb79ac0800411ad518e5fcb6f434ab",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a8e452718dcb79ac0800411ad518e5fcb6f434ab",
    "created_at": "2026-04-28T22:12:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
      "id": 4346520234,
      "node_id": "PR_kwDOSNUxQM7WgWPZ",
      "number": 64,
      "title": "feat(roadmap): add state checker",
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
      "created_at": "2026-04-28T22:02:21Z",
      "updated_at": "2026-04-28T22:12:53Z",
      "closed_at": "2026-04-28T22:12:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
        "merged_at": "2026-04-28T22:12:51Z"
      },
      "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967266754,
    "node_id": "RTE_lADOSNUxQM8AAAABAxKiqs8AAAAF0CpBwg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967266754",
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
    "event": "renamed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-28T22:03:22Z",
    "rename": {
      "from": "Add roadmap state checker",
      "to": "feat(roadmap): add state checker"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
      "id": 4346520234,
      "node_id": "PR_kwDOSNUxQM7WgWPZ",
      "number": 64,
      "title": "feat(roadmap): add state checker",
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
      "created_at": "2026-04-28T22:02:21Z",
      "updated_at": "2026-04-28T22:12:53Z",
      "closed_at": "2026-04-28T22:12:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
        "merged_at": "2026-04-28T22:12:51Z"
      },
      "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192802184

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: eb9c00879be9bc7467b0a848f27984054a1bcb38
- Submitted: 2026-04-28T22:04:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192802184


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `eb9c00879b`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192837794

- Author: Luis85
- State: COMMENTED
- Commit: 97ff135e423cb277d827a9e53dba92e06f7a65f0
- Submitted: 2026-04-28T22:10:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192837794

_No body._

## Review Comments

### Review Comment 3157500668

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/roadmaps.ts
- Line: 97
- Commit: eb9c00879be9bc7467b0a848f27984054a1bcb38
- Created: 2026-04-28T22:04:52Z
- Updated: 2026-04-28T22:04:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157500668

```diff
@@ -0,0 +1,184 @@
+import fs from "node:fs";
+import path from "node:path";
+import type { Diagnostic } from "./diagnostics.js";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./repo.js";
+
+export const roadmapStatuses = new Set(["active", "paused", "done"]);
+export const roadmapScopeTypes = new Set(["product", "project", "program", "mixed"]);
+export const roadmapDocumentStatuses = new Set(["pending", "in-progress", "complete"]);
+export const roadmapDocuments = [
+  ["strategy", "roadmap-strategy.md"],
+  ["board", "roadmap-board.md"],
+  ["delivery_plan", "delivery-plan.md"],
+  ["stakeholders", "stakeholder-map.md"],
+  ["communication_log", "communication-log.md"],
+  ["decision_log", "decision-log.md"],
+] as const;
+export const requiredRoadmapStateSections = ["Roadmap", "Documents", "Review history", "Hand-off notes"];
+
+/**
+ * Find roadmap state files under `roadmaps/<slug>/`.
+ *
+ * @returns {string[]} Repository-absolute roadmap state file paths.
+ */
+export function roadmapStateFiles(): string[] {
+  return walkFiles("roadmaps", (filePath) => path.basename(filePath) === "roadmap-state.md");
+}
+
+/**
+ * Validate every roadmap state file in the repository.
+ *
+ * The check is intentionally read-only. It only validates roadmap state
+ * contracts once a roadmap exists; repositories with no `roadmaps/` directory
+ * pass so the track stays opt-in.
+ *
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function roadmapStateDiagnostics(): Diagnostic[] {
+  return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));
+}
+
+/**
+ * Validate one roadmap state file.
+ *
+ * @param {string} filePath - Absolute path to `roadmap-state.md`.
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function validateRoadmapStateFile(filePath: string): Diagnostic[] {
+  const rel = relativeToRoot(filePath);
+  const roadmapDir = path.basename(path.dirname(filePath));
+  const frontmatter = extractFrontmatter(readText(filePath));
+
+  if (!frontmatter) {
+    return [diagnostic(rel, "ROADMAP_STATE_FRONTMATTER", "is missing YAML frontmatter")];
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  return [
+    ...validateRoadmapStateData(rel, roadmapDir, data, path.dirname(filePath)),
+    ...validateRoadmapStateSections(rel, frontmatter.body),
+  ];
+}
+
+/**
+ * Validate parsed roadmap state frontmatter.
+ *
+ * @param {string} rel - Repository-relative state file path.
+ * @param {string} roadmapDir - Roadmap folder slug.
+ * @param {Record<string, unknown>} data - Parsed frontmatter.
+ * @param {string} dirPath - Absolute roadmap directory path.
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function validateRoadmapStateData(
+  rel: string,
+  roadmapDir: string,
+  data: Record<string, unknown>,
+  dirPath: string,
+): Diagnostic[] {
+  const errors: Diagnostic[] = [];
+
+  for (const key of [
+    "roadmap",
+    "status",
+    "scope_type",
+    "last_review",
+    "next_review",
+    "last_updated",
+    "last_agent",
+    "documents",
+  ]) {
+    if (data[key] === undefined || data[key] === "") {
+      errors.push(diagnostic(rel, "ROADMAP_STATE_KEY", `missing frontmatter key: ${key}`));
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reject empty `last_agent` values**

The required-key check only treats `undefined` and `""` as missing, but `parseSimpleYaml` represents blank scalar fields (for example `last_agent:`) as `{}`. Because `last_agent` has no additional validation later in this function, a roadmap state file with an empty `last_agent` currently passes validation, which undermines the metadata contract this checker is supposed to enforce.

Useful? React with 👍 / 👎.

### Review Comment 3157523749

- Author: Luis85
- Path: scripts/lib/roadmaps.ts
- Line: 97
- Commit: eb9c00879be9bc7467b0a848f27984054a1bcb38
- Created: 2026-04-28T22:10:39Z
- Updated: 2026-04-28T22:10:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157523749

```diff
@@ -0,0 +1,184 @@
+import fs from "node:fs";
+import path from "node:path";
+import type { Diagnostic } from "./diagnostics.js";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./repo.js";
+
+export const roadmapStatuses = new Set(["active", "paused", "done"]);
+export const roadmapScopeTypes = new Set(["product", "project", "program", "mixed"]);
+export const roadmapDocumentStatuses = new Set(["pending", "in-progress", "complete"]);
+export const roadmapDocuments = [
+  ["strategy", "roadmap-strategy.md"],
+  ["board", "roadmap-board.md"],
+  ["delivery_plan", "delivery-plan.md"],
+  ["stakeholders", "stakeholder-map.md"],
+  ["communication_log", "communication-log.md"],
+  ["decision_log", "decision-log.md"],
+] as const;
+export const requiredRoadmapStateSections = ["Roadmap", "Documents", "Review history", "Hand-off notes"];
+
+/**
+ * Find roadmap state files under `roadmaps/<slug>/`.
+ *
+ * @returns {string[]} Repository-absolute roadmap state file paths.
+ */
+export function roadmapStateFiles(): string[] {
+  return walkFiles("roadmaps", (filePath) => path.basename(filePath) === "roadmap-state.md");
+}
+
+/**
+ * Validate every roadmap state file in the repository.
+ *
+ * The check is intentionally read-only. It only validates roadmap state
+ * contracts once a roadmap exists; repositories with no `roadmaps/` directory
+ * pass so the track stays opt-in.
+ *
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function roadmapStateDiagnostics(): Diagnostic[] {
+  return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));
+}
+
+/**
+ * Validate one roadmap state file.
+ *
+ * @param {string} filePath - Absolute path to `roadmap-state.md`.
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function validateRoadmapStateFile(filePath: string): Diagnostic[] {
+  const rel = relativeToRoot(filePath);
+  const roadmapDir = path.basename(path.dirname(filePath));
+  const frontmatter = extractFrontmatter(readText(filePath));
+
+  if (!frontmatter) {
+    return [diagnostic(rel, "ROADMAP_STATE_FRONTMATTER", "is missing YAML frontmatter")];
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  return [
+    ...validateRoadmapStateData(rel, roadmapDir, data, path.dirname(filePath)),
+    ...validateRoadmapStateSections(rel, frontmatter.body),
+  ];
+}
+
+/**
+ * Validate parsed roadmap state frontmatter.
+ *
+ * @param {string} rel - Repository-relative state file path.
+ * @param {string} roadmapDir - Roadmap folder slug.
+ * @param {Record<string, unknown>} data - Parsed frontmatter.
+ * @param {string} dirPath - Absolute roadmap directory path.
+ * @returns {Diagnostic[]} Structured validation diagnostics.
+ */
+export function validateRoadmapStateData(
+  rel: string,
+  roadmapDir: string,
+  data: Record<string, unknown>,
+  dirPath: string,
+): Diagnostic[] {
+  const errors: Diagnostic[] = [];
+
+  for (const key of [
+    "roadmap",
+    "status",
+    "scope_type",
+    "last_review",
+    "next_review",
+    "last_updated",
+    "last_agent",
+    "documents",
+  ]) {
+    if (data[key] === undefined || data[key] === "") {
+      errors.push(diagnostic(rel, "ROADMAP_STATE_KEY", `missing frontmatter key: ${key}`));
```

Addressed in `97ff135e423cb277d827a9e53dba92e06f7a65f0`.

Changes made:
- Required roadmap state fields now treat blank YAML scalars parsed as empty objects (`{}`) as missing values.
- Added a regression test proving `last_agent:` fails validation as `ROADMAP_STATE_KEY`.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:roadmaps -- --json`
- `npm run verify`

All passed locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
    "id": 3598803929,
    "node_id": "PR_kwDOSNUxQM7WgWPZ",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
    "number": 64,
    "state": "closed",
    "locked": false,
    "title": "feat(roadmap): add state checker",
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
    "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
    "created_at": "2026-04-28T22:02:21Z",
    "updated_at": "2026-04-28T22:12:53Z",
    "closed_at": "2026-04-28T22:12:52Z",
    "merged_at": "2026-04-28T22:12:51Z",
    "merge_commit_sha": "a8e452718dcb79ac0800411ad518e5fcb6f434ab",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/97ff135e423cb277d827a9e53dba92e06f7a65f0",
    "head": {
      "label": "Luis85:feat/roadmap-polish",
      "ref": "feat/roadmap-polish",
      "sha": "97ff135e423cb277d827a9e53dba92e06f7a65f0",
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
      "sha": "f914e46bfa548bdaad4e9d2df9a4c329afd00737",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/64"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/97ff135e423cb277d827a9e53dba92e06f7a65f0"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 21,
    "additions": 481,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 24967530716,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5I3A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530716",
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
      "created_at": "2026-04-28T22:12:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "id": 4346520234,
        "node_id": "PR_kwDOSNUxQM7WgWPZ",
        "number": 64,
        "title": "feat(roadmap): add state checker",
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
        "created_at": "2026-04-28T22:02:21Z",
        "updated_at": "2026-04-28T22:12:53Z",
        "closed_at": "2026-04-28T22:12:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
          "merged_at": "2026-04-28T22:12:51Z"
        },
        "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967530075,
      "node_id": "CE_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5GWw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530075",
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
      "created_at": "2026-04-28T22:12:52Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "id": 4346520234,
        "node_id": "PR_kwDOSNUxQM7WgWPZ",
        "number": 64,
        "title": "feat(roadmap): add state checker",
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
        "created_at": "2026-04-28T22:02:21Z",
        "updated_at": "2026-04-28T22:12:53Z",
        "closed_at": "2026-04-28T22:12:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
          "merged_at": "2026-04-28T22:12:51Z"
        },
        "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967530033,
      "node_id": "ME_lADOSNUxQM8AAAABAxKiqs8AAAAF0C5GMQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967530033",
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
      "commit_id": "a8e452718dcb79ac0800411ad518e5fcb6f434ab",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a8e452718dcb79ac0800411ad518e5fcb6f434ab",
      "created_at": "2026-04-28T22:12:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "id": 4346520234,
        "node_id": "PR_kwDOSNUxQM7WgWPZ",
        "number": 64,
        "title": "feat(roadmap): add state checker",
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
        "created_at": "2026-04-28T22:02:21Z",
        "updated_at": "2026-04-28T22:12:53Z",
        "closed_at": "2026-04-28T22:12:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
          "merged_at": "2026-04-28T22:12:51Z"
        },
        "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967266754,
      "node_id": "RTE_lADOSNUxQM8AAAABAxKiqs8AAAAF0CpBwg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967266754",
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
      "event": "renamed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-28T22:03:22Z",
      "rename": {
        "from": "Add roadmap state checker",
        "to": "feat(roadmap): add state checker"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
        "id": 4346520234,
        "node_id": "PR_kwDOSNUxQM7WgWPZ",
        "number": 64,
        "title": "feat(roadmap): add state checker",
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
        "created_at": "2026-04-28T22:02:21Z",
        "updated_at": "2026-04-28T22:12:53Z",
        "closed_at": "2026-04-28T22:12:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/64",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/64.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/64.patch",
          "merged_at": "2026-04-28T22:12:51Z"
        },
        "body": "## Summary\n- Add `npm run check:roadmaps`, a read-only roadmap state validator for `roadmaps/<slug>/roadmap-state.md`.\n- Validate roadmap identity, status, scope type, ISO review dates, document map keys/statuses, required state sections, and existence of documents marked `in-progress` or `complete`.\n- Add unit tests, verify wiring, script inventory docs, generated TypeDoc reference, and mark the roadmap state check as implemented in the roadmap methodology.\n\n## Verification\n- `npm run check:roadmaps -- --json`\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\n## Notes\n- This is the first automation item from the Roadmap Management Track's automation opportunities list.\n- The check passes when no `roadmaps/` directory exists so the track remains opt-in.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/64/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192802184,
      "node_id": "PRR_kwDOSNUxQM756RWI",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `eb9c00879b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192802184",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192802184"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64"
        }
      },
      "submitted_at": "2026-04-28T22:04:52Z",
      "commit_id": "eb9c00879be9bc7467b0a848f27984054a1bcb38"
    },
    {
      "id": 4192837794,
      "node_id": "PRR_kwDOSNUxQM756aCi",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192837794",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/64#pullrequestreview-4192837794"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64"
        }
      },
      "submitted_at": "2026-04-28T22:10:39Z",
      "commit_id": "97ff135e423cb277d827a9e53dba92e06f7a65f0"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157500668",
      "pull_request_review_id": 4192802184,
      "id": 3157500668,
      "node_id": "PRRC_kwDOSNUxQM68M6L8",
      "diff_hunk": "@@ -0,0 +1,184 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import type { Diagnostic } from \"./diagnostics.js\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+\n+export const roadmapStatuses = new Set([\"active\", \"paused\", \"done\"]);\n+export const roadmapScopeTypes = new Set([\"product\", \"project\", \"program\", \"mixed\"]);\n+export const roadmapDocumentStatuses = new Set([\"pending\", \"in-progress\", \"complete\"]);\n+export const roadmapDocuments = [\n+  [\"strategy\", \"roadmap-strategy.md\"],\n+  [\"board\", \"roadmap-board.md\"],\n+  [\"delivery_plan\", \"delivery-plan.md\"],\n+  [\"stakeholders\", \"stakeholder-map.md\"],\n+  [\"communication_log\", \"communication-log.md\"],\n+  [\"decision_log\", \"decision-log.md\"],\n+] as const;\n+export const requiredRoadmapStateSections = [\"Roadmap\", \"Documents\", \"Review history\", \"Hand-off notes\"];\n+\n+/**\n+ * Find roadmap state files under `roadmaps/<slug>/`.\n+ *\n+ * @returns {string[]} Repository-absolute roadmap state file paths.\n+ */\n+export function roadmapStateFiles(): string[] {\n+  return walkFiles(\"roadmaps\", (filePath) => path.basename(filePath) === \"roadmap-state.md\");\n+}\n+\n+/**\n+ * Validate every roadmap state file in the repository.\n+ *\n+ * The check is intentionally read-only. It only validates roadmap state\n+ * contracts once a roadmap exists; repositories with no `roadmaps/` directory\n+ * pass so the track stays opt-in.\n+ *\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function roadmapStateDiagnostics(): Diagnostic[] {\n+  return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));\n+}\n+\n+/**\n+ * Validate one roadmap state file.\n+ *\n+ * @param {string} filePath - Absolute path to `roadmap-state.md`.\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function validateRoadmapStateFile(filePath: string): Diagnostic[] {\n+  const rel = relativeToRoot(filePath);\n+  const roadmapDir = path.basename(path.dirname(filePath));\n+  const frontmatter = extractFrontmatter(readText(filePath));\n+\n+  if (!frontmatter) {\n+    return [diagnostic(rel, \"ROADMAP_STATE_FRONTMATTER\", \"is missing YAML frontmatter\")];\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  return [\n+    ...validateRoadmapStateData(rel, roadmapDir, data, path.dirname(filePath)),\n+    ...validateRoadmapStateSections(rel, frontmatter.body),\n+  ];\n+}\n+\n+/**\n+ * Validate parsed roadmap state frontmatter.\n+ *\n+ * @param {string} rel - Repository-relative state file path.\n+ * @param {string} roadmapDir - Roadmap folder slug.\n+ * @param {Record<string, unknown>} data - Parsed frontmatter.\n+ * @param {string} dirPath - Absolute roadmap directory path.\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function validateRoadmapStateData(\n+  rel: string,\n+  roadmapDir: string,\n+  data: Record<string, unknown>,\n+  dirPath: string,\n+): Diagnostic[] {\n+  const errors: Diagnostic[] = [];\n+\n+  for (const key of [\n+    \"roadmap\",\n+    \"status\",\n+    \"scope_type\",\n+    \"last_review\",\n+    \"next_review\",\n+    \"last_updated\",\n+    \"last_agent\",\n+    \"documents\",\n+  ]) {\n+    if (data[key] === undefined || data[key] === \"\") {\n+      errors.push(diagnostic(rel, \"ROADMAP_STATE_KEY\", `missing frontmatter key: ${key}`));",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "eb9c00879be9bc7467b0a848f27984054a1bcb38",
      "original_commit_id": "eb9c00879be9bc7467b0a848f27984054a1bcb38",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reject empty `last_agent` values**\n\nThe required-key check only treats `undefined` and `\"\"` as missing, but `parseSimpleYaml` represents blank scalar fields (for example `last_agent:`) as `{}`. Because `last_agent` has no additional validation later in this function, a roadmap state file with an empty `last_agent` currently passes validation, which undermines the metadata contract this checker is supposed to enforce.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:04:52Z",
      "updated_at": "2026-04-28T22:04:52Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157500668",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157500668"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157500668"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157500668/reactions",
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
      "start_line": null,
      "original_start_line": 96,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 97,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 97,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157523749",
      "pull_request_review_id": 4192837794,
      "id": 3157523749,
      "node_id": "PRRC_kwDOSNUxQM68M_0l",
      "diff_hunk": "@@ -0,0 +1,184 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import type { Diagnostic } from \"./diagnostics.js\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+\n+export const roadmapStatuses = new Set([\"active\", \"paused\", \"done\"]);\n+export const roadmapScopeTypes = new Set([\"product\", \"project\", \"program\", \"mixed\"]);\n+export const roadmapDocumentStatuses = new Set([\"pending\", \"in-progress\", \"complete\"]);\n+export const roadmapDocuments = [\n+  [\"strategy\", \"roadmap-strategy.md\"],\n+  [\"board\", \"roadmap-board.md\"],\n+  [\"delivery_plan\", \"delivery-plan.md\"],\n+  [\"stakeholders\", \"stakeholder-map.md\"],\n+  [\"communication_log\", \"communication-log.md\"],\n+  [\"decision_log\", \"decision-log.md\"],\n+] as const;\n+export const requiredRoadmapStateSections = [\"Roadmap\", \"Documents\", \"Review history\", \"Hand-off notes\"];\n+\n+/**\n+ * Find roadmap state files under `roadmaps/<slug>/`.\n+ *\n+ * @returns {string[]} Repository-absolute roadmap state file paths.\n+ */\n+export function roadmapStateFiles(): string[] {\n+  return walkFiles(\"roadmaps\", (filePath) => path.basename(filePath) === \"roadmap-state.md\");\n+}\n+\n+/**\n+ * Validate every roadmap state file in the repository.\n+ *\n+ * The check is intentionally read-only. It only validates roadmap state\n+ * contracts once a roadmap exists; repositories with no `roadmaps/` directory\n+ * pass so the track stays opt-in.\n+ *\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function roadmapStateDiagnostics(): Diagnostic[] {\n+  return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));\n+}\n+\n+/**\n+ * Validate one roadmap state file.\n+ *\n+ * @param {string} filePath - Absolute path to `roadmap-state.md`.\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function validateRoadmapStateFile(filePath: string): Diagnostic[] {\n+  const rel = relativeToRoot(filePath);\n+  const roadmapDir = path.basename(path.dirname(filePath));\n+  const frontmatter = extractFrontmatter(readText(filePath));\n+\n+  if (!frontmatter) {\n+    return [diagnostic(rel, \"ROADMAP_STATE_FRONTMATTER\", \"is missing YAML frontmatter\")];\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  return [\n+    ...validateRoadmapStateData(rel, roadmapDir, data, path.dirname(filePath)),\n+    ...validateRoadmapStateSections(rel, frontmatter.body),\n+  ];\n+}\n+\n+/**\n+ * Validate parsed roadmap state frontmatter.\n+ *\n+ * @param {string} rel - Repository-relative state file path.\n+ * @param {string} roadmapDir - Roadmap folder slug.\n+ * @param {Record<string, unknown>} data - Parsed frontmatter.\n+ * @param {string} dirPath - Absolute roadmap directory path.\n+ * @returns {Diagnostic[]} Structured validation diagnostics.\n+ */\n+export function validateRoadmapStateData(\n+  rel: string,\n+  roadmapDir: string,\n+  data: Record<string, unknown>,\n+  dirPath: string,\n+): Diagnostic[] {\n+  const errors: Diagnostic[] = [];\n+\n+  for (const key of [\n+    \"roadmap\",\n+    \"status\",\n+    \"scope_type\",\n+    \"last_review\",\n+    \"next_review\",\n+    \"last_updated\",\n+    \"last_agent\",\n+    \"documents\",\n+  ]) {\n+    if (data[key] === undefined || data[key] === \"\") {\n+      errors.push(diagnostic(rel, \"ROADMAP_STATE_KEY\", `missing frontmatter key: ${key}`));",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "eb9c00879be9bc7467b0a848f27984054a1bcb38",
      "original_commit_id": "eb9c00879be9bc7467b0a848f27984054a1bcb38",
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
      "body": "Addressed in `97ff135e423cb277d827a9e53dba92e06f7a65f0`.\n\nChanges made:\n- Required roadmap state fields now treat blank YAML scalars parsed as empty objects (`{}`) as missing values.\n- Added a regression test proving `last_agent:` fails validation as `ROADMAP_STATE_KEY`.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:roadmaps -- --json`\n- `npm run verify`\n\nAll passed locally.",
      "created_at": "2026-04-28T22:10:39Z",
      "updated_at": "2026-04-28T22:10:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157523749",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157523749"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/64#discussion_r3157523749"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/64"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157523749/reactions",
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
      "start_line": null,
      "original_start_line": 96,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 97,
      "side": "RIGHT",
      "in_reply_to_id": 3157500668,
      "author_association": "OWNER",
      "original_position": 97,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
