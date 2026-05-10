---
number: 284
kind: pull-request
type: pull-request
type_locked: false
title: "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
aliases:
  - "ci(codeql): enable CodeQL default setup for TypeScript + Actions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/284
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T20:42:52Z
updated_at: 2026-05-03T21:08:03Z
closed_at: 2026-05-03T21:08:01Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T21:08:01Z
merge_commit_sha: b683c1fe7c1f181b56805a9851c18ae58fe3c018
base_ref: main
head_ref: ci/enable-codeql
review_count: 4
review_comments_count: 4
commit_count: 3
changed_files: 3
additions: 60
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# ci(codeql): enable CodeQL default setup for TypeScript + Actions

Source: https://github.com/Luis85/agentic-workflow/pull/284

## Body

## Summary

- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)
- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row
- Registers `workflow:codeql` in `tools/automation-registry.yml`

All action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.

## Test plan

- [ ] `npm run verify` green locally (confirmed)
- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab
- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error

Closes #249
Part of #243

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4367132311

- Author: github-advanced-security[bot]
- Created: 2026-05-03T20:43:44Z
- Updated: 2026-05-03T20:43:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#issuecomment-4367132311

You are seeing this message because GitHub Code Scanning has recently been set up for this repository, or this pull request contains the workflow file for the Code Scanning tool.

### What Enabling Code Scanning Means:

- The 'Security' tab will display more code scanning analysis results (e.g., for the default branch).
- Depending on your configuration and choice of analysis tool, future pull requests will be annotated with code scanning analysis results.
- You will be able to see the analysis results for the pull request's branch on this [overview](/Luis85/agentic-workflow/security/code-scanning?query=pr%3A284+is%3Aopen) once the scans have completed and the checks have passed.

For more information about GitHub Code Scanning, check out [the documentation](https://docs.github.com/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning).

## Issue Events

```json
[
  {
    "id": 25112642372,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSDRA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642372",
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
    "created_at": "2026-05-03T21:08:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
      "id": 4372923710,
      "node_id": "PR_kwDOSNUxQM7X0tCn",
      "number": 284,
      "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
      "comments": 1,
      "created_at": "2026-05-03T20:42:52Z",
      "updated_at": "2026-05-03T21:08:03Z",
      "closed_at": "2026-05-03T21:08:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
        "merged_at": "2026-05-03T21:08:01Z"
      },
      "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112642043,
    "node_id": "CE_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSB-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642043",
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
    "created_at": "2026-05-03T21:08:01Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
      "id": 4372923710,
      "node_id": "PR_kwDOSNUxQM7X0tCn",
      "number": 284,
      "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
      "comments": 1,
      "created_at": "2026-05-03T20:42:52Z",
      "updated_at": "2026-05-03T21:08:03Z",
      "closed_at": "2026-05-03T21:08:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
        "merged_at": "2026-05-03T21:08:01Z"
      },
      "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112642023,
    "node_id": "ME_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSB5w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642023",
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
    "commit_id": "b683c1fe7c1f181b56805a9851c18ae58fe3c018",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b683c1fe7c1f181b56805a9851c18ae58fe3c018",
    "created_at": "2026-05-03T21:08:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
      "id": 4372923710,
      "node_id": "PR_kwDOSNUxQM7X0tCn",
      "number": 284,
      "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
      "comments": 1,
      "created_at": "2026-05-03T20:42:52Z",
      "updated_at": "2026-05-03T21:08:03Z",
      "closed_at": "2026-05-03T21:08:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
        "merged_at": "2026-05-03T21:08:01Z"
      },
      "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216810361

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Submitted: 2026-05-03T20:43:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216810361

_No body._

### Review 4216814187

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Submitted: 2026-05-03T20:44:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216814187


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `cde73e8ac4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216816537

- Author: Luis85
- State: COMMENTED
- Commit: 884d3a5a74c6f5f0a05d1c193d703f6663c54e4f
- Submitted: 2026-05-03T20:46:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816537

_No body._

### Review 4216816656

- Author: Luis85
- State: COMMENTED
- Commit: 884d3a5a74c6f5f0a05d1c193d703f6663c54e4f
- Submitted: 2026-05-03T20:46:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816656

_No body._

## Review Comments

### Review Comment 3178736106

- Author: github-advanced-security[bot]
- Path: .github/workflows/codeql.yml
- Line: 25
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Created: 2026-05-03T20:43:11Z
- Updated: 2026-05-03T20:43:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178736106

```diff
@@ -0,0 +1,50 @@
+name: codeql
+
+on:
+  pull_request:
+    branches:
+      - main
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analyze:
+    name: CodeQL (${{ matrix.language }})
+    runs-on: ubuntu-latest
+    permissions:
+      contents: read
+      security-events: write
```

## zizmor / 

permissions without explanatory comments

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/43)

