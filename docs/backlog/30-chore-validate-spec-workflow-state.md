---
number: 30
kind: pull-request
type: pull-request
type_locked: false
title: "chore: validate spec workflow state"
aliases:
  - "chore: validate spec workflow state"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/30
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T17:48:16Z
updated_at: 2026-04-28T18:03:54Z
closed_at: 2026-04-28T18:03:52Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T18:03:51Z
merge_commit_sha: 7298e2b49e02b8b514f7a1df3efc836159658d7a
base_ref: main
head_ref: chore/spec-state-check
review_count: 3
review_comments_count: 4
commit_count: 2
changed_files: 5
additions: 212
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore: validate spec workflow state

Source: https://github.com/Luis85/agentic-workflow/pull/30

## Body

## Summary

- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.
- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.
- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.

## Verification

- `npm run check:specs`
- `npm run verify`
- `git diff --check`

## Notes

- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.
- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24959968466,
    "node_id": "HRDE_lADOSNUxQM8AAAABAv3PPs8AAAAFz7rk0g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959968466",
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
    "created_at": "2026-04-28T18:03:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
      "id": 4345155390,
      "node_id": "PR_kwDOSNUxQM7Wb3Iz",
      "number": 30,
      "title": "chore: validate spec workflow state",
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
      "created_at": "2026-04-28T17:48:16Z",
      "updated_at": "2026-04-28T18:03:54Z",
      "closed_at": "2026-04-28T18:03:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
        "merged_at": "2026-04-28T18:03:51Z"
      },
      "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24959967047,
    "node_id": "CE_lADOSNUxQM8AAAABAv3PPs8AAAAFz7rfRw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959967047",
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
    "created_at": "2026-04-28T18:03:52Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
      "id": 4345155390,
      "node_id": "PR_kwDOSNUxQM7Wb3Iz",
      "number": 30,
      "title": "chore: validate spec workflow state",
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
      "created_at": "2026-04-28T17:48:16Z",
      "updated_at": "2026-04-28T18:03:54Z",
      "closed_at": "2026-04-28T18:03:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
        "merged_at": "2026-04-28T18:03:51Z"
      },
      "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24959966968,
    "node_id": "ME_lADOSNUxQM8AAAABAv3PPs8AAAAFz7re-A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959966968",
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
    "commit_id": "7298e2b49e02b8b514f7a1df3efc836159658d7a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7298e2b49e02b8b514f7a1df3efc836159658d7a",
    "created_at": "2026-04-28T18:03:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
      "id": 4345155390,
      "node_id": "PR_kwDOSNUxQM7Wb3Iz",
      "number": 30,
      "title": "chore: validate spec workflow state",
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
      "created_at": "2026-04-28T17:48:16Z",
      "updated_at": "2026-04-28T18:03:54Z",
      "closed_at": "2026-04-28T18:03:52Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
        "merged_at": "2026-04-28T18:03:51Z"
      },
      "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191223050

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5544fb66c75cc522305323f46fc3f007e219eb81
- Submitted: 2026-04-28T17:51:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191223050


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5544fb66c7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191233299

- Author: Luis85
- State: COMMENTED
- Commit: 5644cfd639cfefc6d1dfe1741b22f217b3e74c49
- Submitted: 2026-04-28T17:53:28Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233299

_No body._

### Review 4191233442

- Author: Luis85
- State: COMMENTED
- Commit: 5644cfd639cfefc6d1dfe1741b22f217b3e74c49
- Submitted: 2026-04-28T17:53:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233442

_No body._

## Review Comments

### Review Comment 3156171840

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-spec-state.js
- Line: 133
- Commit: 5544fb66c75cc522305323f46fc3f007e219eb81
- Created: 2026-04-28T17:51:41Z
- Updated: 2026-04-28T17:51:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171840

