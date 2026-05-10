---
number: 361
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote develop -> main for v0.6.0"
aliases:
  - "chore(release): promote develop -> main for v0.6.0"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/361
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:38:34Z
updated_at: 2026-05-08T10:37:47Z
closed_at: 2026-05-08T10:37:47Z
comments_count: 2
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:37:47Z
merge_commit_sha: afd5cb728895d4e62fa80a6a315ff893d72f7d8c
base_ref: main
head_ref: develop
review_count: 2
review_comments_count: 2
commit_count: 185
changed_files: 255
additions: 39697
deletions: 9850
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(release): promote develop -> main for v0.6.0

Source: https://github.com/Luis85/agentic-workflow/pull/361

## Body

## Summary

Standard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.

Headline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.

## Test plan

- [ ] CI green on this PR
- [ ] After merge: tag `v0.6.0` on main locally, push tag
- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)
- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4405499243

- Author: Luis85
- Created: 2026-05-08T09:57:32Z
- Updated: 2026-05-08T09:57:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#issuecomment-4405499243

Fix lands in #362 (use `||` instead of `??`). Once merged, this promotion PR auto-includes it.

### Comment 4405624873

- Author: Luis85
- Created: 2026-05-08T10:17:22Z
- Updated: 2026-05-08T10:17:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#issuecomment-4405624873

Fix lands in #363 — exclude list now skipped when caller passes an explicit `*.test.{ts,tsx,js,jsx}` target. Once merged, this promotion PR auto-includes it.

## Issue Events

```json
[
  {
    "id": 25301854139,
    "node_id": "CE_lADOSNUxQM8AAAABBpTYQ88AAAAF5Bunuw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25301854139",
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
    "created_at": "2026-05-08T10:37:47Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
      "id": 4405385283,
      "node_id": "PR_kwDOSNUxQM7Zepdd",
      "number": 361,
      "title": "chore(release): promote develop -> main for v0.6.0",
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
      "created_at": "2026-05-08T09:38:34Z",
      "updated_at": "2026-05-08T10:37:47Z",
      "closed_at": "2026-05-08T10:37:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/361.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/361.patch",
        "merged_at": "2026-05-08T10:37:47Z"
      },
      "body": "## Summary\n\nStandard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.\n\nHeadline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.\n\n## Test plan\n\n- [ ] CI green on this PR\n- [ ] After merge: tag `v0.6.0` on main locally, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25301854089,
    "node_id": "ME_lADOSNUxQM8AAAABBpTYQ88AAAAF5BuniQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25301854089",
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
    "commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
    "created_at": "2026-05-08T10:37:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
      "id": 4405385283,
      "node_id": "PR_kwDOSNUxQM7Zepdd",
      "number": 361,
      "title": "chore(release): promote develop -> main for v0.6.0",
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
      "created_at": "2026-05-08T09:38:34Z",
      "updated_at": "2026-05-08T10:37:47Z",
      "closed_at": "2026-05-08T10:37:47Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/361.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/361.patch",
        "merged_at": "2026-05-08T10:37:47Z"
      },
      "body": "## Summary\n\nStandard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.\n\nHeadline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.\n\n## Test plan\n\n- [ ] CI green on this PR\n- [ ] After merge: tag `v0.6.0` on main locally, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4251302019

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: bc91fa2af116cace5fc4bf4005a10d42490b44ca
- Submitted: 2026-05-08T09:50:28Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251302019


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `bc91fa2af1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4251425217

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768
- Submitted: 2026-05-08T10:07:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251425217


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `178ebb8ed9`
    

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

### Review Comment 3207857062

- Author: chatgpt-codex-connector[bot]
- Path: sites/astro.config.ts
- Line: 11
- Commit: bc91fa2af116cace5fc4bf4005a10d42490b44ca
- Created: 2026-05-08T09:50:28Z
- Updated: 2026-05-08T09:50:28Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207857062

