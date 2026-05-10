---
number: 146
kind: pull-request
type: pull-request
type_locked: false
title: "docs(product-box): bump ADR slot 0017 -> 0019"
aliases:
  - "docs(product-box): bump ADR slot 0017 -> 0019"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/146
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T15:28:31Z
updated_at: 2026-05-01T15:29:51Z
closed_at: 2026-05-01T15:29:50Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:29:50Z
merge_commit_sha: 0d78a1334a0d2e14142cea7323afeb2b71617431
base_ref: main
head_ref: docs/product-box-adr-bump
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 19
deletions: 19
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(product-box): bump ADR slot 0017 -> 0019

Source: https://github.com/Luis85/agentic-workflow/pull/146

## Body

## Summary

Bump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.

- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`
- ADR-0018 → `sites-consumes-tokens`
- ADR-0019 → free slot for product-box

Without this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.

## What changed

- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.
- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).

No semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.

## Verify gate

`npm run verify` is green locally on this branch.

## Tracking issue

Refs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.

## Test plan

- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.
- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.
- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25074193528,
    "node_id": "HRDE_lADOSNUxQM8AAAABBC84hs8AAAAF1onUeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074193528",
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
    "created_at": "2026-05-01T15:29:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
      "id": 4365170822,
      "node_id": "PR_kwDOSNUxQM7XdN2j",
      "number": 146,
      "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
      "created_at": "2026-05-01T15:28:31Z",
      "updated_at": "2026-05-01T15:29:51Z",
      "closed_at": "2026-05-01T15:29:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
        "merged_at": "2026-05-01T15:29:50Z"
      },
      "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074192738,
    "node_id": "CE_lADOSNUxQM8AAAABBC84hs8AAAAF1onRYg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074192738",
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
    "created_at": "2026-05-01T15:29:50Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
      "id": 4365170822,
      "node_id": "PR_kwDOSNUxQM7XdN2j",
      "number": 146,
      "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
      "created_at": "2026-05-01T15:28:31Z",
      "updated_at": "2026-05-01T15:29:51Z",
      "closed_at": "2026-05-01T15:29:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
        "merged_at": "2026-05-01T15:29:50Z"
      },
      "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074192680,
    "node_id": "ME_lADOSNUxQM8AAAABBC84hs8AAAAF1onRKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074192680",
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
    "commit_id": "0d78a1334a0d2e14142cea7323afeb2b71617431",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0d78a1334a0d2e14142cea7323afeb2b71617431",
    "created_at": "2026-05-01T15:29:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
      "id": 4365170822,
      "node_id": "PR_kwDOSNUxQM7XdN2j",
      "number": 146,
      "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
      "created_at": "2026-05-01T15:28:31Z",
      "updated_at": "2026-05-01T15:29:51Z",
      "closed_at": "2026-05-01T15:29:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
        "merged_at": "2026-05-01T15:29:50Z"
      },
      "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
    "id": 3614760355,
    "node_id": "PR_kwDOSNUxQM7XdN2j",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
    "number": 146,
    "state": "closed",
    "locked": false,
    "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
    "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T15:28:31Z",
    "updated_at": "2026-05-01T15:29:51Z",
    "closed_at": "2026-05-01T15:29:50Z",
    "merged_at": "2026-05-01T15:29:50Z",
    "merge_commit_sha": "0d78a1334a0d2e14142cea7323afeb2b71617431",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/856f89a371c65aa7292623928d7452ec236a9fb9",
    "head": {
      "label": "Luis85:docs/product-box-adr-bump",
      "ref": "docs/product-box-adr-bump",
      "sha": "856f89a371c65aa7292623928d7452ec236a9fb9",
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
      "sha": "14c58b560a3696b8c2ce249f850d03d2fcd88a98",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/146"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/856f89a371c65aa7292623928d7452ec236a9fb9"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 2,
    "additions": 19,
    "deletions": 19
  },
  "comments": [],
  "events": [
    {
      "id": 25074193528,
      "node_id": "HRDE_lADOSNUxQM8AAAABBC84hs8AAAAF1onUeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074193528",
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
      "created_at": "2026-05-01T15:29:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "id": 4365170822,
        "node_id": "PR_kwDOSNUxQM7XdN2j",
        "number": 146,
        "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
        "created_at": "2026-05-01T15:28:31Z",
        "updated_at": "2026-05-01T15:29:51Z",
        "closed_at": "2026-05-01T15:29:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
          "merged_at": "2026-05-01T15:29:50Z"
        },
        "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074192738,
      "node_id": "CE_lADOSNUxQM8AAAABBC84hs8AAAAF1onRYg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074192738",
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
      "created_at": "2026-05-01T15:29:50Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "id": 4365170822,
        "node_id": "PR_kwDOSNUxQM7XdN2j",
        "number": 146,
        "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
        "created_at": "2026-05-01T15:28:31Z",
        "updated_at": "2026-05-01T15:29:51Z",
        "closed_at": "2026-05-01T15:29:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
          "merged_at": "2026-05-01T15:29:50Z"
        },
        "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074192680,
      "node_id": "ME_lADOSNUxQM8AAAABBC84hs8AAAAF1onRKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074192680",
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
      "commit_id": "0d78a1334a0d2e14142cea7323afeb2b71617431",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/0d78a1334a0d2e14142cea7323afeb2b71617431",
      "created_at": "2026-05-01T15:29:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
        "id": 4365170822,
        "node_id": "PR_kwDOSNUxQM7XdN2j",
        "number": 146,
        "title": "docs(product-box): bump ADR slot 0017 -> 0019",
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
        "created_at": "2026-05-01T15:28:31Z",
        "updated_at": "2026-05-01T15:29:51Z",
        "closed_at": "2026-05-01T15:29:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/146",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/146",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/146.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/146.patch",
          "merged_at": "2026-05-01T15:29:50Z"
        },
        "body": "## Summary\n\nBump all `ADR-0017` references in the merged product-box spec and plan to **`ADR-0019`** because slots 0017 and 0018 were claimed by other PRs that merged in parallel.\n\n- ADR-0017 → `adopt-inputs-folder-as-canonical-ingestion-zone`\n- ADR-0018 → `sites-consumes-tokens`\n- ADR-0019 → free slot for product-box\n\nWithout this fix, an implementer following the merged plan's Chunk 1 Task 1.2 would try to create `docs/adr/0017-add-product-box-feature.md` — a path that already exists with unrelated content — and stall.\n\n## What changed\n\n- `docs/superpowers/specs/2026-05-01-product-box-design.md` — 4 references rewritten.\n- `docs/superpowers/plans/2026-05-01-product-box.md` — 15 references rewritten (numbers, filenames, table row, ADR body draft, etc.).\n\nNo semantic changes; just renumbering. The ADR file itself does not exist yet — it will be created in Chunk 1 of the implementation, now under the new number.\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Tracking issue\n\nRefs #145 — pickup point for the product-box implementation. The issue body still references ADR-0017; that will be updated separately so adopters reading the issue don't get confused.\n\n## Test plan\n\n- [ ] Spot-check that `0017-add-product-box-feature.md` no longer appears in spec or plan.\n- [ ] Confirm `0019-add-product-box-feature.md` appears consistently in both files.\n- [ ] After merge: tracking issue #145 body updated to reference ADR-0019.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/146/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
