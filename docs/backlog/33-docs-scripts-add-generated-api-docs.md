---
number: 33
kind: pull-request
type: pull-request
type_locked: false
title: "docs(scripts): add generated API docs"
aliases:
  - "docs(scripts): add generated API docs"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/33
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T18:31:28Z
updated_at: 2026-04-28T18:41:44Z
closed_at: 2026-04-28T18:41:42Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:41:42Z
merge_commit_sha: a22d4a33bed05e11155483c7f474f72aa7c0ac70
base_ref: main
head_ref: codex/script-docs
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 59
additions: 1499
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(scripts): add generated API docs

Source: https://github.com/Luis85/agentic-workflow/pull/33

## Body

## Summary
- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.
- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.
- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.

## Dependency justification
- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.
- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.

## Verification
- `npm run verify`

## Known limitations
- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24961086113,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vyoQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961086113",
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
    "created_at": "2026-04-28T18:41:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
      "id": 4345381081,
      "node_id": "PR_kwDOSNUxQM7WcmcQ",
      "number": 33,
      "title": "docs(scripts): add generated API docs",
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
      "created_at": "2026-04-28T18:31:28Z",
      "updated_at": "2026-04-28T18:41:44Z",
      "closed_at": "2026-04-28T18:41:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
        "merged_at": "2026-04-28T18:41:42Z"
      },
      "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24961085496,
    "node_id": "CE_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vwOA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961085496",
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
    "created_at": "2026-04-28T18:41:42Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
      "id": 4345381081,
      "node_id": "PR_kwDOSNUxQM7WcmcQ",
      "number": 33,
      "title": "docs(scripts): add generated API docs",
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
      "created_at": "2026-04-28T18:31:28Z",
      "updated_at": "2026-04-28T18:41:44Z",
      "closed_at": "2026-04-28T18:41:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
        "merged_at": "2026-04-28T18:41:42Z"
      },
      "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24961085458,
    "node_id": "ME_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vwEg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961085458",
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
    "commit_id": "a22d4a33bed05e11155483c7f474f72aa7c0ac70",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a22d4a33bed05e11155483c7f474f72aa7c0ac70",
    "created_at": "2026-04-28T18:41:42Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
      "id": 4345381081,
      "node_id": "PR_kwDOSNUxQM7WcmcQ",
      "number": 33,
      "title": "docs(scripts): add generated API docs",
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
      "created_at": "2026-04-28T18:31:28Z",
      "updated_at": "2026-04-28T18:41:44Z",
      "closed_at": "2026-04-28T18:41:42Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
        "merged_at": "2026-04-28T18:41:42Z"
      },
      "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191490027

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 6ec1055ce2ccfaf4faa9359ee786afd556707f65
- Submitted: 2026-04-28T18:36:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191490027


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `6ec1055ce2`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191517954

- Author: Luis85
- State: COMMENTED
- Commit: b27e674818ae9d2a92fd76c46f25d160f5f5f2dc
- Submitted: 2026-04-28T18:41:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191517954

_No body._

## Review Comments

### Review Comment 3156400644

- Author: chatgpt-codex-connector[bot]
- Path: scripts/fix-script-docs.js
- Line: 13
- Commit: 6ec1055ce2ccfaf4faa9359ee786afd556707f65
- Created: 2026-04-28T18:36:10Z
- Updated: 2026-04-28T18:36:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156400644

