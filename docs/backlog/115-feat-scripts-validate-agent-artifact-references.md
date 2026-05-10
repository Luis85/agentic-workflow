---
number: 115
kind: pull-request
type: pull-request
type_locked: false
title: "feat(scripts): validate agent artifact references"
aliases:
  - "feat(scripts): validate agent artifact references"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/115
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T10:51:18Z
updated_at: 2026-05-01T11:16:14Z
closed_at: 2026-05-01T11:16:13Z
comments_count: 2
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T11:16:13Z
merge_commit_sha: 3e66f39f011988a9dc71366060a6c2851c834561
base_ref: main
head_ref: feat/agent-artifact-references
review_count: 3
review_comments_count: 4
commit_count: 3
changed_files: 5
additions: 322
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(scripts): validate agent artifact references

Source: https://github.com/Luis85/agentic-workflow/pull/115

## Body

## Summary

- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.
- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.
- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.

## Verification

- `npm run check:agents -- --json`
- `npm run verify:changed`
- `npm run verify`

## Chunk

This is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.

## Comments

### Comment 4359000940

- Author: Luis85
- Created: 2026-05-01T11:04:08Z
- Updated: 2026-05-01T11:04:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#issuecomment-4359000940

Addressed both review threads in b186dfd.

- “Include spec-track directories in path validation”: added workflow roots (`specs/`, `discovery/`, `projects/`, `roadmaps/`, `portfolio/`, `quality/`, and `scaffolding/`) to concrete path validation and added regression coverage.
- “Stop treating all-uppercase path segments as examples”: replaced the broad uppercase shortcut with narrower placeholder detection for tokens like `YYYY-MM-DD`/`NNNN`; real uppercase paths such as `docs/MISSING.md` are now validated.

Verification:
- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:agents -- --json`
- `npm run verify:changed`
- `npm run verify`

### Comment 4359027012

- Author: Luis85
- Created: 2026-05-01T11:12:40Z
- Updated: 2026-05-01T11:12:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#issuecomment-4359027012

Addressed the latest review feedback in `38b51b0`:

- Strip Markdown fragment/query suffixes before checking inline path references, so links such as `docs/verify-gate.md#run-the-full-gate` validate against the underlying file.
- Strip both backtick and tilde fenced blocks before command/path scanning, so fenced examples do not produce false positives.

Verification:

- `npm run test:scripts`
- `npm run typecheck:scripts`
- `npm run check:agents -- --json`
- `npm run verify:changed`
- `npm run verify`

## Issue Events

```json
[
  {
    "id": 25068456744,
    "node_id": "HRDE_lADOSNUxQM8AAAABBB277s8AAAAF1jJLKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456744",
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
    "created_at": "2026-05-01T11:16:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
      "id": 4364024814,
      "node_id": "PR_kwDOSNUxQM7XZlEU",
      "number": 115,
      "title": "feat(scripts): validate agent artifact references",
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
      "comments": 2,
      "created_at": "2026-05-01T10:51:18Z",
      "updated_at": "2026-05-01T11:16:14Z",
      "closed_at": "2026-05-01T11:16:13Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
        "merged_at": "2026-05-01T11:16:13Z"
      },
      "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068456369,
    "node_id": "CE_lADOSNUxQM8AAAABBB277s8AAAAF1jJJsQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456369",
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
    "created_at": "2026-05-01T11:16:13Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
      "id": 4364024814,
      "node_id": "PR_kwDOSNUxQM7XZlEU",
      "number": 115,
      "title": "feat(scripts): validate agent artifact references",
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
      "comments": 2,
      "created_at": "2026-05-01T10:51:18Z",
      "updated_at": "2026-05-01T11:16:14Z",
      "closed_at": "2026-05-01T11:16:13Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
        "merged_at": "2026-05-01T11:16:13Z"
      },
      "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25068456343,
    "node_id": "ME_lADOSNUxQM8AAAABBB277s8AAAAF1jJJlw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456343",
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
    "commit_id": "3e66f39f011988a9dc71366060a6c2851c834561",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e66f39f011988a9dc71366060a6c2851c834561",
    "created_at": "2026-05-01T11:16:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
      "id": 4364024814,
      "node_id": "PR_kwDOSNUxQM7XZlEU",
      "number": 115,
      "title": "feat(scripts): validate agent artifact references",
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
      "comments": 2,
      "created_at": "2026-05-01T10:51:18Z",
      "updated_at": "2026-05-01T11:16:14Z",
      "closed_at": "2026-05-01T11:16:13Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
        "merged_at": "2026-05-01T11:16:13Z"
      },
      "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4210896550

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 1f8d623ab302cf14498387e45d24e4136f152647
- Submitted: 2026-05-01T10:55:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210896550


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `1f8d623ab3`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4210920824

- Author: Luis85
- State: COMMENTED
- Commit: b186dfdc4ddbe476a6c8c55ca210a0a609254ccd
- Submitted: 2026-05-01T11:04:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210920824

@codex review

### Review 4210930704

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b186dfdc4ddbe476a6c8c55ca210a0a609254ccd
- Submitted: 2026-05-01T11:09:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210930704


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b186dfdc4d`
    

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

