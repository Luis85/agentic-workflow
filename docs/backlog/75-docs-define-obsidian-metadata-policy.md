---
number: 75
kind: pull-request
type: pull-request
type_locked: false
title: "docs: define Obsidian metadata policy"
aliases:
  - "docs: define Obsidian metadata policy"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/75
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:15:42Z
updated_at: 2026-04-28T23:25:10Z
closed_at: 2026-04-28T23:25:09Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:25:09Z
merge_commit_sha: 8dec167b057bae550a3c57ea579ae3ed8414ad0b
base_ref: main
head_ref: codex/obsidian-metadata-policy
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 6
additions: 226
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs: define Obsidian metadata policy

Source: https://github.com/Luis85/agentic-workflow/pull/75

## Body

## Summary
- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.
- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.
- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.
- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.

## Verification
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:obsidian -- --json`
- `npm run fix:obsidian`
- `npm run verify`

## Notes
- Existing repository metadata passes the stricter Obsidian check without repair.
- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24969351168,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxecSs8AAAAF0EoQAA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969351168",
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
    "created_at": "2026-04-28T23:25:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
      "id": 4346846282,
      "node_id": "PR_kwDOSNUxQM7WhbWe",
      "number": 75,
      "title": "docs: define Obsidian metadata policy",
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
      "created_at": "2026-04-28T23:15:42Z",
      "updated_at": "2026-04-28T23:25:10Z",
      "closed_at": "2026-04-28T23:25:09Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
        "merged_at": "2026-04-28T23:25:09Z"
      },
      "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24969350612,
    "node_id": "CE_lADOSNUxQM8AAAABAxecSs8AAAAF0EoN1A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969350612",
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
    "created_at": "2026-04-28T23:25:09Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
      "id": 4346846282,
      "node_id": "PR_kwDOSNUxQM7WhbWe",
      "number": 75,
      "title": "docs: define Obsidian metadata policy",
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
      "created_at": "2026-04-28T23:15:42Z",
      "updated_at": "2026-04-28T23:25:10Z",
      "closed_at": "2026-04-28T23:25:09Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
        "merged_at": "2026-04-28T23:25:09Z"
      },
      "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24969350580,
    "node_id": "ME_lADOSNUxQM8AAAABAxecSs8AAAAF0EoNtA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969350580",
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
    "commit_id": "8dec167b057bae550a3c57ea579ae3ed8414ad0b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8dec167b057bae550a3c57ea579ae3ed8414ad0b",
    "created_at": "2026-04-28T23:25:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
      "id": 4346846282,
      "node_id": "PR_kwDOSNUxQM7WhbWe",
      "number": 75,
      "title": "docs: define Obsidian metadata policy",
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
      "created_at": "2026-04-28T23:15:42Z",
      "updated_at": "2026-04-28T23:25:10Z",
      "closed_at": "2026-04-28T23:25:09Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
        "merged_at": "2026-04-28T23:25:09Z"
      },
      "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193130467

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f5cc197b0b61f6f360ff14c9bdf565799f840f24
- Submitted: 2026-04-28T23:17:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193130467


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f5cc197b0b`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193143705

- Author: Luis85
- State: COMMENTED
- Commit: 8b8ce2222ca37a6fe7c53102fe7587101efeb4c1
- Submitted: 2026-04-28T23:21:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193143705

_No body._

### Review 4193144081

- Author: Luis85
- State: COMMENTED
- Commit: 8b8ce2222ca37a6fe7c53102fe7587101efeb4c1
- Submitted: 2026-04-28T23:21:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193144081

_No body._

## Review Comments

### Review Comment 3157774238

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/obsidian.ts
- Line: 226
- Commit: f5cc197b0b61f6f360ff14c9bdf565799f840f24
- Created: 2026-04-28T23:17:47Z
- Updated: 2026-04-28T23:17:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774238

```diff
@@ -204,8 +219,24 @@ function validateScalarWikilink(errors: Diagnostic[], filePath: string, lineNumb
   );
 }
 
+function validateListItemWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, trimmedLine: string): void {
+  const match = trimmedLine.match(/^-\s+(.+)$/);
+  if (!match) return;
+  const value = match[1].trim();
+  if (!value.includes("[[") || !hasBareWikilink(value)) return;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Ignore wikilinks that only appear in list-item comments**

The list-item validator checks `value.includes("[[")` on the entire item text without removing inline comments, so a comment like `- task # [[Reference]]` is reported as `OBS_PROPERTY_LINK_QUOTE` even though the wikilink is not part of the YAML value. Because `fixListItemWikilinkLine` strips comments before rewriting, this diagnostic is not auto-fixable and can leave `check:obsidian` failing on otherwise valid metadata.

