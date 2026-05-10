---
number: 268
kind: pull-request
type: pull-request
type_locked: false
title: "ci(bot): narrow issue-breakdown placeholder permissions"
aliases:
  - "ci(bot): narrow issue-breakdown placeholder permissions"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/268
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T17:09:48Z
updated_at: 2026-05-03T17:14:02Z
closed_at: 2026-05-03T17:12:07Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:12:07Z
merge_commit_sha: b4fbfcae42048080583df67074c3fdc1950753a8
base_ref: main
head_ref: ci/issue-breakdown-bot-narrow-perms
review_count: 3
review_comments_count: 4
commit_count: 1
changed_files: 3
additions: 64
deletions: 42
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# ci(bot): narrow issue-breakdown placeholder permissions

Source: https://github.com/Luis85/agentic-workflow/pull/268

## Body

## Summary

- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.
- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.
- Updated operator notes and the automation registry entry to document the permission gate.

Closes #247.

## Verification

- `npm run verify:changed` passed.
- `npm ci` completed successfully in the worktree.
- `npm run verify` passed.
- `git diff --check` passed.

## Skipped

- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25110103640,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3GWA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103640",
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
    "created_at": "2026-05-03T17:12:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
      "id": 4372438370,
      "node_id": "PR_kwDOSNUxQM7XzRtC",
      "number": 268,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
      "created_at": "2026-05-03T17:09:48Z",
      "updated_at": "2026-05-03T17:14:02Z",
      "closed_at": "2026-05-03T17:12:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
        "merged_at": "2026-05-03T17:12:07Z"
      },
      "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110103438,
    "node_id": "CE_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3Fjg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103438",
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
    "created_at": "2026-05-03T17:12:07Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
      "id": 4372438370,
      "node_id": "PR_kwDOSNUxQM7XzRtC",
      "number": 268,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
      "created_at": "2026-05-03T17:09:48Z",
      "updated_at": "2026-05-03T17:14:02Z",
      "closed_at": "2026-05-03T17:12:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
        "merged_at": "2026-05-03T17:12:07Z"
      },
      "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110103427,
    "node_id": "ME_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3Fgw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103427",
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
    "commit_id": "b4fbfcae42048080583df67074c3fdc1950753a8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b4fbfcae42048080583df67074c3fdc1950753a8",
    "created_at": "2026-05-03T17:12:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
      "id": 4372438370,
      "node_id": "PR_kwDOSNUxQM7XzRtC",
      "number": 268,
      "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
      "created_at": "2026-05-03T17:09:48Z",
      "updated_at": "2026-05-03T17:14:02Z",
      "closed_at": "2026-05-03T17:12:07Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
        "merged_at": "2026-05-03T17:12:07Z"
      },
      "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216603154

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Submitted: 2026-05-03T17:10:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216603154

_No body._

### Review 4216606574

- Author: Luis85
- State: COMMENTED
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Submitted: 2026-05-03T17:14:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606574

_No body._

### Review 4216606595

- Author: Luis85
- State: COMMENTED
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Submitted: 2026-05-03T17:14:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606595

_No body._

## Review Comments

### Review Comment 3178472679

- Author: github-advanced-security[bot]
- Path: .github/workflows/issue-breakdown-bot.yml
- Line: 75
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Created: 2026-05-03T17:10:02Z
- Updated: 2026-05-03T17:10:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472679

