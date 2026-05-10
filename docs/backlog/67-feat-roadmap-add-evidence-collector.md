---
number: 67
kind: pull-request
type: pull-request
type_locked: false
title: "feat(roadmap): add evidence collector"
aliases:
  - "feat(roadmap): add evidence collector"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/67
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:17:01Z
updated_at: 2026-04-28T22:43:56Z
closed_at: 2026-04-28T22:43:54Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:43:54Z
merge_commit_sha: 496f46c9b306b6a4da3d82ca14d4e9d94bdce087
base_ref: main
head_ref: feat/roadmap-evidence
review_count: 2
review_comments_count: 2
commit_count: 3
changed_files: 16
additions: 568
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(roadmap): add evidence collector

Source: https://github.com/Luis85/agentic-workflow/pull/67

## Body

## Summary
- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.
- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.
- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.

## Verification
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run verify`

## Notes
- The tool is read-only.
- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968316129,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpE4Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968316129",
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
    "created_at": "2026-04-28T22:43:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
      "id": 4346587841,
      "node_id": "PR_kwDOSNUxQM7WgkWE",
      "number": 67,
      "title": "feat(roadmap): add evidence collector",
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
      "created_at": "2026-04-28T22:17:01Z",
      "updated_at": "2026-04-28T22:43:56Z",
      "closed_at": "2026-04-28T22:43:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
        "merged_at": "2026-04-28T22:43:54Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968315061,
    "node_id": "CE_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpAtQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968315061",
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
    "created_at": "2026-04-28T22:43:54Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
      "id": 4346587841,
      "node_id": "PR_kwDOSNUxQM7WgkWE",
      "number": 67,
      "title": "feat(roadmap): add evidence collector",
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
      "created_at": "2026-04-28T22:17:01Z",
      "updated_at": "2026-04-28T22:43:56Z",
      "closed_at": "2026-04-28T22:43:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
        "merged_at": "2026-04-28T22:43:54Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968314971,
    "node_id": "ME_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpAWw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968314971",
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
    "commit_id": "496f46c9b306b6a4da3d82ca14d4e9d94bdce087",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/496f46c9b306b6a4da3d82ca14d4e9d94bdce087",
    "created_at": "2026-04-28T22:43:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
      "id": 4346587841,
      "node_id": "PR_kwDOSNUxQM7WgkWE",
      "number": 67,
      "title": "feat(roadmap): add evidence collector",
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
      "created_at": "2026-04-28T22:17:01Z",
      "updated_at": "2026-04-28T22:43:56Z",
      "closed_at": "2026-04-28T22:43:54Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
        "merged_at": "2026-04-28T22:43:54Z"
      },
      "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192869151

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9
- Submitted: 2026-04-28T22:18:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192869151


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ab9ede31b1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192887794

- Author: Luis85
- State: COMMENTED
- Commit: 3cfc3bea3d05828908fc3550dc939e28881d307b
- Submitted: 2026-04-28T22:23:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192887794

_No body._

## Review Comments

### Review Comment 3157553359

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/roadmaps.ts
- Line: 133
- Commit: ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9
- Created: 2026-04-28T22:18:46Z
- Updated: 2026-04-28T22:18:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157553359

```diff
@@ -44,6 +65,173 @@ export function roadmapStateDiagnostics(): Diagnostic[] {
   return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));
 }
 
