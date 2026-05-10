---
number: 109
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): harden changed-file verification"
aliases:
  - "feat(scripts): harden changed-file verification"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/109
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:06:07Z
updated_at: 2026-05-01T10:22:05Z
closed_at: 2026-05-01T10:22:03Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T10:22:03Z
merge_commit_sha: 4e91998bcb75b46aac09517406483827b0bf053c
base_ref: main
head_ref: feat/verify-changed-hardening
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 19
additions: 409
deletions: 694
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): harden changed-file verification

Source: https://github.com/Luis85/agentic-workflow/pull/109

## Body

## Summary

- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.
- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.
- Hardens automation registry validation against non-object registry input and malformed package script maps.
- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.

## Verification

- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify:changed`
- `npm run verify`

## Follow-up chunks

- Partial registry generation / human annotation validation.
- Agent stale-reference and instruction-conflict checks.
- PR readiness, worktree hygiene commands, and roadmap issue sync automation.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25067578590,
    "node_id": "HRDE_lADOSNUxQM8AAAABBBuLr88AAAAF1iTk3g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578590",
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
    "created_at": "2026-05-01T10:22:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
      "id": 4363881391,
      "node_id": "PR_kwDOSNUxQM7XZITJ",
      "number": 109,
      "title": "feat(scripts): harden changed-file verification",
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
      "created_at": "2026-05-01T10:06:07Z",
      "updated_at": "2026-05-01T10:22:05Z",
      "closed_at": "2026-05-01T10:22:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
        "merged_at": "2026-05-01T10:22:03Z"
      },
      "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067578151,
    "node_id": "CE_lADOSNUxQM8AAAABBBuLr88AAAAF1iTjJw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578151",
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
    "created_at": "2026-05-01T10:22:04Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
      "id": 4363881391,
      "node_id": "PR_kwDOSNUxQM7XZITJ",
      "number": 109,
      "title": "feat(scripts): harden changed-file verification",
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
      "created_at": "2026-05-01T10:06:07Z",
      "updated_at": "2026-05-01T10:22:05Z",
      "closed_at": "2026-05-01T10:22:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
        "merged_at": "2026-05-01T10:22:03Z"
      },
      "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25067578131,
    "node_id": "ME_lADOSNUxQM8AAAABBBuLr88AAAAF1iTjEw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578131",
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
    "commit_id": "4e91998bcb75b46aac09517406483827b0bf053c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4e91998bcb75b46aac09517406483827b0bf053c",
    "created_at": "2026-05-01T10:22:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
      "id": 4363881391,
      "node_id": "PR_kwDOSNUxQM7XZITJ",
      "number": 109,
      "title": "feat(scripts): harden changed-file verification",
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
      "created_at": "2026-05-01T10:06:07Z",
      "updated_at": "2026-05-01T10:22:05Z",
      "closed_at": "2026-05-01T10:22:03Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
        "merged_at": "2026-05-01T10:22:03Z"
      },
      "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210798961

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 487617bece3deaaefb81dc124693b95dede6d854
- Submitted: 2026-05-01T10:08:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210798961


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `487617bece`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210819595

- Author: Luis85
- State: COMMENTED
- Commit: 4c4189daf63246428dda6117a94074790c025d54
- Submitted: 2026-05-01T10:18:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819595

_No body._

### Review 4210819651

- Author: Luis85
- State: COMMENTED
- Commit: 4c4189daf63246428dda6117a94074790c025d54
- Submitted: 2026-05-01T10:18:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819651

_No body._

## Review Comments

### Review Comment 3172836338

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/changed-checks.ts
- Line: 58
- Commit: 487617bece3deaaefb81dc124693b95dede6d854
- Created: 2026-05-01T10:08:59Z
- Updated: 2026-05-01T10:08:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836338

```diff
@@ -0,0 +1,121 @@
+import { spawnSync } from "node:child_process";
+import { NodeTask } from "./runner.js";
+import { checkTasks } from "./tasks.js";
+import { repoRoot, toPosix } from "./repo.js";
+
+export type ChangedCheckPlan = {
+  files: string[];
+  tasks: NodeTask[];
+};
+
+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));
+
+/**
+ * Build the changed-file verification plan for the current git checkout.
+ *
+ * @param {string} [baseRef="origin/main"] - Base ref for committed branch changes.
+ * @returns {ChangedCheckPlan} Changed files and selected tasks.
+ */
+export function changedCheckPlan(baseRef = "origin/main"): ChangedCheckPlan {
+  const files = changedFiles(baseRef);
+  return { files, tasks: tasksForChangedFiles(files) };
+}
+
+/**
+ * Select the smallest safe local check set for changed repository paths.
+ *
+ * @param {string[]} files - POSIX-style repository-relative paths.
+ * @returns {NodeTask[]} Ordered tasks to run.
+ */
+export function tasksForChangedFiles(files: string[]): NodeTask[] {
+  const selected = new Set<string>();
+
+  for (const file of files.map(toPosix)) {
+    if (isScriptSurface(file)) {
+      add(selected, "typecheck:scripts", "test:scripts");
+      if (file.startsWith("scripts/")) add(selected, "check:script-docs");
+    }
+
+    if (isAutomationRegistrySurface(file)) add(selected, "check:automation-registry");
+    if (isAgentSurface(file)) add(selected, "check:agents", "check:automation-registry", "check:workflow-docs");
+    if (isContentSurface(file)) add(selected, "check:links", "check:frontmatter", "check:obsidian");
+    if (isObsidianAsset(file)) add(selected, "check:obsidian-assets");
+    if (isProductPageSurface(file)) add(selected, "check:product-page");
+    if (isGeneratedOrCommandSurface(file)) add(selected, "check:commands", "check:script-docs");
+    if (isWorkflowSurface(file)) add(selected, "check:workflow-docs", "check:automation-registry");
+    if (isSpecSurface(file)) add(selected, "check:specs", "check:traceability");
+    if (isRoadmapSurface(file)) add(selected, "check:roadmaps");
+  }
+
+  return checkTasks.filter((task) => selected.has(task.name));
+}
+
+function changedFiles(baseRef: string): string[] {
+  const files = new Set<string>();
+  for (const args of [
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB", `${baseRef}...HEAD`],
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["diff", "--cached", "--name-only", "--diff-filter=ACMRTUXB"],
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Include deleted paths when building changed-file plans**

The `git diff` filters used to collect changed files exclude status `D`, so `verify:changed` silently ignores deleted tracked files. A change set that only deletes files will produce an empty plan and exit successfully without running any checks, even though deletions can break generated indexes/docs/contracts (e.g., removed ADR or workflow artifacts). This regression comes from using `--diff-filter=ACMRTUXB` in all tracked-file diff calls.

Useful? React with 👍 / 👎.

### Review Comment 3172836340

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/changed-checks.ts
- Line: 112
- Commit: 487617bece3deaaefb81dc124693b95dede6d854
- Created: 2026-05-01T10:08:59Z
- Updated: 2026-05-01T10:08:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836340

```diff
@@ -0,0 +1,121 @@
+import { spawnSync } from "node:child_process";
+import { NodeTask } from "./runner.js";
+import { checkTasks } from "./tasks.js";
+import { repoRoot, toPosix } from "./repo.js";
+
+export type ChangedCheckPlan = {
+  files: string[];
+  tasks: NodeTask[];
+};
+
+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));
+
+/**
+ * Build the changed-file verification plan for the current git checkout.
+ *
+ * @param {string} [baseRef="origin/main"] - Base ref for committed branch changes.
+ * @returns {ChangedCheckPlan} Changed files and selected tasks.
+ */
+export function changedCheckPlan(baseRef = "origin/main"): ChangedCheckPlan {
+  const files = changedFiles(baseRef);
+  return { files, tasks: tasksForChangedFiles(files) };
+}
+
+/**
+ * Select the smallest safe local check set for changed repository paths.
+ *
+ * @param {string[]} files - POSIX-style repository-relative paths.
+ * @returns {NodeTask[]} Ordered tasks to run.
+ */
+export function tasksForChangedFiles(files: string[]): NodeTask[] {
+  const selected = new Set<string>();
+
+  for (const file of files.map(toPosix)) {
+    if (isScriptSurface(file)) {
+      add(selected, "typecheck:scripts", "test:scripts");
+      if (file.startsWith("scripts/")) add(selected, "check:script-docs");
+    }
+
+    if (isAutomationRegistrySurface(file)) add(selected, "check:automation-registry");
+    if (isAgentSurface(file)) add(selected, "check:agents", "check:automation-registry", "check:workflow-docs");
+    if (isContentSurface(file)) add(selected, "check:links", "check:frontmatter", "check:obsidian");
+    if (isObsidianAsset(file)) add(selected, "check:obsidian-assets");
+    if (isProductPageSurface(file)) add(selected, "check:product-page");
+    if (isGeneratedOrCommandSurface(file)) add(selected, "check:commands", "check:script-docs");
+    if (isWorkflowSurface(file)) add(selected, "check:workflow-docs", "check:automation-registry");
+    if (isSpecSurface(file)) add(selected, "check:specs", "check:traceability");
+    if (isRoadmapSurface(file)) add(selected, "check:roadmaps");
+  }
+
+  return checkTasks.filter((task) => selected.has(task.name));
+}
+
+function changedFiles(baseRef: string): string[] {
+  const files = new Set<string>();
+  for (const args of [
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB", `${baseRef}...HEAD`],
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["diff", "--cached", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["ls-files", "--others", "--exclude-standard"],
+  ]) {
+    const result = spawnSync("git", args, { cwd: repoRoot, encoding: "utf8", windowsHide: true });
+    if (result.status !== 0) continue;
+    for (const file of result.stdout.split(/\r?\n/).map((line) => toPosix(line.trim())).filter(Boolean)) {
+      files.add(file);
+    }
+  }
+  return [...files].sort();
+}
+
+function add(selected: Set<string>, ...names: string[]): void {
+  for (const name of names) {
+    if (taskByName.has(name)) selected.add(name);
+  }
+}
+
+function isScriptSurface(file: string): boolean {
+  return (
+    file.startsWith("scripts/") ||
+    file.startsWith("tests/scripts/") ||
+    file === "package.json" ||
+    file === "package-lock.json" ||
+    file === "typedoc.json" ||
+    file.startsWith("tsconfig")
+  );
+}
+
+function isAutomationRegistrySurface(file: string): boolean {
+  return file === "tools/automation-registry.yml" || file === "package.json" || file.startsWith(".github/workflows/");
+}
+
+function isAgentSurface(file: string): boolean {
+  return file.startsWith(".claude/agents/") || file.startsWith(".claude/skills/") || file.startsWith("agents/operational/");
+}
+
+function isContentSurface(file: string): boolean {
+  return file.endsWith(".md") || file.endsWith(".mdx");
+}
+
+function isObsidianAsset(file: string): boolean {
+  return file.endsWith(".base") || file.endsWith(".canvas") || file.startsWith("docs/obsidian/");
+}
+
+function isProductPageSurface(file: string): boolean {
+  return file.startsWith("sites/") || file === ".github/workflows/pages.yml";
+}
+
+function isGeneratedOrCommandSurface(file: string): boolean {
+  return file.startsWith(".claude/commands/") || file.startsWith("docs/scripts/");
+}
+
+function isWorkflowSurface(file: string): boolean {
+  return file.startsWith(".github/workflows/") || file === ".github/dependabot.yml" || file === "docs/ci-automation.md" || file === "docs/security-ci.md";
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Map workflow-docs checks to all workflow contract files**

The workflow-surface matcher is too narrow and does not include several files enforced by `check:workflow-docs` (such as `.codex/instructions.md`, `.codex/workflows/pr-delivery.md`, `docs/branching.md`, `docs/verify-gate.md`, and `.github/PULL_REQUEST_TEMPLATE.md`). As a result, `verify:changed` can skip `check:workflow-docs` for edits that should trigger it, allowing contract regressions to pass the changed-file gate and fail later in full verify/CI.

Useful? React with 👍 / 👎.

### Review Comment 3172857579

- Author: Luis85
- Path: scripts/lib/changed-checks.ts
- Line: 112
- Commit: 487617bece3deaaefb81dc124693b95dede6d854
- Created: 2026-05-01T10:18:36Z
- Updated: 2026-05-01T10:18:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857579

```diff
@@ -0,0 +1,121 @@
+import { spawnSync } from "node:child_process";
+import { NodeTask } from "./runner.js";
+import { checkTasks } from "./tasks.js";
+import { repoRoot, toPosix } from "./repo.js";
+
+export type ChangedCheckPlan = {
+  files: string[];
+  tasks: NodeTask[];
+};
+
+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));
+
+/**
+ * Build the changed-file verification plan for the current git checkout.
+ *
+ * @param {string} [baseRef="origin/main"] - Base ref for committed branch changes.
+ * @returns {ChangedCheckPlan} Changed files and selected tasks.
+ */
+export function changedCheckPlan(baseRef = "origin/main"): ChangedCheckPlan {
+  const files = changedFiles(baseRef);
+  return { files, tasks: tasksForChangedFiles(files) };
+}
+
+/**
+ * Select the smallest safe local check set for changed repository paths.
+ *
+ * @param {string[]} files - POSIX-style repository-relative paths.
+ * @returns {NodeTask[]} Ordered tasks to run.
+ */
+export function tasksForChangedFiles(files: string[]): NodeTask[] {
+  const selected = new Set<string>();
+
+  for (const file of files.map(toPosix)) {
+    if (isScriptSurface(file)) {
+      add(selected, "typecheck:scripts", "test:scripts");
+      if (file.startsWith("scripts/")) add(selected, "check:script-docs");
+    }
+
+    if (isAutomationRegistrySurface(file)) add(selected, "check:automation-registry");
+    if (isAgentSurface(file)) add(selected, "check:agents", "check:automation-registry", "check:workflow-docs");
+    if (isContentSurface(file)) add(selected, "check:links", "check:frontmatter", "check:obsidian");
+    if (isObsidianAsset(file)) add(selected, "check:obsidian-assets");
+    if (isProductPageSurface(file)) add(selected, "check:product-page");
+    if (isGeneratedOrCommandSurface(file)) add(selected, "check:commands", "check:script-docs");
+    if (isWorkflowSurface(file)) add(selected, "check:workflow-docs", "check:automation-registry");
+    if (isSpecSurface(file)) add(selected, "check:specs", "check:traceability");
+    if (isRoadmapSurface(file)) add(selected, "check:roadmaps");
+  }
+
+  return checkTasks.filter((task) => selected.has(task.name));
+}
+
+function changedFiles(baseRef: string): string[] {
+  const files = new Set<string>();
+  for (const args of [
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB", `${baseRef}...HEAD`],
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["diff", "--cached", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["ls-files", "--others", "--exclude-standard"],
+  ]) {
+    const result = spawnSync("git", args, { cwd: repoRoot, encoding: "utf8", windowsHide: true });
+    if (result.status !== 0) continue;
+    for (const file of result.stdout.split(/\r?\n/).map((line) => toPosix(line.trim())).filter(Boolean)) {
+      files.add(file);
+    }
+  }
+  return [...files].sort();
+}
+
+function add(selected: Set<string>, ...names: string[]): void {
+  for (const name of names) {
+    if (taskByName.has(name)) selected.add(name);
+  }
+}
+
+function isScriptSurface(file: string): boolean {
+  return (
+    file.startsWith("scripts/") ||
+    file.startsWith("tests/scripts/") ||
+    file === "package.json" ||
+    file === "package-lock.json" ||
+    file === "typedoc.json" ||
+    file.startsWith("tsconfig")
+  );
+}
+
+function isAutomationRegistrySurface(file: string): boolean {
+  return file === "tools/automation-registry.yml" || file === "package.json" || file.startsWith(".github/workflows/");
+}
+
+function isAgentSurface(file: string): boolean {
+  return file.startsWith(".claude/agents/") || file.startsWith(".claude/skills/") || file.startsWith("agents/operational/");
+}
+
+function isContentSurface(file: string): boolean {
+  return file.endsWith(".md") || file.endsWith(".mdx");
+}
+
+function isObsidianAsset(file: string): boolean {
+  return file.endsWith(".base") || file.endsWith(".canvas") || file.startsWith("docs/obsidian/");
+}
+
+function isProductPageSurface(file: string): boolean {
+  return file.startsWith("sites/") || file === ".github/workflows/pages.yml";
+}
+
+function isGeneratedOrCommandSurface(file: string): boolean {
+  return file.startsWith(".claude/commands/") || file.startsWith("docs/scripts/");
+}
+
+function isWorkflowSurface(file: string): boolean {
+  return file.startsWith(".github/workflows/") || file === ".github/dependabot.yml" || file === "docs/ci-automation.md" || file === "docs/security-ci.md";
```

Fixed in 4c4189daf63246428dda6117a94074790c025d54 by broadening workflow-contract path mapping to include Codex workflow files, branching and verify-gate docs, and the PR template. Added regression coverage for the mapped surfaces.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify:changed`
- `npm run verify`

### Review Comment 3172857632

- Author: Luis85
- Path: scripts/lib/changed-checks.ts
- Line: 58
- Commit: 487617bece3deaaefb81dc124693b95dede6d854
- Created: 2026-05-01T10:18:37Z
- Updated: 2026-05-01T10:18:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857632

```diff
@@ -0,0 +1,121 @@
+import { spawnSync } from "node:child_process";
+import { NodeTask } from "./runner.js";
+import { checkTasks } from "./tasks.js";
+import { repoRoot, toPosix } from "./repo.js";
+
+export type ChangedCheckPlan = {
+  files: string[];
+  tasks: NodeTask[];
+};
+
+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));
+
+/**
+ * Build the changed-file verification plan for the current git checkout.
+ *
+ * @param {string} [baseRef="origin/main"] - Base ref for committed branch changes.
+ * @returns {ChangedCheckPlan} Changed files and selected tasks.
+ */
+export function changedCheckPlan(baseRef = "origin/main"): ChangedCheckPlan {
+  const files = changedFiles(baseRef);
+  return { files, tasks: tasksForChangedFiles(files) };
+}
+
+/**
+ * Select the smallest safe local check set for changed repository paths.
+ *
+ * @param {string[]} files - POSIX-style repository-relative paths.
+ * @returns {NodeTask[]} Ordered tasks to run.
+ */
+export function tasksForChangedFiles(files: string[]): NodeTask[] {
+  const selected = new Set<string>();
+
+  for (const file of files.map(toPosix)) {
+    if (isScriptSurface(file)) {
+      add(selected, "typecheck:scripts", "test:scripts");
+      if (file.startsWith("scripts/")) add(selected, "check:script-docs");
+    }
+
+    if (isAutomationRegistrySurface(file)) add(selected, "check:automation-registry");
+    if (isAgentSurface(file)) add(selected, "check:agents", "check:automation-registry", "check:workflow-docs");
+    if (isContentSurface(file)) add(selected, "check:links", "check:frontmatter", "check:obsidian");
+    if (isObsidianAsset(file)) add(selected, "check:obsidian-assets");
+    if (isProductPageSurface(file)) add(selected, "check:product-page");
+    if (isGeneratedOrCommandSurface(file)) add(selected, "check:commands", "check:script-docs");
+    if (isWorkflowSurface(file)) add(selected, "check:workflow-docs", "check:automation-registry");
+    if (isSpecSurface(file)) add(selected, "check:specs", "check:traceability");
+    if (isRoadmapSurface(file)) add(selected, "check:roadmaps");
+  }
+
+  return checkTasks.filter((task) => selected.has(task.name));
+}
+
+function changedFiles(baseRef: string): string[] {
+  const files = new Set<string>();
+  for (const args of [
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB", `${baseRef}...HEAD`],
+    ["diff", "--name-only", "--diff-filter=ACMRTUXB"],
+    ["diff", "--cached", "--name-only", "--diff-filter=ACMRTUXB"],
```

Fixed in 4c4189daf63246428dda6117a94074790c025d54 by including deleted tracked files in the changed-file diff filter and adding regression coverage for deletion-mapped checks.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify:changed`
- `npm run verify`

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
    "id": 3613689033,
    "node_id": "PR_kwDOSNUxQM7XZITJ",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
    "number": 109,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): harden changed-file verification",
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
    "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
    "created_at": "2026-05-01T10:06:07Z",
    "updated_at": "2026-05-01T10:22:05Z",
    "closed_at": "2026-05-01T10:22:03Z",
    "merged_at": "2026-05-01T10:22:03Z",
    "merge_commit_sha": "4e91998bcb75b46aac09517406483827b0bf053c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4c4189daf63246428dda6117a94074790c025d54",
    "head": {
      "label": "Luis85:feat/verify-changed-hardening",
      "ref": "feat/verify-changed-hardening",
      "sha": "4c4189daf63246428dda6117a94074790c025d54",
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
      "sha": "9b94f067de4045f147555b3491fcb5424aeb0127",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/109"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4c4189daf63246428dda6117a94074790c025d54"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 19,
    "additions": 409,
    "deletions": 694
  },
  "comments": [],
  "events": [
    {
      "id": 25067578590,
      "node_id": "HRDE_lADOSNUxQM8AAAABBBuLr88AAAAF1iTk3g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578590",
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
      "created_at": "2026-05-01T10:22:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "id": 4363881391,
        "node_id": "PR_kwDOSNUxQM7XZITJ",
        "number": 109,
        "title": "feat(scripts): harden changed-file verification",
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
        "created_at": "2026-05-01T10:06:07Z",
        "updated_at": "2026-05-01T10:22:05Z",
        "closed_at": "2026-05-01T10:22:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
          "merged_at": "2026-05-01T10:22:03Z"
        },
        "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067578151,
      "node_id": "CE_lADOSNUxQM8AAAABBBuLr88AAAAF1iTjJw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578151",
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
      "created_at": "2026-05-01T10:22:04Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "id": 4363881391,
        "node_id": "PR_kwDOSNUxQM7XZITJ",
        "number": 109,
        "title": "feat(scripts): harden changed-file verification",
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
        "created_at": "2026-05-01T10:06:07Z",
        "updated_at": "2026-05-01T10:22:05Z",
        "closed_at": "2026-05-01T10:22:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
          "merged_at": "2026-05-01T10:22:03Z"
        },
        "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25067578131,
      "node_id": "ME_lADOSNUxQM8AAAABBBuLr88AAAAF1iTjEw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25067578131",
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
      "commit_id": "4e91998bcb75b46aac09517406483827b0bf053c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4e91998bcb75b46aac09517406483827b0bf053c",
      "created_at": "2026-05-01T10:22:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
        "id": 4363881391,
        "node_id": "PR_kwDOSNUxQM7XZITJ",
        "number": 109,
        "title": "feat(scripts): harden changed-file verification",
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
        "created_at": "2026-05-01T10:06:07Z",
        "updated_at": "2026-05-01T10:22:05Z",
        "closed_at": "2026-05-01T10:22:03Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/109",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/109.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/109.patch",
          "merged_at": "2026-05-01T10:22:03Z"
        },
        "body": "## Summary\n\n- Makes `npm run verify:changed` inspect committed, staged, unstaged, and untracked paths relative to `origin/main`, then run a mapped minimal read-only check set.\n- Enriches `verify:json` fallback diagnostics with command, exit code, stdout tail, and stderr tail for non-JSON or malformed-JSON task failures.\n- Hardens automation registry validation against non-object registry input and malformed package script maps.\n- Removes the generated TypeDoc `_media/automation-registry.yml` copy by documenting the registry as a literal path instead of a linked media asset.\n\n## Verification\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Follow-up chunks\n\n- Partial registry generation / human annotation validation.\n- Agent stale-reference and instruction-conflict checks.\n- PR readiness, worktree hygiene commands, and roadmap issue sync automation.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/109/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210798961,
      "node_id": "PRR_kwDOSNUxQM76-7Fx",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `487617bece`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210798961",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210798961"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "submitted_at": "2026-05-01T10:08:59Z",
      "commit_id": "487617bece3deaaefb81dc124693b95dede6d854"
    },
    {
      "id": 4210819595,
      "node_id": "PRR_kwDOSNUxQM76_AIL",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819595",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819595"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "submitted_at": "2026-05-01T10:18:36Z",
      "commit_id": "4c4189daf63246428dda6117a94074790c025d54"
    },
    {
      "id": 4210819651,
      "node_id": "PRR_kwDOSNUxQM76_AJD",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819651",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#pullrequestreview-4210819651"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "submitted_at": "2026-05-01T10:18:37Z",
      "commit_id": "4c4189daf63246428dda6117a94074790c025d54"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836338",
      "pull_request_review_id": 4210798961,
      "id": 3172836338,
      "node_id": "PRRC_kwDOSNUxQM69HaPy",
      "diff_hunk": "@@ -0,0 +1,121 @@\n+import { spawnSync } from \"node:child_process\";\n+import { NodeTask } from \"./runner.js\";\n+import { checkTasks } from \"./tasks.js\";\n+import { repoRoot, toPosix } from \"./repo.js\";\n+\n+export type ChangedCheckPlan = {\n+  files: string[];\n+  tasks: NodeTask[];\n+};\n+\n+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));\n+\n+/**\n+ * Build the changed-file verification plan for the current git checkout.\n+ *\n+ * @param {string} [baseRef=\"origin/main\"] - Base ref for committed branch changes.\n+ * @returns {ChangedCheckPlan} Changed files and selected tasks.\n+ */\n+export function changedCheckPlan(baseRef = \"origin/main\"): ChangedCheckPlan {\n+  const files = changedFiles(baseRef);\n+  return { files, tasks: tasksForChangedFiles(files) };\n+}\n+\n+/**\n+ * Select the smallest safe local check set for changed repository paths.\n+ *\n+ * @param {string[]} files - POSIX-style repository-relative paths.\n+ * @returns {NodeTask[]} Ordered tasks to run.\n+ */\n+export function tasksForChangedFiles(files: string[]): NodeTask[] {\n+  const selected = new Set<string>();\n+\n+  for (const file of files.map(toPosix)) {\n+    if (isScriptSurface(file)) {\n+      add(selected, \"typecheck:scripts\", \"test:scripts\");\n+      if (file.startsWith(\"scripts/\")) add(selected, \"check:script-docs\");\n+    }\n+\n+    if (isAutomationRegistrySurface(file)) add(selected, \"check:automation-registry\");\n+    if (isAgentSurface(file)) add(selected, \"check:agents\", \"check:automation-registry\", \"check:workflow-docs\");\n+    if (isContentSurface(file)) add(selected, \"check:links\", \"check:frontmatter\", \"check:obsidian\");\n+    if (isObsidianAsset(file)) add(selected, \"check:obsidian-assets\");\n+    if (isProductPageSurface(file)) add(selected, \"check:product-page\");\n+    if (isGeneratedOrCommandSurface(file)) add(selected, \"check:commands\", \"check:script-docs\");\n+    if (isWorkflowSurface(file)) add(selected, \"check:workflow-docs\", \"check:automation-registry\");\n+    if (isSpecSurface(file)) add(selected, \"check:specs\", \"check:traceability\");\n+    if (isRoadmapSurface(file)) add(selected, \"check:roadmaps\");\n+  }\n+\n+  return checkTasks.filter((task) => selected.has(task.name));\n+}\n+\n+function changedFiles(baseRef: string): string[] {\n+  const files = new Set<string>();\n+  for (const args of [\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\", `${baseRef}...HEAD`],\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"diff\", \"--cached\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],",
      "path": "scripts/lib/changed-checks.ts",
      "commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
      "original_commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Include deleted paths when building changed-file plans**\n\nThe `git diff` filters used to collect changed files exclude status `D`, so `verify:changed` silently ignores deleted tracked files. A change set that only deletes files will produce an empty plan and exit successfully without running any checks, even though deletions can break generated indexes/docs/contracts (e.g., removed ADR or workflow artifacts). This regression comes from using `--diff-filter=ACMRTUXB` in all tracked-file diff calls.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:08:59Z",
      "updated_at": "2026-05-01T10:08:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836338",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836338"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836338"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836338/reactions",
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
      "original_start_line": 56,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 58,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 58,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836340",
      "pull_request_review_id": 4210798961,
      "id": 3172836340,
      "node_id": "PRRC_kwDOSNUxQM69HaP0",
      "diff_hunk": "@@ -0,0 +1,121 @@\n+import { spawnSync } from \"node:child_process\";\n+import { NodeTask } from \"./runner.js\";\n+import { checkTasks } from \"./tasks.js\";\n+import { repoRoot, toPosix } from \"./repo.js\";\n+\n+export type ChangedCheckPlan = {\n+  files: string[];\n+  tasks: NodeTask[];\n+};\n+\n+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));\n+\n+/**\n+ * Build the changed-file verification plan for the current git checkout.\n+ *\n+ * @param {string} [baseRef=\"origin/main\"] - Base ref for committed branch changes.\n+ * @returns {ChangedCheckPlan} Changed files and selected tasks.\n+ */\n+export function changedCheckPlan(baseRef = \"origin/main\"): ChangedCheckPlan {\n+  const files = changedFiles(baseRef);\n+  return { files, tasks: tasksForChangedFiles(files) };\n+}\n+\n+/**\n+ * Select the smallest safe local check set for changed repository paths.\n+ *\n+ * @param {string[]} files - POSIX-style repository-relative paths.\n+ * @returns {NodeTask[]} Ordered tasks to run.\n+ */\n+export function tasksForChangedFiles(files: string[]): NodeTask[] {\n+  const selected = new Set<string>();\n+\n+  for (const file of files.map(toPosix)) {\n+    if (isScriptSurface(file)) {\n+      add(selected, \"typecheck:scripts\", \"test:scripts\");\n+      if (file.startsWith(\"scripts/\")) add(selected, \"check:script-docs\");\n+    }\n+\n+    if (isAutomationRegistrySurface(file)) add(selected, \"check:automation-registry\");\n+    if (isAgentSurface(file)) add(selected, \"check:agents\", \"check:automation-registry\", \"check:workflow-docs\");\n+    if (isContentSurface(file)) add(selected, \"check:links\", \"check:frontmatter\", \"check:obsidian\");\n+    if (isObsidianAsset(file)) add(selected, \"check:obsidian-assets\");\n+    if (isProductPageSurface(file)) add(selected, \"check:product-page\");\n+    if (isGeneratedOrCommandSurface(file)) add(selected, \"check:commands\", \"check:script-docs\");\n+    if (isWorkflowSurface(file)) add(selected, \"check:workflow-docs\", \"check:automation-registry\");\n+    if (isSpecSurface(file)) add(selected, \"check:specs\", \"check:traceability\");\n+    if (isRoadmapSurface(file)) add(selected, \"check:roadmaps\");\n+  }\n+\n+  return checkTasks.filter((task) => selected.has(task.name));\n+}\n+\n+function changedFiles(baseRef: string): string[] {\n+  const files = new Set<string>();\n+  for (const args of [\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\", `${baseRef}...HEAD`],\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"diff\", \"--cached\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"ls-files\", \"--others\", \"--exclude-standard\"],\n+  ]) {\n+    const result = spawnSync(\"git\", args, { cwd: repoRoot, encoding: \"utf8\", windowsHide: true });\n+    if (result.status !== 0) continue;\n+    for (const file of result.stdout.split(/\\r?\\n/).map((line) => toPosix(line.trim())).filter(Boolean)) {\n+      files.add(file);\n+    }\n+  }\n+  return [...files].sort();\n+}\n+\n+function add(selected: Set<string>, ...names: string[]): void {\n+  for (const name of names) {\n+    if (taskByName.has(name)) selected.add(name);\n+  }\n+}\n+\n+function isScriptSurface(file: string): boolean {\n+  return (\n+    file.startsWith(\"scripts/\") ||\n+    file.startsWith(\"tests/scripts/\") ||\n+    file === \"package.json\" ||\n+    file === \"package-lock.json\" ||\n+    file === \"typedoc.json\" ||\n+    file.startsWith(\"tsconfig\")\n+  );\n+}\n+\n+function isAutomationRegistrySurface(file: string): boolean {\n+  return file === \"tools/automation-registry.yml\" || file === \"package.json\" || file.startsWith(\".github/workflows/\");\n+}\n+\n+function isAgentSurface(file: string): boolean {\n+  return file.startsWith(\".claude/agents/\") || file.startsWith(\".claude/skills/\") || file.startsWith(\"agents/operational/\");\n+}\n+\n+function isContentSurface(file: string): boolean {\n+  return file.endsWith(\".md\") || file.endsWith(\".mdx\");\n+}\n+\n+function isObsidianAsset(file: string): boolean {\n+  return file.endsWith(\".base\") || file.endsWith(\".canvas\") || file.startsWith(\"docs/obsidian/\");\n+}\n+\n+function isProductPageSurface(file: string): boolean {\n+  return file.startsWith(\"sites/\") || file === \".github/workflows/pages.yml\";\n+}\n+\n+function isGeneratedOrCommandSurface(file: string): boolean {\n+  return file.startsWith(\".claude/commands/\") || file.startsWith(\"docs/scripts/\");\n+}\n+\n+function isWorkflowSurface(file: string): boolean {\n+  return file.startsWith(\".github/workflows/\") || file === \".github/dependabot.yml\" || file === \"docs/ci-automation.md\" || file === \"docs/security-ci.md\";",
      "path": "scripts/lib/changed-checks.ts",
      "commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
      "original_commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Map workflow-docs checks to all workflow contract files**\n\nThe workflow-surface matcher is too narrow and does not include several files enforced by `check:workflow-docs` (such as `.codex/instructions.md`, `.codex/workflows/pr-delivery.md`, `docs/branching.md`, `docs/verify-gate.md`, and `.github/PULL_REQUEST_TEMPLATE.md`). As a result, `verify:changed` can skip `check:workflow-docs` for edits that should trigger it, allowing contract regressions to pass the changed-file gate and fail later in full verify/CI.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:08:59Z",
      "updated_at": "2026-05-01T10:08:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836340",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836340"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172836340"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172836340/reactions",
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
      "original_line": 112,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 112,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857579",
      "pull_request_review_id": 4210819595,
      "id": 3172857579,
      "node_id": "PRRC_kwDOSNUxQM69Hfbr",
      "diff_hunk": "@@ -0,0 +1,121 @@\n+import { spawnSync } from \"node:child_process\";\n+import { NodeTask } from \"./runner.js\";\n+import { checkTasks } from \"./tasks.js\";\n+import { repoRoot, toPosix } from \"./repo.js\";\n+\n+export type ChangedCheckPlan = {\n+  files: string[];\n+  tasks: NodeTask[];\n+};\n+\n+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));\n+\n+/**\n+ * Build the changed-file verification plan for the current git checkout.\n+ *\n+ * @param {string} [baseRef=\"origin/main\"] - Base ref for committed branch changes.\n+ * @returns {ChangedCheckPlan} Changed files and selected tasks.\n+ */\n+export function changedCheckPlan(baseRef = \"origin/main\"): ChangedCheckPlan {\n+  const files = changedFiles(baseRef);\n+  return { files, tasks: tasksForChangedFiles(files) };\n+}\n+\n+/**\n+ * Select the smallest safe local check set for changed repository paths.\n+ *\n+ * @param {string[]} files - POSIX-style repository-relative paths.\n+ * @returns {NodeTask[]} Ordered tasks to run.\n+ */\n+export function tasksForChangedFiles(files: string[]): NodeTask[] {\n+  const selected = new Set<string>();\n+\n+  for (const file of files.map(toPosix)) {\n+    if (isScriptSurface(file)) {\n+      add(selected, \"typecheck:scripts\", \"test:scripts\");\n+      if (file.startsWith(\"scripts/\")) add(selected, \"check:script-docs\");\n+    }\n+\n+    if (isAutomationRegistrySurface(file)) add(selected, \"check:automation-registry\");\n+    if (isAgentSurface(file)) add(selected, \"check:agents\", \"check:automation-registry\", \"check:workflow-docs\");\n+    if (isContentSurface(file)) add(selected, \"check:links\", \"check:frontmatter\", \"check:obsidian\");\n+    if (isObsidianAsset(file)) add(selected, \"check:obsidian-assets\");\n+    if (isProductPageSurface(file)) add(selected, \"check:product-page\");\n+    if (isGeneratedOrCommandSurface(file)) add(selected, \"check:commands\", \"check:script-docs\");\n+    if (isWorkflowSurface(file)) add(selected, \"check:workflow-docs\", \"check:automation-registry\");\n+    if (isSpecSurface(file)) add(selected, \"check:specs\", \"check:traceability\");\n+    if (isRoadmapSurface(file)) add(selected, \"check:roadmaps\");\n+  }\n+\n+  return checkTasks.filter((task) => selected.has(task.name));\n+}\n+\n+function changedFiles(baseRef: string): string[] {\n+  const files = new Set<string>();\n+  for (const args of [\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\", `${baseRef}...HEAD`],\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"diff\", \"--cached\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"ls-files\", \"--others\", \"--exclude-standard\"],\n+  ]) {\n+    const result = spawnSync(\"git\", args, { cwd: repoRoot, encoding: \"utf8\", windowsHide: true });\n+    if (result.status !== 0) continue;\n+    for (const file of result.stdout.split(/\\r?\\n/).map((line) => toPosix(line.trim())).filter(Boolean)) {\n+      files.add(file);\n+    }\n+  }\n+  return [...files].sort();\n+}\n+\n+function add(selected: Set<string>, ...names: string[]): void {\n+  for (const name of names) {\n+    if (taskByName.has(name)) selected.add(name);\n+  }\n+}\n+\n+function isScriptSurface(file: string): boolean {\n+  return (\n+    file.startsWith(\"scripts/\") ||\n+    file.startsWith(\"tests/scripts/\") ||\n+    file === \"package.json\" ||\n+    file === \"package-lock.json\" ||\n+    file === \"typedoc.json\" ||\n+    file.startsWith(\"tsconfig\")\n+  );\n+}\n+\n+function isAutomationRegistrySurface(file: string): boolean {\n+  return file === \"tools/automation-registry.yml\" || file === \"package.json\" || file.startsWith(\".github/workflows/\");\n+}\n+\n+function isAgentSurface(file: string): boolean {\n+  return file.startsWith(\".claude/agents/\") || file.startsWith(\".claude/skills/\") || file.startsWith(\"agents/operational/\");\n+}\n+\n+function isContentSurface(file: string): boolean {\n+  return file.endsWith(\".md\") || file.endsWith(\".mdx\");\n+}\n+\n+function isObsidianAsset(file: string): boolean {\n+  return file.endsWith(\".base\") || file.endsWith(\".canvas\") || file.startsWith(\"docs/obsidian/\");\n+}\n+\n+function isProductPageSurface(file: string): boolean {\n+  return file.startsWith(\"sites/\") || file === \".github/workflows/pages.yml\";\n+}\n+\n+function isGeneratedOrCommandSurface(file: string): boolean {\n+  return file.startsWith(\".claude/commands/\") || file.startsWith(\"docs/scripts/\");\n+}\n+\n+function isWorkflowSurface(file: string): boolean {\n+  return file.startsWith(\".github/workflows/\") || file === \".github/dependabot.yml\" || file === \"docs/ci-automation.md\" || file === \"docs/security-ci.md\";",
      "path": "scripts/lib/changed-checks.ts",
      "commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
      "original_commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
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
      "body": "Fixed in 4c4189daf63246428dda6117a94074790c025d54 by broadening workflow-contract path mapping to include Codex workflow files, branching and verify-gate docs, and the PR template. Added regression coverage for the mapped surfaces.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`",
      "created_at": "2026-05-01T10:18:36Z",
      "updated_at": "2026-05-01T10:18:36Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857579",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857579"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857579"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857579/reactions",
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
      "original_line": 112,
      "side": "RIGHT",
      "in_reply_to_id": 3172836340,
      "author_association": "OWNER",
      "original_position": 112,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857632",
      "pull_request_review_id": 4210819651,
      "id": 3172857632,
      "node_id": "PRRC_kwDOSNUxQM69Hfcg",
      "diff_hunk": "@@ -0,0 +1,121 @@\n+import { spawnSync } from \"node:child_process\";\n+import { NodeTask } from \"./runner.js\";\n+import { checkTasks } from \"./tasks.js\";\n+import { repoRoot, toPosix } from \"./repo.js\";\n+\n+export type ChangedCheckPlan = {\n+  files: string[];\n+  tasks: NodeTask[];\n+};\n+\n+const taskByName = new Map(checkTasks.map((task) => [task.name, task]));\n+\n+/**\n+ * Build the changed-file verification plan for the current git checkout.\n+ *\n+ * @param {string} [baseRef=\"origin/main\"] - Base ref for committed branch changes.\n+ * @returns {ChangedCheckPlan} Changed files and selected tasks.\n+ */\n+export function changedCheckPlan(baseRef = \"origin/main\"): ChangedCheckPlan {\n+  const files = changedFiles(baseRef);\n+  return { files, tasks: tasksForChangedFiles(files) };\n+}\n+\n+/**\n+ * Select the smallest safe local check set for changed repository paths.\n+ *\n+ * @param {string[]} files - POSIX-style repository-relative paths.\n+ * @returns {NodeTask[]} Ordered tasks to run.\n+ */\n+export function tasksForChangedFiles(files: string[]): NodeTask[] {\n+  const selected = new Set<string>();\n+\n+  for (const file of files.map(toPosix)) {\n+    if (isScriptSurface(file)) {\n+      add(selected, \"typecheck:scripts\", \"test:scripts\");\n+      if (file.startsWith(\"scripts/\")) add(selected, \"check:script-docs\");\n+    }\n+\n+    if (isAutomationRegistrySurface(file)) add(selected, \"check:automation-registry\");\n+    if (isAgentSurface(file)) add(selected, \"check:agents\", \"check:automation-registry\", \"check:workflow-docs\");\n+    if (isContentSurface(file)) add(selected, \"check:links\", \"check:frontmatter\", \"check:obsidian\");\n+    if (isObsidianAsset(file)) add(selected, \"check:obsidian-assets\");\n+    if (isProductPageSurface(file)) add(selected, \"check:product-page\");\n+    if (isGeneratedOrCommandSurface(file)) add(selected, \"check:commands\", \"check:script-docs\");\n+    if (isWorkflowSurface(file)) add(selected, \"check:workflow-docs\", \"check:automation-registry\");\n+    if (isSpecSurface(file)) add(selected, \"check:specs\", \"check:traceability\");\n+    if (isRoadmapSurface(file)) add(selected, \"check:roadmaps\");\n+  }\n+\n+  return checkTasks.filter((task) => selected.has(task.name));\n+}\n+\n+function changedFiles(baseRef: string): string[] {\n+  const files = new Set<string>();\n+  for (const args of [\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\", `${baseRef}...HEAD`],\n+    [\"diff\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],\n+    [\"diff\", \"--cached\", \"--name-only\", \"--diff-filter=ACMRTUXB\"],",
      "path": "scripts/lib/changed-checks.ts",
      "commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
      "original_commit_id": "487617bece3deaaefb81dc124693b95dede6d854",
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
      "body": "Fixed in 4c4189daf63246428dda6117a94074790c025d54 by including deleted tracked files in the changed-file diff filter and adding regression coverage for deletion-mapped checks.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify:changed`\n- `npm run verify`",
      "created_at": "2026-05-01T10:18:37Z",
      "updated_at": "2026-05-01T10:18:37Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857632",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857632"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/109#discussion_r3172857632"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/109"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172857632/reactions",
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
      "original_start_line": 56,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 58,
      "side": "RIGHT",
      "in_reply_to_id": 3172836338,
      "author_association": "OWNER",
      "original_position": 58,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
