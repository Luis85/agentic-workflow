---
number: 57
kind: pull-request
type: pull-request
type_locked: false
title: "[quality-metrics-reporting] Add quality KPI reporting"
aliases:
  - "[quality-metrics-reporting] Add quality KPI reporting"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/57
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:37:42Z
updated_at: 2026-04-28T21:50:51Z
closed_at: 2026-04-28T21:50:49Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:50:49Z
merge_commit_sha: fbd10c791ee8730dfc3018c4d5f8860a83746070
base_ref: main
head_ref: feat/quality-metrics
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 36
additions: 1603
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# [quality-metrics-reporting] Add quality KPI reporting

Source: https://github.com/Luis85/agentic-workflow/pull/57

## Body

## Summary
- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.
- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.
- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.

## Verification
- `npm run quality:metrics -- --feature=quality-metrics-reporting`
- `npm run verify`

## Traceability
- `REQ-QMR-001` through `REQ-QMR-004`
- `T-QMR-001` through `T-QMR-004`

## Known limitations
- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24966912113,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTYcQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966912113",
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
    "created_at": "2026-04-28T21:50:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
      "id": 4346393042,
      "node_id": "PR_kwDOSNUxQM7Wf7nf",
      "number": 57,
      "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
      "created_at": "2026-04-28T21:37:42Z",
      "updated_at": "2026-04-28T21:50:51Z",
      "closed_at": "2026-04-28T21:50:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
        "merged_at": "2026-04-28T21:50:49Z"
      },
      "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966911141,
    "node_id": "CE_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTUpQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966911141",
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
    "created_at": "2026-04-28T21:50:49Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
      "id": 4346393042,
      "node_id": "PR_kwDOSNUxQM7Wf7nf",
      "number": 57,
      "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
      "created_at": "2026-04-28T21:37:42Z",
      "updated_at": "2026-04-28T21:50:51Z",
      "closed_at": "2026-04-28T21:50:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
        "merged_at": "2026-04-28T21:50:49Z"
      },
      "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24966911037,
    "node_id": "ME_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTUPQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966911037",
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
    "commit_id": "fbd10c791ee8730dfc3018c4d5f8860a83746070",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fbd10c791ee8730dfc3018c4d5f8860a83746070",
    "created_at": "2026-04-28T21:50:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
      "id": 4346393042,
      "node_id": "PR_kwDOSNUxQM7Wf7nf",
      "number": 57,
      "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
      "created_at": "2026-04-28T21:37:42Z",
      "updated_at": "2026-04-28T21:50:51Z",
      "closed_at": "2026-04-28T21:50:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
        "merged_at": "2026-04-28T21:50:49Z"
      },
      "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192652950

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: cb3bb47dd289b3609a40c0935f2f2938cf5e0be4
- Submitted: 2026-04-28T21:41:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192652950


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `cb3bb47dd2`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192682970

- Author: Luis85
- State: COMMENTED
- Commit: e2ddd435611dbeb844429178325696af95e36dce
- Submitted: 2026-04-28T21:46:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192682970

_No body._

### Review 4192683100

- Author: Luis85
- State: COMMENTED
- Commit: e2ddd435611dbeb844429178325696af95e36dce
- Submitted: 2026-04-28T21:46:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192683100

_No body._

## Review Comments

### Review Comment 3157392004

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 335
- Commit: cb3bb47dd289b3609a40c0935f2f2938cf5e0be4
- Created: 2026-04-28T21:41:10Z
- Updated: 2026-04-28T21:41:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392004