```diff
@@ -23,14 +24,55 @@
   cancel-in-progress: false
 
 jobs:
+  placeholder:
+    name: Notify operator that runner is disabled
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'
+    runs-on: ubuntu-latest
+    permissions:
+      issues: write
+    steps:
+      - name: Notify operator that the runner is disabled
+        env:
+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
+          ISSUE_NUMBER: ${{ github.event.issue.number }}
+          REPO: ${{ github.repository }}
+          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
+        run: |
+          set -euo pipefail
+          body=$(cat <<'EOF'
+          The `breakdown-me` label was received and the issue-breakdown-bot workflow ran, but the branch/PR runner is disabled. The default path only has `issues: write` permission and cannot push branches or open pull requests.
+
+          To enable the bot end-to-end:
+
+          1. Replace the guarded `Refuse until a model runner is wired` step in `.github/workflows/issue-breakdown-bot.yml` with your team's preferred Claude Code action (e.g. `anthropics/claude-code-action`), pointing it at `agents/operational/issue-breakdown-bot/PROMPT.md` and the issue payload from `${GITHUB_EVENT_PATH}`.
+          2. Add the `ANTHROPIC_API_KEY` (or equivalent) secret to the repository.
+          3. Set repository variable `ISSUE_BREAKDOWN_BOT_ENABLED=true`.
+          4. Re-apply the `breakdown-me` label to re-trigger.
+
+          In the meantime, the interactive conductor still works locally:
+
+          ```
+          /issue:breakdown <issue-number>
+          ```
+
+          See `agents/operational/issue-breakdown-bot/README.md` for the full setup checklist and `docs/issue-breakdown-track.md` for the track methodology.
+          EOF
+          )
+          gh issue comment "${ISSUE_NUMBER}" --repo "${REPO}" --body "${body}
+
+          ---
+          Workflow run: ${RUN_URL}"
+
   decompose:
     name: Decompose issue into draft PRs
-    if: github.event.label.name == 'breakdown-me'
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'
     runs-on: ubuntu-latest
     permissions:
       contents: write          # branch push for feat/* + chore/* (never main / develop)
       issues: write             # comment + edit body + remove label
       pull-requests: write      # gh pr create
+    env:
+      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

## zizmor / 

secrets referenced without a dedicated environment

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/42)

### Review Comment 3178472682

- Author: github-advanced-security[bot]
- Path: .github/workflows/issue-breakdown-bot.yml
- Line: 32
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Created: 2026-05-03T17:10:02Z
- Updated: 2026-05-03T17:10:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472682

```diff
@@ -23,14 +24,55 @@
   cancel-in-progress: false
 
 jobs:
+  placeholder:
+    name: Notify operator that runner is disabled
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'
+    runs-on: ubuntu-latest
+    permissions:
+      issues: write
```

## zizmor / 

permissions without explanatory comments

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/41)

### Review Comment 3178477501

- Author: Luis85
- Path: .github/workflows/issue-breakdown-bot.yml
- Line: 32
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Created: 2026-05-03T17:14:01Z
- Updated: 2026-05-03T17:14:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477501

```diff
@@ -23,14 +24,55 @@
   cancel-in-progress: false
 
 jobs:
+  placeholder:
+    name: Notify operator that runner is disabled
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'
+    runs-on: ubuntu-latest
+    permissions:
+      issues: write
```

Addressed in follow-up commit eeef59e11adb87dc81299189a50afdd3ff7e554e, now on PR #269. The placeholder job's `issues: write` permission now has an inline explanation. Verification: `npm run verify:changed`, `npm run verify`, and `git diff --check` passed.

### Review Comment 3178477549

- Author: Luis85
- Path: .github/workflows/issue-breakdown-bot.yml
- Line: 75
- Commit: 1064625ba4acabcd2bf8faa0d220861044fc50a5
- Created: 2026-05-03T17:14:02Z
- Updated: 2026-05-03T17:14:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477549

```diff
@@ -23,14 +24,55 @@
   cancel-in-progress: false
 
 jobs:
+  placeholder:
+    name: Notify operator that runner is disabled
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'
+    runs-on: ubuntu-latest
+    permissions:
+      issues: write
+    steps:
+      - name: Notify operator that the runner is disabled
+        env:
+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
+          ISSUE_NUMBER: ${{ github.event.issue.number }}
+          REPO: ${{ github.repository }}
+          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
+        run: |
+          set -euo pipefail
+          body=$(cat <<'EOF'
+          The `breakdown-me` label was received and the issue-breakdown-bot workflow ran, but the branch/PR runner is disabled. The default path only has `issues: write` permission and cannot push branches or open pull requests.
+
+          To enable the bot end-to-end:
+
+          1. Replace the guarded `Refuse until a model runner is wired` step in `.github/workflows/issue-breakdown-bot.yml` with your team's preferred Claude Code action (e.g. `anthropics/claude-code-action`), pointing it at `agents/operational/issue-breakdown-bot/PROMPT.md` and the issue payload from `${GITHUB_EVENT_PATH}`.
+          2. Add the `ANTHROPIC_API_KEY` (or equivalent) secret to the repository.
+          3. Set repository variable `ISSUE_BREAKDOWN_BOT_ENABLED=true`.
+          4. Re-apply the `breakdown-me` label to re-trigger.
+
+          In the meantime, the interactive conductor still works locally:
+
+          ```
+          /issue:breakdown <issue-number>
+          ```
+
+          See `agents/operational/issue-breakdown-bot/README.md` for the full setup checklist and `docs/issue-breakdown-track.md` for the track methodology.
+          EOF
+          )
+          gh issue comment "${ISSUE_NUMBER}" --repo "${REPO}" --body "${body}
+
+          ---
+          Workflow run: ${RUN_URL}"
+
   decompose:
     name: Decompose issue into draft PRs