+/**
+ * Collect linked artifact evidence for a roadmap.
+ *
+ * The collector reads `roadmaps/<slug>/roadmap-strategy.md`, extracts
+ * repository-local artifact links from backticked paths, and summarizes each
+ * linked file without modifying it.
+ *
+ * @param slug - Roadmap folder slug.
+ * @returns Evidence report for the roadmap.
+ */
+export function collectRoadmapEvidence(slug: string): RoadmapEvidenceReport {
+  const strategyPath = path.join(repoRoot, "roadmaps", slug, "roadmap-strategy.md");
+  const strategyRel = relativeToRoot(strategyPath);
+  const warnings: string[] = [];
+
+  if (!fs.existsSync(strategyPath)) {
+    return {
+      roadmap: slug,
+      strategyPath: strategyRel,
+      generatedAt: new Date().toISOString(),
+      linkedArtifacts: [],
+      artifacts: [],
+      warnings: [`${strategyRel} is missing`],
+    };
+  }
+
+  const strategyText = readText(strategyPath);
+  const linkedArtifacts = linkedArtifactPathsFromStrategy(strategyText);
+  const artifacts = linkedArtifacts.map((artifactPath) => summarizeEvidenceArtifact(artifactPath));
+  for (const artifact of artifacts) {
+    if (!artifact.exists) warnings.push(`${artifact.path} is linked but missing`);
+  }
+
+  return {
+    roadmap: slug,
+    strategyPath: strategyRel,
+    generatedAt: new Date().toISOString(),
+    linkedArtifacts,
+    artifacts,
+    warnings,
+  };
+}
+
+/**
+ * Extract repository-local artifact paths from a roadmap strategy document.
+ *
+ * @param text - Roadmap strategy Markdown.
+ * @returns Unique linked artifact paths.
+ */
+export function linkedArtifactPathsFromStrategy(text: string): string[] {
+  const paths = new Set<string>();
+  for (const match of text.matchAll(/`((?:specs|projects|portfolio|discovery|quality)\/[^`]+\.md)`/g)) {
+    paths.add(match[1].replace(/\\/g, "/"));
+  }
+  return [...paths].sort();
+}
+
+/**
+ * Summarize one linked roadmap evidence artifact.
+ *
+ * @param artifactPath - Repository-relative artifact path.
+ * @returns Summary for the artifact.
+ */
+export function summarizeEvidenceArtifact(artifactPath: string): RoadmapEvidenceArtifact {
+  const absolutePath = path.join(repoRoot, artifactPath);
+  if (!fs.existsSync(absolutePath)) {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Reject path traversal in linked artifact paths**

The evidence collector claims to read only repository-local artifacts, but `artifactPath` is never validated before `path.join(repoRoot, artifactPath)` and `readText(absolutePath)` are used. A strategy file can include a backticked path like ``specs/../../../../tmp/secret.md`` that still matches the extractor regex, causing the script to read files outside the repo and print their contents in Markdown/JSON output. This is a security and data-exposure risk whenever roadmap strategy content is untrusted or reviewed in CI logs.

Useful? React with 👍 / 👎.

### Review Comment 3157571278

- Author: Luis85
- Path: scripts/lib/roadmaps.ts
- Line: 133
- Commit: ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9
- Created: 2026-04-28T22:23:38Z
- Updated: 2026-04-28T22:23:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157571278

```diff
@@ -44,6 +65,173 @@ export function roadmapStateDiagnostics(): Diagnostic[] {
   return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));
 }
 