Useful? React with 👍 / 👎.

### Review Comment 3157774244

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/obsidian.ts
- Line: 300
- Commit: f5cc197b0b61f6f360ff14c9bdf565799f840f24
- Created: 2026-04-28T23:17:47Z
- Updated: 2026-04-28T23:17:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774244

```diff
@@ -243,6 +288,49 @@ function splitInlineComment(value: string): { value: string; comment: string } {
   return { value, comment: "" };
 }
 
+function hasBareWikilink(value: string): boolean {
+  let quote: string | null = null;
+  for (let index = 0; index < value.length; index += 1) {
+    const char = value[index];
+    const previous = value[index - 1];
+    if ((char === "\"" || char === "'") && previous !== "\\") {
+      quote = quote === char ? null : quote || char;
+      continue;
+    }
+    if (!quote && value.startsWith("[[", index)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat apostrophes in plain list values as text, not quotes**

`hasBareWikilink` toggles quote state on any `'` character, which makes plain YAML text containing apostrophes (for example `links: [don't [[Note]]]`) look like a quoted region. In that case the bare wikilink is missed, so neither `check:obsidian` nor `fix:obsidian` catches/repairs it, creating a gap in the new inline-list enforcement added by this commit.

Useful? React with 👍 / 👎.

### Review Comment 3157785507

- Author: Luis85
- Path: scripts/lib/obsidian.ts
- Line: 226
- Commit: f5cc197b0b61f6f360ff14c9bdf565799f840f24
- Created: 2026-04-28T23:21:30Z
- Updated: 2026-04-28T23:21:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785507

```diff
@@ -204,8 +219,24 @@ function validateScalarWikilink(errors: Diagnostic[], filePath: string, lineNumb
   );
 }
 
