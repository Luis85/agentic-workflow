---
number: 52
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Improve doctor readiness checks"
aliases:
  - "[codex] Improve doctor readiness checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/52
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T20:50:04Z
updated_at: 2026-04-28T21:06:04Z
closed_at: 2026-04-28T21:06:02Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:06:01Z
merge_commit_sha: 119291405a17b5fb89ac6aa5edd11ae21f1e4d5f
base_ref: main
head_ref: codex/doctor-ci-readiness
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 11
additions: 423
deletions: 28
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# [codex] Improve doctor readiness checks

Source: https://github.com/Luis85/agentic-workflow/pull/52

## Body

## Summary
- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.
- Make `doctor` report verify workflow and Pages workflow readiness directly.
- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.
- Regenerate script API docs.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run doctor`
- `npm run verify`

## Notes
- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24965610492,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwyzR88AAAAF0BD7_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965610492",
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
    "created_at": "2026-04-28T21:06:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
      "id": 4346131271,
      "node_id": "PR_kwDOSNUxQM7WfDyn",
      "number": 52,
      "title": "[codex] Improve doctor readiness checks",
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
      "created_at": "2026-04-28T20:50:04Z",
      "updated_at": "2026-04-28T21:06:04Z",
      "closed_at": "2026-04-28T21:06:02Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
        "merged_at": "2026-04-28T21:06:01Z"
      },
      "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24965609437,
    "node_id": "CE_lADOSNUxQM8AAAABAwyzR88AAAAF0BD33Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965609437",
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
    "created_at": "2026-04-28T21:06:02Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
      "id": 4346131271,
      "node_id": "PR_kwDOSNUxQM7WfDyn",
      "number": 52,
      "title": "[codex] Improve doctor readiness checks",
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
      "created_at": "2026-04-28T20:50:04Z",
      "updated_at": "2026-04-28T21:06:04Z",
      "closed_at": "2026-04-28T21:06:02Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
        "merged_at": "2026-04-28T21:06:01Z"
      },
      "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24965609402,
    "node_id": "ME_lADOSNUxQM8AAAABAwyzR88AAAAF0BD3ug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965609402",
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
    "commit_id": "119291405a17b5fb89ac6aa5edd11ae21f1e4d5f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/119291405a17b5fb89ac6aa5edd11ae21f1e4d5f",
    "created_at": "2026-04-28T21:06:02Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
      "id": 4346131271,
      "node_id": "PR_kwDOSNUxQM7WfDyn",
      "number": 52,
      "title": "[codex] Improve doctor readiness checks",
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
      "created_at": "2026-04-28T20:50:04Z",
      "updated_at": "2026-04-28T21:06:04Z",
      "closed_at": "2026-04-28T21:06:02Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
        "merged_at": "2026-04-28T21:06:01Z"
      },
      "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24965150892,
    "node_id": "RFRE_lADOSNUxQM8AAAABAwyzR88AAAAF0An4rA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965150892",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-28T20:51:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
      "id": 4346131271,
      "node_id": "PR_kwDOSNUxQM7WfDyn",
      "number": 52,
      "title": "[codex] Improve doctor readiness checks",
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
      "created_at": "2026-04-28T20:50:04Z",
      "updated_at": "2026-04-28T21:06:04Z",
      "closed_at": "2026-04-28T21:06:02Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
        "merged_at": "2026-04-28T21:06:01Z"
      },
      "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192326357

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b226a408e766ed45ee79b33279909c1d19007ec3
- Submitted: 2026-04-28T20:54:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192326357


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b226a408e7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192375543

- Author: Luis85
- State: COMMENTED
- Commit: cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf
- Submitted: 2026-04-28T21:00:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192375543

_No body._

## Review Comments

### Review Comment 3157124622

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/doctor.ts
- Line: 41
- Commit: cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf
- Created: 2026-04-28T20:54:37Z
- Updated: 2026-04-28T20:54:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157124622

```diff
@@ -0,0 +1,130 @@
+import fs from "node:fs";
+import path from "node:path";
+
+export type CheckStatus = "pass" | "warn" | "fail";
+
+export type CheckResult = {
+  name: string;
+  status: CheckStatus;
+  detail: string;
+  hint?: string;
+};
+
+type PackageJson = {
+  dependencies?: Record<string, string>;
+  devDependencies?: Record<string, string>;
+  optionalDependencies?: Record<string, string>;
+};
+
+type WorkflowContract = {
+  name: string;
+  filePath: string;
+  requiredMarkers: string[];
+  hint: string;
+};
+
+const workflowContracts: WorkflowContract[] = [
+  {
+    name: "verify workflow",
+    filePath: ".github/workflows/verify.yml",
+    requiredMarkers: ["actions/checkout", "actions/setup-node", "cache: npm", "npm ci", "npm run verify"],
+    hint: "restore the verify workflow contract so CI mirrors the local verify gate",
+  },
+  {
+    name: "pages workflow",
+    filePath: ".github/workflows/pages.yml",
+    requiredMarkers: [
+      "actions/configure-pages",
+      "actions/upload-pages-artifact",
+      "actions/deploy-pages",
+      "path: sites",
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require checkout in pages workflow contract**

The `pages workflow` readiness markers do not include `actions/checkout`, so `workflowReadinessChecks` can report this workflow as ready even if checkout is removed. In this repository’s Pages flow, `actions/upload-pages-artifact` uploads `path: sites`, which depends on repository files being present; without checkout the workflow will fail at runtime while `doctor` still passes. Add checkout to the required markers so this guard actually catches that regression.

Useful? React with 👍 / 👎.

### Review Comment 3157166431

- Author: Luis85
- Path: scripts/lib/doctor.ts
- Line: 41
- Commit: cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf
- Created: 2026-04-28T21:00:12Z
- Updated: 2026-04-28T21:00:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157166431

```diff
@@ -0,0 +1,130 @@
+import fs from "node:fs";
+import path from "node:path";
+
+export type CheckStatus = "pass" | "warn" | "fail";
+
+export type CheckResult = {
+  name: string;
+  status: CheckStatus;
+  detail: string;
+  hint?: string;
+};
+
+type PackageJson = {
+  dependencies?: Record<string, string>;
+  devDependencies?: Record<string, string>;
+  optionalDependencies?: Record<string, string>;
+};
+
+type WorkflowContract = {
+  name: string;
+  filePath: string;
+  requiredMarkers: string[];
+  hint: string;
+};
+
+const workflowContracts: WorkflowContract[] = [
+  {
+    name: "verify workflow",
+    filePath: ".github/workflows/verify.yml",
+    requiredMarkers: ["actions/checkout", "actions/setup-node", "cache: npm", "npm ci", "npm run verify"],
+    hint: "restore the verify workflow contract so CI mirrors the local verify gate",
+  },
+  {
+    name: "pages workflow",
+    filePath: ".github/workflows/pages.yml",
+    requiredMarkers: [
+      "actions/configure-pages",
+      "actions/upload-pages-artifact",
+      "actions/deploy-pages",
+      "path: sites",
```

Addressed in `cf58e6c`: the Pages workflow readiness contract now requires `actions/checkout`, and the test suite includes a regression case where Pages uploads `sites/` without checkout.

Verification: `npm run typecheck:scripts`, `npm run test:scripts`, and `npm run verify` passed locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
    "id": 3598466215,
    "node_id": "PR_kwDOSNUxQM7WfDyn",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
    "number": 52,
    "state": "closed",
    "locked": false,
    "title": "[codex] Improve doctor readiness checks",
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
    "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
    "created_at": "2026-04-28T20:50:04Z",
    "updated_at": "2026-04-28T21:06:04Z",
    "closed_at": "2026-04-28T21:06:02Z",
    "merged_at": "2026-04-28T21:06:01Z",
    "merge_commit_sha": "119291405a17b5fb89ac6aa5edd11ae21f1e4d5f",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf",
    "head": {
      "label": "Luis85:codex/doctor-ci-readiness",
      "ref": "codex/doctor-ci-readiness",
      "sha": "cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/52"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 11,
    "additions": 423,
    "deletions": 28
  },
  "comments": [],
  "events": [
    {
      "id": 24965610492,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwyzR88AAAAF0BD7_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965610492",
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
      "created_at": "2026-04-28T21:06:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "id": 4346131271,
        "node_id": "PR_kwDOSNUxQM7WfDyn",
        "number": 52,
        "title": "[codex] Improve doctor readiness checks",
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
        "created_at": "2026-04-28T20:50:04Z",
        "updated_at": "2026-04-28T21:06:04Z",
        "closed_at": "2026-04-28T21:06:02Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
          "merged_at": "2026-04-28T21:06:01Z"
        },
        "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24965609437,
      "node_id": "CE_lADOSNUxQM8AAAABAwyzR88AAAAF0BD33Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965609437",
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
      "created_at": "2026-04-28T21:06:02Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "id": 4346131271,
        "node_id": "PR_kwDOSNUxQM7WfDyn",
        "number": 52,
        "title": "[codex] Improve doctor readiness checks",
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
        "created_at": "2026-04-28T20:50:04Z",
        "updated_at": "2026-04-28T21:06:04Z",
        "closed_at": "2026-04-28T21:06:02Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
          "merged_at": "2026-04-28T21:06:01Z"
        },
        "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24965609402,
      "node_id": "ME_lADOSNUxQM8AAAABAwyzR88AAAAF0BD3ug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965609402",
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
      "commit_id": "119291405a17b5fb89ac6aa5edd11ae21f1e4d5f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/119291405a17b5fb89ac6aa5edd11ae21f1e4d5f",
      "created_at": "2026-04-28T21:06:02Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "id": 4346131271,
        "node_id": "PR_kwDOSNUxQM7WfDyn",
        "number": 52,
        "title": "[codex] Improve doctor readiness checks",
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
        "created_at": "2026-04-28T20:50:04Z",
        "updated_at": "2026-04-28T21:06:04Z",
        "closed_at": "2026-04-28T21:06:02Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
          "merged_at": "2026-04-28T21:06:01Z"
        },
        "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24965150892,
      "node_id": "RFRE_lADOSNUxQM8AAAABAwyzR88AAAAF0An4rA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24965150892",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-28T20:51:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
        "id": 4346131271,
        "node_id": "PR_kwDOSNUxQM7WfDyn",
        "number": 52,
        "title": "[codex] Improve doctor readiness checks",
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
        "created_at": "2026-04-28T20:50:04Z",
        "updated_at": "2026-04-28T21:06:04Z",
        "closed_at": "2026-04-28T21:06:02Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/52",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/52.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/52.patch",
          "merged_at": "2026-04-28T21:06:01Z"
        },
        "body": "## Summary\n- Add tested `doctor` helpers for dependency and GitHub workflow readiness checks.\n- Make `doctor` report verify workflow and Pages workflow readiness directly.\n- Improve dependency setup hints so lockfile-backed repos point users and agents at `npm ci`.\n- Regenerate script API docs.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run doctor`\n- `npm run verify`\n\n## Notes\n- No linked issue or spec task was provided; this is a focused scripts/tooling improvement for the template quality harness.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/52/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192326357,
      "node_id": "PRR_kwDOSNUxQM754dLV",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b226a408e7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192326357",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192326357"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52"
        }
      },
      "submitted_at": "2026-04-28T20:54:37Z",
      "commit_id": "b226a408e766ed45ee79b33279909c1d19007ec3"
    },
    {
      "id": 4192375543,
      "node_id": "PRR_kwDOSNUxQM754pL3",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192375543",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/52#pullrequestreview-4192375543"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52"
        }
      },
      "submitted_at": "2026-04-28T21:00:12Z",
      "commit_id": "cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157124622",
      "pull_request_review_id": 4192326357,
      "id": 3157124622,
      "node_id": "PRRC_kwDOSNUxQM68LeYO",
      "diff_hunk": "@@ -0,0 +1,130 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+\n+export type CheckStatus = \"pass\" | \"warn\" | \"fail\";\n+\n+export type CheckResult = {\n+  name: string;\n+  status: CheckStatus;\n+  detail: string;\n+  hint?: string;\n+};\n+\n+type PackageJson = {\n+  dependencies?: Record<string, string>;\n+  devDependencies?: Record<string, string>;\n+  optionalDependencies?: Record<string, string>;\n+};\n+\n+type WorkflowContract = {\n+  name: string;\n+  filePath: string;\n+  requiredMarkers: string[];\n+  hint: string;\n+};\n+\n+const workflowContracts: WorkflowContract[] = [\n+  {\n+    name: \"verify workflow\",\n+    filePath: \".github/workflows/verify.yml\",\n+    requiredMarkers: [\"actions/checkout\", \"actions/setup-node\", \"cache: npm\", \"npm ci\", \"npm run verify\"],\n+    hint: \"restore the verify workflow contract so CI mirrors the local verify gate\",\n+  },\n+  {\n+    name: \"pages workflow\",\n+    filePath: \".github/workflows/pages.yml\",\n+    requiredMarkers: [\n+      \"actions/configure-pages\",\n+      \"actions/upload-pages-artifact\",\n+      \"actions/deploy-pages\",\n+      \"path: sites\",",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf",
      "original_commit_id": "b226a408e766ed45ee79b33279909c1d19007ec3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require checkout in pages workflow contract**\n\nThe `pages workflow` readiness markers do not include `actions/checkout`, so `workflowReadinessChecks` can report this workflow as ready even if checkout is removed. In this repository’s Pages flow, `actions/upload-pages-artifact` uploads `path: sites`, which depends on repository files being present; without checkout the workflow will fail at runtime while `doctor` still passes. Add checkout to the required markers so this guard actually catches that regression.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T20:54:37Z",
      "updated_at": "2026-04-28T20:54:37Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157124622",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157124622"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157124622"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157124622/reactions",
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
      "start_line": 36,
      "original_start_line": 36,
      "start_side": "RIGHT",
      "line": 41,
      "original_line": 40,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 40,
      "position": 41,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157166431",
      "pull_request_review_id": 4192375543,
      "id": 3157166431,
      "node_id": "PRRC_kwDOSNUxQM68Lolf",
      "diff_hunk": "@@ -0,0 +1,130 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+\n+export type CheckStatus = \"pass\" | \"warn\" | \"fail\";\n+\n+export type CheckResult = {\n+  name: string;\n+  status: CheckStatus;\n+  detail: string;\n+  hint?: string;\n+};\n+\n+type PackageJson = {\n+  dependencies?: Record<string, string>;\n+  devDependencies?: Record<string, string>;\n+  optionalDependencies?: Record<string, string>;\n+};\n+\n+type WorkflowContract = {\n+  name: string;\n+  filePath: string;\n+  requiredMarkers: string[];\n+  hint: string;\n+};\n+\n+const workflowContracts: WorkflowContract[] = [\n+  {\n+    name: \"verify workflow\",\n+    filePath: \".github/workflows/verify.yml\",\n+    requiredMarkers: [\"actions/checkout\", \"actions/setup-node\", \"cache: npm\", \"npm ci\", \"npm run verify\"],\n+    hint: \"restore the verify workflow contract so CI mirrors the local verify gate\",\n+  },\n+  {\n+    name: \"pages workflow\",\n+    filePath: \".github/workflows/pages.yml\",\n+    requiredMarkers: [\n+      \"actions/configure-pages\",\n+      \"actions/upload-pages-artifact\",\n+      \"actions/deploy-pages\",\n+      \"path: sites\",",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "cf58e6cc1302b5b156a947ad7cfe8e32205a9cbf",
      "original_commit_id": "b226a408e766ed45ee79b33279909c1d19007ec3",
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
      "body": "Addressed in `cf58e6c`: the Pages workflow readiness contract now requires `actions/checkout`, and the test suite includes a regression case where Pages uploads `sites/` without checkout.\n\nVerification: `npm run typecheck:scripts`, `npm run test:scripts`, and `npm run verify` passed locally.",
      "created_at": "2026-04-28T21:00:12Z",
      "updated_at": "2026-04-28T21:00:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157166431",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157166431"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/52#discussion_r3157166431"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/52"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157166431/reactions",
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
      "start_line": 36,
      "original_start_line": 36,
      "start_side": "RIGHT",
      "line": 41,
      "original_line": 40,
      "side": "RIGHT",
      "in_reply_to_id": 3157124622,
      "author_association": "OWNER",
      "original_position": 40,
      "position": 41,
      "subject_type": "line"
    }
  ]
}
```

</details>