```diff
@@ -0,0 +1,20 @@
+import { spawnSync } from "node:child_process";
+
+const result = spawnNpm(["run", "docs:scripts"], {
+  stdio: "inherit",
+  windowsHide: true,
+});
+
+if (result.error) {
+  console.error(result.error.message);
+  process.exit(1);
+}
+
+process.exit(result.status || 0);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat signal-terminated docs generation as a failure**

Exit code propagation here incorrectly reports success when `typedoc` is killed by a signal (for example, CI timeout or OOM kill): `spawnSync` sets `status` to `null`, and `result.status || 0` turns that into `0`. That makes `npm run fix:script-docs` (and therefore `npm run fix`) appear successful even though docs were not regenerated.

Useful? React with 👍 / 👎.

### Review Comment 3156425101

- Author: Luis85
- Path: scripts/fix-script-docs.js
- Line: 13
- Commit: 6ec1055ce2ccfaf4faa9359ee786afd556707f65
- Created: 2026-04-28T18:41:18Z
- Updated: 2026-04-28T18:41:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156425101

```diff
@@ -0,0 +1,20 @@
+import { spawnSync } from "node:child_process";
+
+const result = spawnNpm(["run", "docs:scripts"], {
+  stdio: "inherit",
+  windowsHide: true,
+});
+
+if (result.error) {
+  console.error(result.error.message);
+  process.exit(1);
+}
+
+process.exit(result.status || 0);
```

Addressed in `b27e674`: `fix-script-docs.js` now treats signal-terminated `docs:scripts` runs as failures and exits non-zero when `status` is null.

Verification: `npm run verify` passed after merging `origin/main` and regenerating script docs.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
    "id": 3597821712,
    "node_id": "PR_kwDOSNUxQM7WcmcQ",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
    "number": 33,
    "state": "closed",
    "locked": false,
    "title": "docs(scripts): add generated API docs",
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
    "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
    "created_at": "2026-04-28T18:31:28Z",
    "updated_at": "2026-04-28T18:41:44Z",
    "closed_at": "2026-04-28T18:41:42Z",
    "merged_at": "2026-04-28T18:41:42Z",
    "merge_commit_sha": "a22d4a33bed05e11155483c7f474f72aa7c0ac70",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b27e674818ae9d2a92fd76c46f25d160f5f5f2dc",
    "head": {
      "label": "Luis85:codex/script-docs",
      "ref": "codex/script-docs",
      "sha": "b27e674818ae9d2a92fd76c46f25d160f5f5f2dc",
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
      "sha": "480d2205375762b4c51f9b84cb2ef8b397b4cff8",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/33"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b27e674818ae9d2a92fd76c46f25d160f5f5f2dc"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 59,
    "additions": 1499,
    "deletions": 4
  },
  "comments": [],
  "events": [
    {
      "id": 24961086113,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vyoQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961086113",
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
      "created_at": "2026-04-28T18:41:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "id": 4345381081,
        "node_id": "PR_kwDOSNUxQM7WcmcQ",
        "number": 33,
        "title": "docs(scripts): add generated API docs",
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
        "created_at": "2026-04-28T18:31:28Z",
        "updated_at": "2026-04-28T18:41:44Z",
        "closed_at": "2026-04-28T18:41:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
          "merged_at": "2026-04-28T18:41:42Z"
        },
        "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24961085496,
      "node_id": "CE_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vwOA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961085496",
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
      "created_at": "2026-04-28T18:41:42Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "id": 4345381081,
        "node_id": "PR_kwDOSNUxQM7WcmcQ",
        "number": 33,
        "title": "docs(scripts): add generated API docs",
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
        "created_at": "2026-04-28T18:31:28Z",
        "updated_at": "2026-04-28T18:41:44Z",
        "closed_at": "2026-04-28T18:41:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
          "merged_at": "2026-04-28T18:41:42Z"
        },
        "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24961085458,
      "node_id": "ME_lADOSNUxQM8AAAABAwFA2c8AAAAFz8vwEg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24961085458",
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
      "commit_id": "a22d4a33bed05e11155483c7f474f72aa7c0ac70",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a22d4a33bed05e11155483c7f474f72aa7c0ac70",
      "created_at": "2026-04-28T18:41:42Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
        "id": 4345381081,
        "node_id": "PR_kwDOSNUxQM7WcmcQ",
        "number": 33,
        "title": "docs(scripts): add generated API docs",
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
        "created_at": "2026-04-28T18:31:28Z",
        "updated_at": "2026-04-28T18:41:44Z",
        "closed_at": "2026-04-28T18:41:42Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/33",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/33.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/33.patch",
          "merged_at": "2026-04-28T18:41:42Z"
        },
        "body": "## Summary\n- Add TypeDoc plus the Markdown plugin to generate `docs/scripts/` from JSDoc blocks in `scripts/**/*.js`.\n- Add `npm run docs:scripts`, `npm run check:script-docs`, and `npm run fix:script-docs`, with the docs drift check included in `npm run verify`.\n- Document the JSDoc convention for script helpers and add JSDoc blocks to the shared script helper modules.\n\n## Dependency justification\n- `typedoc` and `typedoc-plugin-markdown` generate Markdown API docs directly from JavaScript JSDoc comments.\n- `@types/node` is scoped to the TypeDoc config so TypeDoc can resolve Node built-in modules while reading plain ESM scripts.\n\n## Verification\n- `npm run verify`\n\n## Known limitations\n- The generated docs cover exported helpers and module surfaces. Top-level CLI scripts should remain thin and delegate reusable behavior to documented helpers.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/33/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191490027,
      "node_id": "PRR_kwDOSNUxQM751Q_r",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `6ec1055ce2`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191490027",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191490027"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33"
        }
      },
      "submitted_at": "2026-04-28T18:36:10Z",
      "commit_id": "6ec1055ce2ccfaf4faa9359ee786afd556707f65"
    },
    {
      "id": 4191517954,
      "node_id": "PRR_kwDOSNUxQM751X0C",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191517954",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/33#pullrequestreview-4191517954"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33"
        }
      },
      "submitted_at": "2026-04-28T18:41:18Z",
      "commit_id": "b27e674818ae9d2a92fd76c46f25d160f5f5f2dc"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156400644",
      "pull_request_review_id": 4191490027,
      "id": 3156400644,
      "node_id": "PRRC_kwDOSNUxQM68ItoE",
      "diff_hunk": "@@ -0,0 +1,20 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+const result = spawnNpm([\"run\", \"docs:scripts\"], {\n+  stdio: \"inherit\",\n+  windowsHide: true,\n+});\n+\n+if (result.error) {\n+  console.error(result.error.message);\n+  process.exit(1);\n+}\n+\n+process.exit(result.status || 0);",
      "path": "scripts/fix-script-docs.js",
      "commit_id": "6ec1055ce2ccfaf4faa9359ee786afd556707f65",
      "original_commit_id": "6ec1055ce2ccfaf4faa9359ee786afd556707f65",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat signal-terminated docs generation as a failure**\n\nExit code propagation here incorrectly reports success when `typedoc` is killed by a signal (for example, CI timeout or OOM kill): `spawnSync` sets `status` to `null`, and `result.status || 0` turns that into `0`. That makes `npm run fix:script-docs` (and therefore `npm run fix`) appear successful even though docs were not regenerated.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T18:36:10Z",
      "updated_at": "2026-04-28T18:36:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156400644",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156400644"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156400644"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156400644/reactions",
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
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 13,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 13,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156425101",
      "pull_request_review_id": 4191517954,
      "id": 3156425101,
      "node_id": "PRRC_kwDOSNUxQM68IzmN",
      "diff_hunk": "@@ -0,0 +1,20 @@\n+import { spawnSync } from \"node:child_process\";\n+\n+const result = spawnNpm([\"run\", \"docs:scripts\"], {\n+  stdio: \"inherit\",\n+  windowsHide: true,\n+});\n+\n+if (result.error) {\n+  console.error(result.error.message);\n+  process.exit(1);\n+}\n+\n+process.exit(result.status || 0);",
      "path": "scripts/fix-script-docs.js",
      "commit_id": "6ec1055ce2ccfaf4faa9359ee786afd556707f65",
      "original_commit_id": "6ec1055ce2ccfaf4faa9359ee786afd556707f65",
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
      "body": "Addressed in `b27e674`: `fix-script-docs.js` now treats signal-terminated `docs:scripts` runs as failures and exits non-zero when `status` is null.\n\nVerification: `npm run verify` passed after merging `origin/main` and regenerating script docs.",
      "created_at": "2026-04-28T18:41:18Z",
      "updated_at": "2026-04-28T18:41:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156425101",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156425101"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/33#discussion_r3156425101"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/33"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156425101/reactions",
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
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 13,
      "side": "RIGHT",
      "in_reply_to_id": 3156400644,
      "author_association": "OWNER",
      "original_position": 13,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