```diff
@@ -0,0 +1,420 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  markdownFiles,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./repo.js";
+import {
+  canonicalArtifacts,
+  traceabilityIdPattern,
+  traceabilityItemHeadingPattern,
+} from "./workflow-schema.js";
+
+export type QualityMetricOptions = {
+  feature?: string;
+};
+
+export type WorkflowMetric = {
+  feature: string;
+  area: string;
+  path: string;
+  status: string;
+  currentStage: string;
+  artifactCompletion: number;
+  artifactPresence: number;
+  frontmatterCoverage: number;
+  requirementCoverage: number;
+  testCoverage: number;
+  earsCoverage: number;
+  openClarifications: number;
+  blockers: number;
+  counts: {
+    artifactsExpected: number;
+    artifactsComplete: number;
+    artifactsPresent: number;
+    artifactsWithFrontmatter: number;
+    requirements: number;
+    requirementsWithSpec: number;
+    requirementsWithTasks: number;
+    requirementsWithTests: number;
+    tests: number;
+  };
+};
+
+export type QualityMetrics = {
+  generatedAt: string;
+  root: string;
+  scope: string;
+  summary: {
+    workflowCount: number;
+    markdownFiles: number;
+    docsWithFrontmatter: number;
+    qualityReviews: number;
+    checklistItems: number;
+    checklistGaps: number;
+    overallScore: number;
+  };
+  workflows: WorkflowMetric[];
+  signals: {
+    missingFrontmatter: string[];
+    activeBlockers: string[];
+    openClarifications: string[];
+  };
+};
+
+type WorkflowArtifacts = Record<string, string>;
+
+type IdRegistry = {
+  reqs: Set<string>;
+  specsByReq: Map<string, Set<string>>;
+  tasksByReq: Map<string, Set<string>>;
+  testsByReq: Map<string, Set<string>>;
+  tests: Set<string>;
+};
+
+const linkFieldPattern = /^-\s+\*\*(Satisfies|Requirement):\*\*\s+(.+)$/gim;
+const checklistItemPattern = /^\s*-\s+\[[ xX-]\]\s+QA-[A-Z][A-Z0-9]*-\d{3}\b/gm;
+const checklistGapPattern = /^\s*-\s+Status:\s+(gap|nonconformity)\b/gim;
+
+/**
+ * Collect deterministic quality KPIs for workflow deliverables and repository
+ * documentation.
+ *
+ * @param options - Optional scope filters.
+ * @returns Repository-level and per-workflow quality metrics.
+ */
+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {
+  const workflows = workflowStateFiles()
+    .map(readWorkflowMetric)
+    .filter((metric): metric is WorkflowMetric => Boolean(metric))
+    .filter((metric) => !options.feature || metric.feature === options.feature);
+
+  const docs = markdownFiles();
+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);
+  const missingFrontmatter = docs
+    .filter(requiresFrontmatterForMetrics)
+    .filter((file) => !extractFrontmatter(readText(file)))
+    .map(relativeToRoot);
+
+  const qualityFiles = walkFiles("quality", (file) => file.endsWith(".md"));
+  const checklistText = qualityFiles.map(readText).join("\n");
+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;
+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;
+
+  const activeBlockers = workflows
+    .filter((workflow) => workflow.blockers > 0 || workflow.status === "blocked")
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+  const openClarifications = workflows
+    .filter((workflow) => workflow.openClarifications > 0)
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+
+  return {
+    generatedAt: new Date().toISOString(),
+    root: repoRoot,
+    scope: options.feature ? `feature:${options.feature}` : "repository",
+    summary: {
+      workflowCount: workflows.length,
+      markdownFiles: docs.length,
+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,
+      qualityReviews: qualityReviewCount(),
+      checklistItems,
+      checklistGaps,
+      overallScore: average(
+        workflows.flatMap((workflow) => [
+          workflow.artifactCompletion,
+          workflow.artifactPresence,
+          workflow.frontmatterCoverage,
+          workflow.requirementCoverage,
+          workflow.testCoverage,
+          workflow.earsCoverage,
+        ]),
+      ),
+    },
+    workflows,
+    signals: {
+      missingFrontmatter,
+      activeBlockers,
+      openClarifications,
+    },
+  };
+}
+
+/**
+ * Render quality metrics as a compact Markdown report.
+ *
+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.
+ * @returns Markdown report suitable for terminal display or pasting into a status note.
+ */
+export function renderQualityMetrics(metrics: QualityMetrics): string {
+  const lines = [
+    `# Quality metrics - ${metrics.scope}`,
+    "",
+    `Generated: ${metrics.generatedAt}`,
+    "",
+    "## KPI summary",
+    "",
+    "| KPI | Value |",
+    "|---|---:|",
+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,
+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,
+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,
+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,
+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,
+    `| QA checklist items | ${metrics.summary.checklistItems} |`,
+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,
+    "",
+    "## Workflow deliverables",
+    "",
+    "| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |",
+    "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|",
+  ];
+
+  if (metrics.workflows.length === 0) {
+    lines.push("| _None found_ |  |  |  |  |  |  |  |  |  |  |");
+  } else {
+    for (const workflow of metrics.workflows) {
+      lines.push(
+        [
+          workflow.feature,
+          workflow.currentStage,
+          workflow.status,
+          formatPercent(workflow.artifactCompletion),
+          formatPercent(workflow.artifactPresence),
+          formatPercent(workflow.frontmatterCoverage),
+          formatPercent(workflow.requirementCoverage),
+          formatPercent(workflow.testCoverage),
+          formatPercent(workflow.earsCoverage),
+          String(workflow.blockers),
+          String(workflow.openClarifications),
+        ].join(" | ").replace(/^/, "| ").replace(/$/, " |"),
+      );
+    }
+  }
+
+  lines.push("", "## Attention signals", "");
+  lines.push(renderSignal("Active blockers", metrics.signals.activeBlockers));
+  lines.push(renderSignal("Open clarifications", metrics.signals.openClarifications));
+  lines.push(renderSignal("Markdown missing required frontmatter", metrics.signals.missingFrontmatter.slice(0, 20)));
+  if (metrics.signals.missingFrontmatter.length > 20) {
+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);
+  }
+
+  return `${lines.join("\n")}\n`;
+}
+
+function workflowStateFiles(): string[] {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath: string): boolean {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function readWorkflowMetric(statePath: string): WorkflowMetric | null {
+  const text = readText(statePath);
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return null;
+
+  const state = parseSimpleYaml(frontmatter.raw);
+  const feature = String(state.feature || path.basename(path.dirname(statePath)));
+  const area = String(state.area || "");
+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;
+  const featureDir = path.dirname(statePath);
+  const artifactNames = canonicalArtifacts;
+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));
+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>
+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),
+  );
+  const completeArtifacts = Object.values(artifacts).filter((status) => status === "complete" || status === "skipped");
+  const registry = collectTraceability(featureDir);
+  const requirements = [...registry.reqs];
+  const requirementsWithSpec = requirements.filter((id) => (registry.specsByReq.get(id)?.size || 0) > 0);
+  const requirementsWithTasks = requirements.filter((id) => (registry.tasksByReq.get(id)?.size || 0) > 0);
+  const requirementsWithTests = requirements.filter((id) => (registry.testsByReq.get(id)?.size || 0) > 0);
+
+  return {
+    feature,
+    area,
+    path: relativeToRoot(statePath),
+    status: String(state.status || "unknown"),
+    currentStage: String(state.current_stage || "unknown"),
+    artifactCompletion: ratio(completeArtifacts.length, artifactNames.length),
+    artifactPresence: ratio(existingArtifacts.length, artifactNames.length),
+    frontmatterCoverage: ratio(artifactsWithFrontmatter.length, existingArtifacts.length),
+    requirementCoverage: average([
+      ratio(requirementsWithSpec.length, requirements.length),
+      ratio(requirementsWithTasks.length, requirements.length),
+      ratio(requirementsWithTests.length, requirements.length),
+    ]),
+    testCoverage: ratio(requirementsWithTests.length, requirements.length),
+    earsCoverage: collectEarsCoverage(featureDir),
+    openClarifications: sectionItemCount(text, "Open clarifications"),
+    blockers: sectionItemCount(text, "Blocks"),
+    counts: {
+      artifactsExpected: artifactNames.length,
+      artifactsComplete: completeArtifacts.length,
+      artifactsPresent: existingArtifacts.length,
+      artifactsWithFrontmatter: artifactsWithFrontmatter.length,
+      requirements: requirements.length,
+      requirementsWithSpec: requirementsWithSpec.length,
+      requirementsWithTasks: requirementsWithTasks.length,
+      requirementsWithTests: requirementsWithTests.length,
+      tests: registry.tests.size,
+    },
+  };
+}
+
+function collectTraceability(featureDir: string): IdRegistry {
+  const registry: IdRegistry = {
+    reqs: new Set(),
+    specsByReq: new Map(),
+    tasksByReq: new Map(),
+    testsByReq: new Map(),
+    tests: new Set(),
+  };
+
+  for (const artifact of canonicalArtifacts) {
+    const filePath = path.join(featureDir, artifact);
+    if (!fs.existsSync(filePath)) continue;
+    const text = readText(filePath);
+    collectRequirementIds(text, registry);
+    collectTestIds(text, registry);
+    collectTraceLinks(text, registry);
+    collectRtmLinks(artifact, text, registry);
+  }
+
+  return registry;
+}
+
+function collectRequirementIds(text: string, registry: IdRegistry): void {
+  for (const match of text.matchAll(traceabilityItemHeadingPattern)) {
+    const id = match[2];
+    const kind = match[3];
+    if (kind === "REQ" || kind === "NFR") registry.reqs.add(id);
+  }
+  for (const match of text.matchAll(traceabilityIdPattern)) {
+    const id = match[0];
+    if (id.startsWith("NFR-")) registry.reqs.add(id);
+  }
+}
+
+function collectTestIds(text: string, registry: IdRegistry): void {
+  for (const match of text.matchAll(traceabilityIdPattern)) {
+    const id = match[0];
+    if (id.startsWith("TEST-")) registry.tests.add(id);
+  }
+}
+
+function collectTraceLinks(text: string, registry: IdRegistry): void {
+  const sections = [...text.matchAll(traceabilityItemHeadingPattern)];
+  for (let index = 0; index < sections.length; index += 1) {
+    const match = sections[index];
+    const next = sections[index + 1];
+    const id = match[2];
+    const kind = match[3];
+    const body = text.slice(match.index, next?.index ?? text.length);
+    const fields = [...body.matchAll(linkFieldPattern)];
+    for (const [, field, value] of fields) {
+      const reqIds = idsIn(value).filter((valueId) => registry.reqs.has(valueId));
+      if (kind === "SPEC" && field === "Satisfies") addLinks(registry.specsByReq, reqIds, id);
+      if (kind === "T" && field === "Satisfies") addLinks(registry.tasksByReq, reqIds, id);
+      if (kind === "TEST" && field === "Requirement") addLinks(registry.testsByReq, reqIds, id);
+    }
+  }
+}
+
+function collectRtmLinks(artifact: string, text: string, registry: IdRegistry): void {
+  if (artifact !== "traceability.md") return;
+  for (const line of text.split(/\r?\n/)) {
+    const cells = line.split("|").map((cell) => cell.trim()).filter(Boolean);
+    if (cells.length < 4 || !/^REQ-|^NFR-/.test(cells[0])) continue;
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve empty RTM columns when parsing traceability rows**

The RTM row parser drops empty table cells via `filter(Boolean)`, so any `traceability.md` row with one blank column (a common in-progress state) is skipped entirely by the `cells.length < 4` guard. That causes valid links in non-empty columns (for example Spec/Test while Tasks is blank) to be ignored, which underreports `requirementsWithSpec`/`requirementsWithTests` and can drive requirement and test coverage KPIs to 0 even when links exist.

Useful? React with 👍 / 👎.

### Review Comment 3157392007

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 233
- Commit: cb3bb47dd289b3609a40c0935f2f2938cf5e0be4
- Created: 2026-04-28T21:41:10Z
- Updated: 2026-04-28T21:41:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392007

```diff
@@ -0,0 +1,420 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  markdownFiles,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./repo.js";
+import {
+  canonicalArtifacts,
+  traceabilityIdPattern,
+  traceabilityItemHeadingPattern,
+} from "./workflow-schema.js";
+
+export type QualityMetricOptions = {
+  feature?: string;
+};
+
+export type WorkflowMetric = {
+  feature: string;
+  area: string;
+  path: string;
+  status: string;
+  currentStage: string;
+  artifactCompletion: number;
+  artifactPresence: number;
+  frontmatterCoverage: number;
+  requirementCoverage: number;
+  testCoverage: number;
+  earsCoverage: number;
+  openClarifications: number;
+  blockers: number;
+  counts: {
+    artifactsExpected: number;
+    artifactsComplete: number;
+    artifactsPresent: number;
+    artifactsWithFrontmatter: number;
+    requirements: number;
+    requirementsWithSpec: number;
+    requirementsWithTasks: number;
+    requirementsWithTests: number;
+    tests: number;
+  };
+};
+
+export type QualityMetrics = {
+  generatedAt: string;
+  root: string;
+  scope: string;
+  summary: {
+    workflowCount: number;
+    markdownFiles: number;
+    docsWithFrontmatter: number;
+    qualityReviews: number;
+    checklistItems: number;
+    checklistGaps: number;
+    overallScore: number;
+  };
+  workflows: WorkflowMetric[];
+  signals: {
+    missingFrontmatter: string[];
+    activeBlockers: string[];
+    openClarifications: string[];
+  };
+};
+
+type WorkflowArtifacts = Record<string, string>;
+
+type IdRegistry = {
+  reqs: Set<string>;
+  specsByReq: Map<string, Set<string>>;
+  tasksByReq: Map<string, Set<string>>;
+  testsByReq: Map<string, Set<string>>;
+  tests: Set<string>;
+};
+
+const linkFieldPattern = /^-\s+\*\*(Satisfies|Requirement):\*\*\s+(.+)$/gim;
+const checklistItemPattern = /^\s*-\s+\[[ xX-]\]\s+QA-[A-Z][A-Z0-9]*-\d{3}\b/gm;
+const checklistGapPattern = /^\s*-\s+Status:\s+(gap|nonconformity)\b/gim;
+
+/**
+ * Collect deterministic quality KPIs for workflow deliverables and repository
+ * documentation.
+ *
+ * @param options - Optional scope filters.
+ * @returns Repository-level and per-workflow quality metrics.
+ */
+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {
+  const workflows = workflowStateFiles()
+    .map(readWorkflowMetric)
+    .filter((metric): metric is WorkflowMetric => Boolean(metric))
+    .filter((metric) => !options.feature || metric.feature === options.feature);
+
+  const docs = markdownFiles();
+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);
+  const missingFrontmatter = docs
+    .filter(requiresFrontmatterForMetrics)
+    .filter((file) => !extractFrontmatter(readText(file)))
+    .map(relativeToRoot);
+
+  const qualityFiles = walkFiles("quality", (file) => file.endsWith(".md"));
+  const checklistText = qualityFiles.map(readText).join("\n");
+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;
+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;
+
+  const activeBlockers = workflows
+    .filter((workflow) => workflow.blockers > 0 || workflow.status === "blocked")
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+  const openClarifications = workflows
+    .filter((workflow) => workflow.openClarifications > 0)
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+
+  return {
+    generatedAt: new Date().toISOString(),
+    root: repoRoot,
+    scope: options.feature ? `feature:${options.feature}` : "repository",
+    summary: {
+      workflowCount: workflows.length,
+      markdownFiles: docs.length,
+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,
+      qualityReviews: qualityReviewCount(),
+      checklistItems,
+      checklistGaps,
+      overallScore: average(
+        workflows.flatMap((workflow) => [
+          workflow.artifactCompletion,
+          workflow.artifactPresence,
+          workflow.frontmatterCoverage,
+          workflow.requirementCoverage,
+          workflow.testCoverage,
+          workflow.earsCoverage,
+        ]),
+      ),
+    },
+    workflows,
+    signals: {
+      missingFrontmatter,
+      activeBlockers,
+      openClarifications,
+    },
+  };
+}
+
+/**
+ * Render quality metrics as a compact Markdown report.
+ *
+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.
+ * @returns Markdown report suitable for terminal display or pasting into a status note.
+ */
+export function renderQualityMetrics(metrics: QualityMetrics): string {
+  const lines = [
+    `# Quality metrics - ${metrics.scope}`,
+    "",
+    `Generated: ${metrics.generatedAt}`,
+    "",
+    "## KPI summary",
+    "",
+    "| KPI | Value |",
+    "|---|---:|",
+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,
+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,
+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,
+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,
+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,
+    `| QA checklist items | ${metrics.summary.checklistItems} |`,
+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,
+    "",
+    "## Workflow deliverables",
+    "",
+    "| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |",
+    "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|",
+  ];
+
+  if (metrics.workflows.length === 0) {
+    lines.push("| _None found_ |  |  |  |  |  |  |  |  |  |  |");
+  } else {
+    for (const workflow of metrics.workflows) {
+      lines.push(
+        [
+          workflow.feature,
+          workflow.currentStage,
+          workflow.status,
+          formatPercent(workflow.artifactCompletion),
+          formatPercent(workflow.artifactPresence),
+          formatPercent(workflow.frontmatterCoverage),
+          formatPercent(workflow.requirementCoverage),
+          formatPercent(workflow.testCoverage),
+          formatPercent(workflow.earsCoverage),
+          String(workflow.blockers),
+          String(workflow.openClarifications),
+        ].join(" | ").replace(/^/, "| ").replace(/$/, " |"),
+      );
+    }
+  }
+
+  lines.push("", "## Attention signals", "");
+  lines.push(renderSignal("Active blockers", metrics.signals.activeBlockers));
+  lines.push(renderSignal("Open clarifications", metrics.signals.openClarifications));
+  lines.push(renderSignal("Markdown missing required frontmatter", metrics.signals.missingFrontmatter.slice(0, 20)));
+  if (metrics.signals.missingFrontmatter.length > 20) {
+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);
+  }
+
+  return `${lines.join("\n")}\n`;
+}
+
+function workflowStateFiles(): string[] {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath: string): boolean {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function readWorkflowMetric(statePath: string): WorkflowMetric | null {
+  const text = readText(statePath);
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return null;
+
+  const state = parseSimpleYaml(frontmatter.raw);
+  const feature = String(state.feature || path.basename(path.dirname(statePath)));
+  const area = String(state.area || "");
+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;
+  const featureDir = path.dirname(statePath);
+  const artifactNames = canonicalArtifacts;
+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));
+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>
+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),
+  );
+  const completeArtifacts = Object.values(artifacts).filter((status) => status === "complete" || status === "skipped");
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Limit artifact completion counts to canonical artifacts**

Artifact completion currently counts every status entry in `workflow-state.md` (`Object.values(artifacts)`), but the denominator is fixed to canonical lifecycle artifacts. If a project adds extra artifact keys, the numerator can exceed the denominator, producing impossible completion values above 100% and inflating `overallScore`; completion should only count statuses for canonical artifact names.

Useful? React with 👍 / 👎.