### Review Comment 3172938596

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/agent-artifacts.ts
- Line: 198
- Commit: 38b51b0a8e862bc1fa68ba1106cbf284ab5205ee
- Created: 2026-05-01T10:55:50Z
- Updated: 2026-05-01T10:55:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938596

```diff
@@ -102,6 +113,122 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi
   }
 }
 
+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {
+  const scripts = packageScripts(root);
+  for (const record of records) {
+    const text = stripFencedBlocks(record.text);
+    validateNpmRunReferences(record, text, scripts, errors);
+    validateInlinePathReferences(root, record, text, errors);
+  }
+}
+
+function validateNpmRunReferences(
+  record: AgentArtifactRecord,
+  text: string,
+  scripts: Set<string>,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/\bnpm\s+run\s+([A-Za-z0-9:_-]+)/g)) {
+    const script = match[1];
+    if (!scripts.has(script)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_COMMAND",
+        message: `agent artifact references undefined npm script: npm run ${script}`,
+      });
+    }
+  }
+}
+
+function validateInlinePathReferences(
+  root: string,
+  record: AgentArtifactRecord,
+  text: string,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/`([^`\n]+)`/g)) {
+    const candidate = normalizeInlinePathCandidate(match[1]);
+    if (!candidate || !isConcretePathReference(candidate)) continue;
+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;
+    const resolved = resolveReferencePath(root, record.path, candidate);
+    if (!fs.existsSync(resolved)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_PATH",
+        message: `agent artifact references missing path: ${candidate}`,
+      });
+    }
+  }
+}
+
+function packageScripts(root: string): Set<string> {
+  const packagePath = path.join(root, "package.json");
+  if (!fs.existsSync(packagePath)) return new Set();
+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };
+  if (!parsed.scripts || typeof parsed.scripts !== "object" || Array.isArray(parsed.scripts)) return new Set();
+  return new Set(Object.keys(parsed.scripts));
+}
+
+function stripFencedBlocks(text: string): string {
+  return text.replace(/```[\s\S]*?```/g, (block) => "\n".repeat(block.split(/\r?\n/).length - 1));
+}
+
+function normalizeInlinePathCandidate(value: string): string | null {
+  const candidate = value.trim().replace(/[.,;:]+$/g, "");
+  if (!candidate || candidate.includes(" ")) return null;
+  return candidate;
+}
+
+function isConcretePathReference(candidate: string): boolean {
+  if (!candidate.includes("/") && !candidate.startsWith(".")) return false;
+  if (/^(https?:|mailto:|#|\/)/.test(candidate)) return false;
+  if (/[<>{}*$]/.test(candidate)) return false;
+  if (candidate.includes("*")) return false;
+  if (candidate.startsWith("npm ")) return false;
+  return Boolean(
+    candidate.startsWith("../") ||
+      candidate.startsWith("./") ||
+      candidate.startsWith(".claude/") ||
+      candidate.startsWith(".codex/") ||
+      candidate.startsWith(".github/") ||
+      candidate.startsWith("agents/") ||
+      candidate.startsWith("docs/") ||
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include spec-track directories in path validation**

Update the concrete-path whitelist so references under core workflow roots (for example `specs/`, `discovery/`, `projects/`, `roadmaps/`, `portfolio/`, `quality/`, and `scaffolding/`) are validated too. Right now `isConcretePathReference` only recognizes a small subset of top-level directories, so stale paths in many agent/skill docs are silently skipped even though this change is meant to catch stale inline repository references.

Useful? React with 👍 / 👎.

### Review Comment 3172938600

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/agent-artifacts.ts
- Line: 207
- Commit: 1f8d623ab302cf14498387e45d24e4136f152647
- Created: 2026-05-01T10:55:50Z
- Updated: 2026-05-01T10:55:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938600

```diff
@@ -102,6 +113,122 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi
   }
 }
 
+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {
+  const scripts = packageScripts(root);
+  for (const record of records) {
+    const text = stripFencedBlocks(record.text);
+    validateNpmRunReferences(record, text, scripts, errors);
+    validateInlinePathReferences(root, record, text, errors);
+  }
+}
+
+function validateNpmRunReferences(
+  record: AgentArtifactRecord,
+  text: string,
+  scripts: Set<string>,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/\bnpm\s+run\s+([A-Za-z0-9:_-]+)/g)) {
+    const script = match[1];
+    if (!scripts.has(script)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_COMMAND",
+        message: `agent artifact references undefined npm script: npm run ${script}`,
+      });
+    }
+  }
+}
+
+function validateInlinePathReferences(
+  root: string,
+  record: AgentArtifactRecord,
+  text: string,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/`([^`\n]+)`/g)) {
+    const candidate = normalizeInlinePathCandidate(match[1]);
+    if (!candidate || !isConcretePathReference(candidate)) continue;
+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;
+    const resolved = resolveReferencePath(root, record.path, candidate);
+    if (!fs.existsSync(resolved)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_PATH",
+        message: `agent artifact references missing path: ${candidate}`,
+      });
+    }
+  }
+}
+
+function packageScripts(root: string): Set<string> {
+  const packagePath = path.join(root, "package.json");
+  if (!fs.existsSync(packagePath)) return new Set();
+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };
+  if (!parsed.scripts || typeof parsed.scripts !== "object" || Array.isArray(parsed.scripts)) return new Set();
+  return new Set(Object.keys(parsed.scripts));
+}
+
+function stripFencedBlocks(text: string): string {
+  return text.replace(/```[\s\S]*?```/g, (block) => "\n".repeat(block.split(/\r?\n/).length - 1));
+}
+
+function normalizeInlinePathCandidate(value: string): string | null {
+  const candidate = value.trim().replace(/[.,;:]+$/g, "");
+  if (!candidate || candidate.includes(" ")) return null;
+  return candidate;
+}
+
+function isConcretePathReference(candidate: string): boolean {
+  if (!candidate.includes("/") && !candidate.startsWith(".")) return false;
+  if (/^(https?:|mailto:|#|\/)/.test(candidate)) return false;
+  if (/[<>{}*$]/.test(candidate)) return false;
+  if (candidate.includes("*")) return false;
+  if (candidate.startsWith("npm ")) return false;
+  return Boolean(
+    candidate.startsWith("../") ||
+      candidate.startsWith("./") ||
+      candidate.startsWith(".claude/") ||
+      candidate.startsWith(".codex/") ||
+      candidate.startsWith(".github/") ||
+      candidate.startsWith("agents/") ||
+      candidate.startsWith("docs/") ||
+      candidate.startsWith("memory/") ||
+      candidate.startsWith("scripts/") ||
+      candidate.startsWith("sites/") ||
+      candidate.startsWith("templates/") ||
+      candidate.startsWith("tools/"),
+  );
+}
+
+function isDocumentedExampleReference(candidate: string, text: string, index: number): boolean {
+  if (/[A-Z]{2,}/.test(candidate)) return true;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Stop treating all-uppercase path segments as examples**

Remove or narrow the `[A-Z]{2,}` shortcut in `isDocumentedExampleReference`; it suppresses real missing-path diagnostics for legitimate files like `docs/README.md` or `agents/operational/PROMPT.md`. Because any two adjacent capitals mark a path as an "example," stale references to existing uppercase-named artifacts are never reported.

Useful? React with 👍 / 👎.

### Review Comment 3172967968

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/agent-artifacts.ts
- Line: 155
- Commit: b186dfdc4ddbe476a6c8c55ca210a0a609254ccd
- Created: 2026-05-01T11:09:22Z
- Updated: 2026-05-01T11:09:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967968

```diff
@@ -102,6 +113,139 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi
   }
 }
 
+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {
+  const scripts = packageScripts(root);
+  for (const record of records) {
+    const text = stripFencedBlocks(record.text);
+    validateNpmRunReferences(record, text, scripts, errors);
+    validateInlinePathReferences(root, record, text, errors);
+  }
+}
+
+function validateNpmRunReferences(
+  record: AgentArtifactRecord,
+  text: string,
+  scripts: Set<string>,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/\bnpm\s+run\s+([A-Za-z0-9:_-]+)/g)) {
+    const script = match[1];
+    if (!scripts.has(script)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_COMMAND",
+        message: `agent artifact references undefined npm script: npm run ${script}`,
+      });
+    }
+  }
+}
+
+function validateInlinePathReferences(
+  root: string,
+  record: AgentArtifactRecord,
+  text: string,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/`([^`\n]+)`/g)) {
+    const candidate = normalizeInlinePathCandidate(match[1]);
+    if (!candidate || !isConcretePathReference(candidate)) continue;
+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;
+    const resolved = resolveReferencePath(root, record.path, candidate);
+    if (!fs.existsSync(resolved)) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Ignore Markdown anchors in inline path existence checks**

`validateInlinePathReferences` resolves and checks the full inline token, so a valid reference like ``docs/verify-gate.md#run-the-full-gate`` is treated as a filesystem path and reported missing. Because `#...` is a Markdown fragment (not part of the file path), this produces false `AGENT_PATH` failures and can break `check:agents` for legitimate anchored references. Strip fragment/query suffixes before calling `fs.existsSync`.

Useful? React with 👍 / 👎.

### Review Comment 3172967970

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/agent-artifacts.ts
- Line: 175
- Commit: b186dfdc4ddbe476a6c8c55ca210a0a609254ccd
- Created: 2026-05-01T11:09:22Z
- Updated: 2026-05-01T11:09:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967970

```diff
@@ -102,6 +113,139 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi
   }
 }
 
+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {
+  const scripts = packageScripts(root);
+  for (const record of records) {
+    const text = stripFencedBlocks(record.text);
+    validateNpmRunReferences(record, text, scripts, errors);
+    validateInlinePathReferences(root, record, text, errors);
+  }
+}
+
+function validateNpmRunReferences(
+  record: AgentArtifactRecord,
+  text: string,
+  scripts: Set<string>,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/\bnpm\s+run\s+([A-Za-z0-9:_-]+)/g)) {
+    const script = match[1];
+    if (!scripts.has(script)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_COMMAND",
+        message: `agent artifact references undefined npm script: npm run ${script}`,
+      });
+    }
+  }
+}
+
+function validateInlinePathReferences(
+  root: string,
+  record: AgentArtifactRecord,
+  text: string,
+  errors: DiagnosticInput[],
+): void {
+  for (const match of text.matchAll(/`([^`\n]+)`/g)) {
+    const candidate = normalizeInlinePathCandidate(match[1]);
+    if (!candidate || !isConcretePathReference(candidate)) continue;
+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;
+    const resolved = resolveReferencePath(root, record.path, candidate);
+    if (!fs.existsSync(resolved)) {
+      errors.push({
+        path: record.path,
+        line: lineNumberAt(text, match.index || 0),
+        code: "AGENT_PATH",
+        message: `agent artifact references missing path: ${candidate}`,
+      });
+    }
+  }
+}
+
+function packageScripts(root: string): Set<string> {
+  const packagePath = path.join(root, "package.json");
+  if (!fs.existsSync(packagePath)) return new Set();
+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };
+  if (!parsed.scripts || typeof parsed.scripts !== "object" || Array.isArray(parsed.scripts)) return new Set();
+  return new Set(Object.keys(parsed.scripts));
+}
+
+function stripFencedBlocks(text: string): string {
+  return text.replace(/```[\s\S]*?```/g, (block) => "\n".repeat(block.split(/\r?\n/).length - 1));
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Strip tilde fences before scanning command/path refs**

The fenced-block stripping logic only handles triple backticks, but Markdown also permits `~~~` fences. As a result, examples inside tilde-fenced blocks are still scanned and can incorrectly emit `AGENT_COMMAND`/`AGENT_PATH` diagnostics (for example, a sample `npm run ...` line), contradicting the intended “ignore fenced examples” behavior and causing avoidable CI failures.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
    "id": 3613806868,
    "node_id": "PR_kwDOSNUxQM7XZlEU",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
    "number": 115,
    "state": "closed",
    "locked": false,
    "title": "feat(scripts): validate agent artifact references",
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
    "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
    "created_at": "2026-05-01T10:51:18Z",
    "updated_at": "2026-05-01T11:16:14Z",
    "closed_at": "2026-05-01T11:16:13Z",
    "merged_at": "2026-05-01T11:16:13Z",
    "merge_commit_sha": "3e66f39f011988a9dc71366060a6c2851c834561",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/38b51b0a8e862bc1fa68ba1106cbf284ab5205ee",
    "head": {
      "label": "Luis85:feat/agent-artifact-references",
      "ref": "feat/agent-artifact-references",
      "sha": "38b51b0a8e862bc1fa68ba1106cbf284ab5205ee",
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
      "sha": "e58aafd14d6de64e88a4275ec409bbcb40185d6a",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/115"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/38b51b0a8e862bc1fa68ba1106cbf284ab5205ee"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 5,
    "additions": 322,
    "deletions": 7
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359000940",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#issuecomment-4359000940",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
      "id": 4359000940,
      "node_id": "IC_kwDOSNUxQM8AAAABA9ETbA",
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
      "created_at": "2026-05-01T11:04:08Z",
      "updated_at": "2026-05-01T11:04:08Z",
      "body": "Addressed both review threads in b186dfd.\n\n- “Include spec-track directories in path validation”: added workflow roots (`specs/`, `discovery/`, `projects/`, `roadmaps/`, `portfolio/`, `quality/`, and `scaffolding/`) to concrete path validation and added regression coverage.\n- “Stop treating all-uppercase path segments as examples”: replaced the broad uppercase shortcut with narrower placeholder detection for tokens like `YYYY-MM-DD`/`NNNN`; real uppercase paths such as `docs/MISSING.md` are now validated.\n\nVerification:\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359000940/reactions",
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
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359027012",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#issuecomment-4359027012",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
      "id": 4359027012,
      "node_id": "IC_kwDOSNUxQM8AAAABA9F5RA",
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
      "created_at": "2026-05-01T11:12:40Z",
      "updated_at": "2026-05-01T11:12:40Z",
      "body": "Addressed the latest review feedback in `38b51b0`:\n\n- Strip Markdown fragment/query suffixes before checking inline path references, so links such as `docs/verify-gate.md#run-the-full-gate` validate against the underlying file.\n- Strip both backtick and tilde fenced blocks before command/path scanning, so fenced examples do not produce false positives.\n\nVerification:\n\n- `npm run test:scripts`\n- `npm run typecheck:scripts`\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359027012/reactions",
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
      "id": 25068456744,
      "node_id": "HRDE_lADOSNUxQM8AAAABBB277s8AAAAF1jJLKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456744",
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
      "created_at": "2026-05-01T11:16:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "id": 4364024814,
        "node_id": "PR_kwDOSNUxQM7XZlEU",
        "number": 115,
        "title": "feat(scripts): validate agent artifact references",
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
        "comments": 2,
        "created_at": "2026-05-01T10:51:18Z",
        "updated_at": "2026-05-01T11:16:14Z",
        "closed_at": "2026-05-01T11:16:13Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
          "merged_at": "2026-05-01T11:16:13Z"
        },
        "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068456369,
      "node_id": "CE_lADOSNUxQM8AAAABBB277s8AAAAF1jJJsQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456369",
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
      "created_at": "2026-05-01T11:16:13Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "id": 4364024814,
        "node_id": "PR_kwDOSNUxQM7XZlEU",
        "number": 115,
        "title": "feat(scripts): validate agent artifact references",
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
        "comments": 2,
        "created_at": "2026-05-01T10:51:18Z",
        "updated_at": "2026-05-01T11:16:14Z",
        "closed_at": "2026-05-01T11:16:13Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
          "merged_at": "2026-05-01T11:16:13Z"
        },
        "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25068456343,
      "node_id": "ME_lADOSNUxQM8AAAABBB277s8AAAAF1jJJlw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25068456343",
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
      "commit_id": "3e66f39f011988a9dc71366060a6c2851c834561",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e66f39f011988a9dc71366060a6c2851c834561",
      "created_at": "2026-05-01T11:16:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
        "id": 4364024814,
        "node_id": "PR_kwDOSNUxQM7XZlEU",
        "number": 115,
        "title": "feat(scripts): validate agent artifact references",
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
        "comments": 2,
        "created_at": "2026-05-01T10:51:18Z",
        "updated_at": "2026-05-01T11:16:14Z",
        "closed_at": "2026-05-01T11:16:13Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/115",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/115.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/115.patch",
          "merged_at": "2026-05-01T11:16:13Z"
        },
        "body": "## Summary\n\n- Extends `check:agents` to validate concrete inline repository path references in agent, skill, and operational-agent artifacts.\n- Adds undefined `npm run <script>` detection for agent-facing artifacts while ignoring fenced examples and documented generated/template paths.\n- Documents the expanded agent artifact contract and adds regression coverage for missing references and ignored examples.\n\n## Verification\n\n- `npm run check:agents -- --json`\n- `npm run verify:changed`\n- `npm run verify`\n\n## Chunk\n\nThis is chunk 3 of the automation hardening follow-up series. It focuses on stale path and command references in agent-facing product artifacts. The requested long-term self-check command should be handled in a separate chunk to keep this PR scoped.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/115/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4210896550,
      "node_id": "PRR_kwDOSNUxQM76_S6m",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `1f8d623ab3`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210896550",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210896550"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "submitted_at": "2026-05-01T10:55:50Z",
      "commit_id": "1f8d623ab302cf14498387e45d24e4136f152647"
    },
    {
      "id": 4210920824,
      "node_id": "PRR_kwDOSNUxQM76_Y14",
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
      "body": "@codex review",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210920824",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210920824"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "submitted_at": "2026-05-01T11:04:59Z",
      "commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd"
    },
    {
      "id": 4210930704,
      "node_id": "PRR_kwDOSNUxQM76_bQQ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b186dfdc4d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210930704",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#pullrequestreview-4210930704"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "submitted_at": "2026-05-01T11:09:22Z",
      "commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938596",
      "pull_request_review_id": 4210896550,
      "id": 3172938596,
      "node_id": "PRRC_kwDOSNUxQM69HzNk",
      "diff_hunk": "@@ -102,6 +113,122 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi\n   }\n }\n \n+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {\n+  const scripts = packageScripts(root);\n+  for (const record of records) {\n+    const text = stripFencedBlocks(record.text);\n+    validateNpmRunReferences(record, text, scripts, errors);\n+    validateInlinePathReferences(root, record, text, errors);\n+  }\n+}\n+\n+function validateNpmRunReferences(\n+  record: AgentArtifactRecord,\n+  text: string,\n+  scripts: Set<string>,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/\\bnpm\\s+run\\s+([A-Za-z0-9:_-]+)/g)) {\n+    const script = match[1];\n+    if (!scripts.has(script)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_COMMAND\",\n+        message: `agent artifact references undefined npm script: npm run ${script}`,\n+      });\n+    }\n+  }\n+}\n+\n+function validateInlinePathReferences(\n+  root: string,\n+  record: AgentArtifactRecord,\n+  text: string,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/`([^`\\n]+)`/g)) {\n+    const candidate = normalizeInlinePathCandidate(match[1]);\n+    if (!candidate || !isConcretePathReference(candidate)) continue;\n+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;\n+    const resolved = resolveReferencePath(root, record.path, candidate);\n+    if (!fs.existsSync(resolved)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_PATH\",\n+        message: `agent artifact references missing path: ${candidate}`,\n+      });\n+    }\n+  }\n+}\n+\n+function packageScripts(root: string): Set<string> {\n+  const packagePath = path.join(root, \"package.json\");\n+  if (!fs.existsSync(packagePath)) return new Set();\n+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };\n+  if (!parsed.scripts || typeof parsed.scripts !== \"object\" || Array.isArray(parsed.scripts)) return new Set();\n+  return new Set(Object.keys(parsed.scripts));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  return text.replace(/```[\\s\\S]*?```/g, (block) => \"\\n\".repeat(block.split(/\\r?\\n/).length - 1));\n+}\n+\n+function normalizeInlinePathCandidate(value: string): string | null {\n+  const candidate = value.trim().replace(/[.,;:]+$/g, \"\");\n+  if (!candidate || candidate.includes(\" \")) return null;\n+  return candidate;\n+}\n+\n+function isConcretePathReference(candidate: string): boolean {\n+  if (!candidate.includes(\"/\") && !candidate.startsWith(\".\")) return false;\n+  if (/^(https?:|mailto:|#|\\/)/.test(candidate)) return false;\n+  if (/[<>{}*$]/.test(candidate)) return false;\n+  if (candidate.includes(\"*\")) return false;\n+  if (candidate.startsWith(\"npm \")) return false;\n+  return Boolean(\n+    candidate.startsWith(\"../\") ||\n+      candidate.startsWith(\"./\") ||\n+      candidate.startsWith(\".claude/\") ||\n+      candidate.startsWith(\".codex/\") ||\n+      candidate.startsWith(\".github/\") ||\n+      candidate.startsWith(\"agents/\") ||\n+      candidate.startsWith(\"docs/\") ||",
      "path": "scripts/lib/agent-artifacts.ts",
      "commit_id": "38b51b0a8e862bc1fa68ba1106cbf284ab5205ee",
      "original_commit_id": "1f8d623ab302cf14498387e45d24e4136f152647",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Include spec-track directories in path validation**\n\nUpdate the concrete-path whitelist so references under core workflow roots (for example `specs/`, `discovery/`, `projects/`, `roadmaps/`, `portfolio/`, `quality/`, and `scaffolding/`) are validated too. Right now `isConcretePathReference` only recognizes a small subset of top-level directories, so stale paths in many agent/skill docs are silently skipped even though this change is meant to catch stale inline repository references.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:55:50Z",
      "updated_at": "2026-05-01T10:55:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938596",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938596"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938596"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938596/reactions",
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
      "start_line": 193,
      "original_start_line": 193,
      "start_side": "RIGHT",
      "line": 198,
      "original_line": 197,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 157,
      "position": 158,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938600",
      "pull_request_review_id": 4210896550,
      "id": 3172938600,
      "node_id": "PRRC_kwDOSNUxQM69HzNo",
      "diff_hunk": "@@ -102,6 +113,122 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi\n   }\n }\n \n+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {\n+  const scripts = packageScripts(root);\n+  for (const record of records) {\n+    const text = stripFencedBlocks(record.text);\n+    validateNpmRunReferences(record, text, scripts, errors);\n+    validateInlinePathReferences(root, record, text, errors);\n+  }\n+}\n+\n+function validateNpmRunReferences(\n+  record: AgentArtifactRecord,\n+  text: string,\n+  scripts: Set<string>,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/\\bnpm\\s+run\\s+([A-Za-z0-9:_-]+)/g)) {\n+    const script = match[1];\n+    if (!scripts.has(script)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_COMMAND\",\n+        message: `agent artifact references undefined npm script: npm run ${script}`,\n+      });\n+    }\n+  }\n+}\n+\n+function validateInlinePathReferences(\n+  root: string,\n+  record: AgentArtifactRecord,\n+  text: string,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/`([^`\\n]+)`/g)) {\n+    const candidate = normalizeInlinePathCandidate(match[1]);\n+    if (!candidate || !isConcretePathReference(candidate)) continue;\n+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;\n+    const resolved = resolveReferencePath(root, record.path, candidate);\n+    if (!fs.existsSync(resolved)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_PATH\",\n+        message: `agent artifact references missing path: ${candidate}`,\n+      });\n+    }\n+  }\n+}\n+\n+function packageScripts(root: string): Set<string> {\n+  const packagePath = path.join(root, \"package.json\");\n+  if (!fs.existsSync(packagePath)) return new Set();\n+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };\n+  if (!parsed.scripts || typeof parsed.scripts !== \"object\" || Array.isArray(parsed.scripts)) return new Set();\n+  return new Set(Object.keys(parsed.scripts));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  return text.replace(/```[\\s\\S]*?```/g, (block) => \"\\n\".repeat(block.split(/\\r?\\n/).length - 1));\n+}\n+\n+function normalizeInlinePathCandidate(value: string): string | null {\n+  const candidate = value.trim().replace(/[.,;:]+$/g, \"\");\n+  if (!candidate || candidate.includes(\" \")) return null;\n+  return candidate;\n+}\n+\n+function isConcretePathReference(candidate: string): boolean {\n+  if (!candidate.includes(\"/\") && !candidate.startsWith(\".\")) return false;\n+  if (/^(https?:|mailto:|#|\\/)/.test(candidate)) return false;\n+  if (/[<>{}*$]/.test(candidate)) return false;\n+  if (candidate.includes(\"*\")) return false;\n+  if (candidate.startsWith(\"npm \")) return false;\n+  return Boolean(\n+    candidate.startsWith(\"../\") ||\n+      candidate.startsWith(\"./\") ||\n+      candidate.startsWith(\".claude/\") ||\n+      candidate.startsWith(\".codex/\") ||\n+      candidate.startsWith(\".github/\") ||\n+      candidate.startsWith(\"agents/\") ||\n+      candidate.startsWith(\"docs/\") ||\n+      candidate.startsWith(\"memory/\") ||\n+      candidate.startsWith(\"scripts/\") ||\n+      candidate.startsWith(\"sites/\") ||\n+      candidate.startsWith(\"templates/\") ||\n+      candidate.startsWith(\"tools/\"),\n+  );\n+}\n+\n+function isDocumentedExampleReference(candidate: string, text: string, index: number): boolean {\n+  if (/[A-Z]{2,}/.test(candidate)) return true;",
      "path": "scripts/lib/agent-artifacts.ts",
      "commit_id": "1f8d623ab302cf14498387e45d24e4136f152647",
      "original_commit_id": "1f8d623ab302cf14498387e45d24e4136f152647",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Stop treating all-uppercase path segments as examples**\n\nRemove or narrow the `[A-Z]{2,}` shortcut in `isDocumentedExampleReference`; it suppresses real missing-path diagnostics for legitimate files like `docs/README.md` or `agents/operational/PROMPT.md`. Because any two adjacent capitals mark a path as an \"example,\" stale references to existing uppercase-named artifacts are never reported.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T10:55:50Z",
      "updated_at": "2026-05-01T10:55:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938600",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938600"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172938600"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172938600/reactions",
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
      "original_line": 207,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 167,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967968",
      "pull_request_review_id": 4210930704,
      "id": 3172967968,
      "node_id": "PRRC_kwDOSNUxQM69H6Yg",
      "diff_hunk": "@@ -102,6 +113,139 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi\n   }\n }\n \n+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {\n+  const scripts = packageScripts(root);\n+  for (const record of records) {\n+    const text = stripFencedBlocks(record.text);\n+    validateNpmRunReferences(record, text, scripts, errors);\n+    validateInlinePathReferences(root, record, text, errors);\n+  }\n+}\n+\n+function validateNpmRunReferences(\n+  record: AgentArtifactRecord,\n+  text: string,\n+  scripts: Set<string>,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/\\bnpm\\s+run\\s+([A-Za-z0-9:_-]+)/g)) {\n+    const script = match[1];\n+    if (!scripts.has(script)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_COMMAND\",\n+        message: `agent artifact references undefined npm script: npm run ${script}`,\n+      });\n+    }\n+  }\n+}\n+\n+function validateInlinePathReferences(\n+  root: string,\n+  record: AgentArtifactRecord,\n+  text: string,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/`([^`\\n]+)`/g)) {\n+    const candidate = normalizeInlinePathCandidate(match[1]);\n+    if (!candidate || !isConcretePathReference(candidate)) continue;\n+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;\n+    const resolved = resolveReferencePath(root, record.path, candidate);\n+    if (!fs.existsSync(resolved)) {",
      "path": "scripts/lib/agent-artifacts.ts",
      "commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd",
      "original_commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Ignore Markdown anchors in inline path existence checks**\n\n`validateInlinePathReferences` resolves and checks the full inline token, so a valid reference like ``docs/verify-gate.md#run-the-full-gate`` is treated as a filesystem path and reported missing. Because `#...` is a Markdown fragment (not part of the file path), this produces false `AGENT_PATH` failures and can break `check:agents` for legitimate anchored references. Strip fragment/query suffixes before calling `fs.existsSync`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:09:22Z",
      "updated_at": "2026-05-01T11:09:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967968",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967968"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967968"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967968/reactions",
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
      "original_start_line": 154,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 155,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 115,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967970",
      "pull_request_review_id": 4210930704,
      "id": 3172967970,
      "node_id": "PRRC_kwDOSNUxQM69H6Yi",
      "diff_hunk": "@@ -102,6 +113,139 @@ function validateOperationalAgents(root: string, errors: DiagnosticInput[]): voi\n   }\n }\n \n+function validateArtifactReferences(root: string, records: AgentArtifactRecord[], errors: DiagnosticInput[]): void {\n+  const scripts = packageScripts(root);\n+  for (const record of records) {\n+    const text = stripFencedBlocks(record.text);\n+    validateNpmRunReferences(record, text, scripts, errors);\n+    validateInlinePathReferences(root, record, text, errors);\n+  }\n+}\n+\n+function validateNpmRunReferences(\n+  record: AgentArtifactRecord,\n+  text: string,\n+  scripts: Set<string>,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/\\bnpm\\s+run\\s+([A-Za-z0-9:_-]+)/g)) {\n+    const script = match[1];\n+    if (!scripts.has(script)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_COMMAND\",\n+        message: `agent artifact references undefined npm script: npm run ${script}`,\n+      });\n+    }\n+  }\n+}\n+\n+function validateInlinePathReferences(\n+  root: string,\n+  record: AgentArtifactRecord,\n+  text: string,\n+  errors: DiagnosticInput[],\n+): void {\n+  for (const match of text.matchAll(/`([^`\\n]+)`/g)) {\n+    const candidate = normalizeInlinePathCandidate(match[1]);\n+    if (!candidate || !isConcretePathReference(candidate)) continue;\n+    if (isDocumentedExampleReference(candidate, text, match.index || 0)) continue;\n+    const resolved = resolveReferencePath(root, record.path, candidate);\n+    if (!fs.existsSync(resolved)) {\n+      errors.push({\n+        path: record.path,\n+        line: lineNumberAt(text, match.index || 0),\n+        code: \"AGENT_PATH\",\n+        message: `agent artifact references missing path: ${candidate}`,\n+      });\n+    }\n+  }\n+}\n+\n+function packageScripts(root: string): Set<string> {\n+  const packagePath = path.join(root, \"package.json\");\n+  if (!fs.existsSync(packagePath)) return new Set();\n+  const parsed = JSON.parse(readText(packagePath)) as { scripts?: unknown };\n+  if (!parsed.scripts || typeof parsed.scripts !== \"object\" || Array.isArray(parsed.scripts)) return new Set();\n+  return new Set(Object.keys(parsed.scripts));\n+}\n+\n+function stripFencedBlocks(text: string): string {\n+  return text.replace(/```[\\s\\S]*?```/g, (block) => \"\\n\".repeat(block.split(/\\r?\\n/).length - 1));",
      "path": "scripts/lib/agent-artifacts.ts",
      "commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd",
      "original_commit_id": "b186dfdc4ddbe476a6c8c55ca210a0a609254ccd",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Strip tilde fences before scanning command/path refs**\n\nThe fenced-block stripping logic only handles triple backticks, but Markdown also permits `~~~` fences. As a result, examples inside tilde-fenced blocks are still scanned and can incorrectly emit `AGENT_COMMAND`/`AGENT_PATH` diagnostics (for example, a sample `npm run ...` line), contradicting the intended “ignore fenced examples” behavior and causing avoidable CI failures.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T11:09:22Z",
      "updated_at": "2026-05-01T11:09:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967970",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967970"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/115#discussion_r3172967970"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/115"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3172967970/reactions",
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
      "original_line": 175,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 135,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