### Review Comment 3178741114

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/codeql.yml
- Line: 45
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Created: 2026-05-03T20:44:58Z
- Updated: 2026-05-03T20:44:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178741114

```diff
@@ -0,0 +1,50 @@
+name: codeql
+
+on:
+  pull_request:
+    branches:
+      - main
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analyze:
+    name: CodeQL (${{ matrix.language }})
+    runs-on: ubuntu-latest
+    permissions:
+      contents: read
+      security-events: write
+    strategy:
+      fail-fast: false
+      matrix:
+        language:
+          - javascript-typescript
+          - actions
+
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+
+      - name: Initialize CodeQL
+        uses: github/codeql-action/init@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
+        with:
+          languages: ${{ matrix.language }}
+
+      - name: Autobuild
+        uses: github/codeql-action/autobuild@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove Autobuild from interpreted-language CodeQL jobs**

Drop the `autobuild` step for this matrix: it only scans `javascript-typescript` and `actions`, which are interpreted targets and should use build mode `none`. Running `github/codeql-action/autobuild` here can fail when no build is detected, causing the analysis job to stop before SARIF upload and leaving PRs/pushes unscanned.

Useful? React with 👍 / 👎.

### Review Comment 3178745192

- Author: Luis85
- Path: .github/workflows/codeql.yml
- Line: 25
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Created: 2026-05-03T20:46:31Z
- Updated: 2026-05-03T20:46:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745192

```diff
@@ -0,0 +1,50 @@
+name: codeql
+
+on:
+  pull_request:
+    branches:
+      - main
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analyze:
+    name: CodeQL (${{ matrix.language }})
+    runs-on: ubuntu-latest
+    permissions:
+      contents: read
+      security-events: write
```

Added  inline comment on , matching the pattern used in .

### Review Comment 3178745414

- Author: Luis85
- Path: .github/workflows/codeql.yml
- Line: 45
- Commit: cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c
- Created: 2026-05-03T20:46:39Z
- Updated: 2026-05-03T20:46:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745414

```diff
@@ -0,0 +1,50 @@
+name: codeql
+
+on:
+  pull_request:
+    branches:
+      - main
+  push:
+    branches:
+      - main
+  schedule:
+    - cron: '23 5 * * 1'
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analyze:
+    name: CodeQL (${{ matrix.language }})
+    runs-on: ubuntu-latest
+    permissions:
+      contents: read
+      security-events: write
+    strategy:
+      fail-fast: false
+      matrix:
+        language:
+          - javascript-typescript
+          - actions
+
+    steps:
+      - name: Checkout
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+
+      - name: Initialize CodeQL
+        uses: github/codeql-action/init@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
+        with:
+          languages: ${{ matrix.language }}
+
+      - name: Autobuild
+        uses: github/codeql-action/autobuild@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
```

Removed autobuild step; added `build-mode: none` to the init step instead. Both `javascript-typescript` and `actions` are interpreted — no build needed.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
    "id": 3620917415,
    "node_id": "PR_kwDOSNUxQM7X0tCn",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
    "number": 284,
    "state": "closed",
    "locked": false,
    "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
    "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T20:42:52Z",
    "updated_at": "2026-05-03T21:08:03Z",
    "closed_at": "2026-05-03T21:08:01Z",
    "merged_at": "2026-05-03T21:08:01Z",
    "merge_commit_sha": "b683c1fe7c1f181b56805a9851c18ae58fe3c018",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c971f9d4561f26b7510c70ee50e988e549f4ccdc",
    "head": {
      "label": "Luis85:ci/enable-codeql",
      "ref": "ci/enable-codeql",
      "sha": "c971f9d4561f26b7510c70ee50e988e549f4ccdc",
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
      "sha": "b4dae85029c3151f217b7f9947629ad048ea33f4",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/284"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/c971f9d4561f26b7510c70ee50e988e549f4ccdc"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 3,
    "additions": 60,
    "deletions": 2
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367132311",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#issuecomment-4367132311",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
      "id": 4367132311,
      "node_id": "IC_kwDOSNUxQM8AAAABBE0mlw",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-03T20:43:44Z",
      "updated_at": "2026-05-03T20:43:44Z",
      "body": "You are seeing this message because GitHub Code Scanning has recently been set up for this repository, or this pull request contains the workflow file for the Code Scanning tool.\n\n### What Enabling Code Scanning Means:\n\n- The 'Security' tab will display more code scanning analysis results (e.g., for the default branch).\n- Depending on your configuration and choice of analysis tool, future pull requests will be annotated with code scanning analysis results.\n- You will be able to see the analysis results for the pull request's branch on this [overview](/Luis85/agentic-workflow/security/code-scanning?query=pr%3A284+is%3Aopen) once the scans have completed and the checks have passed.\n\nFor more information about GitHub Code Scanning, check out [the documentation](https://docs.github.com/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning).\n",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367132311/reactions",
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
      "id": 25112642372,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSDRA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642372",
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
      "created_at": "2026-05-03T21:08:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "id": 4372923710,
        "node_id": "PR_kwDOSNUxQM7X0tCn",
        "number": 284,
        "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
        "comments": 1,
        "created_at": "2026-05-03T20:42:52Z",
        "updated_at": "2026-05-03T21:08:03Z",
        "closed_at": "2026-05-03T21:08:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
          "merged_at": "2026-05-03T21:08:01Z"
        },
        "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112642043,
      "node_id": "CE_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSB-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642043",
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
      "created_at": "2026-05-03T21:08:01Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "id": 4372923710,
        "node_id": "PR_kwDOSNUxQM7X0tCn",
        "number": 284,
        "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
        "comments": 1,
        "created_at": "2026-05-03T20:42:52Z",
        "updated_at": "2026-05-03T21:08:03Z",
        "closed_at": "2026-05-03T21:08:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
          "merged_at": "2026-05-03T21:08:01Z"
        },
        "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112642023,
      "node_id": "ME_lADOSNUxQM8AAAABBKWFPs8AAAAF2NSB5w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112642023",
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
      "commit_id": "b683c1fe7c1f181b56805a9851c18ae58fe3c018",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b683c1fe7c1f181b56805a9851c18ae58fe3c018",
      "created_at": "2026-05-03T21:08:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
        "id": 4372923710,
        "node_id": "PR_kwDOSNUxQM7X0tCn",
        "number": 284,
        "title": "ci(codeql): enable CodeQL default setup for TypeScript + Actions",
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
        "comments": 1,
        "created_at": "2026-05-03T20:42:52Z",
        "updated_at": "2026-05-03T21:08:03Z",
        "closed_at": "2026-05-03T21:08:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/284",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/284.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/284.patch",
          "merged_at": "2026-05-03T21:08:01Z"
        },
        "body": "## Summary\n\n- Adds `.github/workflows/codeql.yml` — explicit pinned CodeQL workflow for `javascript-typescript` (TypeScript scripts) and `actions` (GitHub Actions workflows)\n- Updates `docs/security-ci.md`: adds CodeQL to the workflow table, moves it from Deferred to Implemented in the posture map, and refreshes the repository settings checklist row\n- Registers `workflow:codeql` in `tools/automation-registry.yml`\n\nAll action refs are SHA-pinned at `95e58e9a2cdfd71adc6e0353d5c52f41a045d225` (codeql-action v4.35.2), consistent with the existing `zizmor.yml` pin.\n\n## Test plan\n\n- [ ] `npm run verify` green locally (confirmed)\n- [ ] CodeQL workflow runs on this PR and produces results in the Security → Code scanning tab\n- [ ] Both `javascript-typescript` and `actions` matrix jobs complete without error\n\nCloses #249\nPart of #243\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/284/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216810361,
      "node_id": "PRR_kwDOSNUxQM77V2t5",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216810361",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216810361"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "submitted_at": "2026-05-03T20:43:11Z",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c"
    },
    {
      "id": 4216814187,
      "node_id": "PRR_kwDOSNUxQM77V3pr",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `cde73e8ac4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216814187",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216814187"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "submitted_at": "2026-05-03T20:44:58Z",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c"
    },
    {
      "id": 4216816537,
      "node_id": "PRR_kwDOSNUxQM77V4OZ",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816537",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816537"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "submitted_at": "2026-05-03T20:46:31Z",
      "commit_id": "884d3a5a74c6f5f0a05d1c193d703f6663c54e4f"
    },
    {
      "id": 4216816656,
      "node_id": "PRR_kwDOSNUxQM77V4QQ",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816656",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#pullrequestreview-4216816656"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "submitted_at": "2026-05-03T20:46:39Z",
      "commit_id": "884d3a5a74c6f5f0a05d1c193d703f6663c54e4f"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178736106",
      "pull_request_review_id": 4216810361,
      "id": 3178736106,
      "node_id": "PRRC_kwDOSNUxQM69d6nq",
      "diff_hunk": "@@ -0,0 +1,50 @@\n+name: codeql\n+\n+on:\n+  pull_request:\n+    branches:\n+      - main\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analyze:\n+    name: CodeQL (${{ matrix.language }})\n+    runs-on: ubuntu-latest\n+    permissions:\n+      contents: read\n+      security-events: write",
      "path": ".github/workflows/codeql.yml",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
      "original_commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\npermissions without explanatory comments\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/43)",
      "created_at": "2026-05-03T20:43:11Z",
      "updated_at": "2026-05-03T20:43:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178736106",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178736106"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178736106"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178736106/reactions",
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
      "original_line": 25,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 25,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178741114",
      "pull_request_review_id": 4216814187,
      "id": 3178741114,
      "node_id": "PRRC_kwDOSNUxQM69d716",
      "diff_hunk": "@@ -0,0 +1,50 @@\n+name: codeql\n+\n+on:\n+  pull_request:\n+    branches:\n+      - main\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analyze:\n+    name: CodeQL (${{ matrix.language }})\n+    runs-on: ubuntu-latest\n+    permissions:\n+      contents: read\n+      security-events: write\n+    strategy:\n+      fail-fast: false\n+      matrix:\n+        language:\n+          - javascript-typescript\n+          - actions\n+\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+\n+      - name: Initialize CodeQL\n+        uses: github/codeql-action/init@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2\n+        with:\n+          languages: ${{ matrix.language }}\n+\n+      - name: Autobuild\n+        uses: github/codeql-action/autobuild@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2",
      "path": ".github/workflows/codeql.yml",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
      "original_commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove Autobuild from interpreted-language CodeQL jobs**\n\nDrop the `autobuild` step for this matrix: it only scans `javascript-typescript` and `actions`, which are interpreted targets and should use build mode `none`. Running `github/codeql-action/autobuild` here can fail when no build is detected, causing the analysis job to stop before SARIF upload and leaving PRs/pushes unscanned.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T20:44:58Z",
      "updated_at": "2026-05-03T20:44:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178741114",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178741114"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178741114"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178741114/reactions",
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
      "original_start_line": 44,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 45,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 45,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745192",
      "pull_request_review_id": 4216816537,
      "id": 3178745192,
      "node_id": "PRRC_kwDOSNUxQM69d81o",
      "diff_hunk": "@@ -0,0 +1,50 @@\n+name: codeql\n+\n+on:\n+  pull_request:\n+    branches:\n+      - main\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analyze:\n+    name: CodeQL (${{ matrix.language }})\n+    runs-on: ubuntu-latest\n+    permissions:\n+      contents: read\n+      security-events: write",
      "path": ".github/workflows/codeql.yml",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
      "original_commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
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
      "body": "Added  inline comment on , matching the pattern used in .",
      "created_at": "2026-05-03T20:46:31Z",
      "updated_at": "2026-05-03T20:46:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745192",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745192"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745192"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745192/reactions",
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
      "original_line": 25,
      "side": "RIGHT",
      "in_reply_to_id": 3178736106,
      "author_association": "OWNER",
      "original_position": 25,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745414",
      "pull_request_review_id": 4216816656,
      "id": 3178745414,
      "node_id": "PRRC_kwDOSNUxQM69d85G",
      "diff_hunk": "@@ -0,0 +1,50 @@\n+name: codeql\n+\n+on:\n+  pull_request:\n+    branches:\n+      - main\n+  push:\n+    branches:\n+      - main\n+  schedule:\n+    - cron: '23 5 * * 1'\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analyze:\n+    name: CodeQL (${{ matrix.language }})\n+    runs-on: ubuntu-latest\n+    permissions:\n+      contents: read\n+      security-events: write\n+    strategy:\n+      fail-fast: false\n+      matrix:\n+        language:\n+          - javascript-typescript\n+          - actions\n+\n+    steps:\n+      - name: Checkout\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+\n+      - name: Initialize CodeQL\n+        uses: github/codeql-action/init@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2\n+        with:\n+          languages: ${{ matrix.language }}\n+\n+      - name: Autobuild\n+        uses: github/codeql-action/autobuild@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2",
      "path": ".github/workflows/codeql.yml",
      "commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
      "original_commit_id": "cde73e8ac463ad8ebadaa4ab15d7dfd579e7c43c",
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
      "body": "Removed autobuild step; added `build-mode: none` to the init step instead. Both `javascript-typescript` and `actions` are interpreted — no build needed.",
      "created_at": "2026-05-03T20:46:39Z",
      "updated_at": "2026-05-03T20:46:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745414",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745414"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/284#discussion_r3178745414"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/284"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178745414/reactions",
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
      "original_start_line": 44,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 45,
      "side": "RIGHT",
      "in_reply_to_id": 3178741114,
      "author_association": "OWNER",
      "original_position": 45,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
