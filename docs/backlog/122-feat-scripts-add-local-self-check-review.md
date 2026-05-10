---
number: 122
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): add local self-check review"
aliases:
  - "feat(scripts): add local self-check review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/122
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T11:24:33Z
updated_at: 2026-05-01T11:32:23Z
closed_at: 2026-05-01T11:32:21Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:32:21Z
merge_commit_sha: 2900fd0141f845747f467c0644bd9e9a6b5d5d91
base_ref: main
head_ref: feat/self-check
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 19
additions: 715
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): add local self-check review

Source: https://github.com/Luis85/agentic-workflow/pull/122

## Body

## Summary

- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.
- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.
- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.

## Verification

- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:automation-registry`
- `npm run check:agents`
- `npm run self-check -- --json`
- `npm run self-check -- --feature quality-metrics-reporting --json`
- `npm run verify:changed`
- `npm run verify`

## Notes

`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: "warn"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.

This is the next automation-hardening chunk focused on the requested long-term self-check workflow.

## Comments

### Comment 4359083544

- Author: Luis85
- Created: 2026-05-01T11:31:12Z
- Updated: 2026-05-01T11:31:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/122#issuecomment-4359083544

Addressed the review feedback in `9516e01`.

- `self-check` now filters the healthy maturity placeholder (`No maturity gaps detected for this level.`) before calculating recommendations.
- Added a regression test proving the placeholder is not treated as actionable while real maturity gaps still pass through.
- Regenerated script API docs for the new helper.

Verification:

- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:script-docs`
- `npm run verify`

## Issue Events

```json
[
  {
    "id": 25068713189,
    "node_id": "HRDE_lADOSNUxQM8AAAABBB9pt88AAAAF1jY05Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068713189",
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
    "created_at": "2026-05-01T11:32:23Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
      "id": 4364134839,
      "node_id": "PR_kwDOSNUxQM7XZ7PY",
      "number": 122,
      "title": "feat(scripts): add local self-check review",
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
      "comments": 1,
      "created_at": "2026-05-01T11:24:33Z",
      "updated_at": "2026-05-01T11:32:23Z",
      "closed_at": "2026-05-01T11:32:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
        "merged_at": "2026-05-01T11:32:21Z"
      },
      "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068712641,
    "node_id": "CE_lADOSNUxQM8AAAABBB9pt88AAAAF1jYywQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068712641",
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
    "created_at": "2026-05-01T11:32:21Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
      "id": 4364134839,
      "node_id": "PR_kwDOSNUxQM7XZ7PY",
      "number": 122,
      "title": "feat(scripts): add local self-check review",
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
      "comments": 1,
      "created_at": "2026-05-01T11:24:33Z",
      "updated_at": "2026-05-01T11:32:23Z",
      "closed_at": "2026-05-01T11:32:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
        "merged_at": "2026-05-01T11:32:21Z"
      },
      "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068712613,
    "node_id": "ME_lADOSNUxQM8AAAABBB9pt88AAAAF1jYypQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068712613",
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
    "commit_id": "2900fd0141f845747f467c0644bd9e9a6b5d5d91",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2900fd0141f845747f467c0644bd9e9a6b5d5d91",
    "created_at": "2026-05-01T11:32:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
      "id": 4364134839,
      "node_id": "PR_kwDOSNUxQM7XZ7PY",
      "number": 122,
      "title": "feat(scripts): add local self-check review",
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
      "comments": 1,
      "created_at": "2026-05-01T11:24:33Z",
      "updated_at": "2026-05-01T11:32:23Z",
      "closed_at": "2026-05-01T11:32:21Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
        "merged_at": "2026-05-01T11:32:21Z"
      },
      "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210964695

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4c1e8528d6b8099d2ac2e7c19eea279080eb4fec
- Submitted: 2026-05-01T11:26:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/122#pullrequestreview-4210964695


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4c1e8528d6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Review Comments

### Review Comment 3173004907

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/self-check.ts
- Line: 184
- Commit: 4c1e8528d6b8099d2ac2e7c19eea279080eb4fec
- Created: 2026-05-01T11:26:40Z
- Updated: 2026-05-01T11:26:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/122#discussion_r3173004907

