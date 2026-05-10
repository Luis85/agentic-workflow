---
number: 72
kind: pull-request
type: pull-request
type_locked: false
title: "fix: add Obsidian metadata repair command"
aliases:
  - "fix: add Obsidian metadata repair command"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/72
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:57:54Z
updated_at: 2026-04-28T23:07:35Z
closed_at: 2026-04-28T23:07:33Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:07:33Z
merge_commit_sha: c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b
base_ref: main
head_ref: codex/fix-obsidian
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 15
additions: 256
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix: add Obsidian metadata repair command

Source: https://github.com/Luis85/agentic-workflow/pull/72

## Body

## Summary
- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.
- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.
- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.

## Verification
- `npm run fix:obsidian`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:obsidian`
- `npm run verify`

## Notes
- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968920531,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN90w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968920531",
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
    "created_at": "2026-04-28T23:07:35Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
      "id": 4346765230,
      "node_id": "PR_kwDOSNUxQM7WhKIv",
      "number": 72,
      "title": "fix: add Obsidian metadata repair command",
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
      "created_at": "2026-04-28T22:57:54Z",
      "updated_at": "2026-04-28T23:07:35Z",
      "closed_at": "2026-04-28T23:07:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
        "merged_at": "2026-04-28T23:07:33Z"
      },
      "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968919709,
    "node_id": "CE_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN6nQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968919709",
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
    "created_at": "2026-04-28T23:07:33Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
      "id": 4346765230,
      "node_id": "PR_kwDOSNUxQM7WhKIv",
      "number": 72,
      "title": "fix: add Obsidian metadata repair command",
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
      "created_at": "2026-04-28T22:57:54Z",
      "updated_at": "2026-04-28T23:07:35Z",
      "closed_at": "2026-04-28T23:07:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
        "merged_at": "2026-04-28T23:07:33Z"
      },
      "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968919665,
    "node_id": "ME_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN6cQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968919665",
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
    "commit_id": "c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
    "created_at": "2026-04-28T23:07:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
      "id": 4346765230,
      "node_id": "PR_kwDOSNUxQM7WhKIv",
      "number": 72,
      "title": "fix: add Obsidian metadata repair command",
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
      "created_at": "2026-04-28T22:57:54Z",
      "updated_at": "2026-04-28T23:07:35Z",
      "closed_at": "2026-04-28T23:07:33Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
        "merged_at": "2026-04-28T23:07:33Z"
      },
      "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193047777

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d677b9f56f24dbc681ba0dfeac1d8988c1db348c
- Submitted: 2026-04-28T23:00:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193047777


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d677b9f56f`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193069017

- Author: Luis85
- State: COMMENTED
- Commit: 12993d1885c814f318f3f0419a73c9039bcfcc52
- Submitted: 2026-04-28T23:04:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193069017

_No body._

## Review Comments

### Review Comment 3157710229

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/obsidian.ts
- Line: 177
- Commit: d677b9f56f24dbc681ba0dfeac1d8988c1db348c
- Created: 2026-04-28T23:00:06Z
- Updated: 2026-04-28T23:00:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157710229