```diff
@@ -0,0 +1,43 @@
+import { defineConfig } from 'astro/config';
+import tailwindcss from '@tailwindcss/vite';
+import { fileURLToPath } from 'node:url';
+import { dirname, resolve } from 'node:path';
+
+const __dirname = dirname(fileURLToPath(import.meta.url));
+const repoRoot = resolve(__dirname, '..');
+
+export default defineConfig({
+  site: 'https://luis85.github.io',
+  base: process.env.GITHUB_PAGES_BASE ?? '/agentic-workflow/',
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Default Pages base to '/' when configure-pages returns empty**

`actions/configure-pages` can emit an empty `base_path` (for root-hosted Pages sites such as `<owner>.github.io`), but this line uses nullish coalescing, so `""` is treated as a valid value and propagated as `base`. That bypasses the intended fallback path and can generate incorrect root-relative asset/link behavior for forks or root deployments; use an empty-string guard (e.g. `|| '/'`) or omit `base` when the output is empty.

Useful? React with 👍 / 👎.

### Review Comment 3207945673

- Author: chatgpt-codex-connector[bot]
- Path: scripts/test-scripts.ts
- Line: 84
- Commit: 178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768
- Created: 2026-05-08T10:07:40Z
- Updated: 2026-05-08T10:07:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207945673

```diff
@@ -1,14 +1,89 @@
+/**
+ * Forward CLI args to the local Vitest binary; preserve npm-script contract
+ * for `npm run test` and `npm run test:scripts`.
+ *
+ * Behaviour:
+ * - Resolves the Vitest entry script `node_modules/vitest/vitest.mjs` relative
+ *   to the repository root and spawns it via `process.execPath` (Node)
+ *   with `["run", ...process.argv.slice(2)]`. The leading `"run"` forces
+ *   non-watch mode regardless of caller environment. Spawning the JS entry
+ *   directly avoids the Node ≥20 `EINVAL` shim restriction for `.cmd` files
+ *   on Windows; the runtime behaviour is identical to invoking
+ *   `node_modules/.bin/vitest(.cmd)`, which itself just calls `node`.
+ * - Stdio is inherited so the Vitest reporter reaches the user's terminal
+ *   verbatim, and the controlling terminal can deliver SIGINT/SIGTERM directly
+ *   to the child via the shared process group.
+ * - Exit code mirrors Vitest's exit status. On spawn error (e.g. missing
+ *   binary) or signal-termination, the wrapper writes one diagnostic line to
+ *   stderr and exits 1.
+ *
+ * Accepted invocations:
+ * ```
+ *   npm run test:scripts                             # full suite
+ *   npm run test:scripts -- tests/scripts/<file>.ts  # single file
+ *   npm run test:scripts -- -t "<pattern>"           # filter by test name
+ * ```
+ *
+ * The wrapper does not parse, validate, or mutate forwarded arguments —
+ * Vitest is the sole interpreter. See SPEC-VITEST-001..004 and CLAR-VITEST-004.
+ *
+ * @module test-scripts
+ */
+import fs from "node:fs";
 import { spawnSync } from "node:child_process";
-import { relativeToRoot, walkFiles } from "./lib/repo.js";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
 
-const testFiles = walkFiles("tests/scripts", (file) => file.endsWith(".test.ts")).map(relativeToRoot);
+function resolveVitestEntry(): string {
+  const here = path.dirname(fileURLToPath(import.meta.url));
+  const root = path.resolve(here, "..");
+  return path.join(root, "node_modules", "vitest", "vitest.mjs");
+}
 
