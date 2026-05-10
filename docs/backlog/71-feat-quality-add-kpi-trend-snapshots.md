---
number: 71
kind: pull-request
type: pull-request
type_locked: false
title: "feat(quality): add KPI trend snapshots"
aliases:
  - "feat(quality): add KPI trend snapshots"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/71
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:52:27Z
updated_at: 2026-04-28T23:01:51Z
closed_at: 2026-04-28T23:01:49Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:01:49Z
merge_commit_sha: 64ba38d727c07ffb2c0b2559a51dae71848b54c7
base_ref: main
head_ref: feat/quality-kpi-trends
review_count: 6
review_comments_count: 8
commit_count: 3
changed_files: 21
additions: 649
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(quality): add KPI trend snapshots

Source: https://github.com/Luis85/agentic-workflow/pull/71

## Body

## Summary
- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.
- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.
- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.

## Verification
- `npm ci`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run quality:metrics -- --compare`
- `npm run quality:metrics -- --json --compare`
- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot
- `npm run verify`

## Traceability
- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`
- `T-V04-005`

## Known limitations
- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.
- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968773175,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxX11c8AAAAF0EE-Nw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968773175",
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
    "created_at": "2026-04-28T23:01:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
      "id": 4346738133,
      "node_id": "PR_kwDOSNUxQM7WhETB",
      "number": 71,
      "title": "feat(quality): add KPI trend snapshots",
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
      "created_at": "2026-04-28T22:52:27Z",
      "updated_at": "2026-04-28T23:01:51Z",
      "closed_at": "2026-04-28T23:01:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
        "merged_at": "2026-04-28T23:01:49Z"
      },
      "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968772524,
    "node_id": "CE_lADOSNUxQM8AAAABAxX11c8AAAAF0EE7rA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968772524",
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
    "created_at": "2026-04-28T23:01:49Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
      "id": 4346738133,
      "node_id": "PR_kwDOSNUxQM7WhETB",
      "number": 71,
      "title": "feat(quality): add KPI trend snapshots",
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
      "created_at": "2026-04-28T22:52:27Z",
      "updated_at": "2026-04-28T23:01:51Z",
      "closed_at": "2026-04-28T23:01:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
        "merged_at": "2026-04-28T23:01:49Z"
      },
      "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968772484,
    "node_id": "ME_lADOSNUxQM8AAAABAxX11c8AAAAF0EE7hA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968772484",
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
    "commit_id": "64ba38d727c07ffb2c0b2559a51dae71848b54c7",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/64ba38d727c07ffb2c0b2559a51dae71848b54c7",
    "created_at": "2026-04-28T23:01:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
      "id": 4346738133,
      "node_id": "PR_kwDOSNUxQM7WhETB",
      "number": 71,
      "title": "feat(quality): add KPI trend snapshots",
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
      "created_at": "2026-04-28T22:52:27Z",
      "updated_at": "2026-04-28T23:01:51Z",
      "closed_at": "2026-04-28T23:01:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
        "merged_at": "2026-04-28T23:01:49Z"
      },
      "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193027035

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Submitted: 2026-04-28T22:55:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027035


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `510a5e6c5e`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193027544

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Submitted: 2026-04-28T22:55:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027544


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `510a5e6c5e`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193046225

- Author: Luis85
- State: COMMENTED
- Commit: 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c
- Submitted: 2026-04-28T22:59:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046225

_No body._

### Review 4193046310

- Author: Luis85
- State: COMMENTED
- Commit: 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c
- Submitted: 2026-04-28T22:59:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046310

_No body._

### Review 4193046390

- Author: Luis85
- State: COMMENTED
- Commit: 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c
- Submitted: 2026-04-28T22:59:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046390

_No body._

### Review 4193046448

- Author: Luis85
- State: COMMENTED
- Commit: 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c
- Submitted: 2026-04-28T22:59:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046448

_No body._

## Review Comments