```diff
@@ -143,6 +148,51 @@ export function obsidianDiagnosticsForFrontmatter(filePath: string, raw: string)
   return errors;
 }
 
+/**
+ * Apply safe, mechanical Obsidian frontmatter repairs to a Markdown document.
+ *
+ * The fixer only rewrites documents with a valid frontmatter block. It quotes
+ * scalar wikilinks such as `related: [[Some Note]]` while preserving inline YAML
+ * comments. Structural problems, duplicate properties, tabs, and JSON-style
+ * metadata remain check failures because they need human review.
+ *
+ * @param {string} text - Complete Markdown document contents.
+ * @returns {ObsidianFixResult} Fixed text and whether it changed.
+ */
+export function fixObsidianFrontmatter(text: string): ObsidianFixResult {
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return { text, changed: false };
+
+  const normalized = text.replace(/\r\n/g, "\n");
+  const start = 4;
+  const end = normalized.indexOf("\n---\n", start);
+  if (end === -1) return { text, changed: false };
+
+  const raw = normalized.slice(start, end);
+  const fixedRaw = fixObsidianFrontmatterBlock(raw);
+  if (fixedRaw === raw && normalized === text) return { text, changed: false };
+
+  return {
+    text: `---\n${fixedRaw}\n---\n${normalized.slice(end + 5)}`,
+    changed: true,
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Avoid rewriting frontmatter files for line-ending normalization**

`fixObsidianFrontmatter` reports `changed: true` whenever the input uses CRLF, even if no Obsidian metadata repair was needed, because the no-op guard also requires `normalized === text`. In a Windows/CRLF checkout, `npm run fix:obsidian` will therefore rewrite every Markdown file that has valid frontmatter, producing unrelated LF-only diffs and large noisy commits. The fixer should only mark changed when metadata content actually changes (or explicitly preserve original line endings).

Useful? React with 👍 / 👎.

### Review Comment 3157726327

- Author: Luis85
- Path: scripts/lib/obsidian.ts
- Line: 177
- Commit: d677b9f56f24dbc681ba0dfeac1d8988c1db348c
- Created: 2026-04-28T23:04:15Z
- Updated: 2026-04-28T23:04:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157726327

```diff
@@ -143,6 +148,51 @@ export function obsidianDiagnosticsForFrontmatter(filePath: string, raw: string)
   return errors;
 }
 
