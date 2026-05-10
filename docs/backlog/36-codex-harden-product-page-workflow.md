---
number: 36
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Harden product page workflow"
aliases:
  - "[codex] Harden product page workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/36
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:11:12Z
updated_at: 2026-04-28T19:45:41Z
closed_at: 2026-04-28T19:45:39Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:45:39Z
merge_commit_sha: 14f27d2d9f90bf393c68de8ae1154cfa25a89d68
base_ref: main
head_ref: feat/improve-product-page
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 17
additions: 359
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# [codex] Harden product page workflow

Source: https://github.com/Luis85/agentic-workflow/pull/36

## Body

## What does this PR do?

Improves the product page and the product-page workflow around it:

- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.
- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.
- Adds `sites/README.md` to document the product page source contract.
- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.
- Adds a product-page checkbox to the PR template.
- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.

This branch was merged with current `origin/main` before opening the PR.

## Type of change

- [x] New feature / skill / agent
- [x] Documentation or template improvement
- [x] Workflow / process change

## Checklist

- [x] `npm run verify` gate is green locally
- [x] Docs and steering files updated in this PR — no "I'll do it after"
- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)
- [x] ADR filed if this is an irreversible architectural decision (`/adr:new "<title>"`) — not applicable
- [x] `workflow-state.md` updated if a stage changed — not applicable
- [x] Examples in `examples/` updated or noted as unaffected — unaffected

## Verification

- `npm run check:product-page`
- `git diff --check`
- `npm run verify`
- Confirmed required `sites/` files and Pages workflow path exist

## Known limitations