-    if: github.event.label.name == 'breakdown-me'
+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'
     runs-on: ubuntu-latest
     permissions:
       contents: write          # branch push for feat/* + chore/* (never main / develop)
       issues: write             # comment + edit body + remove label
       pull-requests: write      # gh pr create
+    env:
+      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

Addressed in follow-up commit eeef59e11adb87dc81299189a50afdd3ff7e554e, now on PR #269. The write-capable job is attached to the `issue-breakdown-bot` environment before reading the model secret. Verification: `npm run verify:changed`, `npm run verify`, and `git diff --check` passed.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
    "id": 3620543298,
    "node_id": "PR_kwDOSNUxQM7XzRtC",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
    "number": 268,
    "state": "closed",
    "locked": false,
    "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
    "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
    "created_at": "2026-05-03T17:09:48Z",
    "updated_at": "2026-05-03T17:14:02Z",
    "closed_at": "2026-05-03T17:12:07Z",
    "merged_at": "2026-05-03T17:12:07Z",
    "merge_commit_sha": "b4fbfcae42048080583df67074c3fdc1950753a8",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1064625ba4acabcd2bf8faa0d220861044fc50a5",
    "head": {
      "label": "Luis85:ci/issue-breakdown-bot-narrow-perms",
      "ref": "ci/issue-breakdown-bot-narrow-perms",
      "sha": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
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
      "sha": "27075fcd3923e1c6e7cea77ad5b1c8ce80ca33cf",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/268"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1064625ba4acabcd2bf8faa0d220861044fc50a5"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 3,
    "additions": 64,
    "deletions": 42
  },
  "comments": [],
  "events": [
    {
      "id": 25110103640,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3GWA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103640",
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
      "created_at": "2026-05-03T17:12:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "id": 4372438370,
        "node_id": "PR_kwDOSNUxQM7XzRtC",
        "number": 268,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
        "created_at": "2026-05-03T17:09:48Z",
        "updated_at": "2026-05-03T17:14:02Z",
        "closed_at": "2026-05-03T17:12:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
          "merged_at": "2026-05-03T17:12:07Z"
        },
        "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110103438,
      "node_id": "CE_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3Fjg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103438",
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
      "created_at": "2026-05-03T17:12:07Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "id": 4372438370,
        "node_id": "PR_kwDOSNUxQM7XzRtC",
        "number": 268,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
        "created_at": "2026-05-03T17:09:48Z",
        "updated_at": "2026-05-03T17:14:02Z",
        "closed_at": "2026-05-03T17:12:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
          "merged_at": "2026-05-03T17:12:07Z"
        },
        "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110103427,
      "node_id": "ME_lADOSNUxQM8AAAABBJ4dYs8AAAAF2K3Fgw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110103427",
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
      "commit_id": "b4fbfcae42048080583df67074c3fdc1950753a8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b4fbfcae42048080583df67074c3fdc1950753a8",
      "created_at": "2026-05-03T17:12:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
        "id": 4372438370,
        "node_id": "PR_kwDOSNUxQM7XzRtC",
        "number": 268,
        "title": "ci(bot): narrow issue-breakdown placeholder permissions",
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
        "created_at": "2026-05-03T17:09:48Z",
        "updated_at": "2026-05-03T17:14:02Z",
        "closed_at": "2026-05-03T17:12:07Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/268",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/268.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/268.patch",
          "merged_at": "2026-05-03T17:12:07Z"
        },
        "body": "## Summary\n\n- Split the issue-breakdown bot workflow into a default issues-only placeholder job and a write-capable `decompose` job gated by `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n- Added a guarded refusal step so the template runner path fails closed until a real model runner and secret are configured.\n- Updated operator notes and the automation registry entry to document the permission gate.\n\nCloses #247.\n\n## Verification\n\n- `npm run verify:changed` passed.\n- `npm ci` completed successfully in the worktree.\n- `npm run verify` passed.\n- `git diff --check` passed.\n\n## Skipped\n\n- Local `actionlint .github/workflows/issue-breakdown-bot.yml` was not run because `actionlint` is not installed in this worktree; CI should cover the pinned workflow lint check.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/268/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216603154,
      "node_id": "PRR_kwDOSNUxQM77VEIS",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216603154",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216603154"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "submitted_at": "2026-05-03T17:10:02Z",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5"
    },
    {
      "id": 4216606574,
      "node_id": "PRR_kwDOSNUxQM77VE9u",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606574",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606574"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "submitted_at": "2026-05-03T17:14:01Z",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5"
    },
    {
      "id": 4216606595,
      "node_id": "PRR_kwDOSNUxQM77VE-D",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606595",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#pullrequestreview-4216606595"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "submitted_at": "2026-05-03T17:14:02Z",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472679",
      "pull_request_review_id": 4216603154,
      "id": 3178472679,
      "node_id": "PRRC_kwDOSNUxQM69c6Tn",
      "diff_hunk": "@@ -23,14 +24,55 @@\n   cancel-in-progress: false\n \n jobs:\n+  placeholder:\n+    name: Notify operator that runner is disabled\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'\n+    runs-on: ubuntu-latest\n+    permissions:\n+      issues: write\n+    steps:\n+      - name: Notify operator that the runner is disabled\n+        env:\n+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n+          ISSUE_NUMBER: ${{ github.event.issue.number }}\n+          REPO: ${{ github.repository }}\n+          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}\n+        run: |\n+          set -euo pipefail\n+          body=$(cat <<'EOF'\n+          The `breakdown-me` label was received and the issue-breakdown-bot workflow ran, but the branch/PR runner is disabled. The default path only has `issues: write` permission and cannot push branches or open pull requests.\n+\n+          To enable the bot end-to-end:\n+\n+          1. Replace the guarded `Refuse until a model runner is wired` step in `.github/workflows/issue-breakdown-bot.yml` with your team's preferred Claude Code action (e.g. `anthropics/claude-code-action`), pointing it at `agents/operational/issue-breakdown-bot/PROMPT.md` and the issue payload from `${GITHUB_EVENT_PATH}`.\n+          2. Add the `ANTHROPIC_API_KEY` (or equivalent) secret to the repository.\n+          3. Set repository variable `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n+          4. Re-apply the `breakdown-me` label to re-trigger.\n+\n+          In the meantime, the interactive conductor still works locally:\n+\n+          ```\n+          /issue:breakdown <issue-number>\n+          ```\n+\n+          See `agents/operational/issue-breakdown-bot/README.md` for the full setup checklist and `docs/issue-breakdown-track.md` for the track methodology.\n+          EOF\n+          )\n+          gh issue comment \"${ISSUE_NUMBER}\" --repo \"${REPO}\" --body \"${body}\n+\n+          ---\n+          Workflow run: ${RUN_URL}\"\n+\n   decompose:\n     name: Decompose issue into draft PRs\n-    if: github.event.label.name == 'breakdown-me'\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'\n     runs-on: ubuntu-latest\n     permissions:\n       contents: write          # branch push for feat/* + chore/* (never main / develop)\n       issues: write             # comment + edit body + remove label\n       pull-requests: write      # gh pr create\n+    env:\n+      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}",
      "path": ".github/workflows/issue-breakdown-bot.yml",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
      "original_commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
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
      "body": "## zizmor / \n\nsecrets referenced without a dedicated environment\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/42)",
      "created_at": "2026-05-03T17:10:02Z",
      "updated_at": "2026-05-03T17:10:02Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472679",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472679"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472679"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472679/reactions",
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
      "line": 75,
      "original_line": 75,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 67,
      "position": 67,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472682",
      "pull_request_review_id": 4216603154,
      "id": 3178472682,
      "node_id": "PRRC_kwDOSNUxQM69c6Tq",
      "diff_hunk": "@@ -23,14 +24,55 @@\n   cancel-in-progress: false\n \n jobs:\n+  placeholder:\n+    name: Notify operator that runner is disabled\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'\n+    runs-on: ubuntu-latest\n+    permissions:\n+      issues: write",
      "path": ".github/workflows/issue-breakdown-bot.yml",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
      "original_commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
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
      "body": "## zizmor / \n\npermissions without explanatory comments\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/41)",
      "created_at": "2026-05-03T17:10:02Z",
      "updated_at": "2026-05-03T17:10:02Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472682",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472682"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178472682"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178472682/reactions",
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
      "line": 32,
      "original_line": 32,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 23,
      "position": 23,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477501",
      "pull_request_review_id": 4216606574,
      "id": 3178477501,
      "node_id": "PRRC_kwDOSNUxQM69c7e9",
      "diff_hunk": "@@ -23,14 +24,55 @@\n   cancel-in-progress: false\n \n jobs:\n+  placeholder:\n+    name: Notify operator that runner is disabled\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'\n+    runs-on: ubuntu-latest\n+    permissions:\n+      issues: write",
      "path": ".github/workflows/issue-breakdown-bot.yml",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
      "original_commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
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
      "body": "Addressed in follow-up commit eeef59e11adb87dc81299189a50afdd3ff7e554e, now on PR #269. The placeholder job's `issues: write` permission now has an inline explanation. Verification: `npm run verify:changed`, `npm run verify`, and `git diff --check` passed.",
      "created_at": "2026-05-03T17:14:01Z",
      "updated_at": "2026-05-03T17:14:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477501",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477501"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477501"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477501/reactions",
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
      "line": 32,
      "original_line": 32,
      "side": "RIGHT",
      "in_reply_to_id": 3178472682,
      "author_association": "OWNER",
      "original_position": 23,
      "position": 23,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477549",
      "pull_request_review_id": 4216606595,
      "id": 3178477549,
      "node_id": "PRRC_kwDOSNUxQM69c7ft",
      "diff_hunk": "@@ -23,14 +24,55 @@\n   cancel-in-progress: false\n \n jobs:\n+  placeholder:\n+    name: Notify operator that runner is disabled\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED != 'true'\n+    runs-on: ubuntu-latest\n+    permissions:\n+      issues: write\n+    steps:\n+      - name: Notify operator that the runner is disabled\n+        env:\n+          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n+          ISSUE_NUMBER: ${{ github.event.issue.number }}\n+          REPO: ${{ github.repository }}\n+          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}\n+        run: |\n+          set -euo pipefail\n+          body=$(cat <<'EOF'\n+          The `breakdown-me` label was received and the issue-breakdown-bot workflow ran, but the branch/PR runner is disabled. The default path only has `issues: write` permission and cannot push branches or open pull requests.\n+\n+          To enable the bot end-to-end:\n+\n+          1. Replace the guarded `Refuse until a model runner is wired` step in `.github/workflows/issue-breakdown-bot.yml` with your team's preferred Claude Code action (e.g. `anthropics/claude-code-action`), pointing it at `agents/operational/issue-breakdown-bot/PROMPT.md` and the issue payload from `${GITHUB_EVENT_PATH}`.\n+          2. Add the `ANTHROPIC_API_KEY` (or equivalent) secret to the repository.\n+          3. Set repository variable `ISSUE_BREAKDOWN_BOT_ENABLED=true`.\n+          4. Re-apply the `breakdown-me` label to re-trigger.\n+\n+          In the meantime, the interactive conductor still works locally:\n+\n+          ```\n+          /issue:breakdown <issue-number>\n+          ```\n+\n+          See `agents/operational/issue-breakdown-bot/README.md` for the full setup checklist and `docs/issue-breakdown-track.md` for the track methodology.\n+          EOF\n+          )\n+          gh issue comment \"${ISSUE_NUMBER}\" --repo \"${REPO}\" --body \"${body}\n+\n+          ---\n+          Workflow run: ${RUN_URL}\"\n+\n   decompose:\n     name: Decompose issue into draft PRs\n-    if: github.event.label.name == 'breakdown-me'\n+    if: github.event.label.name == 'breakdown-me' && vars.ISSUE_BREAKDOWN_BOT_ENABLED == 'true'\n     runs-on: ubuntu-latest\n     permissions:\n       contents: write          # branch push for feat/* + chore/* (never main / develop)\n       issues: write             # comment + edit body + remove label\n       pull-requests: write      # gh pr create\n+    env:\n+      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}",
      "path": ".github/workflows/issue-breakdown-bot.yml",
      "commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
      "original_commit_id": "1064625ba4acabcd2bf8faa0d220861044fc50a5",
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
      "body": "Addressed in follow-up commit eeef59e11adb87dc81299189a50afdd3ff7e554e, now on PR #269. The write-capable job is attached to the `issue-breakdown-bot` environment before reading the model secret. Verification: `npm run verify:changed`, `npm run verify`, and `git diff --check` passed.",
      "created_at": "2026-05-03T17:14:02Z",
      "updated_at": "2026-05-03T17:14:02Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477549",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477549"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/268#discussion_r3178477549"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/268"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178477549/reactions",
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
      "line": 75,
      "original_line": 75,
      "side": "RIGHT",
      "in_reply_to_id": 3178472679,
      "author_association": "OWNER",
      "original_position": 67,
      "position": 67,
      "subject_type": "line"
    }
  ]
}
```

</details>