```diff
@@ -0,0 +1,252 @@
+import { spawnSync } from "node:child_process";
+import path from "node:path";
+import type { CheckResult, Diagnostic } from "./diagnostics.js";
+import { formatDiagnostic } from "./diagnostics.js";
+import { collectQualityMetrics, renderQualityMetrics, type QualityMetrics } from "./quality-metrics.js";
+import { relativeToRoot, repoRoot, walkFiles } from "./repo.js";
+
+export type SelfCheckToolResult = {
+  name: string;
+  command: string;
+  status: "pass" | "fail";
+  results?: CheckResult[];
+  diagnostics: Diagnostic[];
+};
+
+export type SelfCheckLearningSignals = {
+  retrospectiveCount: number;
+  latestRetrospectives: string[];
+  qualityReviewCount: number;
+  adrCount: number;
+};
+
+export type SelfCheckReport = {
+  generatedAt: string;
+  status: "pass" | "warn" | "fail";
+  summary: string;
+  tools: SelfCheckToolResult[];
+  metrics: QualityMetrics;
+  learning: SelfCheckLearningSignals;
+  recommendations: string[];
+};
+
+export type SelfCheckOptions = {
+  feature?: string;
+  runner?: (command: string, args: string[]) => { status: number | null; stdout: string; stderr: string };
+};
+
+type VerifyJsonOutput = {
+  check: string;
+  status: "pass" | "fail";
+  results: CheckResult[];
+};
+
+/**
+ * Run a repository self-check that combines deterministic automation output
+ * with workflow quality and learning signals.
+ *
+ * @param options - Optional feature scope and command runner injection.
+ * @returns Structured self-check report for local tools, agents, or CI adapters.
+ */
+export function collectSelfCheckReport(options: SelfCheckOptions = {}): SelfCheckReport {
+  const metrics = collectQualityMetrics({ feature: options.feature });
+  const verify = runVerifyJson(options.runner || defaultRunner);
+  const learning = collectLearningSignals();
+  const recommendations = selfCheckRecommendations(verify, metrics, learning);
+  const status = verify.status === "fail" ? "fail" : recommendations.length > 0 ? "warn" : "pass";
+
+  return {
+    generatedAt: new Date().toISOString(),
+    status,
+    summary: selfCheckSummary(status, verify, metrics, learning),
+    tools: [verify],
+    metrics,
+    learning,
+    recommendations,
+  };
+}
+
+/**
+ * Render a self-check report as Markdown for humans.
+ *
+ * @param report - Report returned by {@link collectSelfCheckReport}.
+ * @returns Markdown quality review.
+ */
+export function renderSelfCheckReport(report: SelfCheckReport): string {
+  const lines = [
+    `# Self-check - ${report.metrics.scope}`,
+    "",
+    `Generated: ${report.generatedAt}`,
+    `Status: ${report.status}`,
+    "",
+    "## Summary",
+    "",
+    report.summary,
+    "",
+    "## Tool results",
+    "",
+    "| Tool | Status | Rerun |",
+    "|---|---|---|",
+    ...report.tools.map((tool) => `| ${tool.name} | ${tool.status} | \`${tool.command}\` |`),
+    "",
+  ];
+
+  for (const tool of report.tools.filter((tool) => tool.diagnostics.length > 0)) {
+    lines.push(`### ${tool.name} diagnostics`, "");
+    for (const diagnostic of tool.diagnostics.slice(0, 10)) lines.push(`- ${formatDiagnostic(diagnostic)}`);
+    if (tool.diagnostics.length > 10) lines.push(`- ...and ${tool.diagnostics.length - 10} more.`);
+    lines.push("");
+  }
+
+  lines.push(
+    "## Learning signals",
+    "",
+    `- Retrospectives: ${report.learning.retrospectiveCount}`,
+    `- Quality reviews: ${report.learning.qualityReviewCount}`,
+    `- ADRs: ${report.learning.adrCount}`,
+    `- Latest retrospectives: ${report.learning.latestRetrospectives.join(", ") || "None."}`,
+    "",
+    "## Recommendations",
+    "",
+    ...renderList(report.recommendations),
+    "",
+    renderQualityMetrics(report.metrics).trimEnd(),
+    "",
+  );
+
+  return `${lines.join("\n")}\n`;
+}
+
+function runVerifyJson(
+  runner: NonNullable<SelfCheckOptions["runner"]>,
+): SelfCheckToolResult {
+  const command = "npm run verify:json";
+  const result = runner("npm", ["run", "verify:json"]);
+  const parsed = parseVerifyJson(result.stdout);
+
+  if (parsed) {
+    const diagnostics = parsed.results.flatMap((check) => check.errors.map((error) => ({ ...error, rerun: error.rerun || check.rerun })));
+    return {
+      name: parsed.check,
+      command,
+      status: parsed.status,
+      results: parsed.results,
+      diagnostics,
+    };
+  }
+
+  const output = [result.stderr, result.stdout].filter(Boolean).join("\n").trim();
+  return {
+    name: "verify",
+    command,
+    status: "fail",
+    diagnostics: [
+      {
+        code: "SELF_VERIFY_JSON",
+        message: output.split(/\r?\n/).find((line) => line.trim()) || "verify:json did not emit parseable JSON",
+        rerun: command,
+      },
+    ],
+  };
+}
+
+function collectLearningSignals(): SelfCheckLearningSignals {
+  const retrospectives = walkFiles("specs", (file) => path.basename(file) === "retrospective.md")
+    .map(relativeToRoot)
+    .sort();
+  const qualityReviews = walkFiles("quality", (file) => path.basename(file) === "quality-state.md");
+  const adrs = walkFiles("docs/adr", (file) => /^0\d{3}-.+\.md$/.test(path.basename(file)));
+
+  return {
+    retrospectiveCount: retrospectives.length,
+    latestRetrospectives: retrospectives.slice(-5),
+    qualityReviewCount: qualityReviews.length,
+    adrCount: adrs.length,
+  };
+}
+
+function selfCheckRecommendations(
+  verify: SelfCheckToolResult,
+  metrics: QualityMetrics,
+  learning: SelfCheckLearningSignals,
+): string[] {
+  const recommendations: string[] = [];
+
+  if (verify.status === "fail") {
+    recommendations.push(`Fix the failing deterministic gate first: \`${verify.command}\`.`);
+  }
+  if (metrics.summary.workflowCount === 0) {
+    recommendations.push("Create or import workflow-state evidence before using the template for delivery governance.");
+  }
+  if (metrics.summary.overallScore < 80 && metrics.summary.workflowCount > 0) {
+    recommendations.push(`Improve workflow evidence; current overall workflow score is ${metrics.summary.overallScore.toFixed(1)}%.`);
+  }
+  for (const gap of metrics.summary.maturity.gaps.slice(0, 3)) recommendations.push(gap);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Skip placeholder maturity message in recommendations**

`selfCheckRecommendations` unconditionally appends the first three `metrics.summary.maturity.gaps`, but `assessMaturity` returns a placeholder (`"No maturity gaps detected for this level."`) when there are no real gaps. In that healthy case, `recommendations` is still non-empty, so `collectSelfCheckReport` computes `status: "warn"` instead of `"pass"`. This makes a clean self-check impossible and can mislead tooling/users that rely on `pass` to mean no follow-up actions are needed.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
    "id": 3613897688,
    "node_id": "PR_kwDOSNUxQM7XZ7PY",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
    "number": 122,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): add local self-check review",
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
    "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
    "created_at": "2026-05-01T11:24:33Z",
    "updated_at": "2026-05-01T11:32:23Z",
    "closed_at": "2026-05-01T11:32:21Z",
    "merged_at": "2026-05-01T11:32:21Z",
    "merge_commit_sha": "2900fd0141f845747f467c0644bd9e9a6b5d5d91",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9516e015c919e5b766900c5fb543da787ee90544",
    "head": {
      "label": "Luis85:feat/self-check",
      "ref": "feat/self-check",
      "sha": "9516e015c919e5b766900c5fb543da787ee90544",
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
      "sha": "3e66f39f011988a9dc71366060a6c2851c834561",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/122"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9516e015c919e5b766900c5fb543da787ee90544"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 19,
    "additions": 715,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359083544",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122#issuecomment-4359083544",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
      "id": 4359083544,
      "node_id": "IC_kwDOSNUxQM8AAAABA9JWGA",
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
      "created_at": "2026-05-01T11:31:12Z",
      "updated_at": "2026-05-01T11:31:12Z",
      "body": "Addressed the review feedback in `9516e01`.\n\n- `self-check` now filters the healthy maturity placeholder (`No maturity gaps detected for this level.`) before calculating recommendations.\n- Added a regression test proving the placeholder is not treated as actionable while real maturity gaps still pass through.\n- Regenerated script API docs for the new helper.\n\nVerification:\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:script-docs`\n- `npm run verify`",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359083544/reactions",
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
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25068713189,
      "node_id": "HRDE_lADOSNUxQM8AAAABBB9pt88AAAAF1jY05Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068713189",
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
      "created_at": "2026-05-01T11:32:23Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "id": 4364134839,
        "node_id": "PR_kwDOSNUxQM7XZ7PY",
        "number": 122,
        "title": "feat(scripts): add local self-check review",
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
        "comments": 1,
        "created_at": "2026-05-01T11:24:33Z",
        "updated_at": "2026-05-01T11:32:23Z",
        "closed_at": "2026-05-01T11:32:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
          "merged_at": "2026-05-01T11:32:21Z"
        },
        "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068712641,
      "node_id": "CE_lADOSNUxQM8AAAABBB9pt88AAAAF1jYywQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068712641",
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
      "created_at": "2026-05-01T11:32:21Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "id": 4364134839,
        "node_id": "PR_kwDOSNUxQM7XZ7PY",
        "number": 122,
        "title": "feat(scripts): add local self-check review",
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
        "comments": 1,
        "created_at": "2026-05-01T11:24:33Z",
        "updated_at": "2026-05-01T11:32:23Z",
        "closed_at": "2026-05-01T11:32:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
          "merged_at": "2026-05-01T11:32:21Z"
        },
        "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068712613,
      "node_id": "ME_lADOSNUxQM8AAAABBB9pt88AAAAF1jYypQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068712613",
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
      "commit_id": "2900fd0141f845747f467c0644bd9e9a6b5d5d91",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2900fd0141f845747f467c0644bd9e9a6b5d5d91",
      "created_at": "2026-05-01T11:32:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
        "id": 4364134839,
        "node_id": "PR_kwDOSNUxQM7XZ7PY",
        "number": 122,
        "title": "feat(scripts): add local self-check review",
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
        "comments": 1,
        "created_at": "2026-05-01T11:24:33Z",
        "updated_at": "2026-05-01T11:32:23Z",
        "closed_at": "2026-05-01T11:32:21Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/122",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/122.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/122.patch",
          "merged_at": "2026-05-01T11:32:21Z"
        },
        "body": "## Summary\n\n- Adds `npm run self-check` as a read-only local quality review command with `--json` and optional `--feature <slug>` support.\n- Aggregates the existing `verify:json` gate, workflow quality metrics, and learning evidence from retrospectives, quality reviews, and ADRs.\n- Registers and documents the command for humans and agents, including generated script API docs and verify skill guidance.\n\n## Verification\n\n- `npm run typecheck:scripts`\n- `npm run test:scripts`\n- `npm run check:automation-registry`\n- `npm run check:agents`\n- `npm run self-check -- --json`\n- `npm run self-check -- --feature quality-metrics-reporting --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Notes\n\n`self-check` exits non-zero only when the deterministic gate fails. When automation passes but quality recommendations remain, it returns `status: \"warn\"` in JSON and exits zero so local tools can consume the review without treating advisory findings as a broken gate.\n\nThis is the next automation-hardening chunk focused on the requested long-term self-check workflow.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/122/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210964695,
      "node_id": "PRR_kwDOSNUxQM76_jjX",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4c1e8528d6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122#pullrequestreview-4210964695",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/122#pullrequestreview-4210964695"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122"
        }
      },
      "submitted_at": "2026-05-01T11:26:40Z",
      "commit_id": "4c1e8528d6b8099d2ac2e7c19eea279080eb4fec"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173004907",
      "pull_request_review_id": 4210964695,
      "id": 3173004907,
      "node_id": "PRRC_kwDOSNUxQM69IDZr",
      "diff_hunk": "@@ -0,0 +1,252 @@\n+import { spawnSync } from \"node:child_process\";\n+import path from \"node:path\";\n+import type { CheckResult, Diagnostic } from \"./diagnostics.js\";\n+import { formatDiagnostic } from \"./diagnostics.js\";\n+import { collectQualityMetrics, renderQualityMetrics, type QualityMetrics } from \"./quality-metrics.js\";\n+import { relativeToRoot, repoRoot, walkFiles } from \"./repo.js\";\n+\n+export type SelfCheckToolResult = {\n+  name: string;\n+  command: string;\n+  status: \"pass\" | \"fail\";\n+  results?: CheckResult[];\n+  diagnostics: Diagnostic[];\n+};\n+\n+export type SelfCheckLearningSignals = {\n+  retrospectiveCount: number;\n+  latestRetrospectives: string[];\n+  qualityReviewCount: number;\n+  adrCount: number;\n+};\n+\n+export type SelfCheckReport = {\n+  generatedAt: string;\n+  status: \"pass\" | \"warn\" | \"fail\";\n+  summary: string;\n+  tools: SelfCheckToolResult[];\n+  metrics: QualityMetrics;\n+  learning: SelfCheckLearningSignals;\n+  recommendations: string[];\n+};\n+\n+export type SelfCheckOptions = {\n+  feature?: string;\n+  runner?: (command: string, args: string[]) => { status: number | null; stdout: string; stderr: string };\n+};\n+\n+type VerifyJsonOutput = {\n+  check: string;\n+  status: \"pass\" | \"fail\";\n+  results: CheckResult[];\n+};\n+\n+/**\n+ * Run a repository self-check that combines deterministic automation output\n+ * with workflow quality and learning signals.\n+ *\n+ * @param options - Optional feature scope and command runner injection.\n+ * @returns Structured self-check report for local tools, agents, or CI adapters.\n+ */\n+export function collectSelfCheckReport(options: SelfCheckOptions = {}): SelfCheckReport {\n+  const metrics = collectQualityMetrics({ feature: options.feature });\n+  const verify = runVerifyJson(options.runner || defaultRunner);\n+  const learning = collectLearningSignals();\n+  const recommendations = selfCheckRecommendations(verify, metrics, learning);\n+  const status = verify.status === \"fail\" ? \"fail\" : recommendations.length > 0 ? \"warn\" : \"pass\";\n+\n+  return {\n+    generatedAt: new Date().toISOString(),\n+    status,\n+    summary: selfCheckSummary(status, verify, metrics, learning),\n+    tools: [verify],\n+    metrics,\n+    learning,\n+    recommendations,\n+  };\n+}\n+\n+/**\n+ * Render a self-check report as Markdown for humans.\n+ *\n+ * @param report - Report returned by {@link collectSelfCheckReport}.\n+ * @returns Markdown quality review.\n+ */\n+export function renderSelfCheckReport(report: SelfCheckReport): string {\n+  const lines = [\n+    `# Self-check - ${report.metrics.scope}`,\n+    \"\",\n+    `Generated: ${report.generatedAt}`,\n+    `Status: ${report.status}`,\n+    \"\",\n+    \"## Summary\",\n+    \"\",\n+    report.summary,\n+    \"\",\n+    \"## Tool results\",\n+    \"\",\n+    \"| Tool | Status | Rerun |\",\n+    \"|---|---|---|\",\n+    ...report.tools.map((tool) => `| ${tool.name} | ${tool.status} | \\`${tool.command}\\` |`),\n+    \"\",\n+  ];\n+\n+  for (const tool of report.tools.filter((tool) => tool.diagnostics.length > 0)) {\n+    lines.push(`### ${tool.name} diagnostics`, \"\");\n+    for (const diagnostic of tool.diagnostics.slice(0, 10)) lines.push(`- ${formatDiagnostic(diagnostic)}`);\n+    if (tool.diagnostics.length > 10) lines.push(`- ...and ${tool.diagnostics.length - 10} more.`);\n+    lines.push(\"\");\n+  }\n+\n+  lines.push(\n+    \"## Learning signals\",\n+    \"\",\n+    `- Retrospectives: ${report.learning.retrospectiveCount}`,\n+    `- Quality reviews: ${report.learning.qualityReviewCount}`,\n+    `- ADRs: ${report.learning.adrCount}`,\n+    `- Latest retrospectives: ${report.learning.latestRetrospectives.join(\", \") || \"None.\"}`,\n+    \"\",\n+    \"## Recommendations\",\n+    \"\",\n+    ...renderList(report.recommendations),\n+    \"\",\n+    renderQualityMetrics(report.metrics).trimEnd(),\n+    \"\",\n+  );\n+\n+  return `${lines.join(\"\\n\")}\\n`;\n+}\n+\n+function runVerifyJson(\n+  runner: NonNullable<SelfCheckOptions[\"runner\"]>,\n+): SelfCheckToolResult {\n+  const command = \"npm run verify:json\";\n+  const result = runner(\"npm\", [\"run\", \"verify:json\"]);\n+  const parsed = parseVerifyJson(result.stdout);\n+\n+  if (parsed) {\n+    const diagnostics = parsed.results.flatMap((check) => check.errors.map((error) => ({ ...error, rerun: error.rerun || check.rerun })));\n+    return {\n+      name: parsed.check,\n+      command,\n+      status: parsed.status,\n+      results: parsed.results,\n+      diagnostics,\n+    };\n+  }\n+\n+  const output = [result.stderr, result.stdout].filter(Boolean).join(\"\\n\").trim();\n+  return {\n+    name: \"verify\",\n+    command,\n+    status: \"fail\",\n+    diagnostics: [\n+      {\n+        code: \"SELF_VERIFY_JSON\",\n+        message: output.split(/\\r?\\n/).find((line) => line.trim()) || \"verify:json did not emit parseable JSON\",\n+        rerun: command,\n+      },\n+    ],\n+  };\n+}\n+\n+function collectLearningSignals(): SelfCheckLearningSignals {\n+  const retrospectives = walkFiles(\"specs\", (file) => path.basename(file) === \"retrospective.md\")\n+    .map(relativeToRoot)\n+    .sort();\n+  const qualityReviews = walkFiles(\"quality\", (file) => path.basename(file) === \"quality-state.md\");\n+  const adrs = walkFiles(\"docs/adr\", (file) => /^0\\d{3}-.+\\.md$/.test(path.basename(file)));\n+\n+  return {\n+    retrospectiveCount: retrospectives.length,\n+    latestRetrospectives: retrospectives.slice(-5),\n+    qualityReviewCount: qualityReviews.length,\n+    adrCount: adrs.length,\n+  };\n+}\n+\n+function selfCheckRecommendations(\n+  verify: SelfCheckToolResult,\n+  metrics: QualityMetrics,\n+  learning: SelfCheckLearningSignals,\n+): string[] {\n+  const recommendations: string[] = [];\n+\n+  if (verify.status === \"fail\") {\n+    recommendations.push(`Fix the failing deterministic gate first: \\`${verify.command}\\`.`);\n+  }\n+  if (metrics.summary.workflowCount === 0) {\n+    recommendations.push(\"Create or import workflow-state evidence before using the template for delivery governance.\");\n+  }\n+  if (metrics.summary.overallScore < 80 && metrics.summary.workflowCount > 0) {\n+    recommendations.push(`Improve workflow evidence; current overall workflow score is ${metrics.summary.overallScore.toFixed(1)}%.`);\n+  }\n+  for (const gap of metrics.summary.maturity.gaps.slice(0, 3)) recommendations.push(gap);",
      "path": "scripts/lib/self-check.ts",
      "commit_id": "4c1e8528d6b8099d2ac2e7c19eea279080eb4fec",
      "original_commit_id": "4c1e8528d6b8099d2ac2e7c19eea279080eb4fec",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Skip placeholder maturity message in recommendations**\n\n`selfCheckRecommendations` unconditionally appends the first three `metrics.summary.maturity.gaps`, but `assessMaturity` returns a placeholder (`\"No maturity gaps detected for this level.\"`) when there are no real gaps. In that healthy case, `recommendations` is still non-empty, so `collectSelfCheckReport` computes `status: \"warn\"` instead of `\"pass\"`. This makes a clean self-check impossible and can mislead tooling/users that rely on `pass` to mean no follow-up actions are needed.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:26:40Z",
      "updated_at": "2026-05-01T11:26:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/122#discussion_r3173004907",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173004907"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/122#discussion_r3173004907"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/122"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173004907/reactions",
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
      "original_line": 184,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 184,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
