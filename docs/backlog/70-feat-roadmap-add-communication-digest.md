---
number: 70
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add communication digest"
aliases:
  - "feat(roadmap): add communication digest"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/70
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:49:21Z
updated_at: 2026-04-28T23:01:29Z
closed_at: 2026-04-28T23:01:28Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:01:28Z
merge_commit_sha: 2f42403710c0f3cec0aab41c781c465cc8ce533c
base_ref: main
head_ref: feat/roadmap-digest
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 14
additions: 583
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(roadmap): add communication digest

Source: https://github.com/Luis85/agentic-workflow/pull/70

## Body

## Summary
- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.
- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.
- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.

## Verification
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)
- `npm run verify`

## Notes
- The tool is read-only and does not append to `communication-log.md`.
- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968764990,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxXFV88AAAAF0EEePg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764990",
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
    "created_at": "2026-04-28T23:01:29Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
      "id": 4346725719,
      "node_id": "PR_kwDOSNUxQM7WhBrP",
      "number": 70,
      "title": "feat(roadmap): add communication digest",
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
      "created_at": "2026-04-28T22:49:21Z",
      "updated_at": "2026-04-28T23:01:29Z",
      "closed_at": "2026-04-28T23:01:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
        "merged_at": "2026-04-28T23:01:28Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968764509,
    "node_id": "CE_lADOSNUxQM8AAAABAxXFV88AAAAF0EEcXQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764509",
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
    "created_at": "2026-04-28T23:01:28Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
      "id": 4346725719,
      "node_id": "PR_kwDOSNUxQM7WhBrP",
      "number": 70,
      "title": "feat(roadmap): add communication digest",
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
      "created_at": "2026-04-28T22:49:21Z",
      "updated_at": "2026-04-28T23:01:29Z",
      "closed_at": "2026-04-28T23:01:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
        "merged_at": "2026-04-28T23:01:28Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968764461,
    "node_id": "ME_lADOSNUxQM8AAAABAxXFV88AAAAF0EEcLQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764461",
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
    "commit_id": "2f42403710c0f3cec0aab41c781c465cc8ce533c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2f42403710c0f3cec0aab41c781c465cc8ce533c",
    "created_at": "2026-04-28T23:01:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
      "id": 4346725719,
      "node_id": "PR_kwDOSNUxQM7WhBrP",
      "number": 70,
      "title": "feat(roadmap): add communication digest",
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
      "created_at": "2026-04-28T22:49:21Z",
      "updated_at": "2026-04-28T23:01:29Z",
      "closed_at": "2026-04-28T23:01:28Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
        "merged_at": "2026-04-28T23:01:28Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193013728

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 10d727899a40e1e77b149fbaa23d59056281b65a
- Submitted: 2026-04-28T22:52:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193013728


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `10d727899a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193042724

- Author: Luis85
- State: COMMENTED
- Commit: 3d3297b3541fe8d517a0fb777ab179b83b39aee6
- Submitted: 2026-04-28T22:58:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042724

_No body._

### Review 4193042800

- Author: Luis85
- State: COMMENTED
- Commit: 3d3297b3541fe8d517a0fb777ab179b83b39aee6
- Submitted: 2026-04-28T22:58:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042800

_No body._

## Review Comments

### Review Comment 3157682105

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/roadmaps.ts
- Line: 542
- Commit: 10d727899a40e1e77b149fbaa23d59056281b65a
- Created: 2026-04-28T22:52:33Z
- Updated: 2026-04-28T22:52:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682105

```diff
@@ -419,3 +528,114 @@ function scalarString(value: unknown): string | undefined {
 function escapeRegExp(value: string): string {
   return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
 }
+
+type RoadmapDigestDocument = {
+  relativePath: string;
+  exists: boolean;
+  text: string;
+};
+
+function roadmapDocument(slug: string, fileName: string): RoadmapDigestDocument {
+  const filePath = path.join(repoRoot, "roadmaps", slug, fileName);
+  const relativePath = relativeToRoot(filePath);
+  if (!fs.existsSync(filePath)) return { relativePath, exists: false, text: "" };
+  return { relativePath, exists: true, text: readText(filePath) };
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block slug traversal when resolving digest source files**

`roadmapDocument` joins `slug` directly into a filesystem path and then reads that file if it exists, so inputs like `../../` can escape `roadmaps/<slug>/` and pull unrelated `roadmap-*.md` files into the digest output. In automation or any wrapper that forwards user-provided slugs, this can leak unintended repository/host content and generate a digest for the wrong scope; validate/canonicalize the slug and reject any path that resolves outside the roadmap directory.

Useful? React with 👍 / 👎.

### Review Comment 3157682111

- Author: chatgpt-codex-connector[bot]
- Path: scripts/roadmap-digest.ts
- Line: 21
- Commit: 10d727899a40e1e77b149fbaa23d59056281b65a
- Created: 2026-04-28T22:52:33Z
- Updated: 2026-04-28T22:52:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682111

```diff
@@ -0,0 +1,23 @@
+import { collectRoadmapDigest, renderRoadmapDigest } from "./lib/roadmaps.js";
+
+const args = process.argv.slice(2);
+const json = args.includes("--json");
+const positional = args.filter((arg) => !arg.startsWith("--"));
+const [slug, audience] = positional;
+
+if (!slug || !audience) {
+  console.error("usage: npm run roadmap:digest -- <roadmap-slug> <audience> [--json]");
+  process.exit(1);
+}
+
+const report = collectRoadmapDigest(slug, audience);
+
+if (json) {
+  console.log(JSON.stringify(report, null, 2));
+} else {
+  console.log(renderRoadmapDigest(report));
+}
+
+if (report.warnings.includes(`roadmaps/${slug}/roadmap-strategy.md is missing`)) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Base missing-roadmap exit check on normalized strategy path**

The nonzero exit path depends on an exact string built from the raw `slug`, but the warning text is generated from normalized paths. For slugs with benign formatting differences (for example `foo/` or `./foo`), the warning still indicates a missing strategy while this check misses it and exits 0, so CI/agents can falsely treat a missing roadmap as success. Compare against a normalized path or structured report field instead of interpolating the raw slug.

Useful? React with 👍 / 👎.

### Review Comment 3157705941

- Author: Luis85
- Path: scripts/roadmap-digest.ts
- Line: 21
- Commit: 10d727899a40e1e77b149fbaa23d59056281b65a
- Created: 2026-04-28T22:58:54Z
- Updated: 2026-04-28T22:58:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157705941

```diff
@@ -0,0 +1,23 @@
+import { collectRoadmapDigest, renderRoadmapDigest } from "./lib/roadmaps.js";
+
+const args = process.argv.slice(2);
+const json = args.includes("--json");
+const positional = args.filter((arg) => !arg.startsWith("--"));
+const [slug, audience] = positional;
+
+if (!slug || !audience) {
+  console.error("usage: npm run roadmap:digest -- <roadmap-slug> <audience> [--json]");
+  process.exit(1);
+}
+
+const report = collectRoadmapDigest(slug, audience);
+
+if (json) {
+  console.log(JSON.stringify(report, null, 2));
+} else {
+  console.log(renderRoadmapDigest(report));
+}
+
+if (report.warnings.includes(`roadmaps/${slug}/roadmap-strategy.md is missing`)) {
```

Addressed in `3d3297b3541fe8d517a0fb777ab179b83b39aee6`.

The CLI now exits from the structured `report.strategyMissing` field instead of interpolating the raw slug into a warning string. The digest report also carries `strategyPath` and `strategyMissing`, with regression coverage for missing strategies.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run roadmap:digest -- ../roadmap leadership --json` (expected nonzero)
- `npm run verify`

### Review Comment 3157706033

- Author: Luis85
- Path: scripts/lib/roadmaps.ts
- Line: 542
- Commit: 10d727899a40e1e77b149fbaa23d59056281b65a
- Created: 2026-04-28T22:58:55Z
- Updated: 2026-04-28T22:58:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157706033

```diff
@@ -419,3 +528,114 @@ function scalarString(value: unknown): string | undefined {
 function escapeRegExp(value: string): string {
   return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
 }
+
+type RoadmapDigestDocument = {
+  relativePath: string;
+  exists: boolean;
+  text: string;
+};
+
+function roadmapDocument(slug: string, fileName: string): RoadmapDigestDocument {
+  const filePath = path.join(repoRoot, "roadmaps", slug, fileName);
+  const relativePath = relativeToRoot(filePath);
+  if (!fs.existsSync(filePath)) return { relativePath, exists: false, text: "" };
+  return { relativePath, exists: true, text: readText(filePath) };
```

Addressed in `3d3297b3541fe8d517a0fb777ab179b83b39aee6`.

The digest collector now validates roadmap slugs before resolving any source paths, rejects path separators/traversal, and returns no sources or sections for invalid slugs. I also added regression coverage for unsafe slugs.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run roadmap:digest -- ../roadmap leadership --json` (expected nonzero)
- `npm run verify`

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
    "id": 3598981839,
    "node_id": "PR_kwDOSNUxQM7WhBrP",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
    "number": 70,
    "state": "closed",
    "locked": false,
    "title": "feat(roadmap): add communication digest",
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
    "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
    "created_at": "2026-04-28T22:49:21Z",
    "updated_at": "2026-04-28T23:01:29Z",
    "closed_at": "2026-04-28T23:01:28Z",
    "merged_at": "2026-04-28T23:01:28Z",
    "merge_commit_sha": "2f42403710c0f3cec0aab41c781c465cc8ce533c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3d3297b3541fe8d517a0fb777ab179b83b39aee6",
    "head": {
      "label": "Luis85:feat/roadmap-digest",
      "ref": "feat/roadmap-digest",
      "sha": "3d3297b3541fe8d517a0fb777ab179b83b39aee6",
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
      "sha": "bcd97bee60531062b621af797c61c5f3aee3187d",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/70"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3d3297b3541fe8d517a0fb777ab179b83b39aee6"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 14,
    "additions": 583,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 24968764990,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxXFV88AAAAF0EEePg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764990",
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
      "created_at": "2026-04-28T23:01:29Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "id": 4346725719,
        "node_id": "PR_kwDOSNUxQM7WhBrP",
        "number": 70,
        "title": "feat(roadmap): add communication digest",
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
        "created_at": "2026-04-28T22:49:21Z",
        "updated_at": "2026-04-28T23:01:29Z",
        "closed_at": "2026-04-28T23:01:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
          "merged_at": "2026-04-28T23:01:28Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968764509,
      "node_id": "CE_lADOSNUxQM8AAAABAxXFV88AAAAF0EEcXQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764509",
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
      "created_at": "2026-04-28T23:01:28Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "id": 4346725719,
        "node_id": "PR_kwDOSNUxQM7WhBrP",
        "number": 70,
        "title": "feat(roadmap): add communication digest",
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
        "created_at": "2026-04-28T22:49:21Z",
        "updated_at": "2026-04-28T23:01:29Z",
        "closed_at": "2026-04-28T23:01:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
          "merged_at": "2026-04-28T23:01:28Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968764461,
      "node_id": "ME_lADOSNUxQM8AAAABAxXFV88AAAAF0EEcLQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968764461",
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
      "commit_id": "2f42403710c0f3cec0aab41c781c465cc8ce533c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2f42403710c0f3cec0aab41c781c465cc8ce533c",
      "created_at": "2026-04-28T23:01:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
        "id": 4346725719,
        "node_id": "PR_kwDOSNUxQM7WhBrP",
        "number": 70,
        "title": "feat(roadmap): add communication digest",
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
        "created_at": "2026-04-28T22:49:21Z",
        "updated_at": "2026-04-28T23:01:29Z",
        "closed_at": "2026-04-28T23:01:28Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/70",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/70.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/70.patch",
          "merged_at": "2026-04-28T23:01:28Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:digest -- <slug> <audience> [--json]` for read-only audience-specific roadmap update drafts.\n- Summarize strategy, board, delivery-plan, and stakeholder-map sections with audience emphasis for leadership, delivery team, customers/clients, and sales/support contexts.\n- Add unit coverage, user docs, generated script docs, and mark the communication digest implemented in the roadmap methodology.\n\n## Verification\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- no-such-roadmap leadership --json` (expected nonzero missing-roadmap warning path)\n- `npm run verify`\n\n## Notes\n- The tool is read-only and does not append to `communication-log.md`.\n- The branch merges current `origin/main` so it includes the recently merged Obsidian check changes.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/70/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193013728,
      "node_id": "PRR_kwDOSNUxQM757E_g",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `10d727899a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193013728",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193013728"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "submitted_at": "2026-04-28T22:52:32Z",
      "commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a"
    },
    {
      "id": 4193042724,
      "node_id": "PRR_kwDOSNUxQM757MEk",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042724",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042724"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "submitted_at": "2026-04-28T22:58:54Z",
      "commit_id": "3d3297b3541fe8d517a0fb777ab179b83b39aee6"
    },
    {
      "id": 4193042800,
      "node_id": "PRR_kwDOSNUxQM757MFw",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042800",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#pullrequestreview-4193042800"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "submitted_at": "2026-04-28T22:58:55Z",
      "commit_id": "3d3297b3541fe8d517a0fb777ab179b83b39aee6"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682105",
      "pull_request_review_id": 4193013728,
      "id": 3157682105,
      "node_id": "PRRC_kwDOSNUxQM68Nme5",
      "diff_hunk": "@@ -419,3 +528,114 @@ function scalarString(value: unknown): string | undefined {\n function escapeRegExp(value: string): string {\n   return value.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n }\n+\n+type RoadmapDigestDocument = {\n+  relativePath: string;\n+  exists: boolean;\n+  text: string;\n+};\n+\n+function roadmapDocument(slug: string, fileName: string): RoadmapDigestDocument {\n+  const filePath = path.join(repoRoot, \"roadmaps\", slug, fileName);\n+  const relativePath = relativeToRoot(filePath);\n+  if (!fs.existsSync(filePath)) return { relativePath, exists: false, text: \"\" };\n+  return { relativePath, exists: true, text: readText(filePath) };",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
      "original_commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block slug traversal when resolving digest source files**\n\n`roadmapDocument` joins `slug` directly into a filesystem path and then reads that file if it exists, so inputs like `../../` can escape `roadmaps/<slug>/` and pull unrelated `roadmap-*.md` files into the digest output. In automation or any wrapper that forwards user-provided slugs, this can leak unintended repository/host content and generate a digest for the wrong scope; validate/canonicalize the slug and reject any path that resolves outside the roadmap directory.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:52:33Z",
      "updated_at": "2026-04-28T22:52:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682105",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682105"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682105"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682105/reactions",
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
      "original_start_line": 539,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 542,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 138,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682111",
      "pull_request_review_id": 4193013728,
      "id": 3157682111,
      "node_id": "PRRC_kwDOSNUxQM68Nme_",
      "diff_hunk": "@@ -0,0 +1,23 @@\n+import { collectRoadmapDigest, renderRoadmapDigest } from \"./lib/roadmaps.js\";\n+\n+const args = process.argv.slice(2);\n+const json = args.includes(\"--json\");\n+const positional = args.filter((arg) => !arg.startsWith(\"--\"));\n+const [slug, audience] = positional;\n+\n+if (!slug || !audience) {\n+  console.error(\"usage: npm run roadmap:digest -- <roadmap-slug> <audience> [--json]\");\n+  process.exit(1);\n+}\n+\n+const report = collectRoadmapDigest(slug, audience);\n+\n+if (json) {\n+  console.log(JSON.stringify(report, null, 2));\n+} else {\n+  console.log(renderRoadmapDigest(report));\n+}\n+\n+if (report.warnings.includes(`roadmaps/${slug}/roadmap-strategy.md is missing`)) {",
      "path": "scripts/roadmap-digest.ts",
      "commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
      "original_commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Base missing-roadmap exit check on normalized strategy path**\n\nThe nonzero exit path depends on an exact string built from the raw `slug`, but the warning text is generated from normalized paths. For slugs with benign formatting differences (for example `foo/` or `./foo`), the warning still indicates a missing strategy while this check misses it and exits 0, so CI/agents can falsely treat a missing roadmap as success. Compare against a normalized path or structured report field instead of interpolating the raw slug.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:52:33Z",
      "updated_at": "2026-04-28T22:52:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682111",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682111"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157682111"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157682111/reactions",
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
      "original_line": 21,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 21,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157705941",
      "pull_request_review_id": 4193042724,
      "id": 3157705941,
      "node_id": "PRRC_kwDOSNUxQM68NsTV",
      "diff_hunk": "@@ -0,0 +1,23 @@\n+import { collectRoadmapDigest, renderRoadmapDigest } from \"./lib/roadmaps.js\";\n+\n+const args = process.argv.slice(2);\n+const json = args.includes(\"--json\");\n+const positional = args.filter((arg) => !arg.startsWith(\"--\"));\n+const [slug, audience] = positional;\n+\n+if (!slug || !audience) {\n+  console.error(\"usage: npm run roadmap:digest -- <roadmap-slug> <audience> [--json]\");\n+  process.exit(1);\n+}\n+\n+const report = collectRoadmapDigest(slug, audience);\n+\n+if (json) {\n+  console.log(JSON.stringify(report, null, 2));\n+} else {\n+  console.log(renderRoadmapDigest(report));\n+}\n+\n+if (report.warnings.includes(`roadmaps/${slug}/roadmap-strategy.md is missing`)) {",
      "path": "scripts/roadmap-digest.ts",
      "commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
      "original_commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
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
      "body": "Addressed in `3d3297b3541fe8d517a0fb777ab179b83b39aee6`.\n\nThe CLI now exits from the structured `report.strategyMissing` field instead of interpolating the raw slug into a warning string. The digest report also carries `strategyPath` and `strategyMissing`, with regression coverage for missing strategies.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- ../roadmap leadership --json` (expected nonzero)\n- `npm run verify`",
      "created_at": "2026-04-28T22:58:54Z",
      "updated_at": "2026-04-28T22:58:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157705941",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157705941"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157705941"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157705941/reactions",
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
      "original_line": 21,
      "side": "RIGHT",
      "in_reply_to_id": 3157682111,
      "author_association": "OWNER",
      "original_position": 21,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157706033",
      "pull_request_review_id": 4193042800,
      "id": 3157706033,
      "node_id": "PRRC_kwDOSNUxQM68NsUx",
      "diff_hunk": "@@ -419,3 +528,114 @@ function scalarString(value: unknown): string | undefined {\n function escapeRegExp(value: string): string {\n   return value.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n }\n+\n+type RoadmapDigestDocument = {\n+  relativePath: string;\n+  exists: boolean;\n+  text: string;\n+};\n+\n+function roadmapDocument(slug: string, fileName: string): RoadmapDigestDocument {\n+  const filePath = path.join(repoRoot, \"roadmaps\", slug, fileName);\n+  const relativePath = relativeToRoot(filePath);\n+  if (!fs.existsSync(filePath)) return { relativePath, exists: false, text: \"\" };\n+  return { relativePath, exists: true, text: readText(filePath) };",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
      "original_commit_id": "10d727899a40e1e77b149fbaa23d59056281b65a",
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
      "body": "Addressed in `3d3297b3541fe8d517a0fb777ab179b83b39aee6`.\n\nThe digest collector now validates roadmap slugs before resolving any source paths, rejects path separators/traversal, and returns no sources or sections for invalid slugs. I also added regression coverage for unsafe slugs.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run roadmap:digest -- ../roadmap leadership --json` (expected nonzero)\n- `npm run verify`",
      "created_at": "2026-04-28T22:58:55Z",
      "updated_at": "2026-04-28T22:58:55Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157706033",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157706033"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/70#discussion_r3157706033"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/70"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157706033/reactions",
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
      "original_start_line": 539,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 542,
      "side": "RIGHT",
      "in_reply_to_id": 3157682105,
      "author_association": "OWNER",
      "original_position": 138,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
