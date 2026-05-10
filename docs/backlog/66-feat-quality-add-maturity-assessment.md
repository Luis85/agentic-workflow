---
number: 66
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add maturity assessment"
aliases:
  - "feat(quality): add maturity assessment"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/66
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:15:32Z
updated_at: 2026-04-28T22:42:57Z
closed_at: 2026-04-28T22:42:56Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:42:56Z
merge_commit_sha: 7c53bc3713e19c2a0635b4e0805bced31ee0e8fd
base_ref: main
head_ref: feat/quality-kpi-maturity
review_count: 2
review_comments_count: 2
commit_count: 4
changed_files: 14
additions: 365
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(quality): add maturity assessment

Source: https://github.com/Luis85/agentic-workflow/pull/66

## Body

## Summary
- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.
- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.
- Record the v0.4 implementation progress for `T-V04-008`.

## Verification
- `npm ci`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run quality:metrics`
- `npm run verify`

## Traceability
- `REQ-V04-005`, `REQ-V04-006`
- `T-V04-008`

## Known limitations
- This is a local evidence assessment, not certification or people scoring.
- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968291302,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxOU288AAAAF0Dnj5g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968291302",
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
    "created_at": "2026-04-28T22:42:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
      "id": 4346582235,
      "node_id": "PR_kwDOSNUxQM7WgjNQ",
      "number": 66,
      "title": "feat(quality): add maturity assessment",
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
      "created_at": "2026-04-28T22:15:32Z",
      "updated_at": "2026-04-28T22:42:57Z",
      "closed_at": "2026-04-28T22:42:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
        "merged_at": "2026-04-28T22:42:56Z"
      },
      "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968290297,
    "node_id": "CE_lADOSNUxQM8AAAABAxOU288AAAAF0Dnf-Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968290297",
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
    "created_at": "2026-04-28T22:42:56Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
      "id": 4346582235,
      "node_id": "PR_kwDOSNUxQM7WgjNQ",
      "number": 66,
      "title": "feat(quality): add maturity assessment",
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
      "created_at": "2026-04-28T22:15:32Z",
      "updated_at": "2026-04-28T22:42:57Z",
      "closed_at": "2026-04-28T22:42:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
        "merged_at": "2026-04-28T22:42:56Z"
      },
      "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968290222,
    "node_id": "ME_lADOSNUxQM8AAAABAxOU288AAAAF0Dnfrg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968290222",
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
    "commit_id": "7c53bc3713e19c2a0635b4e0805bced31ee0e8fd",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7c53bc3713e19c2a0635b4e0805bced31ee0e8fd",
    "created_at": "2026-04-28T22:42:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
      "id": 4346582235,
      "node_id": "PR_kwDOSNUxQM7WgjNQ",
      "number": 66,
      "title": "feat(quality): add maturity assessment",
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
      "created_at": "2026-04-28T22:15:32Z",
      "updated_at": "2026-04-28T22:42:57Z",
      "closed_at": "2026-04-28T22:42:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
        "merged_at": "2026-04-28T22:42:56Z"
      },
      "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192868741

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 2bb54d5e31520b84c932fb47d97f69a3b753c3ec
- Submitted: 2026-04-28T22:18:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192868741


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `2bb54d5e31`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4192896574

- Author: Luis85
- State: COMMENTED
- Commit: 92d036f8f36ced25442cb27c19e696d11c9d9f1f
- Submitted: 2026-04-28T22:25:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192896574

_No body._

## Review Comments

### Review Comment 3157552997

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 331
- Commit: 92d036f8f36ced25442cb27c19e696d11c9d9f1f
- Created: 2026-04-28T22:18:40Z
- Updated: 2026-04-28T22:18:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157552997

```diff
@@ -209,6 +240,122 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+export type MaturityInput = {
+  workflows: WorkflowMetric[];
+  missingFrontmatter: string[];
+  checklistGaps: number;
+  qualityReviews: number;
+};
+
+const maturityLevels = [
+  {
+    level: 0,
+    name: "Uninstrumented",
+    summary: "No workflow evidence is available yet.",
+    nextStep: "Create at least one workflow-state.md through the relevant track.",
+  },
+  {
+    level: 1,
+    name: "Documented",
+    summary: "Workflow state exists and required metadata is mechanically readable.",
+    nextStep: "Keep workflow state current and run the metrics report regularly.",
+  },
+  {
+    level: 2,
+    name: "Managed",
+    summary: "Active work is stage-aware and current-stage evidence is mostly present.",
+    nextStep: "Close blockers and clarifications, then strengthen traceability.",
+  },
+  {
+    level: 3,
+    name: "Traceable",
+    summary: "Requirements have expected downstream links for the current stages.",
+    nextStep: "Drive completed workflows through testing and review evidence.",
+  },
+  {
+    level: 4,
+    name: "Verified",
+    summary: "Completed workflows include downstream test evidence.",
+    nextStep: "Add QA reviews and corrective-action evidence for continual improvement.",
+  },
+  {
+    level: 5,
+    name: "Improving",
+    summary: "Quality reviews exist and open QA gaps are visible or cleared.",
+    nextStep: "Use trend snapshots or periodic reviews to watch quality drift.",
+  },
+] as const;
+
+/**
+ * Assess repository maturity from observable quality-metrics evidence.
+ *
+ * @param input - Workflow, metadata, and QA evidence.
+ * @returns Evidence-backed maturity assessment.
+ */
+export function assessMaturity(input: MaturityInput): MaturityAssessment {
+  const evidence: string[] = [];
+  const gaps: string[] = [];
+  const doneWorkflows = input.workflows.filter((workflow) => workflow.status === "done");
+  const averageStageScore = average(input.workflows.map((workflow) => workflow.stageScore));
+  const averageTraceability = average(input.workflows.map((workflow) => workflow.requirementCoverage));
+  let level = 0;
+
+  if (input.workflows.length === 0) {
+    gaps.push("No workflow-state.md files were found under specs/ or examples/.");
+    return maturityResult(level, evidence, gaps);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Distinguish unreadable workflow states from missing workflows**

The early `workflows.length === 0` return treats repositories with existing but unreadable `workflow-state.md` files as "Uninstrumented." Because `collectQualityMetrics` drops workflow states that lack frontmatter before calling `assessMaturity`, this path can report "No workflow-state.md files were found" even when files exist but are malformed, leading users to the wrong remediation (create files vs. fix metadata) and underreporting maturity evidence.

Useful? React with 👍 / 👎.

### Review Comment 3157578984

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 331
- Commit: 92d036f8f36ced25442cb27c19e696d11c9d9f1f
- Created: 2026-04-28T22:25:33Z
- Updated: 2026-04-28T22:25:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157578984

```diff
@@ -209,6 +240,122 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+export type MaturityInput = {
+  workflows: WorkflowMetric[];
+  missingFrontmatter: string[];
+  checklistGaps: number;
+  qualityReviews: number;
+};
+
+const maturityLevels = [
+  {
+    level: 0,
+    name: "Uninstrumented",
+    summary: "No workflow evidence is available yet.",
+    nextStep: "Create at least one workflow-state.md through the relevant track.",
+  },
+  {
+    level: 1,
+    name: "Documented",
+    summary: "Workflow state exists and required metadata is mechanically readable.",
+    nextStep: "Keep workflow state current and run the metrics report regularly.",
+  },
+  {
+    level: 2,
+    name: "Managed",
+    summary: "Active work is stage-aware and current-stage evidence is mostly present.",
+    nextStep: "Close blockers and clarifications, then strengthen traceability.",
+  },
+  {
+    level: 3,
+    name: "Traceable",
+    summary: "Requirements have expected downstream links for the current stages.",
+    nextStep: "Drive completed workflows through testing and review evidence.",
+  },
+  {
+    level: 4,
+    name: "Verified",
+    summary: "Completed workflows include downstream test evidence.",
+    nextStep: "Add QA reviews and corrective-action evidence for continual improvement.",
+  },
+  {
+    level: 5,
+    name: "Improving",
+    summary: "Quality reviews exist and open QA gaps are visible or cleared.",
+    nextStep: "Use trend snapshots or periodic reviews to watch quality drift.",
+  },
+] as const;
+
+/**
+ * Assess repository maturity from observable quality-metrics evidence.
+ *
+ * @param input - Workflow, metadata, and QA evidence.
+ * @returns Evidence-backed maturity assessment.
+ */
+export function assessMaturity(input: MaturityInput): MaturityAssessment {
+  const evidence: string[] = [];
+  const gaps: string[] = [];
+  const doneWorkflows = input.workflows.filter((workflow) => workflow.status === "done");
+  const averageStageScore = average(input.workflows.map((workflow) => workflow.stageScore));
+  const averageTraceability = average(input.workflows.map((workflow) => workflow.requirementCoverage));
+  let level = 0;
+
+  if (input.workflows.length === 0) {
+    gaps.push("No workflow-state.md files were found under specs/ or examples/.");
+    return maturityResult(level, evidence, gaps);
```

Addressed in 92d036f. The maturity assessment now receives the scoped workflow-state file list plus unreadable workflow states, so existing but malformed workflow-state.md files are reported as metadata repair work instead of missing workflows. Added a regression test for the unreadable-workflow-state path and refreshed generated script docs. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics, npm run verify.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
    "id": 3598857040,
    "node_id": "PR_kwDOSNUxQM7WgjNQ",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
    "number": 66,
    "state": "closed",
    "locked": false,
    "title": "feat(quality): add maturity assessment",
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
    "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
    "created_at": "2026-04-28T22:15:32Z",
    "updated_at": "2026-04-28T22:42:57Z",
    "closed_at": "2026-04-28T22:42:56Z",
    "merged_at": "2026-04-28T22:42:56Z",
    "merge_commit_sha": "7c53bc3713e19c2a0635b4e0805bced31ee0e8fd",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/92d036f8f36ced25442cb27c19e696d11c9d9f1f",
    "head": {
      "label": "Luis85:feat/quality-kpi-maturity",
      "ref": "feat/quality-kpi-maturity",
      "sha": "92d036f8f36ced25442cb27c19e696d11c9d9f1f",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/66"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/92d036f8f36ced25442cb27c19e696d11c9d9f1f"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 14,
    "additions": 365,
    "deletions": 6
  },
  "comments": [],
  "events": [
    {
      "id": 24968291302,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxOU288AAAAF0Dnj5g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968291302",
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
      "created_at": "2026-04-28T22:42:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "id": 4346582235,
        "node_id": "PR_kwDOSNUxQM7WgjNQ",
        "number": 66,
        "title": "feat(quality): add maturity assessment",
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
        "created_at": "2026-04-28T22:15:32Z",
        "updated_at": "2026-04-28T22:42:57Z",
        "closed_at": "2026-04-28T22:42:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
          "merged_at": "2026-04-28T22:42:56Z"
        },
        "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968290297,
      "node_id": "CE_lADOSNUxQM8AAAABAxOU288AAAAF0Dnf-Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968290297",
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
      "created_at": "2026-04-28T22:42:56Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "id": 4346582235,
        "node_id": "PR_kwDOSNUxQM7WgjNQ",
        "number": 66,
        "title": "feat(quality): add maturity assessment",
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
        "created_at": "2026-04-28T22:15:32Z",
        "updated_at": "2026-04-28T22:42:57Z",
        "closed_at": "2026-04-28T22:42:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
          "merged_at": "2026-04-28T22:42:56Z"
        },
        "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968290222,
      "node_id": "ME_lADOSNUxQM8AAAABAxOU288AAAAF0Dnfrg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968290222",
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
      "commit_id": "7c53bc3713e19c2a0635b4e0805bced31ee0e8fd",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7c53bc3713e19c2a0635b4e0805bced31ee0e8fd",
      "created_at": "2026-04-28T22:42:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
        "id": 4346582235,
        "node_id": "PR_kwDOSNUxQM7WgjNQ",
        "number": 66,
        "title": "feat(quality): add maturity assessment",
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
        "created_at": "2026-04-28T22:15:32Z",
        "updated_at": "2026-04-28T22:42:57Z",
        "closed_at": "2026-04-28T22:42:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/66",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/66.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/66.patch",
          "merged_at": "2026-04-28T22:42:56Z"
        },
        "body": "## Summary\n- Add an evidence-backed maturity assessment to `npm run quality:metrics` with level, evidence, gaps, and next step.\n- Document the maturity model in `docs/quality-metrics.md` and update the quality metrics skill/reporting guidance.\n- Record the v0.4 implementation progress for `T-V04-008`.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics`\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-005`, `REQ-V04-006`\n- `T-V04-008`\n\n## Known limitations\n- This is a local evidence assessment, not certification or people scoring.\n- Trend snapshots and deeper QA corrective-action metrics remain separate follow-up work.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/66/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192868741,
      "node_id": "PRR_kwDOSNUxQM756hmF",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `2bb54d5e31`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192868741",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192868741"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66"
        }
      },
      "submitted_at": "2026-04-28T22:18:40Z",
      "commit_id": "2bb54d5e31520b84c932fb47d97f69a3b753c3ec"
    },
    {
      "id": 4192896574,
      "node_id": "PRR_kwDOSNUxQM756oY-",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192896574",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/66#pullrequestreview-4192896574"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66"
        }
      },
      "submitted_at": "2026-04-28T22:25:33Z",
      "commit_id": "92d036f8f36ced25442cb27c19e696d11c9d9f1f"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157552997",
      "pull_request_review_id": 4192868741,
      "id": 3157552997,
      "node_id": "PRRC_kwDOSNUxQM68NG9l",
      "diff_hunk": "@@ -209,6 +240,122 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+export type MaturityInput = {\n+  workflows: WorkflowMetric[];\n+  missingFrontmatter: string[];\n+  checklistGaps: number;\n+  qualityReviews: number;\n+};\n+\n+const maturityLevels = [\n+  {\n+    level: 0,\n+    name: \"Uninstrumented\",\n+    summary: \"No workflow evidence is available yet.\",\n+    nextStep: \"Create at least one workflow-state.md through the relevant track.\",\n+  },\n+  {\n+    level: 1,\n+    name: \"Documented\",\n+    summary: \"Workflow state exists and required metadata is mechanically readable.\",\n+    nextStep: \"Keep workflow state current and run the metrics report regularly.\",\n+  },\n+  {\n+    level: 2,\n+    name: \"Managed\",\n+    summary: \"Active work is stage-aware and current-stage evidence is mostly present.\",\n+    nextStep: \"Close blockers and clarifications, then strengthen traceability.\",\n+  },\n+  {\n+    level: 3,\n+    name: \"Traceable\",\n+    summary: \"Requirements have expected downstream links for the current stages.\",\n+    nextStep: \"Drive completed workflows through testing and review evidence.\",\n+  },\n+  {\n+    level: 4,\n+    name: \"Verified\",\n+    summary: \"Completed workflows include downstream test evidence.\",\n+    nextStep: \"Add QA reviews and corrective-action evidence for continual improvement.\",\n+  },\n+  {\n+    level: 5,\n+    name: \"Improving\",\n+    summary: \"Quality reviews exist and open QA gaps are visible or cleared.\",\n+    nextStep: \"Use trend snapshots or periodic reviews to watch quality drift.\",\n+  },\n+] as const;\n+\n+/**\n+ * Assess repository maturity from observable quality-metrics evidence.\n+ *\n+ * @param input - Workflow, metadata, and QA evidence.\n+ * @returns Evidence-backed maturity assessment.\n+ */\n+export function assessMaturity(input: MaturityInput): MaturityAssessment {\n+  const evidence: string[] = [];\n+  const gaps: string[] = [];\n+  const doneWorkflows = input.workflows.filter((workflow) => workflow.status === \"done\");\n+  const averageStageScore = average(input.workflows.map((workflow) => workflow.stageScore));\n+  const averageTraceability = average(input.workflows.map((workflow) => workflow.requirementCoverage));\n+  let level = 0;\n+\n+  if (input.workflows.length === 0) {\n+    gaps.push(\"No workflow-state.md files were found under specs/ or examples/.\");\n+    return maturityResult(level, evidence, gaps);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "92d036f8f36ced25442cb27c19e696d11c9d9f1f",
      "original_commit_id": "2bb54d5e31520b84c932fb47d97f69a3b753c3ec",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Distinguish unreadable workflow states from missing workflows**\n\nThe early `workflows.length === 0` return treats repositories with existing but unreadable `workflow-state.md` files as \"Uninstrumented.\" Because `collectQualityMetrics` drops workflow states that lack frontmatter before calling `assessMaturity`, this path can report \"No workflow-state.md files were found\" even when files exist but are malformed, leading users to the wrong remediation (create files vs. fix metadata) and underreporting maturity evidence.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:18:40Z",
      "updated_at": "2026-04-28T22:18:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157552997",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157552997"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157552997"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157552997/reactions",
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
      "start_line": 316,
      "original_start_line": 303,
      "start_side": "RIGHT",
      "line": 331,
      "original_line": 305,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 132,
      "position": 167,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157578984",
      "pull_request_review_id": 4192896574,
      "id": 3157578984,
      "node_id": "PRRC_kwDOSNUxQM68NNTo",
      "diff_hunk": "@@ -209,6 +240,122 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+export type MaturityInput = {\n+  workflows: WorkflowMetric[];\n+  missingFrontmatter: string[];\n+  checklistGaps: number;\n+  qualityReviews: number;\n+};\n+\n+const maturityLevels = [\n+  {\n+    level: 0,\n+    name: \"Uninstrumented\",\n+    summary: \"No workflow evidence is available yet.\",\n+    nextStep: \"Create at least one workflow-state.md through the relevant track.\",\n+  },\n+  {\n+    level: 1,\n+    name: \"Documented\",\n+    summary: \"Workflow state exists and required metadata is mechanically readable.\",\n+    nextStep: \"Keep workflow state current and run the metrics report regularly.\",\n+  },\n+  {\n+    level: 2,\n+    name: \"Managed\",\n+    summary: \"Active work is stage-aware and current-stage evidence is mostly present.\",\n+    nextStep: \"Close blockers and clarifications, then strengthen traceability.\",\n+  },\n+  {\n+    level: 3,\n+    name: \"Traceable\",\n+    summary: \"Requirements have expected downstream links for the current stages.\",\n+    nextStep: \"Drive completed workflows through testing and review evidence.\",\n+  },\n+  {\n+    level: 4,\n+    name: \"Verified\",\n+    summary: \"Completed workflows include downstream test evidence.\",\n+    nextStep: \"Add QA reviews and corrective-action evidence for continual improvement.\",\n+  },\n+  {\n+    level: 5,\n+    name: \"Improving\",\n+    summary: \"Quality reviews exist and open QA gaps are visible or cleared.\",\n+    nextStep: \"Use trend snapshots or periodic reviews to watch quality drift.\",\n+  },\n+] as const;\n+\n+/**\n+ * Assess repository maturity from observable quality-metrics evidence.\n+ *\n+ * @param input - Workflow, metadata, and QA evidence.\n+ * @returns Evidence-backed maturity assessment.\n+ */\n+export function assessMaturity(input: MaturityInput): MaturityAssessment {\n+  const evidence: string[] = [];\n+  const gaps: string[] = [];\n+  const doneWorkflows = input.workflows.filter((workflow) => workflow.status === \"done\");\n+  const averageStageScore = average(input.workflows.map((workflow) => workflow.stageScore));\n+  const averageTraceability = average(input.workflows.map((workflow) => workflow.requirementCoverage));\n+  let level = 0;\n+\n+  if (input.workflows.length === 0) {\n+    gaps.push(\"No workflow-state.md files were found under specs/ or examples/.\");\n+    return maturityResult(level, evidence, gaps);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "92d036f8f36ced25442cb27c19e696d11c9d9f1f",
      "original_commit_id": "2bb54d5e31520b84c932fb47d97f69a3b753c3ec",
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
      "body": "Addressed in 92d036f. The maturity assessment now receives the scoped workflow-state file list plus unreadable workflow states, so existing but malformed workflow-state.md files are reported as metadata repair work instead of missing workflows. Added a regression test for the unreadable-workflow-state path and refreshed generated script docs. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics, npm run verify.",
      "created_at": "2026-04-28T22:25:33Z",
      "updated_at": "2026-04-28T22:25:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157578984",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157578984"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/66#discussion_r3157578984"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/66"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157578984/reactions",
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
      "start_line": 316,
      "original_start_line": 303,
      "start_side": "RIGHT",
      "line": 331,
      "original_line": 305,
      "side": "RIGHT",
      "in_reply_to_id": 3157552997,
      "author_association": "OWNER",
      "original_position": 132,
      "position": 167,
      "subject_type": "line"
    }
  ]
}
```

</details>