```diff
@@ -0,0 +1,199 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  failIfErrors,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const stageArtifacts = [
+  ["idea", ["idea.md"]],
+  ["research", ["research.md"]],
+  ["requirements", ["requirements.md"]],
+  ["design", ["design.md"]],
+  ["specification", ["spec.md"]],
+  ["tasks", ["tasks.md"]],
+  ["implementation", ["implementation-log.md"]],
+  ["testing", ["test-plan.md", "test-report.md"]],
+  ["review", ["review.md", "traceability.md"]],
+  ["release", ["release-notes.md"]],
+  ["learning", ["retrospective.md"]],
+];
+
+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);
+const artifactSet = new Set(canonicalArtifacts);
+const stages = new Set(stageArtifacts.map(([stage]) => stage));
+const artifactStatuses = new Set(["pending", "in-progress", "complete", "skipped", "blocked"]);
+const workflowStatuses = new Set(["active", "blocked", "paused", "done"]);
+const requiredSections = ["Stage progress", "Skips", "Blocks", "Hand-off notes", "Open clarifications"];
+const errors = [];
+
+for (const filePath of workflowStateFiles()) {
+  validateWorkflowState(filePath);
+}
+
+failIfErrors(errors, "check:specs");
+
+function workflowStateFiles() {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath) {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function validateWorkflowState(filePath) {
+  const rel = relativeToRoot(filePath);
+  const featureDir = path.basename(path.dirname(filePath));
+  const text = readText(filePath);
+  const frontmatter = extractFrontmatter(text);
+
+  if (!frontmatter) {
+    errors.push(`${rel} is missing YAML frontmatter`);
+    return;
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  validateRequiredFields(rel, data);
+  validateFeatureIdentity(rel, featureDir, data);
+  validateArtifactMap(rel, filePath, data);
+  validateStageProgress(rel, frontmatter.body, data);
+  validateRequiredSections(rel, frontmatter.body);
+}
+
+function validateRequiredFields(rel, data) {
+  for (const key of ["feature", "area", "current_stage", "status", "last_updated", "last_agent", "artifacts"]) {
+    if (data[key] === undefined || data[key] === "") errors.push(`${rel} missing frontmatter key: ${key}`);
+  }
+
+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {
+    errors.push(`${rel} area must be an uppercase alphanumeric code`);
+  }
+  if (data.current_stage && !stages.has(String(data.current_stage))) {
+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);
+  }
+  if (data.status && !workflowStatuses.has(String(data.status))) {
+    errors.push(`${rel} has unsupported status: ${data.status}`);
+  }
+  if (data.last_updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.last_updated))) {
+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);
+  }
+}
+
+function validateFeatureIdentity(rel, featureDir, data) {
+  if (data.feature && data.feature !== featureDir) {
+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);
+  }
+}
+
+function validateArtifactMap(rel, filePath, data) {
+  if (!data.artifacts || typeof data.artifacts !== "object" || Array.isArray(data.artifacts)) {
+    errors.push(`${rel} artifacts must be a YAML map`);
+    return;
+  }
+
+  const artifacts = data.artifacts;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);
+  }
+  for (const artifact of Object.keys(artifacts)) {
+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);
+  }
+
+  for (const [artifact, status] of Object.entries(artifacts)) {
+    if (!artifactStatuses.has(String(status))) {
+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);
+      continue;
+    }
+
+    const artifactPath = path.join(path.dirname(filePath), artifact);
+    if ((status === "complete" || status === "in-progress") && !fs.existsSync(artifactPath)) {
+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);
+    }
+  }
+
+  if (artifacts["retrospective.md"] === "skipped") {
+    errors.push(`${rel} must not skip retrospective.md`);
+  }
+
+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);
+  validateDoneState(rel, data.status, artifacts);
+}
+
+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {
+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;
+
+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];
+  if (workflowStatus === "active") {
+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "in-progress");
+    if (!hasActiveArtifact) {
+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Allow active workflows before first artifact starts**

This check makes `status: active` invalid unless the current stage already has an `in-progress` artifact, but the documented bootstrap path creates `workflow-state.md` with all artifacts `pending` and only later starts stage work. In that freshly started state, `npm run verify` now fails even though the workflow file matches the canonical scaffold, so teams cannot pass verification right after `/spec:start`.

Useful? React with 👍 / 👎.

### Review Comment 3156171848

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-spec-state.js
- Line: 149
- Commit: 5644cfd639cfefc6d1dfe1741b22f217b3e74c49
- Created: 2026-04-28T17:51:41Z
- Updated: 2026-04-28T17:51:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171848

```diff
@@ -0,0 +1,199 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  failIfErrors,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const stageArtifacts = [
+  ["idea", ["idea.md"]],
+  ["research", ["research.md"]],
+  ["requirements", ["requirements.md"]],
+  ["design", ["design.md"]],
+  ["specification", ["spec.md"]],
+  ["tasks", ["tasks.md"]],
+  ["implementation", ["implementation-log.md"]],
+  ["testing", ["test-plan.md", "test-report.md"]],
+  ["review", ["review.md", "traceability.md"]],
+  ["release", ["release-notes.md"]],
+  ["learning", ["retrospective.md"]],
+];
+
+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);
+const artifactSet = new Set(canonicalArtifacts);
+const stages = new Set(stageArtifacts.map(([stage]) => stage));
+const artifactStatuses = new Set(["pending", "in-progress", "complete", "skipped", "blocked"]);
+const workflowStatuses = new Set(["active", "blocked", "paused", "done"]);
+const requiredSections = ["Stage progress", "Skips", "Blocks", "Hand-off notes", "Open clarifications"];
+const errors = [];
+
+for (const filePath of workflowStateFiles()) {
+  validateWorkflowState(filePath);
+}
+
+failIfErrors(errors, "check:specs");
+
+function workflowStateFiles() {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath) {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function validateWorkflowState(filePath) {
+  const rel = relativeToRoot(filePath);
+  const featureDir = path.basename(path.dirname(filePath));
+  const text = readText(filePath);
+  const frontmatter = extractFrontmatter(text);
+
+  if (!frontmatter) {
+    errors.push(`${rel} is missing YAML frontmatter`);
+    return;
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  validateRequiredFields(rel, data);
+  validateFeatureIdentity(rel, featureDir, data);
+  validateArtifactMap(rel, filePath, data);
+  validateStageProgress(rel, frontmatter.body, data);
+  validateRequiredSections(rel, frontmatter.body);
+}
+
+function validateRequiredFields(rel, data) {
+  for (const key of ["feature", "area", "current_stage", "status", "last_updated", "last_agent", "artifacts"]) {
+    if (data[key] === undefined || data[key] === "") errors.push(`${rel} missing frontmatter key: ${key}`);
+  }
+
+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {
+    errors.push(`${rel} area must be an uppercase alphanumeric code`);
+  }
+  if (data.current_stage && !stages.has(String(data.current_stage))) {
+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);
+  }
+  if (data.status && !workflowStatuses.has(String(data.status))) {
+    errors.push(`${rel} has unsupported status: ${data.status}`);
+  }
+  if (data.last_updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.last_updated))) {
+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);
+  }
+}
+
+function validateFeatureIdentity(rel, featureDir, data) {
+  if (data.feature && data.feature !== featureDir) {
+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);
+  }
+}
+
+function validateArtifactMap(rel, filePath, data) {
+  if (!data.artifacts || typeof data.artifacts !== "object" || Array.isArray(data.artifacts)) {
+    errors.push(`${rel} artifacts must be a YAML map`);
+    return;
+  }
+
+  const artifacts = data.artifacts;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);
+  }
+  for (const artifact of Object.keys(artifacts)) {
+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);
+  }
+
+  for (const [artifact, status] of Object.entries(artifacts)) {
+    if (!artifactStatuses.has(String(status))) {
+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);
+      continue;
+    }
+
+    const artifactPath = path.join(path.dirname(filePath), artifact);
+    if ((status === "complete" || status === "in-progress") && !fs.existsSync(artifactPath)) {
+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);
+    }
+  }
+
+  if (artifacts["retrospective.md"] === "skipped") {
+    errors.push(`${rel} must not skip retrospective.md`);
+  }
+
+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);
+  validateDoneState(rel, data.status, artifacts);
+}
+
+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {
+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;
+
+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];
+  if (workflowStatus === "active") {
+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "in-progress");
+    if (!hasActiveArtifact) {
+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);
+    }
+  }
+
+  if (workflowStatus === "blocked") {
+    const hasBlockedArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "blocked");
+    if (!hasBlockedArtifact) {
+      errors.push(`${rel} status is blocked, but no ${currentStage} artifact is blocked`);
+    }
+  }
+}
+
+function validateDoneState(rel, workflowStatus, artifacts) {
+  if (workflowStatus !== "done") return;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] !== "complete") {
+      errors.push(`${rel} status is done, but ${artifact} is ${artifacts[artifact]}`);
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Permit skipped artifacts when workflow status is done**

The validator currently requires every artifact to be `complete` when workflow `status` is `done`, which rejects valid trivial features that intentionally skip some stages (the process allows `skipped` for any stage except retrospective). This causes false failures for legitimate completed workflows and blocks `verify` on accepted skip-based executions.

Useful? React with 👍 / 👎.

### Review Comment 3156181046

- Author: Luis85
- Path: scripts/check-spec-state.js
- Line: 133
- Commit: 5544fb66c75cc522305323f46fc3f007e219eb81
- Created: 2026-04-28T17:53:28Z
- Updated: 2026-04-28T17:53:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181046

```diff
@@ -0,0 +1,199 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  failIfErrors,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const stageArtifacts = [
+  ["idea", ["idea.md"]],
+  ["research", ["research.md"]],
+  ["requirements", ["requirements.md"]],
+  ["design", ["design.md"]],
+  ["specification", ["spec.md"]],
+  ["tasks", ["tasks.md"]],
+  ["implementation", ["implementation-log.md"]],
+  ["testing", ["test-plan.md", "test-report.md"]],
+  ["review", ["review.md", "traceability.md"]],
+  ["release", ["release-notes.md"]],
+  ["learning", ["retrospective.md"]],
+];
+
+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);
+const artifactSet = new Set(canonicalArtifacts);
+const stages = new Set(stageArtifacts.map(([stage]) => stage));
+const artifactStatuses = new Set(["pending", "in-progress", "complete", "skipped", "blocked"]);
+const workflowStatuses = new Set(["active", "blocked", "paused", "done"]);
+const requiredSections = ["Stage progress", "Skips", "Blocks", "Hand-off notes", "Open clarifications"];
+const errors = [];
+
+for (const filePath of workflowStateFiles()) {
+  validateWorkflowState(filePath);
+}
+
+failIfErrors(errors, "check:specs");
+
+function workflowStateFiles() {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath) {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function validateWorkflowState(filePath) {
+  const rel = relativeToRoot(filePath);
+  const featureDir = path.basename(path.dirname(filePath));
+  const text = readText(filePath);
+  const frontmatter = extractFrontmatter(text);
+
+  if (!frontmatter) {
+    errors.push(`${rel} is missing YAML frontmatter`);
+    return;
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  validateRequiredFields(rel, data);
+  validateFeatureIdentity(rel, featureDir, data);
+  validateArtifactMap(rel, filePath, data);
+  validateStageProgress(rel, frontmatter.body, data);
+  validateRequiredSections(rel, frontmatter.body);
+}
+
+function validateRequiredFields(rel, data) {
+  for (const key of ["feature", "area", "current_stage", "status", "last_updated", "last_agent", "artifacts"]) {
+    if (data[key] === undefined || data[key] === "") errors.push(`${rel} missing frontmatter key: ${key}`);
+  }
+
+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {
+    errors.push(`${rel} area must be an uppercase alphanumeric code`);
+  }
+  if (data.current_stage && !stages.has(String(data.current_stage))) {
+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);
+  }
+  if (data.status && !workflowStatuses.has(String(data.status))) {
+    errors.push(`${rel} has unsupported status: ${data.status}`);
+  }
+  if (data.last_updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.last_updated))) {
+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);
+  }
+}
+
+function validateFeatureIdentity(rel, featureDir, data) {
+  if (data.feature && data.feature !== featureDir) {
+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);
+  }
+}
+
+function validateArtifactMap(rel, filePath, data) {
+  if (!data.artifacts || typeof data.artifacts !== "object" || Array.isArray(data.artifacts)) {
+    errors.push(`${rel} artifacts must be a YAML map`);
+    return;
+  }
+
+  const artifacts = data.artifacts;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);
+  }
+  for (const artifact of Object.keys(artifacts)) {
+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);
+  }
+
+  for (const [artifact, status] of Object.entries(artifacts)) {
+    if (!artifactStatuses.has(String(status))) {
+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);
+      continue;
+    }
+
+    const artifactPath = path.join(path.dirname(filePath), artifact);
+    if ((status === "complete" || status === "in-progress") && !fs.existsSync(artifactPath)) {
+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);
+    }
+  }
+
+  if (artifacts["retrospective.md"] === "skipped") {
+    errors.push(`${rel} must not skip retrospective.md`);
+  }
+
+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);
+  validateDoneState(rel, data.status, artifacts);
+}
+
+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {
+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;
+
+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];
+  if (workflowStatus === "active") {
+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "in-progress");
+    if (!hasActiveArtifact) {
+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);
```

Addressed in `5644cfd`: `active` workflows now allow the current stage artifact to be either `pending` or `in-progress`, so a freshly scaffolded `/spec:start` state remains valid. Verification: `npm run verify`, `git diff --check`.

### Review Comment 3156181189

- Author: Luis85
- Path: scripts/check-spec-state.js
- Line: 149
- Commit: 5644cfd639cfefc6d1dfe1741b22f217b3e74c49
- Created: 2026-04-28T17:53:30Z
- Updated: 2026-04-28T17:53:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181189

```diff
@@ -0,0 +1,199 @@
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  failIfErrors,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const stageArtifacts = [
+  ["idea", ["idea.md"]],
+  ["research", ["research.md"]],
+  ["requirements", ["requirements.md"]],
+  ["design", ["design.md"]],
+  ["specification", ["spec.md"]],
+  ["tasks", ["tasks.md"]],
+  ["implementation", ["implementation-log.md"]],
+  ["testing", ["test-plan.md", "test-report.md"]],
+  ["review", ["review.md", "traceability.md"]],
+  ["release", ["release-notes.md"]],
+  ["learning", ["retrospective.md"]],
+];
+
+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);
+const artifactSet = new Set(canonicalArtifacts);
+const stages = new Set(stageArtifacts.map(([stage]) => stage));
+const artifactStatuses = new Set(["pending", "in-progress", "complete", "skipped", "blocked"]);
+const workflowStatuses = new Set(["active", "blocked", "paused", "done"]);
+const requiredSections = ["Stage progress", "Skips", "Blocks", "Hand-off notes", "Open clarifications"];
+const errors = [];
+
+for (const filePath of workflowStateFiles()) {
+  validateWorkflowState(filePath);
+}
+
+failIfErrors(errors, "check:specs");
+
+function workflowStateFiles() {
+  return [...walkFiles("specs", isWorkflowState), ...walkFiles("examples", isWorkflowState)];
+}
+
+function isWorkflowState(filePath) {
+  return path.basename(filePath) === "workflow-state.md";
+}
+
+function validateWorkflowState(filePath) {
+  const rel = relativeToRoot(filePath);
+  const featureDir = path.basename(path.dirname(filePath));
+  const text = readText(filePath);
+  const frontmatter = extractFrontmatter(text);
+
+  if (!frontmatter) {
+    errors.push(`${rel} is missing YAML frontmatter`);
+    return;
+  }
+
+  const data = parseSimpleYaml(frontmatter.raw);
+  validateRequiredFields(rel, data);
+  validateFeatureIdentity(rel, featureDir, data);
+  validateArtifactMap(rel, filePath, data);
+  validateStageProgress(rel, frontmatter.body, data);
+  validateRequiredSections(rel, frontmatter.body);
+}
+
+function validateRequiredFields(rel, data) {
+  for (const key of ["feature", "area", "current_stage", "status", "last_updated", "last_agent", "artifacts"]) {
+    if (data[key] === undefined || data[key] === "") errors.push(`${rel} missing frontmatter key: ${key}`);
+  }
+
+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {
+    errors.push(`${rel} area must be an uppercase alphanumeric code`);
+  }
+  if (data.current_stage && !stages.has(String(data.current_stage))) {
+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);
+  }
+  if (data.status && !workflowStatuses.has(String(data.status))) {
+    errors.push(`${rel} has unsupported status: ${data.status}`);
+  }
+  if (data.last_updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.last_updated))) {
+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);
+  }
+}
+
+function validateFeatureIdentity(rel, featureDir, data) {
+  if (data.feature && data.feature !== featureDir) {
+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);
+  }
+}
+
+function validateArtifactMap(rel, filePath, data) {
+  if (!data.artifacts || typeof data.artifacts !== "object" || Array.isArray(data.artifacts)) {
+    errors.push(`${rel} artifacts must be a YAML map`);
+    return;
+  }
+
+  const artifacts = data.artifacts;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);
+  }
+  for (const artifact of Object.keys(artifacts)) {
+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);
+  }
+
+  for (const [artifact, status] of Object.entries(artifacts)) {
+    if (!artifactStatuses.has(String(status))) {
+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);
+      continue;
+    }
+
+    const artifactPath = path.join(path.dirname(filePath), artifact);
+    if ((status === "complete" || status === "in-progress") && !fs.existsSync(artifactPath)) {
+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);
+    }
+  }
+
+  if (artifacts["retrospective.md"] === "skipped") {
+    errors.push(`${rel} must not skip retrospective.md`);
+  }
+
+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);
+  validateDoneState(rel, data.status, artifacts);
+}
+
+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {
+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;
+
+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];
+  if (workflowStatus === "active") {
+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "in-progress");
+    if (!hasActiveArtifact) {
+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);
+    }
+  }
+
+  if (workflowStatus === "blocked") {
+    const hasBlockedArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "blocked");
+    if (!hasBlockedArtifact) {
+      errors.push(`${rel} status is blocked, but no ${currentStage} artifact is blocked`);
+    }
+  }
+}
+
+function validateDoneState(rel, workflowStatus, artifacts) {
+  if (workflowStatus !== "done") return;
+  for (const artifact of canonicalArtifacts) {
+    if (artifacts[artifact] !== "complete") {
+      errors.push(`${rel} status is done, but ${artifact} is ${artifacts[artifact]}`);
```

Addressed in `5644cfd`: `done` workflows now accept `complete` or `skipped` artifacts, while still requiring `retrospective.md` to be `complete`. Verification: `npm run verify`, `git diff --check`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
    "id": 3597627955,
    "node_id": "PR_kwDOSNUxQM7Wb3Iz",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
    "number": 30,
    "state": "closed",
    "locked": false,
    "title": "chore: validate spec workflow state",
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
    "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
    "created_at": "2026-04-28T17:48:16Z",
    "updated_at": "2026-04-28T18:03:54Z",
    "closed_at": "2026-04-28T18:03:52Z",
    "merged_at": "2026-04-28T18:03:51Z",
    "merge_commit_sha": "7298e2b49e02b8b514f7a1df3efc836159658d7a",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5644cfd639cfefc6d1dfe1741b22f217b3e74c49",
    "head": {
      "label": "Luis85:chore/spec-state-check",
      "ref": "chore/spec-state-check",
      "sha": "5644cfd639cfefc6d1dfe1741b22f217b3e74c49",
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
      "sha": "11f5f12e5a52eef84c04c9da0ca70d9aad092e10",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/30"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/5644cfd639cfefc6d1dfe1741b22f217b3e74c49"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 5,
    "additions": 212,
    "deletions": 1
  },
  "comments": [],
  "events": [
    {
      "id": 24959968466,
      "node_id": "HRDE_lADOSNUxQM8AAAABAv3PPs8AAAAFz7rk0g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959968466",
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
      "created_at": "2026-04-28T18:03:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "id": 4345155390,
        "node_id": "PR_kwDOSNUxQM7Wb3Iz",
        "number": 30,
        "title": "chore: validate spec workflow state",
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
        "created_at": "2026-04-28T17:48:16Z",
        "updated_at": "2026-04-28T18:03:54Z",
        "closed_at": "2026-04-28T18:03:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
          "merged_at": "2026-04-28T18:03:51Z"
        },
        "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24959967047,
      "node_id": "CE_lADOSNUxQM8AAAABAv3PPs8AAAAFz7rfRw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959967047",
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
      "created_at": "2026-04-28T18:03:52Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "id": 4345155390,
        "node_id": "PR_kwDOSNUxQM7Wb3Iz",
        "number": 30,
        "title": "chore: validate spec workflow state",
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
        "created_at": "2026-04-28T17:48:16Z",
        "updated_at": "2026-04-28T18:03:54Z",
        "closed_at": "2026-04-28T18:03:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
          "merged_at": "2026-04-28T18:03:51Z"
        },
        "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24959966968,
      "node_id": "ME_lADOSNUxQM8AAAABAv3PPs8AAAAFz7re-A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24959966968",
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
      "commit_id": "7298e2b49e02b8b514f7a1df3efc836159658d7a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7298e2b49e02b8b514f7a1df3efc836159658d7a",
      "created_at": "2026-04-28T18:03:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
        "id": 4345155390,
        "node_id": "PR_kwDOSNUxQM7Wb3Iz",
        "number": 30,
        "title": "chore: validate spec workflow state",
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
        "created_at": "2026-04-28T17:48:16Z",
        "updated_at": "2026-04-28T18:03:54Z",
        "closed_at": "2026-04-28T18:03:52Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/30",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/30.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/30.patch",
          "merged_at": "2026-04-28T18:03:51Z"
        },
        "body": "## Summary\n\n- Add `npm run check:specs` for lifecycle `workflow-state.md` files under `specs/` and `examples/`.\n- Validate workflow-state identity, required fields, canonical artifact maps, stage progress table drift, required sections, active/blocked stage alignment, and missing completed/in-progress artifact files.\n- Wire the new check into `npm run verify` and document it in the scripts and verify-gate docs.\n\n## Verification\n\n- `npm run check:specs`\n- `npm run verify`\n- `git diff --check`\n\n## Notes\n\n- The check is intentionally mechanical: it does not judge quality gates or stage acceptance, which remain human/reviewer responsibilities.\n- This branch intentionally does not touch `feat/user-docs-diataxis` or its worktree.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/30/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191223050,
      "node_id": "PRR_kwDOSNUxQM750P0K",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5544fb66c7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191223050",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191223050"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "submitted_at": "2026-04-28T17:51:41Z",
      "commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81"
    },
    {
      "id": 4191233299,
      "node_id": "PRR_kwDOSNUxQM750SUT",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233299",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233299"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "submitted_at": "2026-04-28T17:53:28Z",
      "commit_id": "5644cfd639cfefc6d1dfe1741b22f217b3e74c49"
    },
    {
      "id": 4191233442,
      "node_id": "PRR_kwDOSNUxQM750SWi",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233442",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#pullrequestreview-4191233442"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "submitted_at": "2026-04-28T17:53:30Z",
      "commit_id": "5644cfd639cfefc6d1dfe1741b22f217b3e74c49"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171840",
      "pull_request_review_id": 4191223050,
      "id": 3156171840,
      "node_id": "PRRC_kwDOSNUxQM68H1xA",
      "diff_hunk": "@@ -0,0 +1,199 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  failIfErrors,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const stageArtifacts = [\n+  [\"idea\", [\"idea.md\"]],\n+  [\"research\", [\"research.md\"]],\n+  [\"requirements\", [\"requirements.md\"]],\n+  [\"design\", [\"design.md\"]],\n+  [\"specification\", [\"spec.md\"]],\n+  [\"tasks\", [\"tasks.md\"]],\n+  [\"implementation\", [\"implementation-log.md\"]],\n+  [\"testing\", [\"test-plan.md\", \"test-report.md\"]],\n+  [\"review\", [\"review.md\", \"traceability.md\"]],\n+  [\"release\", [\"release-notes.md\"]],\n+  [\"learning\", [\"retrospective.md\"]],\n+];\n+\n+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);\n+const artifactSet = new Set(canonicalArtifacts);\n+const stages = new Set(stageArtifacts.map(([stage]) => stage));\n+const artifactStatuses = new Set([\"pending\", \"in-progress\", \"complete\", \"skipped\", \"blocked\"]);\n+const workflowStatuses = new Set([\"active\", \"blocked\", \"paused\", \"done\"]);\n+const requiredSections = [\"Stage progress\", \"Skips\", \"Blocks\", \"Hand-off notes\", \"Open clarifications\"];\n+const errors = [];\n+\n+for (const filePath of workflowStateFiles()) {\n+  validateWorkflowState(filePath);\n+}\n+\n+failIfErrors(errors, \"check:specs\");\n+\n+function workflowStateFiles() {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath) {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function validateWorkflowState(filePath) {\n+  const rel = relativeToRoot(filePath);\n+  const featureDir = path.basename(path.dirname(filePath));\n+  const text = readText(filePath);\n+  const frontmatter = extractFrontmatter(text);\n+\n+  if (!frontmatter) {\n+    errors.push(`${rel} is missing YAML frontmatter`);\n+    return;\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  validateRequiredFields(rel, data);\n+  validateFeatureIdentity(rel, featureDir, data);\n+  validateArtifactMap(rel, filePath, data);\n+  validateStageProgress(rel, frontmatter.body, data);\n+  validateRequiredSections(rel, frontmatter.body);\n+}\n+\n+function validateRequiredFields(rel, data) {\n+  for (const key of [\"feature\", \"area\", \"current_stage\", \"status\", \"last_updated\", \"last_agent\", \"artifacts\"]) {\n+    if (data[key] === undefined || data[key] === \"\") errors.push(`${rel} missing frontmatter key: ${key}`);\n+  }\n+\n+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {\n+    errors.push(`${rel} area must be an uppercase alphanumeric code`);\n+  }\n+  if (data.current_stage && !stages.has(String(data.current_stage))) {\n+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);\n+  }\n+  if (data.status && !workflowStatuses.has(String(data.status))) {\n+    errors.push(`${rel} has unsupported status: ${data.status}`);\n+  }\n+  if (data.last_updated && !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.last_updated))) {\n+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);\n+  }\n+}\n+\n+function validateFeatureIdentity(rel, featureDir, data) {\n+  if (data.feature && data.feature !== featureDir) {\n+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);\n+  }\n+}\n+\n+function validateArtifactMap(rel, filePath, data) {\n+  if (!data.artifacts || typeof data.artifacts !== \"object\" || Array.isArray(data.artifacts)) {\n+    errors.push(`${rel} artifacts must be a YAML map`);\n+    return;\n+  }\n+\n+  const artifacts = data.artifacts;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);\n+  }\n+  for (const artifact of Object.keys(artifacts)) {\n+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);\n+  }\n+\n+  for (const [artifact, status] of Object.entries(artifacts)) {\n+    if (!artifactStatuses.has(String(status))) {\n+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);\n+      continue;\n+    }\n+\n+    const artifactPath = path.join(path.dirname(filePath), artifact);\n+    if ((status === \"complete\" || status === \"in-progress\") && !fs.existsSync(artifactPath)) {\n+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);\n+    }\n+  }\n+\n+  if (artifacts[\"retrospective.md\"] === \"skipped\") {\n+    errors.push(`${rel} must not skip retrospective.md`);\n+  }\n+\n+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);\n+  validateDoneState(rel, data.status, artifacts);\n+}\n+\n+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {\n+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;\n+\n+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];\n+  if (workflowStatus === \"active\") {\n+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"in-progress\");\n+    if (!hasActiveArtifact) {\n+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);",
      "path": "scripts/check-spec-state.js",
      "commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
      "original_commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Allow active workflows before first artifact starts**\n\nThis check makes `status: active` invalid unless the current stage already has an `in-progress` artifact, but the documented bootstrap path creates `workflow-state.md` with all artifacts `pending` and only later starts stage work. In that freshly started state, `npm run verify` now fails even though the workflow file matches the canonical scaffold, so teams cannot pass verification right after `/spec:start`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T17:51:41Z",
      "updated_at": "2026-04-28T17:51:41Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171840",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171840"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171840"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171840/reactions",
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
      "original_start_line": 130,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 133,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 133,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171848",
      "pull_request_review_id": 4191223050,
      "id": 3156171848,
      "node_id": "PRRC_kwDOSNUxQM68H1xI",
      "diff_hunk": "@@ -0,0 +1,199 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  failIfErrors,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const stageArtifacts = [\n+  [\"idea\", [\"idea.md\"]],\n+  [\"research\", [\"research.md\"]],\n+  [\"requirements\", [\"requirements.md\"]],\n+  [\"design\", [\"design.md\"]],\n+  [\"specification\", [\"spec.md\"]],\n+  [\"tasks\", [\"tasks.md\"]],\n+  [\"implementation\", [\"implementation-log.md\"]],\n+  [\"testing\", [\"test-plan.md\", \"test-report.md\"]],\n+  [\"review\", [\"review.md\", \"traceability.md\"]],\n+  [\"release\", [\"release-notes.md\"]],\n+  [\"learning\", [\"retrospective.md\"]],\n+];\n+\n+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);\n+const artifactSet = new Set(canonicalArtifacts);\n+const stages = new Set(stageArtifacts.map(([stage]) => stage));\n+const artifactStatuses = new Set([\"pending\", \"in-progress\", \"complete\", \"skipped\", \"blocked\"]);\n+const workflowStatuses = new Set([\"active\", \"blocked\", \"paused\", \"done\"]);\n+const requiredSections = [\"Stage progress\", \"Skips\", \"Blocks\", \"Hand-off notes\", \"Open clarifications\"];\n+const errors = [];\n+\n+for (const filePath of workflowStateFiles()) {\n+  validateWorkflowState(filePath);\n+}\n+\n+failIfErrors(errors, \"check:specs\");\n+\n+function workflowStateFiles() {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath) {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function validateWorkflowState(filePath) {\n+  const rel = relativeToRoot(filePath);\n+  const featureDir = path.basename(path.dirname(filePath));\n+  const text = readText(filePath);\n+  const frontmatter = extractFrontmatter(text);\n+\n+  if (!frontmatter) {\n+    errors.push(`${rel} is missing YAML frontmatter`);\n+    return;\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  validateRequiredFields(rel, data);\n+  validateFeatureIdentity(rel, featureDir, data);\n+  validateArtifactMap(rel, filePath, data);\n+  validateStageProgress(rel, frontmatter.body, data);\n+  validateRequiredSections(rel, frontmatter.body);\n+}\n+\n+function validateRequiredFields(rel, data) {\n+  for (const key of [\"feature\", \"area\", \"current_stage\", \"status\", \"last_updated\", \"last_agent\", \"artifacts\"]) {\n+    if (data[key] === undefined || data[key] === \"\") errors.push(`${rel} missing frontmatter key: ${key}`);\n+  }\n+\n+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {\n+    errors.push(`${rel} area must be an uppercase alphanumeric code`);\n+  }\n+  if (data.current_stage && !stages.has(String(data.current_stage))) {\n+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);\n+  }\n+  if (data.status && !workflowStatuses.has(String(data.status))) {\n+    errors.push(`${rel} has unsupported status: ${data.status}`);\n+  }\n+  if (data.last_updated && !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.last_updated))) {\n+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);\n+  }\n+}\n+\n+function validateFeatureIdentity(rel, featureDir, data) {\n+  if (data.feature && data.feature !== featureDir) {\n+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);\n+  }\n+}\n+\n+function validateArtifactMap(rel, filePath, data) {\n+  if (!data.artifacts || typeof data.artifacts !== \"object\" || Array.isArray(data.artifacts)) {\n+    errors.push(`${rel} artifacts must be a YAML map`);\n+    return;\n+  }\n+\n+  const artifacts = data.artifacts;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);\n+  }\n+  for (const artifact of Object.keys(artifacts)) {\n+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);\n+  }\n+\n+  for (const [artifact, status] of Object.entries(artifacts)) {\n+    if (!artifactStatuses.has(String(status))) {\n+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);\n+      continue;\n+    }\n+\n+    const artifactPath = path.join(path.dirname(filePath), artifact);\n+    if ((status === \"complete\" || status === \"in-progress\") && !fs.existsSync(artifactPath)) {\n+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);\n+    }\n+  }\n+\n+  if (artifacts[\"retrospective.md\"] === \"skipped\") {\n+    errors.push(`${rel} must not skip retrospective.md`);\n+  }\n+\n+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);\n+  validateDoneState(rel, data.status, artifacts);\n+}\n+\n+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {\n+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;\n+\n+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];\n+  if (workflowStatus === \"active\") {\n+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"in-progress\");\n+    if (!hasActiveArtifact) {\n+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);\n+    }\n+  }\n+\n+  if (workflowStatus === \"blocked\") {\n+    const hasBlockedArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"blocked\");\n+    if (!hasBlockedArtifact) {\n+      errors.push(`${rel} status is blocked, but no ${currentStage} artifact is blocked`);\n+    }\n+  }\n+}\n+\n+function validateDoneState(rel, workflowStatus, artifacts) {\n+  if (workflowStatus !== \"done\") return;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] !== \"complete\") {\n+      errors.push(`${rel} status is done, but ${artifact} is ${artifacts[artifact]}`);",
      "path": "scripts/check-spec-state.js",
      "commit_id": "5644cfd639cfefc6d1dfe1741b22f217b3e74c49",
      "original_commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Permit skipped artifacts when workflow status is done**\n\nThe validator currently requires every artifact to be `complete` when workflow `status` is `done`, which rejects valid trivial features that intentionally skip some stages (the process allows `skipped` for any stage except retrospective). This causes false failures for legitimate completed workflows and blocks `verify` on accepted skip-based executions.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T17:51:41Z",
      "updated_at": "2026-04-28T17:51:41Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171848",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171848"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156171848"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156171848/reactions",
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
      "start_line": 147,
      "original_start_line": 147,
      "start_side": "RIGHT",
      "line": 149,
      "original_line": 149,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 149,
      "position": 149,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181046",
      "pull_request_review_id": 4191233299,
      "id": 3156181046,
      "node_id": "PRRC_kwDOSNUxQM68H4A2",
      "diff_hunk": "@@ -0,0 +1,199 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  failIfErrors,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const stageArtifacts = [\n+  [\"idea\", [\"idea.md\"]],\n+  [\"research\", [\"research.md\"]],\n+  [\"requirements\", [\"requirements.md\"]],\n+  [\"design\", [\"design.md\"]],\n+  [\"specification\", [\"spec.md\"]],\n+  [\"tasks\", [\"tasks.md\"]],\n+  [\"implementation\", [\"implementation-log.md\"]],\n+  [\"testing\", [\"test-plan.md\", \"test-report.md\"]],\n+  [\"review\", [\"review.md\", \"traceability.md\"]],\n+  [\"release\", [\"release-notes.md\"]],\n+  [\"learning\", [\"retrospective.md\"]],\n+];\n+\n+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);\n+const artifactSet = new Set(canonicalArtifacts);\n+const stages = new Set(stageArtifacts.map(([stage]) => stage));\n+const artifactStatuses = new Set([\"pending\", \"in-progress\", \"complete\", \"skipped\", \"blocked\"]);\n+const workflowStatuses = new Set([\"active\", \"blocked\", \"paused\", \"done\"]);\n+const requiredSections = [\"Stage progress\", \"Skips\", \"Blocks\", \"Hand-off notes\", \"Open clarifications\"];\n+const errors = [];\n+\n+for (const filePath of workflowStateFiles()) {\n+  validateWorkflowState(filePath);\n+}\n+\n+failIfErrors(errors, \"check:specs\");\n+\n+function workflowStateFiles() {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath) {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function validateWorkflowState(filePath) {\n+  const rel = relativeToRoot(filePath);\n+  const featureDir = path.basename(path.dirname(filePath));\n+  const text = readText(filePath);\n+  const frontmatter = extractFrontmatter(text);\n+\n+  if (!frontmatter) {\n+    errors.push(`${rel} is missing YAML frontmatter`);\n+    return;\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  validateRequiredFields(rel, data);\n+  validateFeatureIdentity(rel, featureDir, data);\n+  validateArtifactMap(rel, filePath, data);\n+  validateStageProgress(rel, frontmatter.body, data);\n+  validateRequiredSections(rel, frontmatter.body);\n+}\n+\n+function validateRequiredFields(rel, data) {\n+  for (const key of [\"feature\", \"area\", \"current_stage\", \"status\", \"last_updated\", \"last_agent\", \"artifacts\"]) {\n+    if (data[key] === undefined || data[key] === \"\") errors.push(`${rel} missing frontmatter key: ${key}`);\n+  }\n+\n+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {\n+    errors.push(`${rel} area must be an uppercase alphanumeric code`);\n+  }\n+  if (data.current_stage && !stages.has(String(data.current_stage))) {\n+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);\n+  }\n+  if (data.status && !workflowStatuses.has(String(data.status))) {\n+    errors.push(`${rel} has unsupported status: ${data.status}`);\n+  }\n+  if (data.last_updated && !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.last_updated))) {\n+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);\n+  }\n+}\n+\n+function validateFeatureIdentity(rel, featureDir, data) {\n+  if (data.feature && data.feature !== featureDir) {\n+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);\n+  }\n+}\n+\n+function validateArtifactMap(rel, filePath, data) {\n+  if (!data.artifacts || typeof data.artifacts !== \"object\" || Array.isArray(data.artifacts)) {\n+    errors.push(`${rel} artifacts must be a YAML map`);\n+    return;\n+  }\n+\n+  const artifacts = data.artifacts;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);\n+  }\n+  for (const artifact of Object.keys(artifacts)) {\n+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);\n+  }\n+\n+  for (const [artifact, status] of Object.entries(artifacts)) {\n+    if (!artifactStatuses.has(String(status))) {\n+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);\n+      continue;\n+    }\n+\n+    const artifactPath = path.join(path.dirname(filePath), artifact);\n+    if ((status === \"complete\" || status === \"in-progress\") && !fs.existsSync(artifactPath)) {\n+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);\n+    }\n+  }\n+\n+  if (artifacts[\"retrospective.md\"] === \"skipped\") {\n+    errors.push(`${rel} must not skip retrospective.md`);\n+  }\n+\n+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);\n+  validateDoneState(rel, data.status, artifacts);\n+}\n+\n+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {\n+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;\n+\n+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];\n+  if (workflowStatus === \"active\") {\n+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"in-progress\");\n+    if (!hasActiveArtifact) {\n+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);",
      "path": "scripts/check-spec-state.js",
      "commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
      "original_commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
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
      "body": "Addressed in `5644cfd`: `active` workflows now allow the current stage artifact to be either `pending` or `in-progress`, so a freshly scaffolded `/spec:start` state remains valid. Verification: `npm run verify`, `git diff --check`.",
      "created_at": "2026-04-28T17:53:28Z",
      "updated_at": "2026-04-28T17:53:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181046",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181046"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181046"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181046/reactions",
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
      "original_start_line": 130,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 133,
      "side": "RIGHT",
      "in_reply_to_id": 3156171840,
      "author_association": "OWNER",
      "original_position": 133,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181189",
      "pull_request_review_id": 4191233442,
      "id": 3156181189,
      "node_id": "PRRC_kwDOSNUxQM68H4DF",
      "diff_hunk": "@@ -0,0 +1,199 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  failIfErrors,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const stageArtifacts = [\n+  [\"idea\", [\"idea.md\"]],\n+  [\"research\", [\"research.md\"]],\n+  [\"requirements\", [\"requirements.md\"]],\n+  [\"design\", [\"design.md\"]],\n+  [\"specification\", [\"spec.md\"]],\n+  [\"tasks\", [\"tasks.md\"]],\n+  [\"implementation\", [\"implementation-log.md\"]],\n+  [\"testing\", [\"test-plan.md\", \"test-report.md\"]],\n+  [\"review\", [\"review.md\", \"traceability.md\"]],\n+  [\"release\", [\"release-notes.md\"]],\n+  [\"learning\", [\"retrospective.md\"]],\n+];\n+\n+const canonicalArtifacts = stageArtifacts.flatMap(([, artifacts]) => artifacts);\n+const artifactSet = new Set(canonicalArtifacts);\n+const stages = new Set(stageArtifacts.map(([stage]) => stage));\n+const artifactStatuses = new Set([\"pending\", \"in-progress\", \"complete\", \"skipped\", \"blocked\"]);\n+const workflowStatuses = new Set([\"active\", \"blocked\", \"paused\", \"done\"]);\n+const requiredSections = [\"Stage progress\", \"Skips\", \"Blocks\", \"Hand-off notes\", \"Open clarifications\"];\n+const errors = [];\n+\n+for (const filePath of workflowStateFiles()) {\n+  validateWorkflowState(filePath);\n+}\n+\n+failIfErrors(errors, \"check:specs\");\n+\n+function workflowStateFiles() {\n+  return [...walkFiles(\"specs\", isWorkflowState), ...walkFiles(\"examples\", isWorkflowState)];\n+}\n+\n+function isWorkflowState(filePath) {\n+  return path.basename(filePath) === \"workflow-state.md\";\n+}\n+\n+function validateWorkflowState(filePath) {\n+  const rel = relativeToRoot(filePath);\n+  const featureDir = path.basename(path.dirname(filePath));\n+  const text = readText(filePath);\n+  const frontmatter = extractFrontmatter(text);\n+\n+  if (!frontmatter) {\n+    errors.push(`${rel} is missing YAML frontmatter`);\n+    return;\n+  }\n+\n+  const data = parseSimpleYaml(frontmatter.raw);\n+  validateRequiredFields(rel, data);\n+  validateFeatureIdentity(rel, featureDir, data);\n+  validateArtifactMap(rel, filePath, data);\n+  validateStageProgress(rel, frontmatter.body, data);\n+  validateRequiredSections(rel, frontmatter.body);\n+}\n+\n+function validateRequiredFields(rel, data) {\n+  for (const key of [\"feature\", \"area\", \"current_stage\", \"status\", \"last_updated\", \"last_agent\", \"artifacts\"]) {\n+    if (data[key] === undefined || data[key] === \"\") errors.push(`${rel} missing frontmatter key: ${key}`);\n+  }\n+\n+  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {\n+    errors.push(`${rel} area must be an uppercase alphanumeric code`);\n+  }\n+  if (data.current_stage && !stages.has(String(data.current_stage))) {\n+    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);\n+  }\n+  if (data.status && !workflowStatuses.has(String(data.status))) {\n+    errors.push(`${rel} has unsupported status: ${data.status}`);\n+  }\n+  if (data.last_updated && !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.last_updated))) {\n+    errors.push(`${rel} last_updated must use YYYY-MM-DD`);\n+  }\n+}\n+\n+function validateFeatureIdentity(rel, featureDir, data) {\n+  if (data.feature && data.feature !== featureDir) {\n+    errors.push(`${rel} feature must match its folder name: ${featureDir}`);\n+  }\n+}\n+\n+function validateArtifactMap(rel, filePath, data) {\n+  if (!data.artifacts || typeof data.artifacts !== \"object\" || Array.isArray(data.artifacts)) {\n+    errors.push(`${rel} artifacts must be a YAML map`);\n+    return;\n+  }\n+\n+  const artifacts = data.artifacts;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);\n+  }\n+  for (const artifact of Object.keys(artifacts)) {\n+    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);\n+  }\n+\n+  for (const [artifact, status] of Object.entries(artifacts)) {\n+    if (!artifactStatuses.has(String(status))) {\n+      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);\n+      continue;\n+    }\n+\n+    const artifactPath = path.join(path.dirname(filePath), artifact);\n+    if ((status === \"complete\" || status === \"in-progress\") && !fs.existsSync(artifactPath)) {\n+      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);\n+    }\n+  }\n+\n+  if (artifacts[\"retrospective.md\"] === \"skipped\") {\n+    errors.push(`${rel} must not skip retrospective.md`);\n+  }\n+\n+  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts);\n+  validateDoneState(rel, data.status, artifacts);\n+}\n+\n+function validateCurrentStageArtifact(rel, currentStage, workflowStatus, artifacts) {\n+  if (!stages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;\n+\n+  const currentArtifacts = stageArtifacts.find(([stage]) => stage === currentStage)?.[1] || [];\n+  if (workflowStatus === \"active\") {\n+    const hasActiveArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"in-progress\");\n+    if (!hasActiveArtifact) {\n+      errors.push(`${rel} status is active, but no ${currentStage} artifact is in-progress`);\n+    }\n+  }\n+\n+  if (workflowStatus === \"blocked\") {\n+    const hasBlockedArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === \"blocked\");\n+    if (!hasBlockedArtifact) {\n+      errors.push(`${rel} status is blocked, but no ${currentStage} artifact is blocked`);\n+    }\n+  }\n+}\n+\n+function validateDoneState(rel, workflowStatus, artifacts) {\n+  if (workflowStatus !== \"done\") return;\n+  for (const artifact of canonicalArtifacts) {\n+    if (artifacts[artifact] !== \"complete\") {\n+      errors.push(`${rel} status is done, but ${artifact} is ${artifacts[artifact]}`);",
      "path": "scripts/check-spec-state.js",
      "commit_id": "5644cfd639cfefc6d1dfe1741b22f217b3e74c49",
      "original_commit_id": "5544fb66c75cc522305323f46fc3f007e219eb81",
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
      "body": "Addressed in `5644cfd`: `done` workflows now accept `complete` or `skipped` artifacts, while still requiring `retrospective.md` to be `complete`. Verification: `npm run verify`, `git diff --check`.",
      "created_at": "2026-04-28T17:53:30Z",
      "updated_at": "2026-04-28T17:53:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181189",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181189"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/30#discussion_r3156181189"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/30"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156181189/reactions",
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
      "start_line": 147,
      "original_start_line": 147,
      "start_side": "RIGHT",
      "line": 149,
      "original_line": 149,
      "side": "RIGHT",
      "in_reply_to_id": 3156171848,
      "author_association": "OWNER",
      "original_position": 149,
      "position": 149,
      "subject_type": "line"
    }
  ]
}
```

</details>