+/**
+ * Apply safe, mechanical Obsidian frontmatter repairs to a Markdown document.
+ *
+ * The fixer only rewrites documents with a valid frontmatter block. It quotes
+ * scalar wikilinks such as `related: [[Some Note]]` while preserving inline YAML
+ * comments. Structural problems, duplicate properties, tabs, and JSON-style
+ * metadata remain check failures because they need human review.
+ *
+ * @param {string} text - Complete Markdown document contents.
+ * @returns {ObsidianFixResult} Fixed text and whether it changed.
+ */
+export function fixObsidianFrontmatter(text: string): ObsidianFixResult {
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return { text, changed: false };
+
+  const normalized = text.replace(/\r\n/g, "\n");
+  const start = 4;
+  const end = normalized.indexOf("\n---\n", start);
+  if (end === -1) return { text, changed: false };
+
+  const raw = normalized.slice(start, end);
+  const fixedRaw = fixObsidianFrontmatterBlock(raw);
+  if (fixedRaw === raw && normalized === text) return { text, changed: false };
+
+  return {
+    text: `---\n${fixedRaw}\n---\n${normalized.slice(end + 5)}`,
+    changed: true,
```

Fixed in `12993d1`. I changed `fixObsidianFrontmatter` so it only reports `changed` when the frontmatter content changes and preserves CRLF line endings when it does repair metadata. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run fix:obsidian`, and `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
    "id": 3599016495,
    "node_id": "PR_kwDOSNUxQM7WhKIv",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
    "number": 72,
    "state": "closed",
    "locked": false,
    "title": "fix: add Obsidian metadata repair command",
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
    "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
    "created_at": "2026-04-28T22:57:54Z",
    "updated_at": "2026-04-28T23:07:35Z",
    "closed_at": "2026-04-28T23:07:33Z",
    "merged_at": "2026-04-28T23:07:33Z",
    "merge_commit_sha": "c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/12993d1885c814f318f3f0419a73c9039bcfcc52",
    "head": {
      "label": "Luis85:codex/fix-obsidian",
      "ref": "codex/fix-obsidian",
      "sha": "12993d1885c814f318f3f0419a73c9039bcfcc52",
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
      "sha": "609001c480dafba86f084f8d2996d43dfc6ef5a5",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/72"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/12993d1885c814f318f3f0419a73c9039bcfcc52"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 15,
    "additions": 256,
    "deletions": 5
  },
  "comments": [],
  "events": [
    {
      "id": 24968920531,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN90w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968920531",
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
      "created_at": "2026-04-28T23:07:35Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "id": 4346765230,
        "node_id": "PR_kwDOSNUxQM7WhKIv",
        "number": 72,
        "title": "fix: add Obsidian metadata repair command",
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
        "created_at": "2026-04-28T22:57:54Z",
        "updated_at": "2026-04-28T23:07:35Z",
        "closed_at": "2026-04-28T23:07:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
          "merged_at": "2026-04-28T23:07:33Z"
        },
        "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968919709,
      "node_id": "CE_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN6nQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968919709",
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
      "created_at": "2026-04-28T23:07:33Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "id": 4346765230,
        "node_id": "PR_kwDOSNUxQM7WhKIv",
        "number": 72,
        "title": "fix: add Obsidian metadata repair command",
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
        "created_at": "2026-04-28T22:57:54Z",
        "updated_at": "2026-04-28T23:07:35Z",
        "closed_at": "2026-04-28T23:07:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
          "merged_at": "2026-04-28T23:07:33Z"
        },
        "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968919665,
      "node_id": "ME_lADOSNUxQM8AAAABAxZfrs8AAAAF0EN6cQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968919665",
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
      "commit_id": "c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
      "created_at": "2026-04-28T23:07:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
        "id": 4346765230,
        "node_id": "PR_kwDOSNUxQM7WhKIv",
        "number": 72,
        "title": "fix: add Obsidian metadata repair command",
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
        "created_at": "2026-04-28T22:57:54Z",
        "updated_at": "2026-04-28T23:07:35Z",
        "closed_at": "2026-04-28T23:07:33Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/72",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/72.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/72.patch",
          "merged_at": "2026-04-28T23:07:33Z"
        },
        "body": "## Summary\n- Add `npm run fix:obsidian` for conservative Obsidian metadata repairs.\n- Quote repairable scalar wikilinks in valid Markdown frontmatter while leaving duplicate keys and malformed syntax for manual review.\n- Wire the fixer into `npm run fix`, add unit coverage, and regenerate script docs.\n\n## Verification\n- `npm run fix:obsidian`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:obsidian`\n- `npm run verify`\n\n## Notes\n- The fixer only rewrites valid frontmatter blocks and made no changes to the current repository content when run locally.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/72/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193047777,
      "node_id": "PRR_kwDOSNUxQM757NTh",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d677b9f56f`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193047777",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193047777"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72"
        }
      },
      "submitted_at": "2026-04-28T23:00:06Z",
      "commit_id": "d677b9f56f24dbc681ba0dfeac1d8988c1db348c"
    },
    {
      "id": 4193069017,
      "node_id": "PRR_kwDOSNUxQM757SfZ",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193069017",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/72#pullrequestreview-4193069017"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72"
        }
      },
      "submitted_at": "2026-04-28T23:04:15Z",
      "commit_id": "12993d1885c814f318f3f0419a73c9039bcfcc52"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157710229",
      "pull_request_review_id": 4193047777,
      "id": 3157710229,
      "node_id": "PRRC_kwDOSNUxQM68NtWV",
      "diff_hunk": "@@ -143,6 +148,51 @@ export function obsidianDiagnosticsForFrontmatter(filePath: string, raw: string)\n   return errors;\n }\n \n+/**\n+ * Apply safe, mechanical Obsidian frontmatter repairs to a Markdown document.\n+ *\n+ * The fixer only rewrites documents with a valid frontmatter block. It quotes\n+ * scalar wikilinks such as `related: [[Some Note]]` while preserving inline YAML\n+ * comments. Structural problems, duplicate properties, tabs, and JSON-style\n+ * metadata remain check failures because they need human review.\n+ *\n+ * @param {string} text - Complete Markdown document contents.\n+ * @returns {ObsidianFixResult} Fixed text and whether it changed.\n+ */\n+export function fixObsidianFrontmatter(text: string): ObsidianFixResult {\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return { text, changed: false };\n+\n+  const normalized = text.replace(/\\r\\n/g, \"\\n\");\n+  const start = 4;\n+  const end = normalized.indexOf(\"\\n---\\n\", start);\n+  if (end === -1) return { text, changed: false };\n+\n+  const raw = normalized.slice(start, end);\n+  const fixedRaw = fixObsidianFrontmatterBlock(raw);\n+  if (fixedRaw === raw && normalized === text) return { text, changed: false };\n+\n+  return {\n+    text: `---\\n${fixedRaw}\\n---\\n${normalized.slice(end + 5)}`,\n+    changed: true,",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "d677b9f56f24dbc681ba0dfeac1d8988c1db348c",
      "original_commit_id": "d677b9f56f24dbc681ba0dfeac1d8988c1db348c",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Avoid rewriting frontmatter files for line-ending normalization**\n\n`fixObsidianFrontmatter` reports `changed: true` whenever the input uses CRLF, even if no Obsidian metadata repair was needed, because the no-op guard also requires `normalized === text`. In a Windows/CRLF checkout, `npm run fix:obsidian` will therefore rewrite every Markdown file that has valid frontmatter, producing unrelated LF-only diffs and large noisy commits. The fixer should only mark changed when metadata content actually changes (or explicitly preserve original line endings).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:00:06Z",
      "updated_at": "2026-04-28T23:00:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157710229",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157710229"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157710229"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157710229/reactions",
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
      "original_start_line": 173,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 177,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 42,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157726327",
      "pull_request_review_id": 4193069017,
      "id": 3157726327,
      "node_id": "PRRC_kwDOSNUxQM68NxR3",
      "diff_hunk": "@@ -143,6 +148,51 @@ export function obsidianDiagnosticsForFrontmatter(filePath: string, raw: string)\n   return errors;\n }\n \n+/**\n+ * Apply safe, mechanical Obsidian frontmatter repairs to a Markdown document.\n+ *\n+ * The fixer only rewrites documents with a valid frontmatter block. It quotes\n+ * scalar wikilinks such as `related: [[Some Note]]` while preserving inline YAML\n+ * comments. Structural problems, duplicate properties, tabs, and JSON-style\n+ * metadata remain check failures because they need human review.\n+ *\n+ * @param {string} text - Complete Markdown document contents.\n+ * @returns {ObsidianFixResult} Fixed text and whether it changed.\n+ */\n+export function fixObsidianFrontmatter(text: string): ObsidianFixResult {\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return { text, changed: false };\n+\n+  const normalized = text.replace(/\\r\\n/g, \"\\n\");\n+  const start = 4;\n+  const end = normalized.indexOf(\"\\n---\\n\", start);\n+  if (end === -1) return { text, changed: false };\n+\n+  const raw = normalized.slice(start, end);\n+  const fixedRaw = fixObsidianFrontmatterBlock(raw);\n+  if (fixedRaw === raw && normalized === text) return { text, changed: false };\n+\n+  return {\n+    text: `---\\n${fixedRaw}\\n---\\n${normalized.slice(end + 5)}`,\n+    changed: true,",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "d677b9f56f24dbc681ba0dfeac1d8988c1db348c",
      "original_commit_id": "d677b9f56f24dbc681ba0dfeac1d8988c1db348c",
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
      "body": "Fixed in `12993d1`. I changed `fixObsidianFrontmatter` so it only reports `changed` when the frontmatter content changes and preserves CRLF line endings when it does repair metadata. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run fix:obsidian`, and `npm run verify`.",
      "created_at": "2026-04-28T23:04:15Z",
      "updated_at": "2026-04-28T23:04:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157726327",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157726327"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/72#discussion_r3157726327"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/72"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157726327/reactions",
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
      "original_start_line": 173,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 177,
      "side": "RIGHT",
      "in_reply_to_id": 3157710229,
      "author_association": "OWNER",
      "original_position": 42,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