+/**
+ * Collect linked artifact evidence for a roadmap.
+ *
+ * The collector reads `roadmaps/<slug>/roadmap-strategy.md`, extracts
+ * repository-local artifact links from backticked paths, and summarizes each
+ * linked file without modifying it.
+ *
+ * @param slug - Roadmap folder slug.
+ * @returns Evidence report for the roadmap.
+ */
+export function collectRoadmapEvidence(slug: string): RoadmapEvidenceReport {
+  const strategyPath = path.join(repoRoot, "roadmaps", slug, "roadmap-strategy.md");
+  const strategyRel = relativeToRoot(strategyPath);
+  const warnings: string[] = [];
+
+  if (!fs.existsSync(strategyPath)) {
+    return {
+      roadmap: slug,
+      strategyPath: strategyRel,
+      generatedAt: new Date().toISOString(),
+      linkedArtifacts: [],
+      artifacts: [],
+      warnings: [`${strategyRel} is missing`],
+    };
+  }
+
+  const strategyText = readText(strategyPath);
+  const linkedArtifacts = linkedArtifactPathsFromStrategy(strategyText);
+  const artifacts = linkedArtifacts.map((artifactPath) => summarizeEvidenceArtifact(artifactPath));
+  for (const artifact of artifacts) {
+    if (!artifact.exists) warnings.push(`${artifact.path} is linked but missing`);
+  }
+
+  return {
+    roadmap: slug,
+    strategyPath: strategyRel,
+    generatedAt: new Date().toISOString(),
+    linkedArtifacts,
+    artifacts,
+    warnings,
+  };
+}
+
+/**
+ * Extract repository-local artifact paths from a roadmap strategy document.
+ *
+ * @param text - Roadmap strategy Markdown.
+ * @returns Unique linked artifact paths.
+ */
+export function linkedArtifactPathsFromStrategy(text: string): string[] {
+  const paths = new Set<string>();
+  for (const match of text.matchAll(/`((?:specs|projects|portfolio|discovery|quality)\/[^`]+\.md)`/g)) {
+    paths.add(match[1].replace(/\\/g, "/"));
+  }
+  return [...paths].sort();
+}
+
+/**
+ * Summarize one linked roadmap evidence artifact.
+ *
+ * @param artifactPath - Repository-relative artifact path.
+ * @returns Summary for the artifact.
+ */
+export function summarizeEvidenceArtifact(artifactPath: string): RoadmapEvidenceArtifact {
+  const absolutePath = path.join(repoRoot, artifactPath);
+  if (!fs.existsSync(absolutePath)) {
```

Addressed in `3cfc3bea3d05828908fc3550dc939e28881d307b`.

Changes made:
- Added repository-local path validation before any evidence artifact is resolved or read.
- Strategy extraction now drops unsafe paths containing traversal like `..`.
- Direct summarization of an unsafe path returns an `invalid-artifact` record without reading from disk.
- Added regression coverage for traversal in strategy links and direct summarization.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run verify`

All passed locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
    "id": 3598861700,
    "node_id": "PR_kwDOSNUxQM7WgkWE",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
    "number": 67,
    "state": "closed",
    "locked": false,
    "title": "feat(roadmap): add evidence collector",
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
    "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
    "created_at": "2026-04-28T22:17:01Z",
    "updated_at": "2026-04-28T22:43:56Z",
    "closed_at": "2026-04-28T22:43:54Z",
    "merged_at": "2026-04-28T22:43:54Z",
    "merge_commit_sha": "496f46c9b306b6a4da3d82ca14d4e9d94bdce087",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3cfc3bea3d05828908fc3550dc939e28881d307b",
    "head": {
      "label": "Luis85:feat/roadmap-evidence",
      "ref": "feat/roadmap-evidence",
      "sha": "3cfc3bea3d05828908fc3550dc939e28881d307b",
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
      "sha": "70fa905367aebeb6d4d2c68b6990c5111abe9baa",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/67"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/3cfc3bea3d05828908fc3550dc939e28881d307b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 16,
    "additions": 568,
    "deletions": 2
  },
  "comments": [],
  "events": [
    {
      "id": 24968316129,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpE4Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968316129",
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
      "created_at": "2026-04-28T22:43:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "id": 4346587841,
        "node_id": "PR_kwDOSNUxQM7WgkWE",
        "number": 67,
        "title": "feat(roadmap): add evidence collector",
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
        "created_at": "2026-04-28T22:17:01Z",
        "updated_at": "2026-04-28T22:43:56Z",
        "closed_at": "2026-04-28T22:43:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
          "merged_at": "2026-04-28T22:43:54Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968315061,
      "node_id": "CE_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpAtQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968315061",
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
      "created_at": "2026-04-28T22:43:54Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "id": 4346587841,
        "node_id": "PR_kwDOSNUxQM7WgkWE",
        "number": 67,
        "title": "feat(roadmap): add evidence collector",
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
        "created_at": "2026-04-28T22:17:01Z",
        "updated_at": "2026-04-28T22:43:56Z",
        "closed_at": "2026-04-28T22:43:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
          "merged_at": "2026-04-28T22:43:54Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968314971,
      "node_id": "ME_lADOSNUxQM8AAAABAxOqwc8AAAAF0DpAWw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968314971",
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
      "commit_id": "496f46c9b306b6a4da3d82ca14d4e9d94bdce087",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/496f46c9b306b6a4da3d82ca14d4e9d94bdce087",
      "created_at": "2026-04-28T22:43:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
        "id": 4346587841,
        "node_id": "PR_kwDOSNUxQM7WgkWE",
        "number": 67,
        "title": "feat(roadmap): add evidence collector",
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
        "created_at": "2026-04-28T22:17:01Z",
        "updated_at": "2026-04-28T22:43:56Z",
        "closed_at": "2026-04-28T22:43:54Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/67",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/67.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/67.patch",
          "merged_at": "2026-04-28T22:43:54Z"
        },
        "body": "## Summary\n- Add `npm run roadmap:evidence -- <slug> [--json]` to summarize artifacts linked from `roadmaps/<slug>/roadmap-strategy.md`.\n- Extract linked `specs/`, `projects/`, `portfolio/`, `discovery/`, and `quality/` Markdown paths and summarize their status/stage/date signals where available.\n- Add Markdown and JSON renderers, unit coverage, user docs, generated script docs, and mark the evidence collector implemented in the roadmap methodology.\n\n## Verification\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run verify`\n\n## Notes\n- The tool is read-only.\n- Missing linked artifacts are reported as warnings in the evidence report; a missing roadmap strategy exits nonzero so agents do not shape/review from absent source context.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/67/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192869151,
      "node_id": "PRR_kwDOSNUxQM756hsf",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ab9ede31b1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192869151",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192869151"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67"
        }
      },
      "submitted_at": "2026-04-28T22:18:46Z",
      "commit_id": "ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9"
    },
    {
      "id": 4192887794,
      "node_id": "PRR_kwDOSNUxQM756mPy",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192887794",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/67#pullrequestreview-4192887794"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67"
        }
      },
      "submitted_at": "2026-04-28T22:23:38Z",
      "commit_id": "3cfc3bea3d05828908fc3550dc939e28881d307b"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157553359",
      "pull_request_review_id": 4192869151,
      "id": 3157553359,
      "node_id": "PRRC_kwDOSNUxQM68NHDP",
      "diff_hunk": "@@ -44,6 +65,173 @@ export function roadmapStateDiagnostics(): Diagnostic[] {\n   return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));\n }\n \n+/**\n+ * Collect linked artifact evidence for a roadmap.\n+ *\n+ * The collector reads `roadmaps/<slug>/roadmap-strategy.md`, extracts\n+ * repository-local artifact links from backticked paths, and summarizes each\n+ * linked file without modifying it.\n+ *\n+ * @param slug - Roadmap folder slug.\n+ * @returns Evidence report for the roadmap.\n+ */\n+export function collectRoadmapEvidence(slug: string): RoadmapEvidenceReport {\n+  const strategyPath = path.join(repoRoot, \"roadmaps\", slug, \"roadmap-strategy.md\");\n+  const strategyRel = relativeToRoot(strategyPath);\n+  const warnings: string[] = [];\n+\n+  if (!fs.existsSync(strategyPath)) {\n+    return {\n+      roadmap: slug,\n+      strategyPath: strategyRel,\n+      generatedAt: new Date().toISOString(),\n+      linkedArtifacts: [],\n+      artifacts: [],\n+      warnings: [`${strategyRel} is missing`],\n+    };\n+  }\n+\n+  const strategyText = readText(strategyPath);\n+  const linkedArtifacts = linkedArtifactPathsFromStrategy(strategyText);\n+  const artifacts = linkedArtifacts.map((artifactPath) => summarizeEvidenceArtifact(artifactPath));\n+  for (const artifact of artifacts) {\n+    if (!artifact.exists) warnings.push(`${artifact.path} is linked but missing`);\n+  }\n+\n+  return {\n+    roadmap: slug,\n+    strategyPath: strategyRel,\n+    generatedAt: new Date().toISOString(),\n+    linkedArtifacts,\n+    artifacts,\n+    warnings,\n+  };\n+}\n+\n+/**\n+ * Extract repository-local artifact paths from a roadmap strategy document.\n+ *\n+ * @param text - Roadmap strategy Markdown.\n+ * @returns Unique linked artifact paths.\n+ */\n+export function linkedArtifactPathsFromStrategy(text: string): string[] {\n+  const paths = new Set<string>();\n+  for (const match of text.matchAll(/`((?:specs|projects|portfolio|discovery|quality)\\/[^`]+\\.md)`/g)) {\n+    paths.add(match[1].replace(/\\\\/g, \"/\"));\n+  }\n+  return [...paths].sort();\n+}\n+\n+/**\n+ * Summarize one linked roadmap evidence artifact.\n+ *\n+ * @param artifactPath - Repository-relative artifact path.\n+ * @returns Summary for the artifact.\n+ */\n+export function summarizeEvidenceArtifact(artifactPath: string): RoadmapEvidenceArtifact {\n+  const absolutePath = path.join(repoRoot, artifactPath);\n+  if (!fs.existsSync(absolutePath)) {",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9",
      "original_commit_id": "ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Reject path traversal in linked artifact paths**\n\nThe evidence collector claims to read only repository-local artifacts, but `artifactPath` is never validated before `path.join(repoRoot, artifactPath)` and `readText(absolutePath)` are used. A strategy file can include a backticked path like ``specs/../../../../tmp/secret.md`` that still matches the extractor regex, causing the script to read files outside the repo and print their contents in Markdown/JSON output. This is a security and data-exposure risk whenever roadmap strategy content is untrusted or reviewed in CI logs.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:18:46Z",
      "updated_at": "2026-04-28T22:18:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157553359",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157553359"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157553359"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157553359/reactions",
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
      "original_start_line": 132,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 133,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 104,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157571278",
      "pull_request_review_id": 4192887794,
      "id": 3157571278,
      "node_id": "PRRC_kwDOSNUxQM68NLbO",
      "diff_hunk": "@@ -44,6 +65,173 @@ export function roadmapStateDiagnostics(): Diagnostic[] {\n   return roadmapStateFiles().flatMap((filePath) => validateRoadmapStateFile(filePath));\n }\n \n+/**\n+ * Collect linked artifact evidence for a roadmap.\n+ *\n+ * The collector reads `roadmaps/<slug>/roadmap-strategy.md`, extracts\n+ * repository-local artifact links from backticked paths, and summarizes each\n+ * linked file without modifying it.\n+ *\n+ * @param slug - Roadmap folder slug.\n+ * @returns Evidence report for the roadmap.\n+ */\n+export function collectRoadmapEvidence(slug: string): RoadmapEvidenceReport {\n+  const strategyPath = path.join(repoRoot, \"roadmaps\", slug, \"roadmap-strategy.md\");\n+  const strategyRel = relativeToRoot(strategyPath);\n+  const warnings: string[] = [];\n+\n+  if (!fs.existsSync(strategyPath)) {\n+    return {\n+      roadmap: slug,\n+      strategyPath: strategyRel,\n+      generatedAt: new Date().toISOString(),\n+      linkedArtifacts: [],\n+      artifacts: [],\n+      warnings: [`${strategyRel} is missing`],\n+    };\n+  }\n+\n+  const strategyText = readText(strategyPath);\n+  const linkedArtifacts = linkedArtifactPathsFromStrategy(strategyText);\n+  const artifacts = linkedArtifacts.map((artifactPath) => summarizeEvidenceArtifact(artifactPath));\n+  for (const artifact of artifacts) {\n+    if (!artifact.exists) warnings.push(`${artifact.path} is linked but missing`);\n+  }\n+\n+  return {\n+    roadmap: slug,\n+    strategyPath: strategyRel,\n+    generatedAt: new Date().toISOString(),\n+    linkedArtifacts,\n+    artifacts,\n+    warnings,\n+  };\n+}\n+\n+/**\n+ * Extract repository-local artifact paths from a roadmap strategy document.\n+ *\n+ * @param text - Roadmap strategy Markdown.\n+ * @returns Unique linked artifact paths.\n+ */\n+export function linkedArtifactPathsFromStrategy(text: string): string[] {\n+  const paths = new Set<string>();\n+  for (const match of text.matchAll(/`((?:specs|projects|portfolio|discovery|quality)\\/[^`]+\\.md)`/g)) {\n+    paths.add(match[1].replace(/\\\\/g, \"/\"));\n+  }\n+  return [...paths].sort();\n+}\n+\n+/**\n+ * Summarize one linked roadmap evidence artifact.\n+ *\n+ * @param artifactPath - Repository-relative artifact path.\n+ * @returns Summary for the artifact.\n+ */\n+export function summarizeEvidenceArtifact(artifactPath: string): RoadmapEvidenceArtifact {\n+  const absolutePath = path.join(repoRoot, artifactPath);\n+  if (!fs.existsSync(absolutePath)) {",
      "path": "scripts/lib/roadmaps.ts",
      "commit_id": "ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9",
      "original_commit_id": "ab9ede31b1a6e5b8bfcb8e03a63dfb6af11638e9",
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
      "body": "Addressed in `3cfc3bea3d05828908fc3550dc939e28881d307b`.\n\nChanges made:\n- Added repository-local path validation before any evidence artifact is resolved or read.\n- Strategy extraction now drops unsafe paths containing traversal like `..`.\n- Direct summarization of an unsafe path returns an `invalid-artifact` record without reading from disk.\n- Added regression coverage for traversal in strategy links and direct summarization.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run verify`\n\nAll passed locally.",
      "created_at": "2026-04-28T22:23:38Z",
      "updated_at": "2026-04-28T22:23:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157571278",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157571278"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/67#discussion_r3157571278"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/67"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157571278/reactions",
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
      "original_start_line": 132,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 133,
      "side": "RIGHT",
      "in_reply_to_id": 3157553359,
      "author_association": "OWNER",
      "original_position": 104,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
