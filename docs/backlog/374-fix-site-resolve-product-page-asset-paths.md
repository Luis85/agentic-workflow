---
number: 374
kind: pull-request
type: pull-request
type_locked: false
title: "fix(site): resolve product page asset paths"
aliases:
  - "fix(site): resolve product page asset paths"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/374
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T12:37:03Z
updated_at: 2026-05-08T12:49:40Z
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: false
merged_at: null
merge_commit_sha: b98d22e0f0bed6e33b0e2001160cb1f676ad6d65
base_ref: develop
head_ref: fix/product-page-assets
review_count: 4
review_comments_count: 4
commit_count: 3
changed_files: 8
additions: 121
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

# fix(site): resolve product page asset paths

Source: https://github.com/Luis85/agentic-workflow/pull/374

## Body

## Summary
- Fix product-page static asset URLs by deriving component asset paths from the configured Astro/GitHub Pages base instead of the current route path.
- Add explicit SVG and legacy favicon declarations plus a committed `favicon.ico` fallback.
- Polish the landing hero with the existing workflow visual, stronger Specorator positioning copy, and a secondary README CTA.
- Add regression assertions for favicon, mark, workflow-image paths, and route-independent site-base usage.

## Verification
- `npm run test:scripts -- sites-landing-section sites-build sites-axe`
- `npm run verify`
- Astro preview HTTP check returned 200 for `/agentic-workflow/`, `/agentic-workflow/assets/specorator-mark.svg`, `/agentic-workflow/assets/specorator-workflow.svg`, `/agentic-workflow/assets/favicon.svg`, and `/agentic-workflow/favicon.ico`.

## Review response
- Addressed Codex review feedback in `7c64804`: assets and the header brand link now use the configured site base, not `Astro.url.pathname`.

## Notes
- The verify run still emits existing content-loader warnings about older workflow-state/ADR status values; the gate completed successfully.
- No deployment was performed from this branch.

## Comments
_No comments._

## Issue Events

_No issue events._

## Reviews

### Review 4252283466

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b21d62a2b14136f1dc7360ff87fed4c6192e27fa
- Submitted: 2026-05-08T12:41:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252283466


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b21d62a2b1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4252308616

- Author: Luis85
- State: COMMENTED
- Commit: 7c6480417e0a7a77ac24b683b1653fcf10931597
- Submitted: 2026-05-08T12:46:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308616

_No body._

### Review 4252308758

- Author: Luis85
- State: COMMENTED
- Commit: 7c6480417e0a7a77ac24b683b1653fcf10931597
- Submitted: 2026-05-08T12:46:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308758

_No body._

### Review 4252342212

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 6384767c49e9d44ea0f933e9f7f571feaf537f1c
- Submitted: 2026-05-08T12:52:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252342212


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `6384767c49`
    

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

### Review Comment 3208700953

- Author: chatgpt-codex-connector[bot]
- Path: sites/src/layouts/BaseLayout.astro
- Line: 35
- Commit: b21d62a2b14136f1dc7360ff87fed4c6192e27fa
- Created: 2026-05-08T12:41:19Z
- Updated: 2026-05-08T12:41:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700953

```diff
@@ -27,6 +27,14 @@ const {
   description = "Spec-driven, agentic software development.",
   productName = "Specorator",
 } = Astro.props;
+
+const pageBase = Astro.url.pathname.endsWith("/")
+  ? Astro.url.pathname
+  : `${Astro.url.pathname}/`;
+const assetHref = (path: string) => `${pageBase}${path.replace(/^\/+/, "")}`;
+const faviconHref = assetHref("assets/favicon.svg");
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Derive asset URLs from site base, not page pathname**

`assetHref` is built from `Astro.url.pathname`, so any page rendered below the root path (for example `/agentic-workflow/docs/`) will emit URLs like `/agentic-workflow/docs/assets/favicon.svg` and `/agentic-workflow/docs/favicon.ico`. Those files are published at the site base (`/agentic-workflow/assets/...` and `/agentic-workflow/favicon.ico`), so favicons will 404 on non-root routes that use this layout.

Useful? React with 👍 / 👎.

### Review Comment 3208700957

- Author: chatgpt-codex-connector[bot]
- Path: sites/src/components/SiteHeader.astro
- Line: 40
- Commit: b21d62a2b14136f1dc7360ff87fed4c6192e27fa
- Created: 2026-05-08T12:41:19Z
- Updated: 2026-05-08T12:41:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700957

```diff
@@ -28,12 +28,16 @@ const {
   navItems = [],
 } = Astro.props;
 