Browser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24963038283,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m8Sw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963038283",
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
    "created_at": "2026-04-28T19:45:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
      "id": 4345583733,
      "node_id": "PR_kwDOSNUxQM7WdRCl",
      "number": 36,
      "title": "[codex] Harden product page workflow",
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
      "created_at": "2026-04-28T19:11:12Z",
      "updated_at": "2026-04-28T19:45:41Z",
      "closed_at": "2026-04-28T19:45:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
        "merged_at": "2026-04-28T19:45:39Z"
      },
      "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963037180,
    "node_id": "CE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m3_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963037180",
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
    "created_at": "2026-04-28T19:45:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
      "id": 4345583733,
      "node_id": "PR_kwDOSNUxQM7WdRCl",
      "number": 36,
      "title": "[codex] Harden product page workflow",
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
      "created_at": "2026-04-28T19:11:12Z",
      "updated_at": "2026-04-28T19:45:41Z",
      "closed_at": "2026-04-28T19:45:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
        "merged_at": "2026-04-28T19:45:39Z"
      },
      "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963037130,
    "node_id": "ME_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m3yg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963037130",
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
    "commit_id": "14f27d2d9f90bf393c68de8ae1154cfa25a89d68",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/14f27d2d9f90bf393c68de8ae1154cfa25a89d68",
    "created_at": "2026-04-28T19:45:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
      "id": 4345583733,
      "node_id": "PR_kwDOSNUxQM7WdRCl",
      "number": 36,
      "title": "[codex] Harden product page workflow",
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
      "created_at": "2026-04-28T19:11:12Z",
      "updated_at": "2026-04-28T19:45:41Z",
      "closed_at": "2026-04-28T19:45:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
        "merged_at": "2026-04-28T19:45:39Z"
      },
      "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24962444971,
    "node_id": "RFRE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-Cuqw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962444971",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-28T19:26:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
      "id": 4345583733,
      "node_id": "PR_kwDOSNUxQM7WdRCl",
      "number": 36,
      "title": "[codex] Harden product page workflow",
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
      "created_at": "2026-04-28T19:11:12Z",
      "updated_at": "2026-04-28T19:45:41Z",
      "closed_at": "2026-04-28T19:45:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
        "merged_at": "2026-04-28T19:45:39Z"
      },
      "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191798779

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ca7ba7e985859c27a77836881c026bd79786f42f
- Submitted: 2026-04-28T19:29:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191798779


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ca7ba7e985`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191868700

- Author: Luis85
- State: COMMENTED
- Commit: 780f0a0daa0a84b21153abb34fe820e0b1d7a5ce
- Submitted: 2026-04-28T19:41:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191868700

_No body._

## Review Comments

### Review Comment 3156668971

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-product-page.js
- Line: 44
- Commit: ca7ba7e985859c27a77836881c026bd79786f42f
- Created: 2026-04-28T19:29:35Z
- Updated: 2026-04-28T19:29:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156668971

```diff
@@ -0,0 +1,102 @@
+import fs from "node:fs";
+import path from "node:path";
+import { failIfErrors, readText, repoRoot } from "./lib/repo.js";
+
+const errors = [];
+const siteDir = path.join(repoRoot, "sites");
+const indexPath = path.join(siteDir, "index.html");
+const cssPath = path.join(siteDir, "styles.css");
+const pagesWorkflowPath = path.join(repoRoot, ".github/workflows/pages.yml");
+const prTemplatePath = path.join(repoRoot, ".github/PULL_REQUEST_TEMPLATE.md");
+
+assertFile("sites/index.html", indexPath);
+assertFile("sites/styles.css", cssPath);
+assertFile("sites/README.md", path.join(siteDir, "README.md"));
+assertFile(".github/workflows/pages.yml", pagesWorkflowPath);
+
+const index = fs.existsSync(indexPath) ? readText(indexPath) : "";
+const css = fs.existsSync(cssPath) ? readText(cssPath) : "";
+const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : "";
+const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : "";
+
+requireIndexMarkup(index);
+checkLocalReferences(index);
+checkCss(css);
+checkPagesWorkflow(pagesWorkflow);
+checkPrTemplate(prTemplate);
+
+failIfErrors(errors, "check:product-page");
+
+function assertFile(label, filePath) {
+  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);
+  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);
+}
+
+function requireIndexMarkup(html) {
+  const required = [
+    ['<main id="main">', "sites/index.html must expose main content as #main"],
+    ['class="skip-link"', "sites/index.html must include a skip link"],
+    ['rel="icon"', "sites/index.html must include a favicon"],
+    ['property="og:title"', "sites/index.html must include Open Graph metadata"],
+    ['name="twitter:card"', "sites/index.html must include Twitter card metadata"],
+    ["github.com/Luis85/agentic-workflow/generate", "primary CTA should point to the GitHub template generator"],
+    ["assets/artifact-chain.svg", "sites/index.html should include the artifact-chain visual"],
+    ["examples/cli-todo", "sites/index.html should link to the example artifact tree"],
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove repo-specific URL checks from product-page gate**

The new verifier hard-codes this repository’s CTA and example links, so any project created from the template will fail `npm run verify` as soon as maintainers correctly retarget `sites/index.html` to their own repo. Keeping these old URLs just to satisfy the check also leaves users with a broken “Use this template” flow (it points back to `Luis85/agentic-workflow`). Please validate link shape/intent (e.g., a `/generate` template URL) rather than a fixed owner/repo path.

Useful? React with 👍 / 👎.

### Review Comment 3156731096

- Author: Luis85
- Path: scripts/check-product-page.js
- Line: 44
- Commit: ca7ba7e985859c27a77836881c026bd79786f42f
- Created: 2026-04-28T19:41:38Z
- Updated: 2026-04-28T19:41:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156731096

```diff
@@ -0,0 +1,102 @@
+import fs from "node:fs";
+import path from "node:path";
+import { failIfErrors, readText, repoRoot } from "./lib/repo.js";
+
+const errors = [];
+const siteDir = path.join(repoRoot, "sites");
+const indexPath = path.join(siteDir, "index.html");
+const cssPath = path.join(siteDir, "styles.css");
+const pagesWorkflowPath = path.join(repoRoot, ".github/workflows/pages.yml");
+const prTemplatePath = path.join(repoRoot, ".github/PULL_REQUEST_TEMPLATE.md");
+
+assertFile("sites/index.html", indexPath);
+assertFile("sites/styles.css", cssPath);
+assertFile("sites/README.md", path.join(siteDir, "README.md"));
+assertFile(".github/workflows/pages.yml", pagesWorkflowPath);
+
+const index = fs.existsSync(indexPath) ? readText(indexPath) : "";
+const css = fs.existsSync(cssPath) ? readText(cssPath) : "";
+const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : "";
+const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : "";
+
+requireIndexMarkup(index);
+checkLocalReferences(index);
+checkCss(css);
+checkPagesWorkflow(pagesWorkflow);
+checkPrTemplate(prTemplate);
+
+failIfErrors(errors, "check:product-page");
+
+function assertFile(label, filePath) {
+  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);
+  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);
+}
+
+function requireIndexMarkup(html) {
+  const required = [
+    ['<main id="main">', "sites/index.html must expose main content as #main"],
+    ['class="skip-link"', "sites/index.html must include a skip link"],
+    ['rel="icon"', "sites/index.html must include a favicon"],
+    ['property="og:title"', "sites/index.html must include Open Graph metadata"],
+    ['name="twitter:card"', "sites/index.html must include Twitter card metadata"],
+    ["github.com/Luis85/agentic-workflow/generate", "primary CTA should point to the GitHub template generator"],
+    ["assets/artifact-chain.svg", "sites/index.html should include the artifact-chain visual"],
+    ["examples/cli-todo", "sites/index.html should link to the example artifact tree"],
```

Addressed in `780f0a0`.

Changed `check-product-page` to validate URL shape/intent instead of hard-coding `Luis85/agentic-workflow`:
- template CTA now accepts any `https://github.com/<owner>/<repo>/generate` URL
- example link now accepts any link containing an `examples/` artifact path
- shared href/src parsing keeps local asset and anchor validation intact

Verification: `npm run check:product-page`, `git diff --check`, `npm run verify`, and GitHub `verify` all pass.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
    "id": 3597996197,
    "node_id": "PR_kwDOSNUxQM7WdRCl",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
    "number": 36,
    "state": "closed",
    "locked": false,
    "title": "[codex] Harden product page workflow",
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
    "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
    "created_at": "2026-04-28T19:11:12Z",
    "updated_at": "2026-04-28T19:45:41Z",
    "closed_at": "2026-04-28T19:45:39Z",
    "merged_at": "2026-04-28T19:45:39Z",
    "merge_commit_sha": "14f27d2d9f90bf393c68de8ae1154cfa25a89d68",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b5e65d22e9560f41c6ee7be71a23a0108a6e58a7",
    "head": {
      "label": "Luis85:feat/improve-product-page",
      "ref": "feat/improve-product-page",
      "sha": "b5e65d22e9560f41c6ee7be71a23a0108a6e58a7",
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
      "sha": "f8da25fd8500d764599aecad2df1f5d0c025a698",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/36"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b5e65d22e9560f41c6ee7be71a23a0108a6e58a7"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 17,
    "additions": 359,
    "deletions": 9
  },
  "comments": [],
  "events": [
    {
      "id": 24963038283,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m8Sw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963038283",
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
      "created_at": "2026-04-28T19:45:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "id": 4345583733,
        "node_id": "PR_kwDOSNUxQM7WdRCl",
        "number": 36,
        "title": "[codex] Harden product page workflow",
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
        "created_at": "2026-04-28T19:11:12Z",
        "updated_at": "2026-04-28T19:45:41Z",
        "closed_at": "2026-04-28T19:45:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
          "merged_at": "2026-04-28T19:45:39Z"
        },
        "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963037180,
      "node_id": "CE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m3_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963037180",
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
      "created_at": "2026-04-28T19:45:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "id": 4345583733,
        "node_id": "PR_kwDOSNUxQM7WdRCl",
        "number": 36,
        "title": "[codex] Harden product page workflow",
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
        "created_at": "2026-04-28T19:11:12Z",
        "updated_at": "2026-04-28T19:45:41Z",
        "closed_at": "2026-04-28T19:45:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
          "merged_at": "2026-04-28T19:45:39Z"
        },
        "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963037130,
      "node_id": "ME_lADOSNUxQM8AAAABAwRYdc8AAAAFz-m3yg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963037130",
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
      "commit_id": "14f27d2d9f90bf393c68de8ae1154cfa25a89d68",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/14f27d2d9f90bf393c68de8ae1154cfa25a89d68",
      "created_at": "2026-04-28T19:45:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "id": 4345583733,
        "node_id": "PR_kwDOSNUxQM7WdRCl",
        "number": 36,
        "title": "[codex] Harden product page workflow",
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
        "created_at": "2026-04-28T19:11:12Z",
        "updated_at": "2026-04-28T19:45:41Z",
        "closed_at": "2026-04-28T19:45:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
          "merged_at": "2026-04-28T19:45:39Z"
        },
        "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24962444971,
      "node_id": "RFRE_lADOSNUxQM8AAAABAwRYdc8AAAAFz-Cuqw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962444971",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-28T19:26:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
        "id": 4345583733,
        "node_id": "PR_kwDOSNUxQM7WdRCl",
        "number": 36,
        "title": "[codex] Harden product page workflow",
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
        "created_at": "2026-04-28T19:11:12Z",
        "updated_at": "2026-04-28T19:45:41Z",
        "closed_at": "2026-04-28T19:45:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/36",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/36.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/36.patch",
          "merged_at": "2026-04-28T19:45:39Z"
        },
        "body": "## What does this PR do?\n\nImproves the product page and the product-page workflow around it:\n\n- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.\n- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.\n- Adds `sites/README.md` to document the product page source contract.\n- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.\n- Adds a product-page checkbox to the PR template.\n- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.\n\nThis branch was merged with current `origin/main` before opening the PR.\n\n## Type of change\n\n- [x] New feature / skill / agent\n- [x] Documentation or template improvement\n- [x] Workflow / process change\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] Docs and steering files updated in this PR — no \"I'll do it after\"\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)\n- [x] ADR filed if this is an irreversible architectural decision (`/adr:new \"<title>\"`) — not applicable\n- [x] `workflow-state.md` updated if a stage changed — not applicable\n- [x] Examples in `examples/` updated or noted as unaffected — unaffected\n\n## Verification\n\n- `npm run check:product-page`\n- `git diff --check`\n- `npm run verify`\n- Confirmed required `sites/` files and Pages workflow path exist\n\n## Known limitations\n\nBrowser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/36/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191798779,
      "node_id": "PRR_kwDOSNUxQM752cX7",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ca7ba7e985`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191798779",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191798779"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36"
        }
      },
      "submitted_at": "2026-04-28T19:29:35Z",
      "commit_id": "ca7ba7e985859c27a77836881c026bd79786f42f"
    },
    {
      "id": 4191868700,
      "node_id": "PRR_kwDOSNUxQM752tcc",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191868700",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/36#pullrequestreview-4191868700"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36"
        }
      },
      "submitted_at": "2026-04-28T19:41:38Z",
      "commit_id": "780f0a0daa0a84b21153abb34fe820e0b1d7a5ce"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156668971",
      "pull_request_review_id": 4191798779,
      "id": 3156668971,
      "node_id": "PRRC_kwDOSNUxQM68JvIr",
      "diff_hunk": "@@ -0,0 +1,102 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { failIfErrors, readText, repoRoot } from \"./lib/repo.js\";\n+\n+const errors = [];\n+const siteDir = path.join(repoRoot, \"sites\");\n+const indexPath = path.join(siteDir, \"index.html\");\n+const cssPath = path.join(siteDir, \"styles.css\");\n+const pagesWorkflowPath = path.join(repoRoot, \".github/workflows/pages.yml\");\n+const prTemplatePath = path.join(repoRoot, \".github/PULL_REQUEST_TEMPLATE.md\");\n+\n+assertFile(\"sites/index.html\", indexPath);\n+assertFile(\"sites/styles.css\", cssPath);\n+assertFile(\"sites/README.md\", path.join(siteDir, \"README.md\"));\n+assertFile(\".github/workflows/pages.yml\", pagesWorkflowPath);\n+\n+const index = fs.existsSync(indexPath) ? readText(indexPath) : \"\";\n+const css = fs.existsSync(cssPath) ? readText(cssPath) : \"\";\n+const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : \"\";\n+const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : \"\";\n+\n+requireIndexMarkup(index);\n+checkLocalReferences(index);\n+checkCss(css);\n+checkPagesWorkflow(pagesWorkflow);\n+checkPrTemplate(prTemplate);\n+\n+failIfErrors(errors, \"check:product-page\");\n+\n+function assertFile(label, filePath) {\n+  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);\n+  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);\n+}\n+\n+function requireIndexMarkup(html) {\n+  const required = [\n+    ['<main id=\"main\">', \"sites/index.html must expose main content as #main\"],\n+    ['class=\"skip-link\"', \"sites/index.html must include a skip link\"],\n+    ['rel=\"icon\"', \"sites/index.html must include a favicon\"],\n+    ['property=\"og:title\"', \"sites/index.html must include Open Graph metadata\"],\n+    ['name=\"twitter:card\"', \"sites/index.html must include Twitter card metadata\"],\n+    [\"github.com/Luis85/agentic-workflow/generate\", \"primary CTA should point to the GitHub template generator\"],\n+    [\"assets/artifact-chain.svg\", \"sites/index.html should include the artifact-chain visual\"],\n+    [\"examples/cli-todo\", \"sites/index.html should link to the example artifact tree\"],",
      "path": "scripts/check-product-page.js",
      "commit_id": "ca7ba7e985859c27a77836881c026bd79786f42f",
      "original_commit_id": "ca7ba7e985859c27a77836881c026bd79786f42f",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Remove repo-specific URL checks from product-page gate**\n\nThe new verifier hard-codes this repository’s CTA and example links, so any project created from the template will fail `npm run verify` as soon as maintainers correctly retarget `sites/index.html` to their own repo. Keeping these old URLs just to satisfy the check also leaves users with a broken “Use this template” flow (it points back to `Luis85/agentic-workflow`). Please validate link shape/intent (e.g., a `/generate` template URL) rather than a fixed owner/repo path.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T19:29:35Z",
      "updated_at": "2026-04-28T19:29:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156668971",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156668971"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156668971"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156668971/reactions",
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
      "original_start_line": 42,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156731096",
      "pull_request_review_id": 4191868700,
      "id": 3156731096,
      "node_id": "PRRC_kwDOSNUxQM68J-TY",
      "diff_hunk": "@@ -0,0 +1,102 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { failIfErrors, readText, repoRoot } from \"./lib/repo.js\";\n+\n+const errors = [];\n+const siteDir = path.join(repoRoot, \"sites\");\n+const indexPath = path.join(siteDir, \"index.html\");\n+const cssPath = path.join(siteDir, \"styles.css\");\n+const pagesWorkflowPath = path.join(repoRoot, \".github/workflows/pages.yml\");\n+const prTemplatePath = path.join(repoRoot, \".github/PULL_REQUEST_TEMPLATE.md\");\n+\n+assertFile(\"sites/index.html\", indexPath);\n+assertFile(\"sites/styles.css\", cssPath);\n+assertFile(\"sites/README.md\", path.join(siteDir, \"README.md\"));\n+assertFile(\".github/workflows/pages.yml\", pagesWorkflowPath);\n+\n+const index = fs.existsSync(indexPath) ? readText(indexPath) : \"\";\n+const css = fs.existsSync(cssPath) ? readText(cssPath) : \"\";\n+const pagesWorkflow = fs.existsSync(pagesWorkflowPath) ? readText(pagesWorkflowPath) : \"\";\n+const prTemplate = fs.existsSync(prTemplatePath) ? readText(prTemplatePath) : \"\";\n+\n+requireIndexMarkup(index);\n+checkLocalReferences(index);\n+checkCss(css);\n+checkPagesWorkflow(pagesWorkflow);\n+checkPrTemplate(prTemplate);\n+\n+failIfErrors(errors, \"check:product-page\");\n+\n+function assertFile(label, filePath) {\n+  if (!fs.existsSync(filePath)) errors.push(`${label} is missing`);\n+  else if (!fs.statSync(filePath).isFile()) errors.push(`${label} is not a file`);\n+}\n+\n+function requireIndexMarkup(html) {\n+  const required = [\n+    ['<main id=\"main\">', \"sites/index.html must expose main content as #main\"],\n+    ['class=\"skip-link\"', \"sites/index.html must include a skip link\"],\n+    ['rel=\"icon\"', \"sites/index.html must include a favicon\"],\n+    ['property=\"og:title\"', \"sites/index.html must include Open Graph metadata\"],\n+    ['name=\"twitter:card\"', \"sites/index.html must include Twitter card metadata\"],\n+    [\"github.com/Luis85/agentic-workflow/generate\", \"primary CTA should point to the GitHub template generator\"],\n+    [\"assets/artifact-chain.svg\", \"sites/index.html should include the artifact-chain visual\"],\n+    [\"examples/cli-todo\", \"sites/index.html should link to the example artifact tree\"],",
      "path": "scripts/check-product-page.js",
      "commit_id": "ca7ba7e985859c27a77836881c026bd79786f42f",
      "original_commit_id": "ca7ba7e985859c27a77836881c026bd79786f42f",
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
      "body": "Addressed in `780f0a0`.\n\nChanged `check-product-page` to validate URL shape/intent instead of hard-coding `Luis85/agentic-workflow`:\n- template CTA now accepts any `https://github.com/<owner>/<repo>/generate` URL\n- example link now accepts any link containing an `examples/` artifact path\n- shared href/src parsing keeps local asset and anchor validation intact\n\nVerification: `npm run check:product-page`, `git diff --check`, `npm run verify`, and GitHub `verify` all pass.",
      "created_at": "2026-04-28T19:41:38Z",
      "updated_at": "2026-04-28T19:41:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156731096",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156731096"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/36#discussion_r3156731096"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/36"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156731096/reactions",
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
      "original_start_line": 42,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 44,
      "side": "RIGHT",
      "in_reply_to_id": 3156668971,
      "author_association": "OWNER",
      "original_position": 44,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