### Review Comment 3157414140

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 335
- Commit: cb3bb47dd289b3609a40c0935f2f2938cf5e0be4
- Created: 2026-04-28T21:46:06Z
- Updated: 2026-04-28T21:46:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414140

```diff
@@ -0,0 +1,420 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  markdownFiles,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./repo.js";
+import {
+  canonicalArtifacts,
+  traceabilityIdPattern,
+  traceabilityItemHeadingPattern,
+} from "./workflow-schema.js";
+
+export type QualityMetricOptions = {
+  feature?: string;
+};
+
+export type WorkflowMetric = {
+  feature: string;
+  area: string;
+  path: string;
+  status: string;
+  currentStage: string;
+  artifactCompletion: number;
+  artifactPresence: number;
+  frontmatterCoverage: number;
+  requirementCoverage: number;
+  testCoverage: number;
+  earsCoverage: number;
+  openClarifications: number;
+  blockers: number;
+  counts: {
+    artifactsExpected: number;
+    artifactsComplete: number;
+    artifactsPresent: number;
+    artifactsWithFrontmatter: number;
+    requirements: number;
+    requirementsWithSpec: number;
+    requirementsWithTasks: number;
+    requirementsWithTests: number;
+    tests: number;
+  };
+};
+
+export type QualityMetrics = {
+  generatedAt: string;
+  root: string;
+  scope: string;
+  summary: {
+    workflowCount: number;
+    markdownFiles: number;
+    docsWithFrontmatter: number;
+    qualityReviews: number;
+    checklistItems: number;
+    checklistGaps: number;
+    overallScore: number;
+  };
+  workflows: WorkflowMetric[];
+  signals: {
+    missingFrontmatter: string[];
+    activeBlockers: string[];
+    openClarifications: string[];
+  };
+};
+
+type WorkflowArtifacts = Record<string, string>;
+
+type IdRegistry = {
+  reqs: Set<string>;
+  specsByReq: Map<string, Set<string>>;
+  tasksByReq: Map<string, Set<string>>;
+  testsByReq: Map<string, Set<string>>;
+  tests: Set<string>;
+};
+
+const linkFieldPattern = /^-\s+\*\*(Satisfies|Requirement):\*\*\s+(.+)$/gim;
+const checklistItemPattern = /^\s*-\s+\[[ xX-]\]\s+QA-[A-Z][A-Z0-9]*-\d{3}\b/gm;
+const checklistGapPattern = /^\s*-\s+Status:\s+(gap|nonconformity)\b/gim;
+
+/**
+ * Collect deterministic quality KPIs for workflow deliverables and repository
+ * documentation.
+ *
+ * @param options - Optional scope filters.
+ * @returns Repository-level and per-workflow quality metrics.
+ */
+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {
+  const workflows = workflowStateFiles()
+    .map(readWorkflowMetric)
+    .filter((metric): metric is WorkflowMetric => Boolean(metric))
+    .filter((metric) => !options.feature || metric.feature === options.feature);
+
+  const docs = markdownFiles();
+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);
+  const missingFrontmatter = docs
+    .filter(requiresFrontmatterForMetrics)
+    .filter((file) => !extractFrontmatter(readText(file)))
+    .map(relativeToRoot);
+
+  const qualityFiles = walkFiles("quality", (file) => file.endsWith(".md"));
+  const checklistText = qualityFiles.map(readText).join("\n");
+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;
+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;
+
+  const activeBlockers = workflows
+    .filter((workflow) => workflow.blockers > 0 || workflow.status === "blocked")
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+  const openClarifications = workflows
+    .filter((workflow) => workflow.openClarifications > 0)
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+
+  return {
+    generatedAt: new Date().toISOString(),
+    root: repoRoot,
+    scope: options.feature ? `feature:${options.feature}` : "repository",
+    summary: {
+      workflowCount: workflows.length,
+      markdownFiles: docs.length,
+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,
+      qualityReviews: qualityReviewCount(),
+      checklistItems,
+      checklistGaps,
+      overallScore: average(
+        workflows.flatMap((workflow) => [
+          workflow.artifactCompletion,
+          workflow.artifactPresence,
+          workflow.frontmatterCoverage,
+          workflow.requirementCoverage,
+          workflow.testCoverage,
+          workflow.earsCoverage,
+        ]),
+      ),
+    },
+    workflows,
+    signals: {
+      missingFrontmatter,
+      activeBlockers,
+      openClarifications,
+    },
+  };
+}
+
+/**
+ * Render quality metrics as a compact Markdown report.
+ *
+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.
+ * @returns Markdown report suitable for terminal display or pasting into a status note.
+ */
+export function renderQualityMetrics(metrics: QualityMetrics): string {
+  const lines = [
+    `# Quality metrics - ${metrics.scope}`,
+    "",
+    `Generated: ${metrics.generatedAt}`,
+    "",
+    "## KPI summary",
+    "",
+    "| KPI | Value |",
+    "|---|---:|",
+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,
+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,
+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,
+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,
+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,
+    `| QA checklist items | ${metrics.summary.checklistItems} |`,
+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,
+    "",
+    "## Workflow deliverables",
+    "",
+    "| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |",
+    "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|",
+  ];
+
+  if (metrics.workflows.length === 0) {
+    lines.push("| _None found_ |  |  |  |  |  |  |  |  |  |  |");
+  } else {
+    for (const workflow of metrics.workflows) {
+      lines.push(
+        [
+          workflow.feature,
+          workflow.currentStage,
+          workflow.status,
+          formatPercent(workflow.artifactCompletion),
+          formatPercent(workflow.artifactPresence),
+          formatPercent(workflow.frontmatterCoverage),
+          formatPercent(workflow.requirementCoverage),
+          formatPercent(workflow.testCoverage),
+          formatPercent(workflow.earsCoverage),
+          String(workflow.blockers),
+          String(workflow.openClarifications),
+        ].join(" | ").replace(/^/, "| ").replace(/$/, " |"),
+      );
+    }
+  }
+
+  lines.push("", "## Attention signals", "");
+  lines.push(renderSignal("Active blockers", metrics.signals.activeBlockers));
+  lines.push(renderSignal("Open clarifications", metrics.signals.openClarifications));
+  lines.push(renderSignal("Markdown missing required frontmatter", metrics.signals.missingFrontmatter.slice(0, 20)));
+  if (metrics.signals.missingFrontmatter.length > 20) {
+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);
+  }
+
+  return `${lines.join("\n")}\n`;
+}
+
+function workflowStateFiles(): string[] {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath: string): boolean {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function readWorkflowMetric(statePath: string): WorkflowMetric | null {
+  const text = readText(statePath);
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return null;
+
+  const state = parseSimpleYaml(frontmatter.raw);
+  const feature = String(state.feature || path.basename(path.dirname(statePath)));
+  const area = String(state.area || "");
+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;
+  const featureDir = path.dirname(statePath);
+  const artifactNames = canonicalArtifacts;
+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));
+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>
+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),
+  );
+  const completeArtifacts = Object.values(artifacts).filter((status) => status === "complete" || status === "skipped");
+  const registry = collectTraceability(featureDir);
+  const requirements = [...registry.reqs];
+  const requirementsWithSpec = requirements.filter((id) => (registry.specsByReq.get(id)?.size || 0) > 0);
+  const requirementsWithTasks = requirements.filter((id) => (registry.tasksByReq.get(id)?.size || 0) > 0);
+  const requirementsWithTests = requirements.filter((id) => (registry.testsByReq.get(id)?.size || 0) > 0);
+
+  return {
+    feature,
+    area,
+    path: relativeToRoot(statePath),
+    status: String(state.status || "unknown"),
+    currentStage: String(state.current_stage || "unknown"),
+    artifactCompletion: ratio(completeArtifacts.length, artifactNames.length),
+    artifactPresence: ratio(existingArtifacts.length, artifactNames.length),
+    frontmatterCoverage: ratio(artifactsWithFrontmatter.length, existingArtifacts.length),
+    requirementCoverage: average([
+      ratio(requirementsWithSpec.length, requirements.length),
+      ratio(requirementsWithTasks.length, requirements.length),
+      ratio(requirementsWithTests.length, requirements.length),
+    ]),
+    testCoverage: ratio(requirementsWithTests.length, requirements.length),
+    earsCoverage: collectEarsCoverage(featureDir),
+    openClarifications: sectionItemCount(text, "Open clarifications"),
+    blockers: sectionItemCount(text, "Blocks"),
+    counts: {
+      artifactsExpected: artifactNames.length,
+      artifactsComplete: completeArtifacts.length,
+      artifactsPresent: existingArtifacts.length,
+      artifactsWithFrontmatter: artifactsWithFrontmatter.length,
+      requirements: requirements.length,
+      requirementsWithSpec: requirementsWithSpec.length,
+      requirementsWithTasks: requirementsWithTasks.length,
+      requirementsWithTests: requirementsWithTests.length,
+      tests: registry.tests.size,
+    },
+  };
+}
+
+function collectTraceability(featureDir: string): IdRegistry {
+  const registry: IdRegistry = {
+    reqs: new Set(),
+    specsByReq: new Map(),
+    tasksByReq: new Map(),
+    testsByReq: new Map(),
+    tests: new Set(),
+  };
+
+  for (const artifact of canonicalArtifacts) {
+    const filePath = path.join(featureDir, artifact);
+    if (!fs.existsSync(filePath)) continue;
+    const text = readText(filePath);
+    collectRequirementIds(text, registry);
+    collectTestIds(text, registry);
+    collectTraceLinks(text, registry);
+    collectRtmLinks(artifact, text, registry);
+  }
+
+  return registry;
+}
+
+function collectRequirementIds(text: string, registry: IdRegistry): void {
+  for (const match of text.matchAll(traceabilityItemHeadingPattern)) {
+    const id = match[2];
+    const kind = match[3];
+    if (kind === "REQ" || kind === "NFR") registry.reqs.add(id);
+  }
+  for (const match of text.matchAll(traceabilityIdPattern)) {
+    const id = match[0];
+    if (id.startsWith("NFR-")) registry.reqs.add(id);
+  }
+}
+
+function collectTestIds(text: string, registry: IdRegistry): void {
+  for (const match of text.matchAll(traceabilityIdPattern)) {
+    const id = match[0];
+    if (id.startsWith("TEST-")) registry.tests.add(id);
+  }
+}
+
+function collectTraceLinks(text: string, registry: IdRegistry): void {
+  const sections = [...text.matchAll(traceabilityItemHeadingPattern)];
+  for (let index = 0; index < sections.length; index += 1) {
+    const match = sections[index];
+    const next = sections[index + 1];
+    const id = match[2];
+    const kind = match[3];
+    const body = text.slice(match.index, next?.index ?? text.length);
+    const fields = [...body.matchAll(linkFieldPattern)];
+    for (const [, field, value] of fields) {
+      const reqIds = idsIn(value).filter((valueId) => registry.reqs.has(valueId));
+      if (kind === "SPEC" && field === "Satisfies") addLinks(registry.specsByReq, reqIds, id);
+      if (kind === "T" && field === "Satisfies") addLinks(registry.tasksByReq, reqIds, id);
+      if (kind === "TEST" && field === "Requirement") addLinks(registry.testsByReq, reqIds, id);
+    }
+  }
+}
+
+function collectRtmLinks(artifact: string, text: string, registry: IdRegistry): void {
+  if (artifact !== "traceability.md") return;
+  for (const line of text.split(/\r?\n/)) {
+    const cells = line.split("|").map((cell) => cell.trim()).filter(Boolean);
+    if (cells.length < 4 || !/^REQ-|^NFR-/.test(cells[0])) continue;
```

Addressed in e2ddd435611dbeb844429178325696af95e36dce. `rtmLinksFromRow` now preserves blank interior Markdown table cells before extracting Spec/Task/Test links, including 5-column RTM rows with a Code column. Added regression coverage in `tests/scripts/quality-metrics.test.ts` and verified with `npm run verify`.

### Review Comment 3157414277

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 233
- Commit: cb3bb47dd289b3609a40c0935f2f2938cf5e0be4
- Created: 2026-04-28T21:46:08Z
- Updated: 2026-04-28T21:46:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414277

```diff
@@ -0,0 +1,420 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  markdownFiles,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./repo.js";
+import {
+  canonicalArtifacts,
+  traceabilityIdPattern,
+  traceabilityItemHeadingPattern,
+} from "./workflow-schema.js";
+
+export type QualityMetricOptions = {
+  feature?: string;
+};
+
+export type WorkflowMetric = {
+  feature: string;
+  area: string;
+  path: string;
+  status: string;
+  currentStage: string;
+  artifactCompletion: number;
+  artifactPresence: number;
+  frontmatterCoverage: number;
+  requirementCoverage: number;
+  testCoverage: number;
+  earsCoverage: number;
+  openClarifications: number;
+  blockers: number;
+  counts: {
+    artifactsExpected: number;
+    artifactsComplete: number;
+    artifactsPresent: number;
+    artifactsWithFrontmatter: number;
+    requirements: number;
+    requirementsWithSpec: number;
+    requirementsWithTasks: number;
+    requirementsWithTests: number;
+    tests: number;
+  };
+};
+
+export type QualityMetrics = {
+  generatedAt: string;
+  root: string;
+  scope: string;
+  summary: {
+    workflowCount: number;
+    markdownFiles: number;
+    docsWithFrontmatter: number;
+    qualityReviews: number;
+    checklistItems: number;
+    checklistGaps: number;
+    overallScore: number;
+  };
+  workflows: WorkflowMetric[];
+  signals: {
+    missingFrontmatter: string[];
+    activeBlockers: string[];
+    openClarifications: string[];
+  };
+};
+
+type WorkflowArtifacts = Record<string, string>;
+
+type IdRegistry = {
+  reqs: Set<string>;
+  specsByReq: Map<string, Set<string>>;
+  tasksByReq: Map<string, Set<string>>;
+  testsByReq: Map<string, Set<string>>;
+  tests: Set<string>;
+};
+
+const linkFieldPattern = /^-\s+\*\*(Satisfies|Requirement):\*\*\s+(.+)$/gim;
+const checklistItemPattern = /^\s*-\s+\[[ xX-]\]\s+QA-[A-Z][A-Z0-9]*-\d{3}\b/gm;
+const checklistGapPattern = /^\s*-\s+Status:\s+(gap|nonconformity)\b/gim;
+
+/**
+ * Collect deterministic quality KPIs for workflow deliverables and repository
+ * documentation.
+ *
+ * @param options - Optional scope filters.
+ * @returns Repository-level and per-workflow quality metrics.
+ */
+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {
+  const workflows = workflowStateFiles()
+    .map(readWorkflowMetric)
+    .filter((metric): metric is WorkflowMetric => Boolean(metric))
+    .filter((metric) => !options.feature || metric.feature === options.feature);
+
+  const docs = markdownFiles();
+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);
+  const missingFrontmatter = docs
+    .filter(requiresFrontmatterForMetrics)
+    .filter((file) => !extractFrontmatter(readText(file)))
+    .map(relativeToRoot);
+
+  const qualityFiles = walkFiles("quality", (file) => file.endsWith(".md"));
+  const checklistText = qualityFiles.map(readText).join("\n");
+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;
+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;
+
+  const activeBlockers = workflows
+    .filter((workflow) => workflow.blockers > 0 || workflow.status === "blocked")
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+  const openClarifications = workflows
+    .filter((workflow) => workflow.openClarifications > 0)
+    .map((workflow) => `${workflow.feature} (${workflow.path})`);
+
+  return {
+    generatedAt: new Date().toISOString(),
+    root: repoRoot,
+    scope: options.feature ? `feature:${options.feature}` : "repository",
+    summary: {
+      workflowCount: workflows.length,
+      markdownFiles: docs.length,
+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,
+      qualityReviews: qualityReviewCount(),
+      checklistItems,
+      checklistGaps,
+      overallScore: average(
+        workflows.flatMap((workflow) => [
+          workflow.artifactCompletion,
+          workflow.artifactPresence,
+          workflow.frontmatterCoverage,
+          workflow.requirementCoverage,
+          workflow.testCoverage,
+          workflow.earsCoverage,
+        ]),
+      ),
+    },
+    workflows,
+    signals: {
+      missingFrontmatter,
+      activeBlockers,
+      openClarifications,
+    },
+  };
+}
+
+/**
+ * Render quality metrics as a compact Markdown report.
+ *
+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.
+ * @returns Markdown report suitable for terminal display or pasting into a status note.
+ */
+export function renderQualityMetrics(metrics: QualityMetrics): string {
+  const lines = [
+    `# Quality metrics - ${metrics.scope}`,
+    "",
+    `Generated: ${metrics.generatedAt}`,
+    "",
+    "## KPI summary",
+    "",
+    "| KPI | Value |",
+    "|---|---:|",
+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,
+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,
+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,
+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,
+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,
+    `| QA checklist items | ${metrics.summary.checklistItems} |`,
+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,
+    "",
+    "## Workflow deliverables",
+    "",
+    "| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |",
+    "|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|",
+  ];
+
+  if (metrics.workflows.length === 0) {
+    lines.push("| _None found_ |  |  |  |  |  |  |  |  |  |  |");
+  } else {
+    for (const workflow of metrics.workflows) {
+      lines.push(
+        [
+          workflow.feature,
+          workflow.currentStage,
+          workflow.status,
+          formatPercent(workflow.artifactCompletion),
+          formatPercent(workflow.artifactPresence),
+          formatPercent(workflow.frontmatterCoverage),
+          formatPercent(workflow.requirementCoverage),
+          formatPercent(workflow.testCoverage),
+          formatPercent(workflow.earsCoverage),
+          String(workflow.blockers),
+          String(workflow.openClarifications),
+        ].join(" | ").replace(/^/, "| ").replace(/$/, " |"),
+      );
+    }
+  }
+
+  lines.push("", "## Attention signals", "");
+  lines.push(renderSignal("Active blockers", metrics.signals.activeBlockers));
+  lines.push(renderSignal("Open clarifications", metrics.signals.openClarifications));
+  lines.push(renderSignal("Markdown missing required frontmatter", metrics.signals.missingFrontmatter.slice(0, 20)));
+  if (metrics.signals.missingFrontmatter.length > 20) {
+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);
+  }
+
+  return `${lines.join("\n")}\n`;
+}
+
+function workflowStateFiles(): string[] {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath: string): boolean {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function readWorkflowMetric(statePath: string): WorkflowMetric | null {
+  const text = readText(statePath);
+  const frontmatter = extractFrontmatter(text);
+  if (!frontmatter) return null;
+
+  const state = parseSimpleYaml(frontmatter.raw);
+  const feature = String(state.feature || path.basename(path.dirname(statePath)));
+  const area = String(state.area || "");
+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;
+  const featureDir = path.dirname(statePath);
+  const artifactNames = canonicalArtifacts;
+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));
+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>
+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),
+  );
+  const completeArtifacts = Object.values(artifacts).filter((status) => status === "complete" || status === "skipped");
```

Addressed in e2ddd435611dbeb844429178325696af95e36dce. Artifact completion now counts only canonical lifecycle artifact keys via `completeCanonicalArtifacts`, so extra workflow-state keys cannot push completion above 100%. Added regression coverage in `tests/scripts/quality-metrics.test.ts` and verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
    "id": 3598694879,
    "node_id": "PR_kwDOSNUxQM7Wf7nf",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
    "number": 57,
    "state": "closed",
    "locked": false,
    "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
    "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
    "created_at": "2026-04-28T21:37:42Z",
    "updated_at": "2026-04-28T21:50:51Z",
    "closed_at": "2026-04-28T21:50:49Z",
    "merged_at": "2026-04-28T21:50:49Z",
    "merge_commit_sha": "fbd10c791ee8730dfc3018c4d5f8860a83746070",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e2ddd435611dbeb844429178325696af95e36dce",
    "head": {
      "label": "Luis85:feat/quality-metrics",
      "ref": "feat/quality-metrics",
      "sha": "e2ddd435611dbeb844429178325696af95e36dce",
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
      "sha": "03e09470e5cc7601914b8e296ac212325d212052",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/57"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/e2ddd435611dbeb844429178325696af95e36dce"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 36,
    "additions": 1603,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 24966912113,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTYcQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966912113",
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
      "created_at": "2026-04-28T21:50:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "id": 4346393042,
        "node_id": "PR_kwDOSNUxQM7Wf7nf",
        "number": 57,
        "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
        "created_at": "2026-04-28T21:37:42Z",
        "updated_at": "2026-04-28T21:50:51Z",
        "closed_at": "2026-04-28T21:50:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
          "merged_at": "2026-04-28T21:50:49Z"
        },
        "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966911141,
      "node_id": "CE_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTUpQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966911141",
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
      "created_at": "2026-04-28T21:50:49Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "id": 4346393042,
        "node_id": "PR_kwDOSNUxQM7Wf7nf",
        "number": 57,
        "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
        "created_at": "2026-04-28T21:37:42Z",
        "updated_at": "2026-04-28T21:50:51Z",
        "closed_at": "2026-04-28T21:50:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
          "merged_at": "2026-04-28T21:50:49Z"
        },
        "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24966911037,
      "node_id": "ME_lADOSNUxQM8AAAABAxCx0s8AAAAF0CTUPQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24966911037",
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
      "commit_id": "fbd10c791ee8730dfc3018c4d5f8860a83746070",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/fbd10c791ee8730dfc3018c4d5f8860a83746070",
      "created_at": "2026-04-28T21:50:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
        "id": 4346393042,
        "node_id": "PR_kwDOSNUxQM7Wf7nf",
        "number": 57,
        "title": "[quality-metrics-reporting] Add quality KPI reporting",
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
        "created_at": "2026-04-28T21:37:42Z",
        "updated_at": "2026-04-28T21:50:51Z",
        "closed_at": "2026-04-28T21:50:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/57",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/57.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/57.patch",
          "merged_at": "2026-04-28T21:50:49Z"
        },
        "body": "## Summary\n- Add `npm run quality:metrics` for deterministic quality KPI reporting across workflow deliverables, traceability, required Markdown metadata, blockers, clarifications, and QA checklists.\n- Add the `.claude/skills/quality-metrics` skill so Claude agents can respond to current quality status/KPI requests.\n- Add the owning `specs/quality-metrics-reporting` trace plus tests and generated script reference docs.\n\n## Verification\n- `npm run quality:metrics -- --feature=quality-metrics-reporting`\n- `npm run verify`\n\n## Traceability\n- `REQ-QMR-001` through `REQ-QMR-004`\n- `T-QMR-001` through `T-QMR-004`\n\n## Known limitations\n- The KPI snapshot is advisory evidence only; it does not replace stage gates, critic review, ISO 9001 certification, or a future maturity model.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/57/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192652950,
      "node_id": "PRR_kwDOSNUxQM755s6W",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `cb3bb47dd2`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192652950",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192652950"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "submitted_at": "2026-04-28T21:41:10Z",
      "commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4"
    },
    {
      "id": 4192682970,
      "node_id": "PRR_kwDOSNUxQM7550Pa",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192682970",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192682970"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "submitted_at": "2026-04-28T21:46:06Z",
      "commit_id": "e2ddd435611dbeb844429178325696af95e36dce"
    },
    {
      "id": 4192683100,
      "node_id": "PRR_kwDOSNUxQM7550Rc",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192683100",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#pullrequestreview-4192683100"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "submitted_at": "2026-04-28T21:46:08Z",
      "commit_id": "e2ddd435611dbeb844429178325696af95e36dce"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392004",
      "pull_request_review_id": 4192652950,
      "id": 3157392004,
      "node_id": "PRRC_kwDOSNUxQM68MfqE",
      "diff_hunk": "@@ -0,0 +1,420 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  markdownFiles,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+import {\n+  canonicalArtifacts,\n+  traceabilityIdPattern,\n+  traceabilityItemHeadingPattern,\n+} from \"./workflow-schema.js\";\n+\n+export type QualityMetricOptions = {\n+  feature?: string;\n+};\n+\n+export type WorkflowMetric = {\n+  feature: string;\n+  area: string;\n+  path: string;\n+  status: string;\n+  currentStage: string;\n+  artifactCompletion: number;\n+  artifactPresence: number;\n+  frontmatterCoverage: number;\n+  requirementCoverage: number;\n+  testCoverage: number;\n+  earsCoverage: number;\n+  openClarifications: number;\n+  blockers: number;\n+  counts: {\n+    artifactsExpected: number;\n+    artifactsComplete: number;\n+    artifactsPresent: number;\n+    artifactsWithFrontmatter: number;\n+    requirements: number;\n+    requirementsWithSpec: number;\n+    requirementsWithTasks: number;\n+    requirementsWithTests: number;\n+    tests: number;\n+  };\n+};\n+\n+export type QualityMetrics = {\n+  generatedAt: string;\n+  root: string;\n+  scope: string;\n+  summary: {\n+    workflowCount: number;\n+    markdownFiles: number;\n+    docsWithFrontmatter: number;\n+    qualityReviews: number;\n+    checklistItems: number;\n+    checklistGaps: number;\n+    overallScore: number;\n+  };\n+  workflows: WorkflowMetric[];\n+  signals: {\n+    missingFrontmatter: string[];\n+    activeBlockers: string[];\n+    openClarifications: string[];\n+  };\n+};\n+\n+type WorkflowArtifacts = Record<string, string>;\n+\n+type IdRegistry = {\n+  reqs: Set<string>;\n+  specsByReq: Map<string, Set<string>>;\n+  tasksByReq: Map<string, Set<string>>;\n+  testsByReq: Map<string, Set<string>>;\n+  tests: Set<string>;\n+};\n+\n+const linkFieldPattern = /^-\\s+\\*\\*(Satisfies|Requirement):\\*\\*\\s+(.+)$/gim;\n+const checklistItemPattern = /^\\s*-\\s+\\[[ xX-]\\]\\s+QA-[A-Z][A-Z0-9]*-\\d{3}\\b/gm;\n+const checklistGapPattern = /^\\s*-\\s+Status:\\s+(gap|nonconformity)\\b/gim;\n+\n+/**\n+ * Collect deterministic quality KPIs for workflow deliverables and repository\n+ * documentation.\n+ *\n+ * @param options - Optional scope filters.\n+ * @returns Repository-level and per-workflow quality metrics.\n+ */\n+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {\n+  const workflows = workflowStateFiles()\n+    .map(readWorkflowMetric)\n+    .filter((metric): metric is WorkflowMetric => Boolean(metric))\n+    .filter((metric) => !options.feature || metric.feature === options.feature);\n+\n+  const docs = markdownFiles();\n+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);\n+  const missingFrontmatter = docs\n+    .filter(requiresFrontmatterForMetrics)\n+    .filter((file) => !extractFrontmatter(readText(file)))\n+    .map(relativeToRoot);\n+\n+  const qualityFiles = walkFiles(\"quality\", (file) => file.endsWith(\".md\"));\n+  const checklistText = qualityFiles.map(readText).join(\"\\n\");\n+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;\n+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;\n+\n+  const activeBlockers = workflows\n+    .filter((workflow) => workflow.blockers > 0 || workflow.status === \"blocked\")\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+  const openClarifications = workflows\n+    .filter((workflow) => workflow.openClarifications > 0)\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+\n+  return {\n+    generatedAt: new Date().toISOString(),\n+    root: repoRoot,\n+    scope: options.feature ? `feature:${options.feature}` : \"repository\",\n+    summary: {\n+      workflowCount: workflows.length,\n+      markdownFiles: docs.length,\n+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,\n+      qualityReviews: qualityReviewCount(),\n+      checklistItems,\n+      checklistGaps,\n+      overallScore: average(\n+        workflows.flatMap((workflow) => [\n+          workflow.artifactCompletion,\n+          workflow.artifactPresence,\n+          workflow.frontmatterCoverage,\n+          workflow.requirementCoverage,\n+          workflow.testCoverage,\n+          workflow.earsCoverage,\n+        ]),\n+      ),\n+    },\n+    workflows,\n+    signals: {\n+      missingFrontmatter,\n+      activeBlockers,\n+      openClarifications,\n+    },\n+  };\n+}\n+\n+/**\n+ * Render quality metrics as a compact Markdown report.\n+ *\n+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.\n+ * @returns Markdown report suitable for terminal display or pasting into a status note.\n+ */\n+export function renderQualityMetrics(metrics: QualityMetrics): string {\n+  const lines = [\n+    `# Quality metrics - ${metrics.scope}`,\n+    \"\",\n+    `Generated: ${metrics.generatedAt}`,\n+    \"\",\n+    \"## KPI summary\",\n+    \"\",\n+    \"| KPI | Value |\",\n+    \"|---|---:|\",\n+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,\n+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,\n+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,\n+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,\n+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,\n+    `| QA checklist items | ${metrics.summary.checklistItems} |`,\n+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,\n+    \"\",\n+    \"## Workflow deliverables\",\n+    \"\",\n+    \"| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |\",\n+    \"|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|\",\n+  ];\n+\n+  if (metrics.workflows.length === 0) {\n+    lines.push(\"| _None found_ |  |  |  |  |  |  |  |  |  |  |\");\n+  } else {\n+    for (const workflow of metrics.workflows) {\n+      lines.push(\n+        [\n+          workflow.feature,\n+          workflow.currentStage,\n+          workflow.status,\n+          formatPercent(workflow.artifactCompletion),\n+          formatPercent(workflow.artifactPresence),\n+          formatPercent(workflow.frontmatterCoverage),\n+          formatPercent(workflow.requirementCoverage),\n+          formatPercent(workflow.testCoverage),\n+          formatPercent(workflow.earsCoverage),\n+          String(workflow.blockers),\n+          String(workflow.openClarifications),\n+        ].join(\" | \").replace(/^/, \"| \").replace(/$/, \" |\"),\n+      );\n+    }\n+  }\n+\n+  lines.push(\"\", \"## Attention signals\", \"\");\n+  lines.push(renderSignal(\"Active blockers\", metrics.signals.activeBlockers));\n+  lines.push(renderSignal(\"Open clarifications\", metrics.signals.openClarifications));\n+  lines.push(renderSignal(\"Markdown missing required frontmatter\", metrics.signals.missingFrontmatter.slice(0, 20)));\n+  if (metrics.signals.missingFrontmatter.length > 20) {\n+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);\n+  }\n+\n+  return `${lines.join(\"\\n\")}\\n`;\n+}\n+\n+function workflowStateFiles(): string[] {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath: string): boolean {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function readWorkflowMetric(statePath: string): WorkflowMetric | null {\n+  const text = readText(statePath);\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return null;\n+\n+  const state = parseSimpleYaml(frontmatter.raw);\n+  const feature = String(state.feature || path.basename(path.dirname(statePath)));\n+  const area = String(state.area || \"\");\n+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;\n+  const featureDir = path.dirname(statePath);\n+  const artifactNames = canonicalArtifacts;\n+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));\n+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>\n+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),\n+  );\n+  const completeArtifacts = Object.values(artifacts).filter((status) => status === \"complete\" || status === \"skipped\");\n+  const registry = collectTraceability(featureDir);\n+  const requirements = [...registry.reqs];\n+  const requirementsWithSpec = requirements.filter((id) => (registry.specsByReq.get(id)?.size || 0) > 0);\n+  const requirementsWithTasks = requirements.filter((id) => (registry.tasksByReq.get(id)?.size || 0) > 0);\n+  const requirementsWithTests = requirements.filter((id) => (registry.testsByReq.get(id)?.size || 0) > 0);\n+\n+  return {\n+    feature,\n+    area,\n+    path: relativeToRoot(statePath),\n+    status: String(state.status || \"unknown\"),\n+    currentStage: String(state.current_stage || \"unknown\"),\n+    artifactCompletion: ratio(completeArtifacts.length, artifactNames.length),\n+    artifactPresence: ratio(existingArtifacts.length, artifactNames.length),\n+    frontmatterCoverage: ratio(artifactsWithFrontmatter.length, existingArtifacts.length),\n+    requirementCoverage: average([\n+      ratio(requirementsWithSpec.length, requirements.length),\n+      ratio(requirementsWithTasks.length, requirements.length),\n+      ratio(requirementsWithTests.length, requirements.length),\n+    ]),\n+    testCoverage: ratio(requirementsWithTests.length, requirements.length),\n+    earsCoverage: collectEarsCoverage(featureDir),\n+    openClarifications: sectionItemCount(text, \"Open clarifications\"),\n+    blockers: sectionItemCount(text, \"Blocks\"),\n+    counts: {\n+      artifactsExpected: artifactNames.length,\n+      artifactsComplete: completeArtifacts.length,\n+      artifactsPresent: existingArtifacts.length,\n+      artifactsWithFrontmatter: artifactsWithFrontmatter.length,\n+      requirements: requirements.length,\n+      requirementsWithSpec: requirementsWithSpec.length,\n+      requirementsWithTasks: requirementsWithTasks.length,\n+      requirementsWithTests: requirementsWithTests.length,\n+      tests: registry.tests.size,\n+    },\n+  };\n+}\n+\n+function collectTraceability(featureDir: string): IdRegistry {\n+  const registry: IdRegistry = {\n+    reqs: new Set(),\n+    specsByReq: new Map(),\n+    tasksByReq: new Map(),\n+    testsByReq: new Map(),\n+    tests: new Set(),\n+  };\n+\n+  for (const artifact of canonicalArtifacts) {\n+    const filePath = path.join(featureDir, artifact);\n+    if (!fs.existsSync(filePath)) continue;\n+    const text = readText(filePath);\n+    collectRequirementIds(text, registry);\n+    collectTestIds(text, registry);\n+    collectTraceLinks(text, registry);\n+    collectRtmLinks(artifact, text, registry);\n+  }\n+\n+  return registry;\n+}\n+\n+function collectRequirementIds(text: string, registry: IdRegistry): void {\n+  for (const match of text.matchAll(traceabilityItemHeadingPattern)) {\n+    const id = match[2];\n+    const kind = match[3];\n+    if (kind === \"REQ\" || kind === \"NFR\") registry.reqs.add(id);\n+  }\n+  for (const match of text.matchAll(traceabilityIdPattern)) {\n+    const id = match[0];\n+    if (id.startsWith(\"NFR-\")) registry.reqs.add(id);\n+  }\n+}\n+\n+function collectTestIds(text: string, registry: IdRegistry): void {\n+  for (const match of text.matchAll(traceabilityIdPattern)) {\n+    const id = match[0];\n+    if (id.startsWith(\"TEST-\")) registry.tests.add(id);\n+  }\n+}\n+\n+function collectTraceLinks(text: string, registry: IdRegistry): void {\n+  const sections = [...text.matchAll(traceabilityItemHeadingPattern)];\n+  for (let index = 0; index < sections.length; index += 1) {\n+    const match = sections[index];\n+    const next = sections[index + 1];\n+    const id = match[2];\n+    const kind = match[3];\n+    const body = text.slice(match.index, next?.index ?? text.length);\n+    const fields = [...body.matchAll(linkFieldPattern)];\n+    for (const [, field, value] of fields) {\n+      const reqIds = idsIn(value).filter((valueId) => registry.reqs.has(valueId));\n+      if (kind === \"SPEC\" && field === \"Satisfies\") addLinks(registry.specsByReq, reqIds, id);\n+      if (kind === \"T\" && field === \"Satisfies\") addLinks(registry.tasksByReq, reqIds, id);\n+      if (kind === \"TEST\" && field === \"Requirement\") addLinks(registry.testsByReq, reqIds, id);\n+    }\n+  }\n+}\n+\n+function collectRtmLinks(artifact: string, text: string, registry: IdRegistry): void {\n+  if (artifact !== \"traceability.md\") return;\n+  for (const line of text.split(/\\r?\\n/)) {\n+    const cells = line.split(\"|\").map((cell) => cell.trim()).filter(Boolean);\n+    if (cells.length < 4 || !/^REQ-|^NFR-/.test(cells[0])) continue;",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
      "original_commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve empty RTM columns when parsing traceability rows**\n\nThe RTM row parser drops empty table cells via `filter(Boolean)`, so any `traceability.md` row with one blank column (a common in-progress state) is skipped entirely by the `cells.length < 4` guard. That causes valid links in non-empty columns (for example Spec/Test while Tasks is blank) to be ignored, which underreports `requirementsWithSpec`/`requirementsWithTests` and can drive requirement and test coverage KPIs to 0 even when links exist.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T21:41:10Z",
      "updated_at": "2026-04-28T21:41:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392004",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392004"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392004"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392004/reactions",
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
      "original_start_line": 334,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 335,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 335,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392007",
      "pull_request_review_id": 4192652950,
      "id": 3157392007,
      "node_id": "PRRC_kwDOSNUxQM68MfqH",
      "diff_hunk": "@@ -0,0 +1,420 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  markdownFiles,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+import {\n+  canonicalArtifacts,\n+  traceabilityIdPattern,\n+  traceabilityItemHeadingPattern,\n+} from \"./workflow-schema.js\";\n+\n+export type QualityMetricOptions = {\n+  feature?: string;\n+};\n+\n+export type WorkflowMetric = {\n+  feature: string;\n+  area: string;\n+  path: string;\n+  status: string;\n+  currentStage: string;\n+  artifactCompletion: number;\n+  artifactPresence: number;\n+  frontmatterCoverage: number;\n+  requirementCoverage: number;\n+  testCoverage: number;\n+  earsCoverage: number;\n+  openClarifications: number;\n+  blockers: number;\n+  counts: {\n+    artifactsExpected: number;\n+    artifactsComplete: number;\n+    artifactsPresent: number;\n+    artifactsWithFrontmatter: number;\n+    requirements: number;\n+    requirementsWithSpec: number;\n+    requirementsWithTasks: number;\n+    requirementsWithTests: number;\n+    tests: number;\n+  };\n+};\n+\n+export type QualityMetrics = {\n+  generatedAt: string;\n+  root: string;\n+  scope: string;\n+  summary: {\n+    workflowCount: number;\n+    markdownFiles: number;\n+    docsWithFrontmatter: number;\n+    qualityReviews: number;\n+    checklistItems: number;\n+    checklistGaps: number;\n+    overallScore: number;\n+  };\n+  workflows: WorkflowMetric[];\n+  signals: {\n+    missingFrontmatter: string[];\n+    activeBlockers: string[];\n+    openClarifications: string[];\n+  };\n+};\n+\n+type WorkflowArtifacts = Record<string, string>;\n+\n+type IdRegistry = {\n+  reqs: Set<string>;\n+  specsByReq: Map<string, Set<string>>;\n+  tasksByReq: Map<string, Set<string>>;\n+  testsByReq: Map<string, Set<string>>;\n+  tests: Set<string>;\n+};\n+\n+const linkFieldPattern = /^-\\s+\\*\\*(Satisfies|Requirement):\\*\\*\\s+(.+)$/gim;\n+const checklistItemPattern = /^\\s*-\\s+\\[[ xX-]\\]\\s+QA-[A-Z][A-Z0-9]*-\\d{3}\\b/gm;\n+const checklistGapPattern = /^\\s*-\\s+Status:\\s+(gap|nonconformity)\\b/gim;\n+\n+/**\n+ * Collect deterministic quality KPIs for workflow deliverables and repository\n+ * documentation.\n+ *\n+ * @param options - Optional scope filters.\n+ * @returns Repository-level and per-workflow quality metrics.\n+ */\n+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {\n+  const workflows = workflowStateFiles()\n+    .map(readWorkflowMetric)\n+    .filter((metric): metric is WorkflowMetric => Boolean(metric))\n+    .filter((metric) => !options.feature || metric.feature === options.feature);\n+\n+  const docs = markdownFiles();\n+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);\n+  const missingFrontmatter = docs\n+    .filter(requiresFrontmatterForMetrics)\n+    .filter((file) => !extractFrontmatter(readText(file)))\n+    .map(relativeToRoot);\n+\n+  const qualityFiles = walkFiles(\"quality\", (file) => file.endsWith(\".md\"));\n+  const checklistText = qualityFiles.map(readText).join(\"\\n\");\n+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;\n+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;\n+\n+  const activeBlockers = workflows\n+    .filter((workflow) => workflow.blockers > 0 || workflow.status === \"blocked\")\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+  const openClarifications = workflows\n+    .filter((workflow) => workflow.openClarifications > 0)\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+\n+  return {\n+    generatedAt: new Date().toISOString(),\n+    root: repoRoot,\n+    scope: options.feature ? `feature:${options.feature}` : \"repository\",\n+    summary: {\n+      workflowCount: workflows.length,\n+      markdownFiles: docs.length,\n+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,\n+      qualityReviews: qualityReviewCount(),\n+      checklistItems,\n+      checklistGaps,\n+      overallScore: average(\n+        workflows.flatMap((workflow) => [\n+          workflow.artifactCompletion,\n+          workflow.artifactPresence,\n+          workflow.frontmatterCoverage,\n+          workflow.requirementCoverage,\n+          workflow.testCoverage,\n+          workflow.earsCoverage,\n+        ]),\n+      ),\n+    },\n+    workflows,\n+    signals: {\n+      missingFrontmatter,\n+      activeBlockers,\n+      openClarifications,\n+    },\n+  };\n+}\n+\n+/**\n+ * Render quality metrics as a compact Markdown report.\n+ *\n+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.\n+ * @returns Markdown report suitable for terminal display or pasting into a status note.\n+ */\n+export function renderQualityMetrics(metrics: QualityMetrics): string {\n+  const lines = [\n+    `# Quality metrics - ${metrics.scope}`,\n+    \"\",\n+    `Generated: ${metrics.generatedAt}`,\n+    \"\",\n+    \"## KPI summary\",\n+    \"\",\n+    \"| KPI | Value |\",\n+    \"|---|---:|\",\n+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,\n+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,\n+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,\n+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,\n+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,\n+    `| QA checklist items | ${metrics.summary.checklistItems} |`,\n+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,\n+    \"\",\n+    \"## Workflow deliverables\",\n+    \"\",\n+    \"| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |\",\n+    \"|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|\",\n+  ];\n+\n+  if (metrics.workflows.length === 0) {\n+    lines.push(\"| _None found_ |  |  |  |  |  |  |  |  |  |  |\");\n+  } else {\n+    for (const workflow of metrics.workflows) {\n+      lines.push(\n+        [\n+          workflow.feature,\n+          workflow.currentStage,\n+          workflow.status,\n+          formatPercent(workflow.artifactCompletion),\n+          formatPercent(workflow.artifactPresence),\n+          formatPercent(workflow.frontmatterCoverage),\n+          formatPercent(workflow.requirementCoverage),\n+          formatPercent(workflow.testCoverage),\n+          formatPercent(workflow.earsCoverage),\n+          String(workflow.blockers),\n+          String(workflow.openClarifications),\n+        ].join(\" | \").replace(/^/, \"| \").replace(/$/, \" |\"),\n+      );\n+    }\n+  }\n+\n+  lines.push(\"\", \"## Attention signals\", \"\");\n+  lines.push(renderSignal(\"Active blockers\", metrics.signals.activeBlockers));\n+  lines.push(renderSignal(\"Open clarifications\", metrics.signals.openClarifications));\n+  lines.push(renderSignal(\"Markdown missing required frontmatter\", metrics.signals.missingFrontmatter.slice(0, 20)));\n+  if (metrics.signals.missingFrontmatter.length > 20) {\n+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);\n+  }\n+\n+  return `${lines.join(\"\\n\")}\\n`;\n+}\n+\n+function workflowStateFiles(): string[] {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath: string): boolean {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function readWorkflowMetric(statePath: string): WorkflowMetric | null {\n+  const text = readText(statePath);\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return null;\n+\n+  const state = parseSimpleYaml(frontmatter.raw);\n+  const feature = String(state.feature || path.basename(path.dirname(statePath)));\n+  const area = String(state.area || \"\");\n+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;\n+  const featureDir = path.dirname(statePath);\n+  const artifactNames = canonicalArtifacts;\n+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));\n+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>\n+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),\n+  );\n+  const completeArtifacts = Object.values(artifacts).filter((status) => status === \"complete\" || status === \"skipped\");",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
      "original_commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Limit artifact completion counts to canonical artifacts**\n\nArtifact completion currently counts every status entry in `workflow-state.md` (`Object.values(artifacts)`), but the denominator is fixed to canonical lifecycle artifacts. If a project adds extra artifact keys, the numerator can exceed the denominator, producing impossible completion values above 100% and inflating `overallScore`; completion should only count statuses for canonical artifact names.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T21:41:10Z",
      "updated_at": "2026-04-28T21:41:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392007",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392007"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157392007"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157392007/reactions",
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
      "original_line": 233,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 233,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414140",
      "pull_request_review_id": 4192682970,
      "id": 3157414140,
      "node_id": "PRRC_kwDOSNUxQM68MlD8",
      "diff_hunk": "@@ -0,0 +1,420 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  markdownFiles,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+import {\n+  canonicalArtifacts,\n+  traceabilityIdPattern,\n+  traceabilityItemHeadingPattern,\n+} from \"./workflow-schema.js\";\n+\n+export type QualityMetricOptions = {\n+  feature?: string;\n+};\n+\n+export type WorkflowMetric = {\n+  feature: string;\n+  area: string;\n+  path: string;\n+  status: string;\n+  currentStage: string;\n+  artifactCompletion: number;\n+  artifactPresence: number;\n+  frontmatterCoverage: number;\n+  requirementCoverage: number;\n+  testCoverage: number;\n+  earsCoverage: number;\n+  openClarifications: number;\n+  blockers: number;\n+  counts: {\n+    artifactsExpected: number;\n+    artifactsComplete: number;\n+    artifactsPresent: number;\n+    artifactsWithFrontmatter: number;\n+    requirements: number;\n+    requirementsWithSpec: number;\n+    requirementsWithTasks: number;\n+    requirementsWithTests: number;\n+    tests: number;\n+  };\n+};\n+\n+export type QualityMetrics = {\n+  generatedAt: string;\n+  root: string;\n+  scope: string;\n+  summary: {\n+    workflowCount: number;\n+    markdownFiles: number;\n+    docsWithFrontmatter: number;\n+    qualityReviews: number;\n+    checklistItems: number;\n+    checklistGaps: number;\n+    overallScore: number;\n+  };\n+  workflows: WorkflowMetric[];\n+  signals: {\n+    missingFrontmatter: string[];\n+    activeBlockers: string[];\n+    openClarifications: string[];\n+  };\n+};\n+\n+type WorkflowArtifacts = Record<string, string>;\n+\n+type IdRegistry = {\n+  reqs: Set<string>;\n+  specsByReq: Map<string, Set<string>>;\n+  tasksByReq: Map<string, Set<string>>;\n+  testsByReq: Map<string, Set<string>>;\n+  tests: Set<string>;\n+};\n+\n+const linkFieldPattern = /^-\\s+\\*\\*(Satisfies|Requirement):\\*\\*\\s+(.+)$/gim;\n+const checklistItemPattern = /^\\s*-\\s+\\[[ xX-]\\]\\s+QA-[A-Z][A-Z0-9]*-\\d{3}\\b/gm;\n+const checklistGapPattern = /^\\s*-\\s+Status:\\s+(gap|nonconformity)\\b/gim;\n+\n+/**\n+ * Collect deterministic quality KPIs for workflow deliverables and repository\n+ * documentation.\n+ *\n+ * @param options - Optional scope filters.\n+ * @returns Repository-level and per-workflow quality metrics.\n+ */\n+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {\n+  const workflows = workflowStateFiles()\n+    .map(readWorkflowMetric)\n+    .filter((metric): metric is WorkflowMetric => Boolean(metric))\n+    .filter((metric) => !options.feature || metric.feature === options.feature);\n+\n+  const docs = markdownFiles();\n+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);\n+  const missingFrontmatter = docs\n+    .filter(requiresFrontmatterForMetrics)\n+    .filter((file) => !extractFrontmatter(readText(file)))\n+    .map(relativeToRoot);\n+\n+  const qualityFiles = walkFiles(\"quality\", (file) => file.endsWith(\".md\"));\n+  const checklistText = qualityFiles.map(readText).join(\"\\n\");\n+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;\n+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;\n+\n+  const activeBlockers = workflows\n+    .filter((workflow) => workflow.blockers > 0 || workflow.status === \"blocked\")\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+  const openClarifications = workflows\n+    .filter((workflow) => workflow.openClarifications > 0)\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+\n+  return {\n+    generatedAt: new Date().toISOString(),\n+    root: repoRoot,\n+    scope: options.feature ? `feature:${options.feature}` : \"repository\",\n+    summary: {\n+      workflowCount: workflows.length,\n+      markdownFiles: docs.length,\n+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,\n+      qualityReviews: qualityReviewCount(),\n+      checklistItems,\n+      checklistGaps,\n+      overallScore: average(\n+        workflows.flatMap((workflow) => [\n+          workflow.artifactCompletion,\n+          workflow.artifactPresence,\n+          workflow.frontmatterCoverage,\n+          workflow.requirementCoverage,\n+          workflow.testCoverage,\n+          workflow.earsCoverage,\n+        ]),\n+      ),\n+    },\n+    workflows,\n+    signals: {\n+      missingFrontmatter,\n+      activeBlockers,\n+      openClarifications,\n+    },\n+  };\n+}\n+\n+/**\n+ * Render quality metrics as a compact Markdown report.\n+ *\n+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.\n+ * @returns Markdown report suitable for terminal display or pasting into a status note.\n+ */\n+export function renderQualityMetrics(metrics: QualityMetrics): string {\n+  const lines = [\n+    `# Quality metrics - ${metrics.scope}`,\n+    \"\",\n+    `Generated: ${metrics.generatedAt}`,\n+    \"\",\n+    \"## KPI summary\",\n+    \"\",\n+    \"| KPI | Value |\",\n+    \"|---|---:|\",\n+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,\n+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,\n+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,\n+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,\n+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,\n+    `| QA checklist items | ${metrics.summary.checklistItems} |`,\n+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,\n+    \"\",\n+    \"## Workflow deliverables\",\n+    \"\",\n+    \"| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |\",\n+    \"|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|\",\n+  ];\n+\n+  if (metrics.workflows.length === 0) {\n+    lines.push(\"| _None found_ |  |  |  |  |  |  |  |  |  |  |\");\n+  } else {\n+    for (const workflow of metrics.workflows) {\n+      lines.push(\n+        [\n+          workflow.feature,\n+          workflow.currentStage,\n+          workflow.status,\n+          formatPercent(workflow.artifactCompletion),\n+          formatPercent(workflow.artifactPresence),\n+          formatPercent(workflow.frontmatterCoverage),\n+          formatPercent(workflow.requirementCoverage),\n+          formatPercent(workflow.testCoverage),\n+          formatPercent(workflow.earsCoverage),\n+          String(workflow.blockers),\n+          String(workflow.openClarifications),\n+        ].join(\" | \").replace(/^/, \"| \").replace(/$/, \" |\"),\n+      );\n+    }\n+  }\n+\n+  lines.push(\"\", \"## Attention signals\", \"\");\n+  lines.push(renderSignal(\"Active blockers\", metrics.signals.activeBlockers));\n+  lines.push(renderSignal(\"Open clarifications\", metrics.signals.openClarifications));\n+  lines.push(renderSignal(\"Markdown missing required frontmatter\", metrics.signals.missingFrontmatter.slice(0, 20)));\n+  if (metrics.signals.missingFrontmatter.length > 20) {\n+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);\n+  }\n+\n+  return `${lines.join(\"\\n\")}\\n`;\n+}\n+\n+function workflowStateFiles(): string[] {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath: string): boolean {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function readWorkflowMetric(statePath: string): WorkflowMetric | null {\n+  const text = readText(statePath);\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return null;\n+\n+  const state = parseSimpleYaml(frontmatter.raw);\n+  const feature = String(state.feature || path.basename(path.dirname(statePath)));\n+  const area = String(state.area || \"\");\n+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;\n+  const featureDir = path.dirname(statePath);\n+  const artifactNames = canonicalArtifacts;\n+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));\n+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>\n+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),\n+  );\n+  const completeArtifacts = Object.values(artifacts).filter((status) => status === \"complete\" || status === \"skipped\");\n+  const registry = collectTraceability(featureDir);\n+  const requirements = [...registry.reqs];\n+  const requirementsWithSpec = requirements.filter((id) => (registry.specsByReq.get(id)?.size || 0) > 0);\n+  const requirementsWithTasks = requirements.filter((id) => (registry.tasksByReq.get(id)?.size || 0) > 0);\n+  const requirementsWithTests = requirements.filter((id) => (registry.testsByReq.get(id)?.size || 0) > 0);\n+\n+  return {\n+    feature,\n+    area,\n+    path: relativeToRoot(statePath),\n+    status: String(state.status || \"unknown\"),\n+    currentStage: String(state.current_stage || \"unknown\"),\n+    artifactCompletion: ratio(completeArtifacts.length, artifactNames.length),\n+    artifactPresence: ratio(existingArtifacts.length, artifactNames.length),\n+    frontmatterCoverage: ratio(artifactsWithFrontmatter.length, existingArtifacts.length),\n+    requirementCoverage: average([\n+      ratio(requirementsWithSpec.length, requirements.length),\n+      ratio(requirementsWithTasks.length, requirements.length),\n+      ratio(requirementsWithTests.length, requirements.length),\n+    ]),\n+    testCoverage: ratio(requirementsWithTests.length, requirements.length),\n+    earsCoverage: collectEarsCoverage(featureDir),\n+    openClarifications: sectionItemCount(text, \"Open clarifications\"),\n+    blockers: sectionItemCount(text, \"Blocks\"),\n+    counts: {\n+      artifactsExpected: artifactNames.length,\n+      artifactsComplete: completeArtifacts.length,\n+      artifactsPresent: existingArtifacts.length,\n+      artifactsWithFrontmatter: artifactsWithFrontmatter.length,\n+      requirements: requirements.length,\n+      requirementsWithSpec: requirementsWithSpec.length,\n+      requirementsWithTasks: requirementsWithTasks.length,\n+      requirementsWithTests: requirementsWithTests.length,\n+      tests: registry.tests.size,\n+    },\n+  };\n+}\n+\n+function collectTraceability(featureDir: string): IdRegistry {\n+  const registry: IdRegistry = {\n+    reqs: new Set(),\n+    specsByReq: new Map(),\n+    tasksByReq: new Map(),\n+    testsByReq: new Map(),\n+    tests: new Set(),\n+  };\n+\n+  for (const artifact of canonicalArtifacts) {\n+    const filePath = path.join(featureDir, artifact);\n+    if (!fs.existsSync(filePath)) continue;\n+    const text = readText(filePath);\n+    collectRequirementIds(text, registry);\n+    collectTestIds(text, registry);\n+    collectTraceLinks(text, registry);\n+    collectRtmLinks(artifact, text, registry);\n+  }\n+\n+  return registry;\n+}\n+\n+function collectRequirementIds(text: string, registry: IdRegistry): void {\n+  for (const match of text.matchAll(traceabilityItemHeadingPattern)) {\n+    const id = match[2];\n+    const kind = match[3];\n+    if (kind === \"REQ\" || kind === \"NFR\") registry.reqs.add(id);\n+  }\n+  for (const match of text.matchAll(traceabilityIdPattern)) {\n+    const id = match[0];\n+    if (id.startsWith(\"NFR-\")) registry.reqs.add(id);\n+  }\n+}\n+\n+function collectTestIds(text: string, registry: IdRegistry): void {\n+  for (const match of text.matchAll(traceabilityIdPattern)) {\n+    const id = match[0];\n+    if (id.startsWith(\"TEST-\")) registry.tests.add(id);\n+  }\n+}\n+\n+function collectTraceLinks(text: string, registry: IdRegistry): void {\n+  const sections = [...text.matchAll(traceabilityItemHeadingPattern)];\n+  for (let index = 0; index < sections.length; index += 1) {\n+    const match = sections[index];\n+    const next = sections[index + 1];\n+    const id = match[2];\n+    const kind = match[3];\n+    const body = text.slice(match.index, next?.index ?? text.length);\n+    const fields = [...body.matchAll(linkFieldPattern)];\n+    for (const [, field, value] of fields) {\n+      const reqIds = idsIn(value).filter((valueId) => registry.reqs.has(valueId));\n+      if (kind === \"SPEC\" && field === \"Satisfies\") addLinks(registry.specsByReq, reqIds, id);\n+      if (kind === \"T\" && field === \"Satisfies\") addLinks(registry.tasksByReq, reqIds, id);\n+      if (kind === \"TEST\" && field === \"Requirement\") addLinks(registry.testsByReq, reqIds, id);\n+    }\n+  }\n+}\n+\n+function collectRtmLinks(artifact: string, text: string, registry: IdRegistry): void {\n+  if (artifact !== \"traceability.md\") return;\n+  for (const line of text.split(/\\r?\\n/)) {\n+    const cells = line.split(\"|\").map((cell) => cell.trim()).filter(Boolean);\n+    if (cells.length < 4 || !/^REQ-|^NFR-/.test(cells[0])) continue;",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
      "original_commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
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
      "body": "Addressed in e2ddd435611dbeb844429178325696af95e36dce. `rtmLinksFromRow` now preserves blank interior Markdown table cells before extracting Spec/Task/Test links, including 5-column RTM rows with a Code column. Added regression coverage in `tests/scripts/quality-metrics.test.ts` and verified with `npm run verify`.",
      "created_at": "2026-04-28T21:46:06Z",
      "updated_at": "2026-04-28T21:46:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414140",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414140"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414140"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414140/reactions",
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
      "original_start_line": 334,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 335,
      "side": "RIGHT",
      "in_reply_to_id": 3157392004,
      "author_association": "OWNER",
      "original_position": 335,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414277",
      "pull_request_review_id": 4192683100,
      "id": 3157414277,
      "node_id": "PRRC_kwDOSNUxQM68MlGF",
      "diff_hunk": "@@ -0,0 +1,420 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  markdownFiles,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./repo.js\";\n+import {\n+  canonicalArtifacts,\n+  traceabilityIdPattern,\n+  traceabilityItemHeadingPattern,\n+} from \"./workflow-schema.js\";\n+\n+export type QualityMetricOptions = {\n+  feature?: string;\n+};\n+\n+export type WorkflowMetric = {\n+  feature: string;\n+  area: string;\n+  path: string;\n+  status: string;\n+  currentStage: string;\n+  artifactCompletion: number;\n+  artifactPresence: number;\n+  frontmatterCoverage: number;\n+  requirementCoverage: number;\n+  testCoverage: number;\n+  earsCoverage: number;\n+  openClarifications: number;\n+  blockers: number;\n+  counts: {\n+    artifactsExpected: number;\n+    artifactsComplete: number;\n+    artifactsPresent: number;\n+    artifactsWithFrontmatter: number;\n+    requirements: number;\n+    requirementsWithSpec: number;\n+    requirementsWithTasks: number;\n+    requirementsWithTests: number;\n+    tests: number;\n+  };\n+};\n+\n+export type QualityMetrics = {\n+  generatedAt: string;\n+  root: string;\n+  scope: string;\n+  summary: {\n+    workflowCount: number;\n+    markdownFiles: number;\n+    docsWithFrontmatter: number;\n+    qualityReviews: number;\n+    checklistItems: number;\n+    checklistGaps: number;\n+    overallScore: number;\n+  };\n+  workflows: WorkflowMetric[];\n+  signals: {\n+    missingFrontmatter: string[];\n+    activeBlockers: string[];\n+    openClarifications: string[];\n+  };\n+};\n+\n+type WorkflowArtifacts = Record<string, string>;\n+\n+type IdRegistry = {\n+  reqs: Set<string>;\n+  specsByReq: Map<string, Set<string>>;\n+  tasksByReq: Map<string, Set<string>>;\n+  testsByReq: Map<string, Set<string>>;\n+  tests: Set<string>;\n+};\n+\n+const linkFieldPattern = /^-\\s+\\*\\*(Satisfies|Requirement):\\*\\*\\s+(.+)$/gim;\n+const checklistItemPattern = /^\\s*-\\s+\\[[ xX-]\\]\\s+QA-[A-Z][A-Z0-9]*-\\d{3}\\b/gm;\n+const checklistGapPattern = /^\\s*-\\s+Status:\\s+(gap|nonconformity)\\b/gim;\n+\n+/**\n+ * Collect deterministic quality KPIs for workflow deliverables and repository\n+ * documentation.\n+ *\n+ * @param options - Optional scope filters.\n+ * @returns Repository-level and per-workflow quality metrics.\n+ */\n+export function collectQualityMetrics(options: QualityMetricOptions = {}): QualityMetrics {\n+  const workflows = workflowStateFiles()\n+    .map(readWorkflowMetric)\n+    .filter((metric): metric is WorkflowMetric => Boolean(metric))\n+    .filter((metric) => !options.feature || metric.feature === options.feature);\n+\n+  const docs = markdownFiles();\n+  const metadataDocs = docs.filter(requiresFrontmatterForMetrics);\n+  const missingFrontmatter = docs\n+    .filter(requiresFrontmatterForMetrics)\n+    .filter((file) => !extractFrontmatter(readText(file)))\n+    .map(relativeToRoot);\n+\n+  const qualityFiles = walkFiles(\"quality\", (file) => file.endsWith(\".md\"));\n+  const checklistText = qualityFiles.map(readText).join(\"\\n\");\n+  const checklistItems = [...checklistText.matchAll(checklistItemPattern)].length;\n+  const checklistGaps = [...checklistText.matchAll(checklistGapPattern)].length;\n+\n+  const activeBlockers = workflows\n+    .filter((workflow) => workflow.blockers > 0 || workflow.status === \"blocked\")\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+  const openClarifications = workflows\n+    .filter((workflow) => workflow.openClarifications > 0)\n+    .map((workflow) => `${workflow.feature} (${workflow.path})`);\n+\n+  return {\n+    generatedAt: new Date().toISOString(),\n+    root: repoRoot,\n+    scope: options.feature ? `feature:${options.feature}` : \"repository\",\n+    summary: {\n+      workflowCount: workflows.length,\n+      markdownFiles: docs.length,\n+      docsWithFrontmatter: metadataDocs.length - missingFrontmatter.length,\n+      qualityReviews: qualityReviewCount(),\n+      checklistItems,\n+      checklistGaps,\n+      overallScore: average(\n+        workflows.flatMap((workflow) => [\n+          workflow.artifactCompletion,\n+          workflow.artifactPresence,\n+          workflow.frontmatterCoverage,\n+          workflow.requirementCoverage,\n+          workflow.testCoverage,\n+          workflow.earsCoverage,\n+        ]),\n+      ),\n+    },\n+    workflows,\n+    signals: {\n+      missingFrontmatter,\n+      activeBlockers,\n+      openClarifications,\n+    },\n+  };\n+}\n+\n+/**\n+ * Render quality metrics as a compact Markdown report.\n+ *\n+ * @param metrics - Metrics returned by {@link collectQualityMetrics}.\n+ * @returns Markdown report suitable for terminal display or pasting into a status note.\n+ */\n+export function renderQualityMetrics(metrics: QualityMetrics): string {\n+  const lines = [\n+    `# Quality metrics - ${metrics.scope}`,\n+    \"\",\n+    `Generated: ${metrics.generatedAt}`,\n+    \"\",\n+    \"## KPI summary\",\n+    \"\",\n+    \"| KPI | Value |\",\n+    \"|---|---:|\",\n+    `| Overall workflow score | ${formatPercent(metrics.summary.overallScore)} |`,\n+    `| Workflow states scanned | ${metrics.summary.workflowCount} |`,\n+    `| Markdown files scanned | ${metrics.summary.markdownFiles} |`,\n+    `| Markdown files with required frontmatter | ${metrics.summary.docsWithFrontmatter} |`,\n+    `| Quality reviews found | ${metrics.summary.qualityReviews} |`,\n+    `| QA checklist items | ${metrics.summary.checklistItems} |`,\n+    `| QA checklist gaps/nonconformities | ${metrics.summary.checklistGaps} |`,\n+    \"\",\n+    \"## Workflow deliverables\",\n+    \"\",\n+    \"| Feature | Stage | Status | Artifacts | Presence | Frontmatter | Req chain | Test coverage | EARS | Blocks | Clarifications |\",\n+    \"|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|\",\n+  ];\n+\n+  if (metrics.workflows.length === 0) {\n+    lines.push(\"| _None found_ |  |  |  |  |  |  |  |  |  |  |\");\n+  } else {\n+    for (const workflow of metrics.workflows) {\n+      lines.push(\n+        [\n+          workflow.feature,\n+          workflow.currentStage,\n+          workflow.status,\n+          formatPercent(workflow.artifactCompletion),\n+          formatPercent(workflow.artifactPresence),\n+          formatPercent(workflow.frontmatterCoverage),\n+          formatPercent(workflow.requirementCoverage),\n+          formatPercent(workflow.testCoverage),\n+          formatPercent(workflow.earsCoverage),\n+          String(workflow.blockers),\n+          String(workflow.openClarifications),\n+        ].join(\" | \").replace(/^/, \"| \").replace(/$/, \" |\"),\n+      );\n+    }\n+  }\n+\n+  lines.push(\"\", \"## Attention signals\", \"\");\n+  lines.push(renderSignal(\"Active blockers\", metrics.signals.activeBlockers));\n+  lines.push(renderSignal(\"Open clarifications\", metrics.signals.openClarifications));\n+  lines.push(renderSignal(\"Markdown missing required frontmatter\", metrics.signals.missingFrontmatter.slice(0, 20)));\n+  if (metrics.signals.missingFrontmatter.length > 20) {\n+    lines.push(`- ...and ${metrics.signals.missingFrontmatter.length - 20} more.`);\n+  }\n+\n+  return `${lines.join(\"\\n\")}\\n`;\n+}\n+\n+function workflowStateFiles(): string[] {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath: string): boolean {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function readWorkflowMetric(statePath: string): WorkflowMetric | null {\n+  const text = readText(statePath);\n+  const frontmatter = extractFrontmatter(text);\n+  if (!frontmatter) return null;\n+\n+  const state = parseSimpleYaml(frontmatter.raw);\n+  const feature = String(state.feature || path.basename(path.dirname(statePath)));\n+  const area = String(state.area || \"\");\n+  const artifacts = (state.artifacts || {}) as WorkflowArtifacts;\n+  const featureDir = path.dirname(statePath);\n+  const artifactNames = canonicalArtifacts;\n+  const existingArtifacts = artifactNames.filter((artifact) => fs.existsSync(path.join(featureDir, artifact)));\n+  const artifactsWithFrontmatter = existingArtifacts.filter((artifact) =>\n+    Boolean(extractFrontmatter(readText(path.join(featureDir, artifact)))),\n+  );\n+  const completeArtifacts = Object.values(artifacts).filter((status) => status === \"complete\" || status === \"skipped\");",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
      "original_commit_id": "cb3bb47dd289b3609a40c0935f2f2938cf5e0be4",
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
      "body": "Addressed in e2ddd435611dbeb844429178325696af95e36dce. Artifact completion now counts only canonical lifecycle artifact keys via `completeCanonicalArtifacts`, so extra workflow-state keys cannot push completion above 100%. Added regression coverage in `tests/scripts/quality-metrics.test.ts` and verified with `npm run verify`.",
      "created_at": "2026-04-28T21:46:08Z",
      "updated_at": "2026-04-28T21:46:08Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414277",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414277"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/57#discussion_r3157414277"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/57"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157414277/reactions",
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
      "original_line": 233,
      "side": "RIGHT",
      "in_reply_to_id": 3157392007,
      "author_association": "OWNER",
      "original_position": 233,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