-// `import.meta.env.BASE_URL` ends with a slash and prefixes paths so the
-// mark resolves under both `/` (local) and `/agentic-workflow/` (Pages).
-const markHref = `${import.meta.env.BASE_URL}assets/specorator-mark.svg`.replace("//", "/");
+// Astro.url includes the configured Pages base in static builds, so the mark
+// resolves under both `/` (local/root) and `/agentic-workflow/` (Pages).
+const pageBase = Astro.url.pathname.endsWith("/")
+  ? Astro.url.pathname
+  : `${Astro.url.pathname}/`;
+const assetHref = (path: string) => `${pageBase}${path.replace(/^\/+/, "")}`;
+const markHref = assetHref("assets/specorator-mark.svg");
 ---
 <header class="site-header" role="banner">
-  <a class="site-header__brand" href={import.meta.env.BASE_URL} aria-label={`${productName} home`}>
+  <a class="site-header__brand" href={pageBase} aria-label={`${productName} home`}>
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Link header brand to the site root**

The brand anchor uses `href={pageBase}`, which resolves to the current page path rather than the configured site root. On any non-root page, clicking the logo will self-link (e.g. stay on `/agentic-workflow/docs/`) instead of returning to home, which breaks standard header-home navigation behavior.

Useful? React with 👍 / 👎.

### Review Comment 3208725170

- Author: Luis85
- Path: sites/src/layouts/BaseLayout.astro
- Line: 35
- Commit: b21d62a2b14136f1dc7360ff87fed4c6192e27fa
- Created: 2026-05-08T12:46:13Z
- Updated: 2026-05-08T12:46:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725170

```diff
@@ -27,6 +27,14 @@ const {
   description = "Spec-driven, agentic software development.",
   productName = "Specorator",
 } = Astro.props;
+
+const pageBase = Astro.url.pathname.endsWith("/")
+  ? Astro.url.pathname
+  : `${Astro.url.pathname}/`;
+const assetHref = (path: string) => `${pageBase}${path.replace(/^\/+/, "")}`;
+const faviconHref = assetHref("assets/favicon.svg");
```

Addressed in `7c64804`: asset URLs now come from a shared `siteBase` helper backed by the configured Astro base (`PUBLIC_SITE_BASE`) instead of `Astro.url.pathname`, so layout favicons stay rooted at `/agentic-workflow/` on nested routes too.

Verification: `npm run test:scripts -- sites-landing-section sites-build sites-axe`; `npm run verify`.

### Review Comment 3208725289

- Author: Luis85
- Path: sites/src/components/SiteHeader.astro
- Line: 40
- Commit: b21d62a2b14136f1dc7360ff87fed4c6192e27fa
- Created: 2026-05-08T12:46:14Z
- Updated: 2026-05-08T12:46:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725289

```diff
@@ -28,12 +28,16 @@ const {
   navItems = [],
 } = Astro.props;
 
-// `import.meta.env.BASE_URL` ends with a slash and prefixes paths so the
-// mark resolves under both `/` (local) and `/agentic-workflow/` (Pages).
-const markHref = `${import.meta.env.BASE_URL}assets/specorator-mark.svg`.replace("//", "/");
+// Astro.url includes the configured Pages base in static builds, so the mark
+// resolves under both `/` (local/root) and `/agentic-workflow/` (Pages).
+const pageBase = Astro.url.pathname.endsWith("/")
+  ? Astro.url.pathname
+  : `${Astro.url.pathname}/`;
+const assetHref = (path: string) => `${pageBase}${path.replace(/^\/+/, "")}`;
+const markHref = assetHref("assets/specorator-mark.svg");
 ---
 <header class="site-header" role="banner">
-  <a class="site-header__brand" href={import.meta.env.BASE_URL} aria-label={`${productName} home`}>
+  <a class="site-header__brand" href={pageBase} aria-label={`${productName} home`}>
```

Addressed in `7c64804`: the header brand link now uses the configured `siteBase`, not the current page path, so it links back to the site root from nested routes.