+function validateListItemWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, trimmedLine: string): void {
+  const match = trimmedLine.match(/^-\s+(.+)$/);
+  if (!match) return;
+  const value = match[1].trim();
+  if (!value.includes("[[") || !hasBareWikilink(value)) return;
```

Fixed in `8b8ce22`. I changed list-item validation to strip inline comments before checking for bare wikilinks, and added a regression case for `- task # [[Comment Link]]`. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run check:obsidian -- --json`, `npm run fix:obsidian`, and `npm run verify`.

### Review Comment 3157785907

- Author: Luis85
- Path: scripts/lib/obsidian.ts
- Line: 300
- Commit: f5cc197b0b61f6f360ff14c9bdf565799f840f24
- Created: 2026-04-28T23:21:36Z
- Updated: 2026-04-28T23:21:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785907

```diff
@@ -243,6 +288,49 @@ function splitInlineComment(value: string): { value: string; comment: string } {
   return { value, comment: "" };
 }
 
+function hasBareWikilink(value: string): boolean {
+  let quote: string | null = null;
+  for (let index = 0; index < value.length; index += 1) {
+    const char = value[index];
+    const previous = value[index - 1];
+    if ((char === "\"" || char === "'") && previous !== "\\") {
+      quote = quote === char ? null : quote || char;
+      continue;
+    }
+    if (!quote && value.startsWith("[[", index)) return true;
```

Fixed in `8b8ce22`. I changed quote detection so apostrophes inside words are treated as plain text, then added coverage for `links: [don't [[Apostrophe Link]]]` in both check and fix behavior. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run check:obsidian -- --json`, `npm run fix:obsidian`, and `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
    "id": 3599087006,
    "node_id": "PR_kwDOSNUxQM7WhbWe",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
    "number": 75,
    "state": "closed",
    "locked": false,
    "title": "docs: define Obsidian metadata policy",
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
    "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
    "created_at": "2026-04-28T23:15:42Z",
    "updated_at": "2026-04-28T23:25:10Z",
    "closed_at": "2026-04-28T23:25:09Z",
    "merged_at": "2026-04-28T23:25:09Z",
    "merge_commit_sha": "8dec167b057bae550a3c57ea579ae3ed8414ad0b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/49ef549099061044b3c15c1240a00c7911df1182",
    "head": {
      "label": "Luis85:codex/obsidian-metadata-policy",
      "ref": "codex/obsidian-metadata-policy",
      "sha": "49ef549099061044b3c15c1240a00c7911df1182",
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
      "sha": "49ff222e927bfe27ed588706c1d9d75b2e8aa07a",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/75"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/49ef549099061044b3c15c1240a00c7911df1182"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 6,
    "additions": 226,
    "deletions": 7
  },
  "comments": [],
  "events": [
    {
      "id": 24969351168,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxecSs8AAAAF0EoQAA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969351168",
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
      "created_at": "2026-04-28T23:25:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "id": 4346846282,
        "node_id": "PR_kwDOSNUxQM7WhbWe",
        "number": 75,
        "title": "docs: define Obsidian metadata policy",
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
        "created_at": "2026-04-28T23:15:42Z",
        "updated_at": "2026-04-28T23:25:10Z",
        "closed_at": "2026-04-28T23:25:09Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
          "merged_at": "2026-04-28T23:25:09Z"
        },
        "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24969350612,
      "node_id": "CE_lADOSNUxQM8AAAABAxecSs8AAAAF0EoN1A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969350612",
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
      "created_at": "2026-04-28T23:25:09Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "id": 4346846282,
        "node_id": "PR_kwDOSNUxQM7WhbWe",
        "number": 75,
        "title": "docs: define Obsidian metadata policy",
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
        "created_at": "2026-04-28T23:15:42Z",
        "updated_at": "2026-04-28T23:25:10Z",
        "closed_at": "2026-04-28T23:25:09Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
          "merged_at": "2026-04-28T23:25:09Z"
        },
        "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24969350580,
      "node_id": "ME_lADOSNUxQM8AAAABAxecSs8AAAAF0EoNtA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24969350580",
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
      "commit_id": "8dec167b057bae550a3c57ea579ae3ed8414ad0b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8dec167b057bae550a3c57ea579ae3ed8414ad0b",
      "created_at": "2026-04-28T23:25:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
        "id": 4346846282,
        "node_id": "PR_kwDOSNUxQM7WhbWe",
        "number": 75,
        "title": "docs: define Obsidian metadata policy",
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
        "created_at": "2026-04-28T23:15:42Z",
        "updated_at": "2026-04-28T23:25:10Z",
        "closed_at": "2026-04-28T23:25:09Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/75",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/75.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/75.patch",
          "merged_at": "2026-04-28T23:25:09Z"
        },
        "body": "## Summary\n- Add `docs/obsidian-metadata.md` to distinguish source-compatible YAML from Obsidian Properties-UI-safe metadata.\n- Tighten `check:obsidian` to flag unquoted wikilinks in inline arrays and YAML list items.\n- Extend `fix:obsidian` to quote repairable wikilinks in scalar values, inline lists, and block-list items.\n- Update docs hub and script docs so contributors can find the policy before agents are taught to use the tools.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:obsidian -- --json`\n- `npm run fix:obsidian`\n- `npm run verify`\n\n## Notes\n- Existing repository metadata passes the stricter Obsidian check without repair.\n- Policy source: Obsidian Properties documentation (<https://help.obsidian.md/properties>).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/75/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193130467,
      "node_id": "PRR_kwDOSNUxQM757hfj",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f5cc197b0b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193130467",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193130467"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "submitted_at": "2026-04-28T23:17:47Z",
      "commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24"
    },
    {
      "id": 4193143705,
      "node_id": "PRR_kwDOSNUxQM757kuZ",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193143705",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193143705"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "submitted_at": "2026-04-28T23:21:30Z",
      "commit_id": "8b8ce2222ca37a6fe7c53102fe7587101efeb4c1"
    },
    {
      "id": 4193144081,
      "node_id": "PRR_kwDOSNUxQM757k0R",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193144081",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#pullrequestreview-4193144081"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "submitted_at": "2026-04-28T23:21:36Z",
      "commit_id": "8b8ce2222ca37a6fe7c53102fe7587101efeb4c1"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774238",
      "pull_request_review_id": 4193130467,
      "id": 3157774238,
      "node_id": "PRRC_kwDOSNUxQM68N8-e",
      "diff_hunk": "@@ -204,8 +219,24 @@ function validateScalarWikilink(errors: Diagnostic[], filePath: string, lineNumb\n   );\n }\n \n+function validateListItemWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, trimmedLine: string): void {\n+  const match = trimmedLine.match(/^-\\s+(.+)$/);\n+  if (!match) return;\n+  const value = match[1].trim();\n+  if (!value.includes(\"[[\") || !hasBareWikilink(value)) return;",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
      "original_commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Ignore wikilinks that only appear in list-item comments**\n\nThe list-item validator checks `value.includes(\"[[\")` on the entire item text without removing inline comments, so a comment like `- task # [[Reference]]` is reported as `OBS_PROPERTY_LINK_QUOTE` even though the wikilink is not part of the YAML value. Because `fixListItemWikilinkLine` strips comments before rewriting, this diagnostic is not auto-fixable and can leave `check:obsidian` failing on otherwise valid metadata.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:17:47Z",
      "updated_at": "2026-04-28T23:17:47Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774238",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774238"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774238"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774238/reactions",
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
      "original_start_line": 225,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 226,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 41,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774244",
      "pull_request_review_id": 4193130467,
      "id": 3157774244,
      "node_id": "PRRC_kwDOSNUxQM68N8-k",
      "diff_hunk": "@@ -243,6 +288,49 @@ function splitInlineComment(value: string): { value: string; comment: string } {\n   return { value, comment: \"\" };\n }\n \n+function hasBareWikilink(value: string): boolean {\n+  let quote: string | null = null;\n+  for (let index = 0; index < value.length; index += 1) {\n+    const char = value[index];\n+    const previous = value[index - 1];\n+    if ((char === \"\\\"\" || char === \"'\") && previous !== \"\\\\\") {\n+      quote = quote === char ? null : quote || char;\n+      continue;\n+    }\n+    if (!quote && value.startsWith(\"[[\", index)) return true;",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
      "original_commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Treat apostrophes in plain list values as text, not quotes**\n\n`hasBareWikilink` toggles quote state on any `'` character, which makes plain YAML text containing apostrophes (for example `links: [don't [[Note]]]`) look like a quoted region. In that case the bare wikilink is missed, so neither `check:obsidian` nor `fix:obsidian` catches/repairs it, creating a gap in the new inline-list enforcement added by this commit.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:17:47Z",
      "updated_at": "2026-04-28T23:17:47Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774244",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774244"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157774244"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157774244/reactions",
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
      "original_start_line": 296,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 300,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 100,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785507",
      "pull_request_review_id": 4193143705,
      "id": 3157785507,
      "node_id": "PRRC_kwDOSNUxQM68N_uj",
      "diff_hunk": "@@ -204,8 +219,24 @@ function validateScalarWikilink(errors: Diagnostic[], filePath: string, lineNumb\n   );\n }\n \n+function validateListItemWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, trimmedLine: string): void {\n+  const match = trimmedLine.match(/^-\\s+(.+)$/);\n+  if (!match) return;\n+  const value = match[1].trim();\n+  if (!value.includes(\"[[\") || !hasBareWikilink(value)) return;",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
      "original_commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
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
      "body": "Fixed in `8b8ce22`. I changed list-item validation to strip inline comments before checking for bare wikilinks, and added a regression case for `- task # [[Comment Link]]`. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run check:obsidian -- --json`, `npm run fix:obsidian`, and `npm run verify`.",
      "created_at": "2026-04-28T23:21:30Z",
      "updated_at": "2026-04-28T23:21:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785507",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785507"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785507"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785507/reactions",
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
      "original_start_line": 225,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 226,
      "side": "RIGHT",
      "in_reply_to_id": 3157774238,
      "author_association": "OWNER",
      "original_position": 41,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785907",
      "pull_request_review_id": 4193144081,
      "id": 3157785907,
      "node_id": "PRRC_kwDOSNUxQM68N_0z",
      "diff_hunk": "@@ -243,6 +288,49 @@ function splitInlineComment(value: string): { value: string; comment: string } {\n   return { value, comment: \"\" };\n }\n \n+function hasBareWikilink(value: string): boolean {\n+  let quote: string | null = null;\n+  for (let index = 0; index < value.length; index += 1) {\n+    const char = value[index];\n+    const previous = value[index - 1];\n+    if ((char === \"\\\"\" || char === \"'\") && previous !== \"\\\\\") {\n+      quote = quote === char ? null : quote || char;\n+      continue;\n+    }\n+    if (!quote && value.startsWith(\"[[\", index)) return true;",
      "path": "scripts/lib/obsidian.ts",
      "commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
      "original_commit_id": "f5cc197b0b61f6f360ff14c9bdf565799f840f24",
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
      "body": "Fixed in `8b8ce22`. I changed quote detection so apostrophes inside words are treated as plain text, then added coverage for `links: [don't [[Apostrophe Link]]]` in both check and fix behavior. Verified with `npm run test:scripts`, `npm run typecheck:scripts`, `npm run check:obsidian -- --json`, `npm run fix:obsidian`, and `npm run verify`.",
      "created_at": "2026-04-28T23:21:36Z",
      "updated_at": "2026-04-28T23:21:36Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785907",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785907"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/75#discussion_r3157785907"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/75"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157785907/reactions",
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
      "original_start_line": 296,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 300,
      "side": "RIGHT",
      "in_reply_to_id": 3157774244,
      "author_association": "OWNER",
      "original_position": 100,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
