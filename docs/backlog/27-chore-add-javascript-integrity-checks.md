---
number: 27
kind: pull-request
type: pull-request
type_locked: false
title: "chore: add JavaScript integrity checks"
aliases:
  - "chore: add JavaScript integrity checks"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/27
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T17:04:37Z
updated_at: 2026-04-28T17:32:32Z
closed_at: 2026-04-28T17:32:30Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T17:32:30Z
merge_commit_sha: 84b3af972bd6a8cf133e400880259a2e9b305b01
base_ref: main
head_ref: chore/js-integrity-scripts
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 20
additions: 802
deletions: 63
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore: add JavaScript integrity checks

Source: https://github.com/Luis85/agentic-workflow/pull/27

## Body

## Summary

- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.
- Add explicit local repair helpers for generated ADR and command inventory blocks.
- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.
- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.

## Verification

- `npm run fix:adr-index` -> no changes after generated block update
- `npm run fix:commands` -> no changes after generated block update
- `git diff --check`
- `npm run verify`

## Notes

- CI is read-only and does not implement scheduled operational bots in this first pass.
- The fix helpers only rewrite marked generated blocks.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24958974701,
    "node_id": "HRDE_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u67Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958974701",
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
    "created_at": "2026-04-28T17:32:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
      "id": 4344919472,
      "node_id": "PR_kwDOSNUxQM7WbFnt",
      "number": 27,
      "title": "chore: add JavaScript integrity checks",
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
      "created_at": "2026-04-28T17:04:37Z",
      "updated_at": "2026-04-28T17:32:32Z",
      "closed_at": "2026-04-28T17:32:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
        "merged_at": "2026-04-28T17:32:30Z"
      },
      "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24958973604,
    "node_id": "CE_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u2pA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958973604",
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
    "created_at": "2026-04-28T17:32:30Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
      "id": 4344919472,
      "node_id": "PR_kwDOSNUxQM7WbFnt",
      "number": 27,
      "title": "chore: add JavaScript integrity checks",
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
      "created_at": "2026-04-28T17:04:37Z",
      "updated_at": "2026-04-28T17:32:32Z",
      "closed_at": "2026-04-28T17:32:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
        "merged_at": "2026-04-28T17:32:30Z"
      },
      "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24958973527,
    "node_id": "ME_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u2Vw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958973527",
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
    "commit_id": "84b3af972bd6a8cf133e400880259a2e9b305b01",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/84b3af972bd6a8cf133e400880259a2e9b305b01",
    "created_at": "2026-04-28T17:32:30Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
      "id": 4344919472,
      "node_id": "PR_kwDOSNUxQM7WbFnt",
      "number": 27,
      "title": "chore: add JavaScript integrity checks",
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
      "created_at": "2026-04-28T17:04:37Z",
      "updated_at": "2026-04-28T17:32:32Z",
      "closed_at": "2026-04-28T17:32:30Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
        "merged_at": "2026-04-28T17:32:30Z"
      },
      "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4190951687

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 2a56ce87e40ac4795e1ba17cd4be583b32339216
- Submitted: 2026-04-28T17:08:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190951687


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `2a56ce87e4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4190973796

- Author: Luis85
- State: COMMENTED
- Commit: fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048
- Submitted: 2026-04-28T17:11:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190973796

_No body._

### Review 4190974024

- Author: Luis85
- State: COMMENTED
- Commit: fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048
- Submitted: 2026-04-28T17:11:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190974024

_No body._

## Review Comments

### Review Comment 3155939942

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/repo.js
- Line: 101
- Commit: 2a56ce87e40ac4795e1ba17cd4be583b32339216
- Created: 2026-04-28T17:08:43Z
- Updated: 2026-04-28T17:08:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939942

```diff
@@ -0,0 +1,131 @@
+import fs from "node:fs";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
+
+export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
+
+const ignoredDirs = new Set([
+  ".git",
+  ".worktrees",
+  "node_modules",
+  "dist",
+  "build",
+  "target",
+  "coverage",
+]);
+
+export function toPosix(filePath) {
+  return filePath.split(path.sep).join("/");
+}
+
+export function relativeToRoot(filePath) {
+  return toPosix(path.relative(repoRoot, filePath));
+}
+
+export function readText(filePath) {
+  return fs.readFileSync(filePath, "utf8");
+}
+
+export function writeText(filePath, text) {
+  fs.writeFileSync(filePath, text, "utf8");
+}
+
+export function walkFiles(startDir, predicate = () => true) {
+  const results = [];
+  const root = path.join(repoRoot, startDir);
+  if (!fs.existsSync(root)) return results;
+
+  function walk(current) {
+    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
+      const full = path.join(current, entry.name);
+      if (entry.isDirectory()) {
+        if (!ignoredDirs.has(entry.name)) walk(full);
+        continue;
+      }
+      if (entry.isFile() && predicate(full)) results.push(full);
+    }
+  }
+
+  walk(root);
+  return results.sort((a, b) => relativeToRoot(a).localeCompare(relativeToRoot(b)));
+}
+
+export function markdownFiles() {
+  return walkFiles(".", (file) => file.endsWith(".md"));
+}
+
+export function failIfErrors(errors, heading) {
+  if (errors.length === 0) {
+    console.log(`${heading}: ok`);
+    return;
+  }
+
+  console.error(`${heading}: ${errors.length} error(s)`);
+  for (const error of errors) console.error(`- ${error}`);
+  process.exit(1);
+}
+
+export function extractFrontmatter(text) {
+  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return null;
+  const normalized = text.replace(/\r\n/g, "\n");
+  const end = normalized.indexOf("\n---\n", 4);
+  if (end === -1) return null;
+  return {
+    raw: normalized.slice(4, end),
+    body: normalized.slice(end + 5),
+  };
+}
+
+export function parseSimpleYaml(raw) {
+  const data = {};
+  const lines = raw.split("\n");
+  let currentKey = null;
+
+  for (const line of lines) {
+    if (!line.trim() || line.trim().startsWith("#")) continue;
+
+    const nested = line.match(/^  ([^:]+):\s*(.*)$/);
+    if (nested && currentKey) {
+      if (typeof data[currentKey] !== "object" || Array.isArray(data[currentKey])) {
+        data[currentKey] = {};
+      }
+      data[currentKey][nested[1].trim()] = parseYamlScalar(nested[2].trim());
+      continue;
+    }
+
+    const match = line.match(/^([^:\s][^:]*):\s*(.*)$/);
+    if (!match) continue;
+
+    currentKey = match[1].trim();
+    const value = match[2].trim();
+    data[currentKey] = value === "" ? {} : parseYamlScalar(value);
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Strip inline YAML comments before enum checks**

`parseSimpleYaml` keeps trailing inline comments as part of the scalar value, so valid frontmatter like `status: active # active | blocked | paused | done` is parsed as `"active # ..."` and then rejected by `check-frontmatter`. This will cause false verify failures for workflow/track state files copied from documented patterns that include inline comments, blocking CI even when the YAML is valid.

Useful? React with 👍 / 👎.

### Review Comment 3155939945

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-markdown-links.js
- Line: 20
- Commit: 2a56ce87e40ac4795e1ba17cd4be583b32339216
- Created: 2026-04-28T17:08:43Z
- Updated: 2026-04-28T17:08:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939945

```diff
@@ -0,0 +1,86 @@
+import fs from "node:fs";
+import path from "node:path";
+import { failIfErrors, markdownFiles, readText, relativeToRoot, repoRoot } from "./lib/repo.js";
+
+const errors = [];
+const linkPattern = /!?\[[^\]]*?\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g;
+
+for (const filePath of markdownFiles()) {
+  const text = readText(filePath);
+  const lines = text.split(/\r?\n/);
+  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
+    const line = lines[lineIndex];
+    for (const match of line.matchAll(linkPattern)) {
+      const rawTarget = match[1].replace(/\s+"[^"]*"$/, "").trim();
+      const target = rawTarget.replace(/^<|>$/g, "");
+      if (shouldIgnoreTarget(target)) continue;
+
+      const [targetPath, rawAnchor] = target.split("#");
+      const resolvedPath = targetPath
+        ? path.resolve(path.dirname(filePath), decodeURIComponent(targetPath))
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard URI decoding so link checks don't crash**

The link checker decodes every local link target with `decodeURIComponent` without error handling. A typo or literal `%` in a Markdown link target (for example `foo%ZZ.md`) throws `URIError` and aborts the whole verify run instead of reporting a normal broken-link error, which makes the gate fragile and hard to debug.

Useful? React with 👍 / 👎.

### Review Comment 3155958547

- Author: Luis85
- Path: scripts/lib/repo.js
- Line: 101
- Commit: 2a56ce87e40ac4795e1ba17cd4be583b32339216
- Created: 2026-04-28T17:11:44Z
- Updated: 2026-04-28T17:11:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958547

```diff
@@ -0,0 +1,131 @@
+import fs from "node:fs";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
+
+export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
+
+const ignoredDirs = new Set([
+  ".git",
+  ".worktrees",
+  "node_modules",
+  "dist",
+  "build",
+  "target",
+  "coverage",
+]);
+
+export function toPosix(filePath) {
+  return filePath.split(path.sep).join("/");
+}
+
+export function relativeToRoot(filePath) {
+  return toPosix(path.relative(repoRoot, filePath));
+}
+
+export function readText(filePath) {
+  return fs.readFileSync(filePath, "utf8");
+}
+
+export function writeText(filePath, text) {
+  fs.writeFileSync(filePath, text, "utf8");
+}
+
+export function walkFiles(startDir, predicate = () => true) {
+  const results = [];
+  const root = path.join(repoRoot, startDir);
+  if (!fs.existsSync(root)) return results;
+
+  function walk(current) {
+    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
+      const full = path.join(current, entry.name);
+      if (entry.isDirectory()) {
+        if (!ignoredDirs.has(entry.name)) walk(full);
+        continue;
+      }
+      if (entry.isFile() && predicate(full)) results.push(full);
+    }
+  }
+
+  walk(root);
+  return results.sort((a, b) => relativeToRoot(a).localeCompare(relativeToRoot(b)));
+}
+
+export function markdownFiles() {
+  return walkFiles(".", (file) => file.endsWith(".md"));
+}
+
+export function failIfErrors(errors, heading) {
+  if (errors.length === 0) {
+    console.log(`${heading}: ok`);
+    return;
+  }
+
+  console.error(`${heading}: ${errors.length} error(s)`);
+  for (const error of errors) console.error(`- ${error}`);
+  process.exit(1);
+}
+
+export function extractFrontmatter(text) {
+  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return null;
+  const normalized = text.replace(/\r\n/g, "\n");
+  const end = normalized.indexOf("\n---\n", 4);
+  if (end === -1) return null;
+  return {
+    raw: normalized.slice(4, end),
+    body: normalized.slice(end + 5),
+  };
+}
+
+export function parseSimpleYaml(raw) {
+  const data = {};
+  const lines = raw.split("\n");
+  let currentKey = null;
+
+  for (const line of lines) {
+    if (!line.trim() || line.trim().startsWith("#")) continue;
+
+    const nested = line.match(/^  ([^:]+):\s*(.*)$/);
+    if (nested && currentKey) {
+      if (typeof data[currentKey] !== "object" || Array.isArray(data[currentKey])) {
+        data[currentKey] = {};
+      }
+      data[currentKey][nested[1].trim()] = parseYamlScalar(nested[2].trim());
+      continue;
+    }
+
+    const match = line.match(/^([^:\s][^:]*):\s*(.*)$/);
+    if (!match) continue;
+
+    currentKey = match[1].trim();
+    const value = match[2].trim();
+    data[currentKey] = value === "" ? {} : parseYamlScalar(value);
```

Addressed in `fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048` by stripping inline YAML comments before scalar parsing while preserving quoted `#` characters. Verification: inline parser smoke check, `npm run check:frontmatter`, `npm run verify`, and `git diff --check`.

### Review Comment 3155958698

- Author: Luis85
- Path: scripts/check-markdown-links.js
- Line: 20
- Commit: 2a56ce87e40ac4795e1ba17cd4be583b32339216
- Created: 2026-04-28T17:11:46Z
- Updated: 2026-04-28T17:11:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958698

```diff
@@ -0,0 +1,86 @@
+import fs from "node:fs";
+import path from "node:path";
+import { failIfErrors, markdownFiles, readText, relativeToRoot, repoRoot } from "./lib/repo.js";
+
+const errors = [];
+const linkPattern = /!?\[[^\]]*?\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g;
+
+for (const filePath of markdownFiles()) {
+  const text = readText(filePath);
+  const lines = text.split(/\r?\n/);
+  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
+    const line = lines[lineIndex];
+    for (const match of line.matchAll(linkPattern)) {
+      const rawTarget = match[1].replace(/\s+"[^"]*"$/, "").trim();
+      const target = rawTarget.replace(/^<|>$/g, "");
+      if (shouldIgnoreTarget(target)) continue;
+
+      const [targetPath, rawAnchor] = target.split("#");
+      const resolvedPath = targetPath
+        ? path.resolve(path.dirname(filePath), decodeURIComponent(targetPath))
```

Addressed in `fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048` by routing path and anchor decoding through a guarded decoder so malformed URI escapes report as normal link-check errors instead of crashing verify. Verification: `npm run check:links`, `npm run verify`, and `git diff --check`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
    "id": 3597425133,
    "node_id": "PR_kwDOSNUxQM7WbFnt",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
    "number": 27,
    "state": "closed",
    "locked": false,
    "title": "chore: add JavaScript integrity checks",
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
    "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
    "created_at": "2026-04-28T17:04:37Z",
    "updated_at": "2026-04-28T17:32:32Z",
    "closed_at": "2026-04-28T17:32:30Z",
    "merged_at": "2026-04-28T17:32:30Z",
    "merge_commit_sha": "84b3af972bd6a8cf133e400880259a2e9b305b01",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048",
    "head": {
      "label": "Luis85:chore/js-integrity-scripts",
      "ref": "chore/js-integrity-scripts",
      "sha": "fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048",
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
      "sha": "94ef5e22c20e8a22060ec2e1eb6a4ec530adb467",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/27"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 20,
    "additions": 802,
    "deletions": 63
  },
  "comments": [],
  "events": [
    {
      "id": 24958974701,
      "node_id": "HRDE_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u67Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958974701",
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
      "created_at": "2026-04-28T17:32:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "id": 4344919472,
        "node_id": "PR_kwDOSNUxQM7WbFnt",
        "number": 27,
        "title": "chore: add JavaScript integrity checks",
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
        "created_at": "2026-04-28T17:04:37Z",
        "updated_at": "2026-04-28T17:32:32Z",
        "closed_at": "2026-04-28T17:32:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
          "merged_at": "2026-04-28T17:32:30Z"
        },
        "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24958973604,
      "node_id": "CE_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u2pA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958973604",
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
      "created_at": "2026-04-28T17:32:30Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "id": 4344919472,
        "node_id": "PR_kwDOSNUxQM7WbFnt",
        "number": 27,
        "title": "chore: add JavaScript integrity checks",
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
        "created_at": "2026-04-28T17:04:37Z",
        "updated_at": "2026-04-28T17:32:32Z",
        "closed_at": "2026-04-28T17:32:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
          "merged_at": "2026-04-28T17:32:30Z"
        },
        "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24958973527,
      "node_id": "ME_lADOSNUxQM8AAAABAvo1sM8AAAAFz6u2Vw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24958973527",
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
      "commit_id": "84b3af972bd6a8cf133e400880259a2e9b305b01",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/84b3af972bd6a8cf133e400880259a2e9b305b01",
      "created_at": "2026-04-28T17:32:30Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
        "id": 4344919472,
        "node_id": "PR_kwDOSNUxQM7WbFnt",
        "number": 27,
        "title": "chore: add JavaScript integrity checks",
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
        "created_at": "2026-04-28T17:04:37Z",
        "updated_at": "2026-04-28T17:32:32Z",
        "closed_at": "2026-04-28T17:32:30Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/27",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/27.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/27.patch",
          "merged_at": "2026-04-28T17:32:30Z"
        },
        "body": "## Summary\n\n- Add a Node/npm verify gate with focused read-only integrity checks for Markdown links, ADR index drift, command inventory drift, and frontmatter/state conventions.\n- Add explicit local repair helpers for generated ADR and command inventory blocks.\n- Add a GitHub Actions workflow that runs `npm ci` and `npm run verify` on PRs and pushes to `main`.\n- Regenerate the ADR index and command inventories, update docs for the concrete npm workflow, and fix one broken local template link.\n\n## Verification\n\n- `npm run fix:adr-index` -> no changes after generated block update\n- `npm run fix:commands` -> no changes after generated block update\n- `git diff --check`\n- `npm run verify`\n\n## Notes\n\n- CI is read-only and does not implement scheduled operational bots in this first pass.\n- The fix helpers only rewrite marked generated blocks.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/27/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4190951687,
      "node_id": "PRR_kwDOSNUxQM75zNkH",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `2a56ce87e4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190951687",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190951687"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "submitted_at": "2026-04-28T17:08:43Z",
      "commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216"
    },
    {
      "id": 4190973796,
      "node_id": "PRR_kwDOSNUxQM75zS9k",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190973796",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190973796"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "submitted_at": "2026-04-28T17:11:44Z",
      "commit_id": "fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048"
    },
    {
      "id": 4190974024,
      "node_id": "PRR_kwDOSNUxQM75zTBI",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190974024",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#pullrequestreview-4190974024"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "submitted_at": "2026-04-28T17:11:46Z",
      "commit_id": "fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939942",
      "pull_request_review_id": 4190951687,
      "id": 3155939942,
      "node_id": "PRRC_kwDOSNUxQM68G9Jm",
      "diff_hunk": "@@ -0,0 +1,131 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { fileURLToPath } from \"node:url\";\n+\n+export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), \"../..\");\n+\n+const ignoredDirs = new Set([\n+  \".git\",\n+  \".worktrees\",\n+  \"node_modules\",\n+  \"dist\",\n+  \"build\",\n+  \"target\",\n+  \"coverage\",\n+]);\n+\n+export function toPosix(filePath) {\n+  return filePath.split(path.sep).join(\"/\");\n+}\n+\n+export function relativeToRoot(filePath) {\n+  return toPosix(path.relative(repoRoot, filePath));\n+}\n+\n+export function readText(filePath) {\n+  return fs.readFileSync(filePath, \"utf8\");\n+}\n+\n+export function writeText(filePath, text) {\n+  fs.writeFileSync(filePath, text, \"utf8\");\n+}\n+\n+export function walkFiles(startDir, predicate = () => true) {\n+  const results = [];\n+  const root = path.join(repoRoot, startDir);\n+  if (!fs.existsSync(root)) return results;\n+\n+  function walk(current) {\n+    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {\n+      const full = path.join(current, entry.name);\n+      if (entry.isDirectory()) {\n+        if (!ignoredDirs.has(entry.name)) walk(full);\n+        continue;\n+      }\n+      if (entry.isFile() && predicate(full)) results.push(full);\n+    }\n+  }\n+\n+  walk(root);\n+  return results.sort((a, b) => relativeToRoot(a).localeCompare(relativeToRoot(b)));\n+}\n+\n+export function markdownFiles() {\n+  return walkFiles(\".\", (file) => file.endsWith(\".md\"));\n+}\n+\n+export function failIfErrors(errors, heading) {\n+  if (errors.length === 0) {\n+    console.log(`${heading}: ok`);\n+    return;\n+  }\n+\n+  console.error(`${heading}: ${errors.length} error(s)`);\n+  for (const error of errors) console.error(`- ${error}`);\n+  process.exit(1);\n+}\n+\n+export function extractFrontmatter(text) {\n+  if (!text.startsWith(\"---\\n\") && !text.startsWith(\"---\\r\\n\")) return null;\n+  const normalized = text.replace(/\\r\\n/g, \"\\n\");\n+  const end = normalized.indexOf(\"\\n---\\n\", 4);\n+  if (end === -1) return null;\n+  return {\n+    raw: normalized.slice(4, end),\n+    body: normalized.slice(end + 5),\n+  };\n+}\n+\n+export function parseSimpleYaml(raw) {\n+  const data = {};\n+  const lines = raw.split(\"\\n\");\n+  let currentKey = null;\n+\n+  for (const line of lines) {\n+    if (!line.trim() || line.trim().startsWith(\"#\")) continue;\n+\n+    const nested = line.match(/^  ([^:]+):\\s*(.*)$/);\n+    if (nested && currentKey) {\n+      if (typeof data[currentKey] !== \"object\" || Array.isArray(data[currentKey])) {\n+        data[currentKey] = {};\n+      }\n+      data[currentKey][nested[1].trim()] = parseYamlScalar(nested[2].trim());\n+      continue;\n+    }\n+\n+    const match = line.match(/^([^:\\s][^:]*):\\s*(.*)$/);\n+    if (!match) continue;\n+\n+    currentKey = match[1].trim();\n+    const value = match[2].trim();\n+    data[currentKey] = value === \"\" ? {} : parseYamlScalar(value);",
      "path": "scripts/lib/repo.js",
      "commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
      "original_commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Strip inline YAML comments before enum checks**\n\n`parseSimpleYaml` keeps trailing inline comments as part of the scalar value, so valid frontmatter like `status: active # active | blocked | paused | done` is parsed as `\"active # ...\"` and then rejected by `check-frontmatter`. This will cause false verify failures for workflow/track state files copied from documented patterns that include inline comments, blocking CI even when the YAML is valid.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T17:08:43Z",
      "updated_at": "2026-04-28T17:08:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939942",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939942"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939942"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939942/reactions",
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
      "original_start_line": 100,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 101,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 101,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939945",
      "pull_request_review_id": 4190951687,
      "id": 3155939945,
      "node_id": "PRRC_kwDOSNUxQM68G9Jp",
      "diff_hunk": "@@ -0,0 +1,86 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { failIfErrors, markdownFiles, readText, relativeToRoot, repoRoot } from \"./lib/repo.js\";\n+\n+const errors = [];\n+const linkPattern = /!?\\[[^\\]]*?\\]\\(([^)\\s]+(?:\\s+\"[^\"]*\")?)\\)/g;\n+\n+for (const filePath of markdownFiles()) {\n+  const text = readText(filePath);\n+  const lines = text.split(/\\r?\\n/);\n+  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {\n+    const line = lines[lineIndex];\n+    for (const match of line.matchAll(linkPattern)) {\n+      const rawTarget = match[1].replace(/\\s+\"[^\"]*\"$/, \"\").trim();\n+      const target = rawTarget.replace(/^<|>$/g, \"\");\n+      if (shouldIgnoreTarget(target)) continue;\n+\n+      const [targetPath, rawAnchor] = target.split(\"#\");\n+      const resolvedPath = targetPath\n+        ? path.resolve(path.dirname(filePath), decodeURIComponent(targetPath))",
      "path": "scripts/check-markdown-links.js",
      "commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
      "original_commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Guard URI decoding so link checks don't crash**\n\nThe link checker decodes every local link target with `decodeURIComponent` without error handling. A typo or literal `%` in a Markdown link target (for example `foo%ZZ.md`) throws `URIError` and aborts the whole verify run instead of reporting a normal broken-link error, which makes the gate fragile and hard to debug.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T17:08:43Z",
      "updated_at": "2026-04-28T17:08:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939945",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939945"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155939945"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155939945/reactions",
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
      "original_line": 20,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 20,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958547",
      "pull_request_review_id": 4190973796,
      "id": 3155958547,
      "node_id": "PRRC_kwDOSNUxQM68HBsT",
      "diff_hunk": "@@ -0,0 +1,131 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { fileURLToPath } from \"node:url\";\n+\n+export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), \"../..\");\n+\n+const ignoredDirs = new Set([\n+  \".git\",\n+  \".worktrees\",\n+  \"node_modules\",\n+  \"dist\",\n+  \"build\",\n+  \"target\",\n+  \"coverage\",\n+]);\n+\n+export function toPosix(filePath) {\n+  return filePath.split(path.sep).join(\"/\");\n+}\n+\n+export function relativeToRoot(filePath) {\n+  return toPosix(path.relative(repoRoot, filePath));\n+}\n+\n+export function readText(filePath) {\n+  return fs.readFileSync(filePath, \"utf8\");\n+}\n+\n+export function writeText(filePath, text) {\n+  fs.writeFileSync(filePath, text, \"utf8\");\n+}\n+\n+export function walkFiles(startDir, predicate = () => true) {\n+  const results = [];\n+  const root = path.join(repoRoot, startDir);\n+  if (!fs.existsSync(root)) return results;\n+\n+  function walk(current) {\n+    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {\n+      const full = path.join(current, entry.name);\n+      if (entry.isDirectory()) {\n+        if (!ignoredDirs.has(entry.name)) walk(full);\n+        continue;\n+      }\n+      if (entry.isFile() && predicate(full)) results.push(full);\n+    }\n+  }\n+\n+  walk(root);\n+  return results.sort((a, b) => relativeToRoot(a).localeCompare(relativeToRoot(b)));\n+}\n+\n+export function markdownFiles() {\n+  return walkFiles(\".\", (file) => file.endsWith(\".md\"));\n+}\n+\n+export function failIfErrors(errors, heading) {\n+  if (errors.length === 0) {\n+    console.log(`${heading}: ok`);\n+    return;\n+  }\n+\n+  console.error(`${heading}: ${errors.length} error(s)`);\n+  for (const error of errors) console.error(`- ${error}`);\n+  process.exit(1);\n+}\n+\n+export function extractFrontmatter(text) {\n+  if (!text.startsWith(\"---\\n\") && !text.startsWith(\"---\\r\\n\")) return null;\n+  const normalized = text.replace(/\\r\\n/g, \"\\n\");\n+  const end = normalized.indexOf(\"\\n---\\n\", 4);\n+  if (end === -1) return null;\n+  return {\n+    raw: normalized.slice(4, end),\n+    body: normalized.slice(end + 5),\n+  };\n+}\n+\n+export function parseSimpleYaml(raw) {\n+  const data = {};\n+  const lines = raw.split(\"\\n\");\n+  let currentKey = null;\n+\n+  for (const line of lines) {\n+    if (!line.trim() || line.trim().startsWith(\"#\")) continue;\n+\n+    const nested = line.match(/^  ([^:]+):\\s*(.*)$/);\n+    if (nested && currentKey) {\n+      if (typeof data[currentKey] !== \"object\" || Array.isArray(data[currentKey])) {\n+        data[currentKey] = {};\n+      }\n+      data[currentKey][nested[1].trim()] = parseYamlScalar(nested[2].trim());\n+      continue;\n+    }\n+\n+    const match = line.match(/^([^:\\s][^:]*):\\s*(.*)$/);\n+    if (!match) continue;\n+\n+    currentKey = match[1].trim();\n+    const value = match[2].trim();\n+    data[currentKey] = value === \"\" ? {} : parseYamlScalar(value);",
      "path": "scripts/lib/repo.js",
      "commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
      "original_commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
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
      "body": "Addressed in `fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048` by stripping inline YAML comments before scalar parsing while preserving quoted `#` characters. Verification: inline parser smoke check, `npm run check:frontmatter`, `npm run verify`, and `git diff --check`.",
      "created_at": "2026-04-28T17:11:44Z",
      "updated_at": "2026-04-28T17:11:44Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958547",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958547"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958547"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958547/reactions",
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
      "original_start_line": 100,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 101,
      "side": "RIGHT",
      "in_reply_to_id": 3155939942,
      "author_association": "OWNER",
      "original_position": 101,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958698",
      "pull_request_review_id": 4190974024,
      "id": 3155958698,
      "node_id": "PRRC_kwDOSNUxQM68HBuq",
      "diff_hunk": "@@ -0,0 +1,86 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { failIfErrors, markdownFiles, readText, relativeToRoot, repoRoot } from \"./lib/repo.js\";\n+\n+const errors = [];\n+const linkPattern = /!?\\[[^\\]]*?\\]\\(([^)\\s]+(?:\\s+\"[^\"]*\")?)\\)/g;\n+\n+for (const filePath of markdownFiles()) {\n+  const text = readText(filePath);\n+  const lines = text.split(/\\r?\\n/);\n+  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {\n+    const line = lines[lineIndex];\n+    for (const match of line.matchAll(linkPattern)) {\n+      const rawTarget = match[1].replace(/\\s+\"[^\"]*\"$/, \"\").trim();\n+      const target = rawTarget.replace(/^<|>$/g, \"\");\n+      if (shouldIgnoreTarget(target)) continue;\n+\n+      const [targetPath, rawAnchor] = target.split(\"#\");\n+      const resolvedPath = targetPath\n+        ? path.resolve(path.dirname(filePath), decodeURIComponent(targetPath))",
      "path": "scripts/check-markdown-links.js",
      "commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
      "original_commit_id": "2a56ce87e40ac4795e1ba17cd4be583b32339216",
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
      "body": "Addressed in `fd2206c4dcb8bdb0bba4c6e6ac35cc096458c048` by routing path and anchor decoding through a guarded decoder so malformed URI escapes report as normal link-check errors instead of crashing verify. Verification: `npm run check:links`, `npm run verify`, and `git diff --check`.",
      "created_at": "2026-04-28T17:11:46Z",
      "updated_at": "2026-04-28T17:11:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958698",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958698"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/27#discussion_r3155958698"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/27"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3155958698/reactions",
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
      "original_line": 20,
      "side": "RIGHT",
      "in_reply_to_id": 3155939945,
      "author_association": "OWNER",
      "original_position": 20,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