Verification: `npm run test:scripts -- sites-landing-section sites-build sites-axe`; `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
    "id": 3649611674,
    "node_id": "PR_kwDOSNUxQM7ZiKea",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/374",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/374.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/374.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/374",
    "number": 374,
    "state": "open",
    "locked": false,
    "title": "fix(site): resolve product page asset paths",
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
    "body": "## Summary\n- Fix product-page static asset URLs by deriving component asset paths from the configured Astro/GitHub Pages base instead of the current route path.\n- Add explicit SVG and legacy favicon declarations plus a committed `favicon.ico` fallback.\n- Polish the landing hero with the existing workflow visual, stronger Specorator positioning copy, and a secondary README CTA.\n- Add regression assertions for favicon, mark, workflow-image paths, and route-independent site-base usage.\n\n## Verification\n- `npm run test:scripts -- sites-landing-section sites-build sites-axe`\n- `npm run verify`\n- Astro preview HTTP check returned 200 for `/agentic-workflow/`, `/agentic-workflow/assets/specorator-mark.svg`, `/agentic-workflow/assets/specorator-workflow.svg`, `/agentic-workflow/assets/favicon.svg`, and `/agentic-workflow/favicon.ico`.\n\n## Review response\n- Addressed Codex review feedback in `7c64804`: assets and the header brand link now use the configured site base, not `Astro.url.pathname`.\n\n## Notes\n- The verify run still emits existing content-loader warnings about older workflow-state/ADR status values; the gate completed successfully.\n- No deployment was performed from this branch.",
    "created_at": "2026-05-08T12:37:03Z",
    "updated_at": "2026-05-08T12:49:40Z",
    "closed_at": null,
    "merged_at": null,
    "merge_commit_sha": "b98d22e0f0bed6e33b0e2001160cb1f676ad6d65",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/374/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6384767c49e9d44ea0f933e9f7f571feaf537f1c",
    "head": {
      "label": "Luis85:fix/product-page-assets",
      "ref": "fix/product-page-assets",
      "sha": "6384767c49e9d44ea0f933e9f7f571feaf537f1c",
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
      "label": "Luis85:develop",
      "ref": "develop",
      "sha": "6002f76f8a164b69323967f2a386a08a1088d683",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/374"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/374"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/374/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6384767c49e9d44ea0f933e9f7f571feaf537f1c"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 8,
    "additions": 121,
    "deletions": 8
  },
  "comments": [],
  "events": [],
  "reviews": [
    {
      "id": 4252283466,
      "node_id": "PRR_kwDOSNUxQM79dLJK",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b21d62a2b1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252283466",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252283466"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "submitted_at": "2026-05-08T12:41:19Z",
      "commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa"
    },
    {
      "id": 4252308616,
      "node_id": "PRR_kwDOSNUxQM79dRSI",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308616",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308616"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "submitted_at": "2026-05-08T12:46:13Z",
      "commit_id": "7c6480417e0a7a77ac24b683b1653fcf10931597"
    },
    {
      "id": 4252308758,
      "node_id": "PRR_kwDOSNUxQM79dRUW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308758",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252308758"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "submitted_at": "2026-05-08T12:46:14Z",
      "commit_id": "7c6480417e0a7a77ac24b683b1653fcf10931597"
    },
    {
      "id": 4252342212,
      "node_id": "PRR_kwDOSNUxQM79dZfE",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `6384767c49`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252342212",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#pullrequestreview-4252342212"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "submitted_at": "2026-05-08T12:52:29Z",
      "commit_id": "6384767c49e9d44ea0f933e9f7f571feaf537f1c"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700953",
      "pull_request_review_id": 4252283466,
      "id": 3208700953,
      "node_id": "PRRC_kwDOSNUxQM6_QOQZ",
      "diff_hunk": "@@ -27,6 +27,14 @@ const {\n   description = \"Spec-driven, agentic software development.\",\n   productName = \"Specorator\",\n } = Astro.props;\n+\n+const pageBase = Astro.url.pathname.endsWith(\"/\")\n+  ? Astro.url.pathname\n+  : `${Astro.url.pathname}/`;\n+const assetHref = (path: string) => `${pageBase}${path.replace(/^\\/+/, \"\")}`;\n+const faviconHref = assetHref(\"assets/favicon.svg\");",
      "path": "sites/src/layouts/BaseLayout.astro",
      "commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
      "original_commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Derive asset URLs from site base, not page pathname**\n\n`assetHref` is built from `Astro.url.pathname`, so any page rendered below the root path (for example `/agentic-workflow/docs/`) will emit URLs like `/agentic-workflow/docs/assets/favicon.svg` and `/agentic-workflow/docs/favicon.ico`. Those files are published at the site base (`/agentic-workflow/assets/...` and `/agentic-workflow/favicon.ico`), so favicons will 404 on non-root routes that use this layout.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T12:41:19Z",
      "updated_at": "2026-05-08T12:41:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700953",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700953"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700953"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700953/reactions",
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
      "original_start_line": 31,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 35,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 9,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700957",
      "pull_request_review_id": 4252283466,
      "id": 3208700957,
      "node_id": "PRRC_kwDOSNUxQM6_QOQd",
      "diff_hunk": "@@ -28,12 +28,16 @@ const {\n   navItems = [],\n } = Astro.props;\n \n-// `import.meta.env.BASE_URL` ends with a slash and prefixes paths so the\n-// mark resolves under both `/` (local) and `/agentic-workflow/` (Pages).\n-const markHref = `${import.meta.env.BASE_URL}assets/specorator-mark.svg`.replace(\"//\", \"/\");\n+// Astro.url includes the configured Pages base in static builds, so the mark\n+// resolves under both `/` (local/root) and `/agentic-workflow/` (Pages).\n+const pageBase = Astro.url.pathname.endsWith(\"/\")\n+  ? Astro.url.pathname\n+  : `${Astro.url.pathname}/`;\n+const assetHref = (path: string) => `${pageBase}${path.replace(/^\\/+/, \"\")}`;\n+const markHref = assetHref(\"assets/specorator-mark.svg\");\n ---\n <header class=\"site-header\" role=\"banner\">\n-  <a class=\"site-header__brand\" href={import.meta.env.BASE_URL} aria-label={`${productName} home`}>\n+  <a class=\"site-header__brand\" href={pageBase} aria-label={`${productName} home`}>",
      "path": "sites/src/components/SiteHeader.astro",
      "commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
      "original_commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Link header brand to the site root**\n\nThe brand anchor uses `href={pageBase}`, which resolves to the current page path rather than the configured site root. On any non-root page, clicking the logo will self-link (e.g. stay on `/agentic-workflow/docs/`) instead of returning to home, which breaks standard header-home navigation behavior.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-08T12:41:19Z",
      "updated_at": "2026-05-08T12:41:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700957",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700957"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208700957"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208700957/reactions",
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
      "original_line": 40,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 17,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725170",
      "pull_request_review_id": 4252308616,
      "id": 3208725170,
      "node_id": "PRRC_kwDOSNUxQM6_QUKy",
      "diff_hunk": "@@ -27,6 +27,14 @@ const {\n   description = \"Spec-driven, agentic software development.\",\n   productName = \"Specorator\",\n } = Astro.props;\n+\n+const pageBase = Astro.url.pathname.endsWith(\"/\")\n+  ? Astro.url.pathname\n+  : `${Astro.url.pathname}/`;\n+const assetHref = (path: string) => `${pageBase}${path.replace(/^\\/+/, \"\")}`;\n+const faviconHref = assetHref(\"assets/favicon.svg\");",
      "path": "sites/src/layouts/BaseLayout.astro",
      "commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
      "original_commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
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
      "body": "Addressed in `7c64804`: asset URLs now come from a shared `siteBase` helper backed by the configured Astro base (`PUBLIC_SITE_BASE`) instead of `Astro.url.pathname`, so layout favicons stay rooted at `/agentic-workflow/` on nested routes too.\n\nVerification: `npm run test:scripts -- sites-landing-section sites-build sites-axe`; `npm run verify`.",
      "created_at": "2026-05-08T12:46:13Z",
      "updated_at": "2026-05-08T12:46:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725170",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725170"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725170"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725170/reactions",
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
      "original_start_line": 31,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 35,
      "side": "RIGHT",
      "in_reply_to_id": 3208700953,
      "author_association": "OWNER",
      "original_position": 9,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725289",
      "pull_request_review_id": 4252308758,
      "id": 3208725289,
      "node_id": "PRRC_kwDOSNUxQM6_QUMp",
      "diff_hunk": "@@ -28,12 +28,16 @@ const {\n   navItems = [],\n } = Astro.props;\n \n-// `import.meta.env.BASE_URL` ends with a slash and prefixes paths so the\n-// mark resolves under both `/` (local) and `/agentic-workflow/` (Pages).\n-const markHref = `${import.meta.env.BASE_URL}assets/specorator-mark.svg`.replace(\"//\", \"/\");\n+// Astro.url includes the configured Pages base in static builds, so the mark\n+// resolves under both `/` (local/root) and `/agentic-workflow/` (Pages).\n+const pageBase = Astro.url.pathname.endsWith(\"/\")\n+  ? Astro.url.pathname\n+  : `${Astro.url.pathname}/`;\n+const assetHref = (path: string) => `${pageBase}${path.replace(/^\\/+/, \"\")}`;\n+const markHref = assetHref(\"assets/specorator-mark.svg\");\n ---\n <header class=\"site-header\" role=\"banner\">\n-  <a class=\"site-header__brand\" href={import.meta.env.BASE_URL} aria-label={`${productName} home`}>\n+  <a class=\"site-header__brand\" href={pageBase} aria-label={`${productName} home`}>",
      "path": "sites/src/components/SiteHeader.astro",
      "commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
      "original_commit_id": "b21d62a2b14136f1dc7360ff87fed4c6192e27fa",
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
      "body": "Addressed in `7c64804`: the header brand link now uses the configured `siteBase`, not the current page path, so it links back to the site root from nested routes.\n\nVerification: `npm run test:scripts -- sites-landing-section sites-build sites-axe`; `npm run verify`.",
      "created_at": "2026-05-08T12:46:14Z",
      "updated_at": "2026-05-08T12:46:14Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725289",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725289"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/374#discussion_r3208725289"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/374"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3208725289/reactions",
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
      "original_line": 40,
      "side": "RIGHT",
      "in_reply_to_id": 3208700957,
      "author_association": "OWNER",
      "original_position": 17,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