### Review Comment 3157692272

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 378
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:55:25Z
- Updated: 2026-04-28T22:55:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692272

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Filter snapshot candidates to timestamped files**

`latestQualityMetricsSnapshot` treats every `.json` file in `quality/metrics/<scope>/` as a baseline and picks the lexicographically last filename, so adding a non-snapshot JSON file (for example `baseline.json` or a manual export) can silently become the comparison baseline and produce incorrect trend deltas. Restrict candidates to the saved timestamp filename pattern (or select by parsed `generatedAt`) so `--compare` always uses the latest real snapshot.

Useful? React with 👍 / 👎.

### Review Comment 3157692275

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 382
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:55:25Z
- Updated: 2026-04-28T22:55:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692275

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
+  if (!latest) return null;
+  return {
+    path: relativeToRoot(latest),
+    metrics: JSON.parse(readText(latest)) as QualityMetrics,
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle malformed baseline JSON gracefully**

The baseline loader directly calls `JSON.parse(readText(latest))` with no error handling, so one truncated or manually edited snapshot file causes `--compare` to crash instead of reporting that the baseline is unreadable. This makes the metrics workflow brittle in normal repository use where evidence files may be edited or conflict-resolved.

Useful? React with 👍 / 👎.

### Review Comment 3157692627

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 378
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:55:31Z
- Updated: 2026-04-28T22:55:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692627

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Filter snapshot candidates to timestamped files**

`latestQualityMetricsSnapshot` treats every `.json` file in `quality/metrics/<scope>/` as a baseline and picks the lexicographically last filename, so adding a non-snapshot JSON file (for example `baseline.json` or a manual export) can silently become the comparison baseline and produce incorrect trend deltas. Restrict candidates to the saved timestamp filename pattern (or select by parsed `generatedAt`) so `--compare` always uses the latest real snapshot.

Useful? React with 👍 / 👎.

### Review Comment 3157692630

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/quality-metrics.ts
- Line: 382
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:55:31Z
- Updated: 2026-04-28T22:55:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692630

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
+  if (!latest) return null;
+  return {
+    path: relativeToRoot(latest),
+    metrics: JSON.parse(readText(latest)) as QualityMetrics,
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle malformed baseline JSON gracefully**

The baseline loader directly calls `JSON.parse(readText(latest))` with no error handling, so one truncated or manually edited snapshot file causes `--compare` to crash instead of reporting that the baseline is unreadable. This makes the metrics workflow brittle in normal repository use where evidence files may be edited or conflict-resolved.

Useful? React with 👍 / 👎.

### Review Comment 3157708865

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 378
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:59:43Z
- Updated: 2026-04-28T22:59:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708865

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
```

Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.

### Review Comment 3157708973

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 382
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:59:44Z
- Updated: 2026-04-28T22:59:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708973

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
+  if (!latest) return null;
+  return {
+    path: relativeToRoot(latest),
+    metrics: JSON.parse(readText(latest)) as QualityMetrics,
```

Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.

### Review Comment 3157709050

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 378
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:59:46Z
- Updated: 2026-04-28T22:59:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709050

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
```

Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.

### Review Comment 3157709133

- Author: Luis85
- Path: scripts/lib/quality-metrics.ts
- Line: 382
- Commit: 510a5e6c5e746f8cf37872fd851a3bfec1b88687
- Created: 2026-04-28T22:59:47Z
- Updated: 2026-04-28T22:59:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709133

```diff
@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {
   return `${lines.join("\n")}\n`;
 }
 
+/**
+ * Compare the current quality metrics snapshot with an earlier snapshot.
+ *
+ * @param current - Current metrics.
+ * @param previous - Previous metrics for the same scope.
+ * @param baselinePath - Optional path to the previous snapshot.
+ * @returns Trend deltas and human-readable summary.
+ */
+export function compareQualityMetrics(
+  current: QualityMetrics,
+  previous: QualityMetrics,
+  baselinePath?: string,
+): QualityTrend {
+  const deltas: QualityTrendDelta[] = [
+    qualityDelta("Overall workflow score", previous.summary.overallScore, current.summary.overallScore, "percent"),
+    qualityDelta("Maturity level", previous.summary.maturity.level, current.summary.maturity.level, "level"),
+    qualityDelta("Workflow states scanned", previous.summary.workflowCount, current.summary.workflowCount, "count"),
+    qualityDelta("Open blockers", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, "count"),
+    qualityDelta(
+      "Open clarifications",
+      previous.signals.openClarifications.length,
+      current.signals.openClarifications.length,
+      "count",
+    ),
+    qualityDelta(
+      "Markdown missing required frontmatter",
+      previous.signals.missingFrontmatter.length,
+      current.signals.missingFrontmatter.length,
+      "count",
+    ),
+    qualityDelta("QA checklist gaps/nonconformities", previous.summary.checklistGaps, current.summary.checklistGaps, "count"),
+  ];
+
+  return {
+    baselinePath,
+    baselineGeneratedAt: previous.generatedAt,
+    currentGeneratedAt: current.generatedAt,
+    scope: current.scope,
+    deltas,
+    summary: summarizeTrend(deltas),
+  };
+}
+
+/**
+ * Render quality trend deltas as Markdown.
+ *
+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.
+ * @returns Markdown trend section.
+ */
+export function renderQualityTrend(trend: QualityTrend | null): string {
+  if (!trend) {
+    return [
+      "## Quality trend",
+      "",
+      "No saved baseline snapshot was found for this scope.",
+      "",
+      "Run `npm run quality:metrics -- --save` to create the first baseline.",
+      "",
+    ].join("\n");
+  }
+
+  const lines = [
+    "## Quality trend",
+    "",
+    `Baseline: ${trend.baselineGeneratedAt ?? "unknown"}${trend.baselinePath ? ` (${trend.baselinePath})` : ""}`,
+    `Current: ${trend.currentGeneratedAt}`,
+    "",
+    "| Metric | Previous | Current | Delta |",
+    "|---|---:|---:|---:|",
+  ];
+
+  for (const delta of trend.deltas) {
+    lines.push(
+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,
+    );
+  }
+
+  lines.push("", "### Summary", "", ...renderList(trend.summary), "");
+  return lines.join("\n");
+}
+
+/**
+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.
+ *
+ * @param metrics - Metrics to persist.
+ * @returns Repository-relative path to the saved snapshot.
+ */
+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {
+  const absolutePath = qualityMetricsSnapshotPath(metrics);
+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\n`);
+  return relativeToRoot(absolutePath);
+}
+
+/**
+ * Load the latest saved quality metrics snapshot for the current scope.
+ *
+ * @param metrics - Current metrics whose scope selects the snapshot directory.
+ * @returns Previous metrics plus path, or null when no baseline exists.
+ */
+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {
+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));
+  if (!fs.existsSync(directory)) return null;
+  const snapshots = fs
+    .readdirSync(directory, { withFileTypes: true })
+    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
+    .map((entry) => path.join(directory, entry.name))
+    .sort((a, b) => a.localeCompare(b));
+  const latest = snapshots.at(-1);
+  if (!latest) return null;
+  return {
+    path: relativeToRoot(latest),
+    metrics: JSON.parse(readText(latest)) as QualityMetrics,
```

Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
    "id": 3598992577,
    "node_id": "PR_kwDOSNUxQM7WhETB",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
    "number": 71,
    "state": "closed",
    "locked": false,
    "title": "feat(quality): add KPI trend snapshots",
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
    "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
    "created_at": "2026-04-28T22:52:27Z",
    "updated_at": "2026-04-28T23:01:51Z",
    "closed_at": "2026-04-28T23:01:49Z",
    "merged_at": "2026-04-28T23:01:49Z",
    "merge_commit_sha": "64ba38d727c07ffb2c0b2559a51dae71848b54c7",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c",
    "head": {
      "label": "Luis85:feat/quality-kpi-trends",
      "ref": "feat/quality-kpi-trends",
      "sha": "5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/71"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 21,
    "additions": 649,
    "deletions": 7
  },
  "comments": [],
  "events": [
    {
      "id": 24968773175,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxX11c8AAAAF0EE-Nw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968773175",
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
      "created_at": "2026-04-28T23:01:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "id": 4346738133,
        "node_id": "PR_kwDOSNUxQM7WhETB",
        "number": 71,
        "title": "feat(quality): add KPI trend snapshots",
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
        "created_at": "2026-04-28T22:52:27Z",
        "updated_at": "2026-04-28T23:01:51Z",
        "closed_at": "2026-04-28T23:01:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
          "merged_at": "2026-04-28T23:01:49Z"
        },
        "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968772524,
      "node_id": "CE_lADOSNUxQM8AAAABAxX11c8AAAAF0EE7rA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968772524",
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
      "created_at": "2026-04-28T23:01:49Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "id": 4346738133,
        "node_id": "PR_kwDOSNUxQM7WhETB",
        "number": 71,
        "title": "feat(quality): add KPI trend snapshots",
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
        "created_at": "2026-04-28T22:52:27Z",
        "updated_at": "2026-04-28T23:01:51Z",
        "closed_at": "2026-04-28T23:01:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
          "merged_at": "2026-04-28T23:01:49Z"
        },
        "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968772484,
      "node_id": "ME_lADOSNUxQM8AAAABAxX11c8AAAAF0EE7hA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968772484",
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
      "commit_id": "64ba38d727c07ffb2c0b2559a51dae71848b54c7",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/64ba38d727c07ffb2c0b2559a51dae71848b54c7",
      "created_at": "2026-04-28T23:01:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
        "id": 4346738133,
        "node_id": "PR_kwDOSNUxQM7WhETB",
        "number": 71,
        "title": "feat(quality): add KPI trend snapshots",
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
        "created_at": "2026-04-28T22:52:27Z",
        "updated_at": "2026-04-28T23:01:51Z",
        "closed_at": "2026-04-28T23:01:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/71",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/71.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/71.patch",
          "merged_at": "2026-04-28T23:01:49Z"
        },
        "body": "## Summary\n- Add `--save` and `--compare` modes to `npm run quality:metrics` for persisted quality KPI snapshots and trend deltas.\n- Compare score, maturity, workflow count, blockers, clarifications, frontmatter gaps, and QA checklist gaps against the latest saved baseline for the same scope.\n- Document the trend workflow in the quality metrics guide, script docs, quality framework, skill guidance, and sink map.\n\n## Verification\n- `npm ci`\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run quality:metrics -- --compare`\n- `npm run quality:metrics -- --json --compare`\n- `npm run quality:metrics -- --feature quality-metrics-reporting --save` followed by removal of the temporary generated snapshot\n- `npm run verify`\n\n## Traceability\n- `REQ-V04-003`, `REQ-V04-004`, `REQ-V04-009`\n- `T-V04-005`\n\n## Known limitations\n- `--compare` uses the latest saved local snapshot for the same scope; it does not compute trends across arbitrary date ranges yet.\n- Saved snapshots are project evidence under `quality/metrics/`, not certification records or productivity measures.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/71/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193027035,
      "node_id": "PRR_kwDOSNUxQM757IPb",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `510a5e6c5e`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027035",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027035"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:55:25Z",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687"
    },
    {
      "id": 4193027544,
      "node_id": "PRR_kwDOSNUxQM757IXY",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `510a5e6c5e`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027544",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193027544"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:55:31Z",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687"
    },
    {
      "id": 4193046225,
      "node_id": "PRR_kwDOSNUxQM757M7R",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046225",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046225"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:59:43Z",
      "commit_id": "5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c"
    },
    {
      "id": 4193046310,
      "node_id": "PRR_kwDOSNUxQM757M8m",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046310",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046310"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:59:44Z",
      "commit_id": "5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c"
    },
    {
      "id": 4193046390,
      "node_id": "PRR_kwDOSNUxQM757M92",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046390",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046390"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:59:46Z",
      "commit_id": "5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c"
    },
    {
      "id": 4193046448,
      "node_id": "PRR_kwDOSNUxQM757M-w",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046448",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#pullrequestreview-4193046448"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "submitted_at": "2026-04-28T22:59:47Z",
      "commit_id": "5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692272",
      "pull_request_review_id": 4193027035,
      "id": 3157692272,
      "node_id": "PRRC_kwDOSNUxQM68No9w",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Filter snapshot candidates to timestamped files**\n\n`latestQualityMetricsSnapshot` treats every `.json` file in `quality/metrics/<scope>/` as a baseline and picks the lexicographically last filename, so adding a non-snapshot JSON file (for example `baseline.json` or a manual export) can silently become the comparison baseline and produce incorrect trend deltas. Restrict candidates to the saved timestamp filename pattern (or select by parsed `generatedAt`) so `--compare` always uses the latest real snapshot.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:55:25Z",
      "updated_at": "2026-04-28T22:55:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692272",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692272"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692272"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692272/reactions",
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
      "original_start_line": 375,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 378,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 144,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692275",
      "pull_request_review_id": 4193027035,
      "id": 3157692275,
      "node_id": "PRRC_kwDOSNUxQM68No9z",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);\n+  if (!latest) return null;\n+  return {\n+    path: relativeToRoot(latest),\n+    metrics: JSON.parse(readText(latest)) as QualityMetrics,",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle malformed baseline JSON gracefully**\n\nThe baseline loader directly calls `JSON.parse(readText(latest))` with no error handling, so one truncated or manually edited snapshot file causes `--compare` to crash instead of reporting that the baseline is unreadable. This makes the metrics workflow brittle in normal repository use where evidence files may be edited or conflict-resolved.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:55:25Z",
      "updated_at": "2026-04-28T22:55:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692275",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692275"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692275"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692275/reactions",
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
      "original_line": 382,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 148,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692627",
      "pull_request_review_id": 4193027544,
      "id": 3157692627,
      "node_id": "PRRC_kwDOSNUxQM68NpDT",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Filter snapshot candidates to timestamped files**\n\n`latestQualityMetricsSnapshot` treats every `.json` file in `quality/metrics/<scope>/` as a baseline and picks the lexicographically last filename, so adding a non-snapshot JSON file (for example `baseline.json` or a manual export) can silently become the comparison baseline and produce incorrect trend deltas. Restrict candidates to the saved timestamp filename pattern (or select by parsed `generatedAt`) so `--compare` always uses the latest real snapshot.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:55:31Z",
      "updated_at": "2026-04-28T22:55:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692627",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692627"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692627"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692627/reactions",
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
      "original_start_line": 375,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 378,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 144,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692630",
      "pull_request_review_id": 4193027544,
      "id": 3157692630,
      "node_id": "PRRC_kwDOSNUxQM68NpDW",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);\n+  if (!latest) return null;\n+  return {\n+    path: relativeToRoot(latest),\n+    metrics: JSON.parse(readText(latest)) as QualityMetrics,",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Handle malformed baseline JSON gracefully**\n\nThe baseline loader directly calls `JSON.parse(readText(latest))` with no error handling, so one truncated or manually edited snapshot file causes `--compare` to crash instead of reporting that the baseline is unreadable. This makes the metrics workflow brittle in normal repository use where evidence files may be edited or conflict-resolved.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T22:55:31Z",
      "updated_at": "2026-04-28T22:55:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692630",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692630"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157692630"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157692630/reactions",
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
      "original_line": 382,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 148,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708865",
      "pull_request_review_id": 4193046225,
      "id": 3157708865,
      "node_id": "PRRC_kwDOSNUxQM68NtBB",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.",
      "created_at": "2026-04-28T22:59:43Z",
      "updated_at": "2026-04-28T22:59:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708865",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708865"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708865"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708865/reactions",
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
      "original_start_line": 375,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 378,
      "side": "RIGHT",
      "in_reply_to_id": 3157692272,
      "author_association": "OWNER",
      "original_position": 144,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708973",
      "pull_request_review_id": 4193046310,
      "id": 3157708973,
      "node_id": "PRRC_kwDOSNUxQM68NtCt",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);\n+  if (!latest) return null;\n+  return {\n+    path: relativeToRoot(latest),\n+    metrics: JSON.parse(readText(latest)) as QualityMetrics,",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.",
      "created_at": "2026-04-28T22:59:44Z",
      "updated_at": "2026-04-28T22:59:45Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708973",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708973"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157708973"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157708973/reactions",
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
      "original_line": 382,
      "side": "RIGHT",
      "in_reply_to_id": 3157692275,
      "author_association": "OWNER",
      "original_position": 148,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709050",
      "pull_request_review_id": 4193046390,
      "id": 3157709050,
      "node_id": "PRRC_kwDOSNUxQM68NtD6",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.",
      "created_at": "2026-04-28T22:59:46Z",
      "updated_at": "2026-04-28T22:59:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709050",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709050"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709050"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709050/reactions",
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
      "original_start_line": 375,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 378,
      "side": "RIGHT",
      "in_reply_to_id": 3157692627,
      "author_association": "OWNER",
      "original_position": 144,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709133",
      "pull_request_review_id": 4193046448,
      "id": 3157709133,
      "node_id": "PRRC_kwDOSNUxQM68NtFN",
      "diff_hunk": "@@ -249,6 +267,134 @@ export function renderQualityMetrics(metrics: QualityMetrics): string {\n   return `${lines.join(\"\\n\")}\\n`;\n }\n \n+/**\n+ * Compare the current quality metrics snapshot with an earlier snapshot.\n+ *\n+ * @param current - Current metrics.\n+ * @param previous - Previous metrics for the same scope.\n+ * @param baselinePath - Optional path to the previous snapshot.\n+ * @returns Trend deltas and human-readable summary.\n+ */\n+export function compareQualityMetrics(\n+  current: QualityMetrics,\n+  previous: QualityMetrics,\n+  baselinePath?: string,\n+): QualityTrend {\n+  const deltas: QualityTrendDelta[] = [\n+    qualityDelta(\"Overall workflow score\", previous.summary.overallScore, current.summary.overallScore, \"percent\"),\n+    qualityDelta(\"Maturity level\", previous.summary.maturity.level, current.summary.maturity.level, \"level\"),\n+    qualityDelta(\"Workflow states scanned\", previous.summary.workflowCount, current.summary.workflowCount, \"count\"),\n+    qualityDelta(\"Open blockers\", previous.signals.activeBlockers.length, current.signals.activeBlockers.length, \"count\"),\n+    qualityDelta(\n+      \"Open clarifications\",\n+      previous.signals.openClarifications.length,\n+      current.signals.openClarifications.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\n+      \"Markdown missing required frontmatter\",\n+      previous.signals.missingFrontmatter.length,\n+      current.signals.missingFrontmatter.length,\n+      \"count\",\n+    ),\n+    qualityDelta(\"QA checklist gaps/nonconformities\", previous.summary.checklistGaps, current.summary.checklistGaps, \"count\"),\n+  ];\n+\n+  return {\n+    baselinePath,\n+    baselineGeneratedAt: previous.generatedAt,\n+    currentGeneratedAt: current.generatedAt,\n+    scope: current.scope,\n+    deltas,\n+    summary: summarizeTrend(deltas),\n+  };\n+}\n+\n+/**\n+ * Render quality trend deltas as Markdown.\n+ *\n+ * @param trend - Trend comparison returned by {@link compareQualityMetrics}.\n+ * @returns Markdown trend section.\n+ */\n+export function renderQualityTrend(trend: QualityTrend | null): string {\n+  if (!trend) {\n+    return [\n+      \"## Quality trend\",\n+      \"\",\n+      \"No saved baseline snapshot was found for this scope.\",\n+      \"\",\n+      \"Run `npm run quality:metrics -- --save` to create the first baseline.\",\n+      \"\",\n+    ].join(\"\\n\");\n+  }\n+\n+  const lines = [\n+    \"## Quality trend\",\n+    \"\",\n+    `Baseline: ${trend.baselineGeneratedAt ?? \"unknown\"}${trend.baselinePath ? ` (${trend.baselinePath})` : \"\"}`,\n+    `Current: ${trend.currentGeneratedAt}`,\n+    \"\",\n+    \"| Metric | Previous | Current | Delta |\",\n+    \"|---|---:|---:|---:|\",\n+  ];\n+\n+  for (const delta of trend.deltas) {\n+    lines.push(\n+      `| ${delta.metric} | ${formatTrendValue(delta.previous, delta.unit)} | ${formatTrendValue(delta.current, delta.unit)} | ${formatTrendDelta(delta)} |`,\n+    );\n+  }\n+\n+  lines.push(\"\", \"### Summary\", \"\", ...renderList(trend.summary), \"\");\n+  return lines.join(\"\\n\");\n+}\n+\n+/**\n+ * Save a quality metrics snapshot under `quality/metrics/<scope>/`.\n+ *\n+ * @param metrics - Metrics to persist.\n+ * @returns Repository-relative path to the saved snapshot.\n+ */\n+export function saveQualityMetricsSnapshot(metrics: QualityMetrics): string {\n+  const absolutePath = qualityMetricsSnapshotPath(metrics);\n+  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });\n+  writeText(absolutePath, `${JSON.stringify(metrics, null, 2)}\\n`);\n+  return relativeToRoot(absolutePath);\n+}\n+\n+/**\n+ * Load the latest saved quality metrics snapshot for the current scope.\n+ *\n+ * @param metrics - Current metrics whose scope selects the snapshot directory.\n+ * @returns Previous metrics plus path, or null when no baseline exists.\n+ */\n+export function latestQualityMetricsSnapshot(metrics: QualityMetrics): { path: string; metrics: QualityMetrics } | null {\n+  const directory = path.dirname(qualityMetricsSnapshotPath(metrics));\n+  if (!fs.existsSync(directory)) return null;\n+  const snapshots = fs\n+    .readdirSync(directory, { withFileTypes: true })\n+    .filter((entry) => entry.isFile() && entry.name.endsWith(\".json\"))\n+    .map((entry) => path.join(directory, entry.name))\n+    .sort((a, b) => a.localeCompare(b));\n+  const latest = snapshots.at(-1);\n+  if (!latest) return null;\n+  return {\n+    path: relativeToRoot(latest),\n+    metrics: JSON.parse(readText(latest)) as QualityMetrics,",
      "path": "scripts/lib/quality-metrics.ts",
      "commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
      "original_commit_id": "510a5e6c5e746f8cf37872fd851a3bfec1b88687",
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
      "body": "Addressed in 5b2d3b99f8a6d346a9564aef1faf45ecf8230e1c. Snapshot loading now filters candidates to saved timestamp filenames, returns a structured unreadable-baseline error instead of throwing on malformed JSON, and the CLI renders/returns that error for compare mode. Added regression tests for both non-snapshot JSON filtering and malformed latest snapshots. Verification: npm run typecheck:scripts, npm run test:scripts, npm run quality:metrics -- --json --compare, npm run fix:script-docs, npm run verify.",
      "created_at": "2026-04-28T22:59:47Z",
      "updated_at": "2026-04-28T22:59:47Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709133",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709133"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/71#discussion_r3157709133"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/71"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157709133/reactions",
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
      "original_line": 382,
      "side": "RIGHT",
      "in_reply_to_id": 3157692630,
      "author_association": "OWNER",
      "original_position": 148,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