-if (testFiles.length === 0) {
-  console.error("test:scripts: no test files found under tests/scripts");
-  process.exit(1);
+function repoRootFromHere(): string {
+  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
+}
+
+const vitestEntry = resolveVitestEntry();
+const repoRoot = repoRootFromHere();
+
+// Removability lever (REQ-SITE-019, REQ-SITE-020): when `sites/` is absent
+// (an adopter reverted the Astro migration), exclude the sites-coupled test
+// files from the run so vitest does not fail on imports that resolve into
+// the deleted workspace. The check scripts themselves (check:product-page,
+// check:sites-tokens-mirror) honour the same skip path; this aligns the
+// test runner with that contract.
+//
+// Also exclude on a fresh clone where `sites/` exists but
+// `sites/node_modules/` is missing — root-only `npm ci` does not install
+// the workspace, and vitest fails during import/transform of
+// `sites/src/...` modules before the suite runs. `typecheck-sites-tests`
+// installs deps on demand for the same reason; the runner short-circuits
+// instead, since `npm run test:scripts` should not silently install.
+const sitesDir = path.join(repoRoot, "sites");
+const sitesAbsent = !fs.existsSync(sitesDir);
+const sitesNodeModulesMissing =
+  !sitesAbsent && !fs.existsSync(path.join(sitesDir, "node_modules"));
+const skipSitesTests = sitesAbsent || sitesNodeModulesMissing;
+if (sitesNodeModulesMissing) {
+  process.stderr.write(
+    "[test-scripts] sites/node_modules missing — excluding sites-coupled tests. Run `npm --prefix sites ci` to enable them.\n",
+  );
 }
+const sitesExcludeArgs = skipSitesTests
+  ? [
+      "--exclude",
+      "tests/scripts/sites-*.test.ts",
+      "--exclude",
+      "tests/scripts/check-sites-tokens-mirror.test.ts",
+      "--exclude",
+      "tests/scripts/check-product-page.test.ts",
+    ]
+  : [];
+
+const args = [vitestEntry, "run", ...sitesExcludeArgs, ...process.argv.slice(2)];
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Respect explicit test targets when excluding site tests**

Applying `sitesExcludeArgs` unconditionally causes explicit file runs to fail when `sites/node_modules` is missing: for example, `npm run test:scripts -- tests/scripts/check-product-page.test.ts` gets filtered out, Vitest sees zero files, and exits non-zero (`No test files found`). This breaks the documented single-file invocation path in fresh clones/CI shards before `sites` deps are installed; only implicit suite runs should be auto-excluded, or the wrapper should pass through explicit targets (or enable a pass-with-no-tests fallback).

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
    "id": 3648690013,
    "node_id": "PR_kwDOSNUxQM7Zepdd",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/361.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/361.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
    "number": 361,
    "state": "closed",
    "locked": false,
    "title": "chore(release): promote develop -> main for v0.6.0",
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
    "body": "## Summary\n\nStandard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.\n\nHeadline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.\n\n## Test plan\n\n- [ ] CI green on this PR\n- [ ] After merge: tag `v0.6.0` on main locally, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-08T09:38:34Z",
    "updated_at": "2026-05-08T10:37:47Z",
    "closed_at": "2026-05-08T10:37:47Z",
    "merged_at": "2026-05-08T10:37:47Z",
    "merge_commit_sha": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/57b51953496ff7a8ee0fccd55587d99e21a38443",
    "head": {
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "57b51953496ff7a8ee0fccd55587d99e21a38443",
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
      "sha": "63db949944038f772c43c15433747ecb0647457f",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/361"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/57b51953496ff7a8ee0fccd55587d99e21a38443"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 185,
    "changed_files": 255,
    "additions": 39697,
    "deletions": 9850
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405499243",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#issuecomment-4405499243",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
      "id": 4405499243,
      "node_id": "IC_kwDOSNUxQM8AAAABBpaVaw",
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
      "created_at": "2026-05-08T09:57:32Z",
      "updated_at": "2026-05-08T09:57:32Z",
      "body": "Fix lands in #362 (use `||` instead of `??`). Once merged, this promotion PR auto-includes it.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405499243/reactions",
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
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405624873",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#issuecomment-4405624873",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
      "id": 4405624873,
      "node_id": "IC_kwDOSNUxQM8AAAABBpiAKQ",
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
      "created_at": "2026-05-08T10:17:22Z",
      "updated_at": "2026-05-08T10:17:22Z",
      "body": "Fix lands in #363 — exclude list now skipped when caller passes an explicit `*.test.{ts,tsx,js,jsx}` target. Once merged, this promotion PR auto-includes it.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405624873/reactions",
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
      "performed_via_github_app": null
    }
  ],
  "events": [
    {
      "id": 25301854139,
      "node_id": "CE_lADOSNUxQM8AAAABBpTYQ88AAAAF5Bunuw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25301854139",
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
      "created_at": "2026-05-08T10:37:47Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
        "id": 4405385283,
        "node_id": "PR_kwDOSNUxQM7Zepdd",
        "number": 361,
        "title": "chore(release): promote develop -> main for v0.6.0",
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
        "created_at": "2026-05-08T09:38:34Z",
        "updated_at": "2026-05-08T10:37:47Z",
        "closed_at": "2026-05-08T10:37:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/361.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/361.patch",
          "merged_at": "2026-05-08T10:37:47Z"
        },
        "body": "## Summary\n\nStandard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.\n\nHeadline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.\n\n## Test plan\n\n- [ ] CI green on this PR\n- [ ] After merge: tag `v0.6.0` on main locally, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25301854089,
      "node_id": "ME_lADOSNUxQM8AAAABBpTYQ88AAAAF5BuniQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25301854089",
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
      "commit_id": "afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/afd5cb728895d4e62fa80a6a315ff893d72f7d8c",
      "created_at": "2026-05-08T10:37:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
        "id": 4405385283,
        "node_id": "PR_kwDOSNUxQM7Zepdd",
        "number": 361,
        "title": "chore(release): promote develop -> main for v0.6.0",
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
        "created_at": "2026-05-08T09:38:34Z",
        "updated_at": "2026-05-08T10:37:47Z",
        "closed_at": "2026-05-08T10:37:47Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/361",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/361.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/361.patch",
          "merged_at": "2026-05-08T10:37:47Z"
        },
        "body": "## Summary\n\nStandard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.\n\nHeadline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.\n\n## Test plan\n\n- [ ] CI green on this PR\n- [ ] After merge: tag `v0.6.0` on main locally, push tag\n- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)\n- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/361/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4251302019,
      "node_id": "PRR_kwDOSNUxQM79ZbiD",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `bc91fa2af1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251302019",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251302019"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361"
        }
      },
      "submitted_at": "2026-05-08T09:50:28Z",
      "commit_id": "bc91fa2af116cace5fc4bf4005a10d42490b44ca"
    },
    {
      "id": 4251425217,
      "node_id": "PRR_kwDOSNUxQM79Z5nB",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `178ebb8ed9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251425217",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/361#pullrequestreview-4251425217"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361"
        }
      },
      "submitted_at": "2026-05-08T10:07:40Z",
      "commit_id": "178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207857062",
      "pull_request_review_id": 4251302019,
      "id": 3207857062,
      "node_id": "PRRC_kwDOSNUxQM6_NAOm",
      "diff_hunk": "@@ -0,0 +1,43 @@\n+import { defineConfig } from 'astro/config';\n+import tailwindcss from '@tailwindcss/vite';\n+import { fileURLToPath } from 'node:url';\n+import { dirname, resolve } from 'node:path';\n+\n+const __dirname = dirname(fileURLToPath(import.meta.url));\n+const repoRoot = resolve(__dirname, '..');\n+\n+export default defineConfig({\n+  site: 'https://luis85.github.io',\n+  base: process.env.GITHUB_PAGES_BASE ?? '/agentic-workflow/',",
      "path": "sites/astro.config.ts",
      "commit_id": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
      "original_commit_id": "bc91fa2af116cace5fc4bf4005a10d42490b44ca",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Default Pages base to '/' when configure-pages returns empty**\n\n`actions/configure-pages` can emit an empty `base_path` (for root-hosted Pages sites such as `<owner>.github.io`), but this line uses nullish coalescing, so `\"\"` is treated as a valid value and propagated as `base`. That bypasses the intended fallback path and can generate incorrect root-relative asset/link behavior for forks or root deployments; use an empty-string guard (e.g. `|| '/'`) or omit `base` when the output is empty.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T09:50:28Z",
      "updated_at": "2026-05-08T09:50:28Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207857062",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207857062"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207857062"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207857062/reactions",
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
      "original_line": 11,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207945673",
      "pull_request_review_id": 4251425217,
      "id": 3207945673,
      "node_id": "PRRC_kwDOSNUxQM6_NV3J",
      "diff_hunk": "@@ -1,14 +1,89 @@\n+/**\n+ * Forward CLI args to the local Vitest binary; preserve npm-script contract\n+ * for `npm run test` and `npm run test:scripts`.\n+ *\n+ * Behaviour:\n+ * - Resolves the Vitest entry script `node_modules/vitest/vitest.mjs` relative\n+ *   to the repository root and spawns it via `process.execPath` (Node)\n+ *   with `[\"run\", ...process.argv.slice(2)]`. The leading `\"run\"` forces\n+ *   non-watch mode regardless of caller environment. Spawning the JS entry\n+ *   directly avoids the Node ≥20 `EINVAL` shim restriction for `.cmd` files\n+ *   on Windows; the runtime behaviour is identical to invoking\n+ *   `node_modules/.bin/vitest(.cmd)`, which itself just calls `node`.\n+ * - Stdio is inherited so the Vitest reporter reaches the user's terminal\n+ *   verbatim, and the controlling terminal can deliver SIGINT/SIGTERM directly\n+ *   to the child via the shared process group.\n+ * - Exit code mirrors Vitest's exit status. On spawn error (e.g. missing\n+ *   binary) or signal-termination, the wrapper writes one diagnostic line to\n+ *   stderr and exits 1.\n+ *\n+ * Accepted invocations:\n+ * ```\n+ *   npm run test:scripts                             # full suite\n+ *   npm run test:scripts -- tests/scripts/<file>.ts  # single file\n+ *   npm run test:scripts -- -t \"<pattern>\"           # filter by test name\n+ * ```\n+ *\n+ * The wrapper does not parse, validate, or mutate forwarded arguments —\n+ * Vitest is the sole interpreter. See SPEC-VITEST-001..004 and CLAR-VITEST-004.\n+ *\n+ * @module test-scripts\n+ */\n+import fs from \"node:fs\";\n import { spawnSync } from \"node:child_process\";\n-import { relativeToRoot, walkFiles } from \"./lib/repo.js\";\n+import path from \"node:path\";\n+import { fileURLToPath } from \"node:url\";\n \n-const testFiles = walkFiles(\"tests/scripts\", (file) => file.endsWith(\".test.ts\")).map(relativeToRoot);\n+function resolveVitestEntry(): string {\n+  const here = path.dirname(fileURLToPath(import.meta.url));\n+  const root = path.resolve(here, \"..\");\n+  return path.join(root, \"node_modules\", \"vitest\", \"vitest.mjs\");\n+}\n \n-if (testFiles.length === 0) {\n-  console.error(\"test:scripts: no test files found under tests/scripts\");\n-  process.exit(1);\n+function repoRootFromHere(): string {\n+  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), \"..\");\n+}\n+\n+const vitestEntry = resolveVitestEntry();\n+const repoRoot = repoRootFromHere();\n+\n+// Removability lever (REQ-SITE-019, REQ-SITE-020): when `sites/` is absent\n+// (an adopter reverted the Astro migration), exclude the sites-coupled test\n+// files from the run so vitest does not fail on imports that resolve into\n+// the deleted workspace. The check scripts themselves (check:product-page,\n+// check:sites-tokens-mirror) honour the same skip path; this aligns the\n+// test runner with that contract.\n+//\n+// Also exclude on a fresh clone where `sites/` exists but\n+// `sites/node_modules/` is missing — root-only `npm ci` does not install\n+// the workspace, and vitest fails during import/transform of\n+// `sites/src/...` modules before the suite runs. `typecheck-sites-tests`\n+// installs deps on demand for the same reason; the runner short-circuits\n+// instead, since `npm run test:scripts` should not silently install.\n+const sitesDir = path.join(repoRoot, \"sites\");\n+const sitesAbsent = !fs.existsSync(sitesDir);\n+const sitesNodeModulesMissing =\n+  !sitesAbsent && !fs.existsSync(path.join(sitesDir, \"node_modules\"));\n+const skipSitesTests = sitesAbsent || sitesNodeModulesMissing;\n+if (sitesNodeModulesMissing) {\n+  process.stderr.write(\n+    \"[test-scripts] sites/node_modules missing — excluding sites-coupled tests. Run `npm --prefix sites ci` to enable them.\\n\",\n+  );\n }\n+const sitesExcludeArgs = skipSitesTests\n+  ? [\n+      \"--exclude\",\n+      \"tests/scripts/sites-*.test.ts\",\n+      \"--exclude\",\n+      \"tests/scripts/check-sites-tokens-mirror.test.ts\",\n+      \"--exclude\",\n+      \"tests/scripts/check-product-page.test.ts\",\n+    ]\n+  : [];\n+\n+const args = [vitestEntry, \"run\", ...sitesExcludeArgs, ...process.argv.slice(2)];",
      "path": "scripts/test-scripts.ts",
      "commit_id": "178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768",
      "original_commit_id": "178ebb8ed9c414fe1e15c5dcf2d8305ad7bc9768",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Respect explicit test targets when excluding site tests**\n\nApplying `sitesExcludeArgs` unconditionally causes explicit file runs to fail when `sites/node_modules` is missing: for example, `npm run test:scripts -- tests/scripts/check-product-page.test.ts` gets filtered out, Vitest sees zero files, and exits non-zero (`No test files found`). This breaks the documented single-file invocation path in fresh clones/CI shards before `sites` deps are installed; only implicit suite runs should be auto-excluded, or the wrapper should pass through explicit targets (or enable a pass-with-no-tests fallback).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T10:07:40Z",
      "updated_at": "2026-05-08T10:07:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207945673",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207945673"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/361#discussion_r3207945673"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/361"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3207945673/reactions",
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
      "original_line": 84,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 89,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
