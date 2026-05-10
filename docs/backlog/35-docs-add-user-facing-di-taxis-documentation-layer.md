---
number: 35
kind: pull-request
type: pull-request
type_locked: false
title: "docs: add user-facing Diátaxis documentation layer"
aliases:
  - "docs: add user-facing Diátaxis documentation layer"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/35
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:08:04Z
updated_at: 2026-04-28T19:22:39Z
closed_at: 2026-04-28T19:22:36Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:22:36Z
merge_commit_sha: c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9
base_ref: main
head_ref: feat/user-docs-diataxis
review_count: 2
review_comments_count: 2
commit_count: 4
changed_files: 23
additions: 1114
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs: add user-facing Diátaxis documentation layer

Source: https://github.com/Luis85/agentic-workflow/pull/35

## Body

## Summary

Adds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:

- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.
- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.
- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).
- **Top-level README** gains a Documentation section between the role-targeted "Start here" and "Common starting points."
- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.
- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.
- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.

Per the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.

## Test plan

- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).
- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.
- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.
- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).
- [x] Top-level "Start here — pick your role" sections unchanged; new section sits before "Common starting points."
- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.
- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.

## Follow-ups

- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.
- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24962317915,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwQUZs8AAAAFz96-Ww",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962317915",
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
    "created_at": "2026-04-28T19:22:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
      "id": 4345566310,
      "node_id": "PR_kwDOSNUxQM7WdNRW",
      "number": 35,
      "title": "docs: add user-facing Diátaxis documentation layer",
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
      "created_at": "2026-04-28T19:08:04Z",
      "updated_at": "2026-04-28T19:22:39Z",
      "closed_at": "2026-04-28T19:22:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
        "merged_at": "2026-04-28T19:22:36Z"
      },
      "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24962316605,
    "node_id": "CE_lADOSNUxQM8AAAABAwQUZs8AAAAFz965PQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962316605",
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
    "created_at": "2026-04-28T19:22:36Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
      "id": 4345566310,
      "node_id": "PR_kwDOSNUxQM7WdNRW",
      "number": 35,
      "title": "docs: add user-facing Diátaxis documentation layer",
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
      "created_at": "2026-04-28T19:08:04Z",
      "updated_at": "2026-04-28T19:22:39Z",
      "closed_at": "2026-04-28T19:22:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
        "merged_at": "2026-04-28T19:22:36Z"
      },
      "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24962316539,
    "node_id": "ME_lADOSNUxQM8AAAABAwQUZs8AAAAFz964-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962316539",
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
    "commit_id": "c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
    "created_at": "2026-04-28T19:22:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
      "id": 4345566310,
      "node_id": "PR_kwDOSNUxQM7WdNRW",
      "number": 35,
      "title": "docs: add user-facing Diátaxis documentation layer",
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
      "created_at": "2026-04-28T19:08:04Z",
      "updated_at": "2026-04-28T19:22:39Z",
      "closed_at": "2026-04-28T19:22:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
        "merged_at": "2026-04-28T19:22:36Z"
      },
      "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191695993

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a46fa38d67d2bb7ee0c47b50164257c2b9f92227
- Submitted: 2026-04-28T19:12:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191695993


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a46fa38d67`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191743935

- Author: Luis85
- State: COMMENTED
- Commit: b6cb7fe0cb8e4d3a65cd9daae364c3085ee94f52
- Submitted: 2026-04-28T19:21:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191743935

_No body._

## Review Comments

### Review Comment 3156581767

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/docs-review-bot/PROMPT.md
- Line: 45
- Commit: a46fa38d67d2bb7ee0c47b50164257c2b9f92227
- Created: 2026-04-28T19:12:36Z
- Updated: 2026-04-28T19:12:36Z
- URL: https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156581767

```diff
@@ -42,6 +42,8 @@ Use the canonical four‑tier scale from [`agents/operational/README.md`](../REA
 4. **Orphaned TODOs:** `TODO` / `FIXME` markers in docs older than 30 days.
 5. **Dead links:** local relative paths to nonexistent files; broken anchor headings (`#section` that no longer exists in the target).
 6. **Cross‑doc contradictions:** two docs stating different facts about the same subject.
+7. **Diátaxis hub drift (`[MAJOR]`):** the most recent commit touches a file directly under `docs/` (excluding `docs/archive/`, `docs/daily-reviews/`, `docs/postmortems/`, `docs/issues/`, `docs/plans/`, `docs/superpowers/`) **without** also touching [`docs/README.md`](../../../docs/README.md). The hub is the index of record; the rule is in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Flag any add / rename / remove that lands without a hub update.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Expand hub-drift trigger to nested docs paths**

The new hub-drift rule only checks commits that touch files "directly under `docs/`", but `CONTRIBUTING.md` now requires a hub update for adds/renames/removals anywhere under `docs/`. As written, changes in `docs/how-to/` or `docs/tutorials/` can bypass this check, so the automation will miss the exact drift policy it is supposed to enforce.

Useful? React with 👍 / 👎.

### Review Comment 3156624730

- Author: Luis85
- Path: agents/operational/docs-review-bot/PROMPT.md
- Line: 45
- Commit: a46fa38d67d2bb7ee0c47b50164257c2b9f92227
- Created: 2026-04-28T19:21:07Z
- Updated: 2026-04-28T19:21:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156624730

```diff
@@ -42,6 +42,8 @@ Use the canonical four‑tier scale from [`agents/operational/README.md`](../REA
 4. **Orphaned TODOs:** `TODO` / `FIXME` markers in docs older than 30 days.
 5. **Dead links:** local relative paths to nonexistent files; broken anchor headings (`#section` that no longer exists in the target).
 6. **Cross‑doc contradictions:** two docs stating different facts about the same subject.
+7. **Diátaxis hub drift (`[MAJOR]`):** the most recent commit touches a file directly under `docs/` (excluding `docs/archive/`, `docs/daily-reviews/`, `docs/postmortems/`, `docs/issues/`, `docs/plans/`, `docs/superpowers/`) **without** also touching [`docs/README.md`](../../../docs/README.md). The hub is the index of record; the rule is in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Flag any add / rename / remove that lands without a hub update.
```

Addressed in b6cb7fe — hub-drift trigger now fires on any add/rename/remove anywhere under `docs/` (recursively), with growing-surface sub-collections (`steering/`, `scripts/`, `glossary/`, etc.) explicitly excluded. CONTRIBUTING.md docs-rules section aligned with the table row to drop the inconsistent "directly" qualifier. `npm run verify` green locally on the merged tree.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
    "id": 3597980758,
    "node_id": "PR_kwDOSNUxQM7WdNRW",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
    "number": 35,
    "state": "closed",
    "locked": false,
    "title": "docs: add user-facing Diátaxis documentation layer",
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
    "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T19:08:04Z",
    "updated_at": "2026-04-28T19:22:39Z",
    "closed_at": "2026-04-28T19:22:36Z",
    "merged_at": "2026-04-28T19:22:36Z",
    "merge_commit_sha": "c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b6cb7fe0cb8e4d3a65cd9daae364c3085ee94f52",
    "head": {
      "label": "Luis85:feat/user-docs-diataxis",
      "ref": "feat/user-docs-diataxis",
      "sha": "b6cb7fe0cb8e4d3a65cd9daae364c3085ee94f52",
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
      "sha": "031fff60ef78581f37b3f95758ad58ecf356c0a9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/35"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b6cb7fe0cb8e4d3a65cd9daae364c3085ee94f52"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 23,
    "additions": 1114,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 24962317915,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwQUZs8AAAAFz96-Ww",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962317915",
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
      "created_at": "2026-04-28T19:22:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "id": 4345566310,
        "node_id": "PR_kwDOSNUxQM7WdNRW",
        "number": 35,
        "title": "docs: add user-facing Diátaxis documentation layer",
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
        "created_at": "2026-04-28T19:08:04Z",
        "updated_at": "2026-04-28T19:22:39Z",
        "closed_at": "2026-04-28T19:22:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
          "merged_at": "2026-04-28T19:22:36Z"
        },
        "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24962316605,
      "node_id": "CE_lADOSNUxQM8AAAABAwQUZs8AAAAFz965PQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962316605",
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
      "created_at": "2026-04-28T19:22:36Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "id": 4345566310,
        "node_id": "PR_kwDOSNUxQM7WdNRW",
        "number": 35,
        "title": "docs: add user-facing Diátaxis documentation layer",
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
        "created_at": "2026-04-28T19:08:04Z",
        "updated_at": "2026-04-28T19:22:39Z",
        "closed_at": "2026-04-28T19:22:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
          "merged_at": "2026-04-28T19:22:36Z"
        },
        "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24962316539,
      "node_id": "ME_lADOSNUxQM8AAAABAwQUZs8AAAAFz964-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962316539",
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
      "commit_id": "c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
      "created_at": "2026-04-28T19:22:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
        "id": 4345566310,
        "node_id": "PR_kwDOSNUxQM7WdNRW",
        "number": 35,
        "title": "docs: add user-facing Diátaxis documentation layer",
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
        "created_at": "2026-04-28T19:08:04Z",
        "updated_at": "2026-04-28T19:22:39Z",
        "closed_at": "2026-04-28T19:22:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/35",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/35.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/35.patch",
          "merged_at": "2026-04-28T19:22:36Z"
        },
        "body": "## Summary\n\nAdds a Diátaxis-shaped documentation surface under `docs/` without moving any existing file:\n\n- **Hub** at [`docs/README.md`](docs/README.md) — every doc grouped under Tutorials / How-to / Reference / Explanation, with dual-purpose call-outs for `verify-gate.md` / `branching.md` / `worktrees.md`.\n- **Tutorial** at [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md) — 60–90 min full-lifecycle walkthrough on a markdown-only subject. Stage 10 (Release) explicitly out of scope. **`Status: Draft — pending live validation`**; will be re-run from a clean clone of `main` in a follow-up.\n- **How-to layer** at [`docs/how-to/`](docs/how-to/) — 5 MVP recipes, 9 🚧 planned stub recipes, a copyable [`_template.md`](docs/how-to/_template.md), and an [index](docs/how-to/README.md).\n- **Top-level README** gains a Documentation section between the role-targeted \"Start here\" and \"Common starting points.\"\n- **CONTRIBUTING.md** now requires hub updates in any PR that adds, renames, or removes a file under `docs/`.\n- **`.github/CODEOWNERS`** (placeholder owners) declares default reviewers for `docs/`, top-level docs, and operational bots.\n- **`docs-review-bot` PROMPT** gains hub-drift `[MAJOR]` and tutorial-drift `[BLOCKER]` triggers.\n\nPer the design doc at [`docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md`](docs/superpowers/specs/2026-04-28-user-docs-diataxis-design.md). No existing file moved, renamed, or deleted.\n\n## Test plan\n\n- [x] All 191 internal links in new and edited files resolve (verified locally with a Python link-walker).\n- [x] Every MVP recipe carries every required heading: `Goal`, `When to use`, `Prerequisites`, `Steps`, `Verify`, `Related`.\n- [x] No section other than `## Steps` exceeds two sentences in any MVP recipe.\n- [x] Hub lists every direct file under `docs/` (excluding `steering/` and growing-surface operational sub-collections, which are called out at the bottom).\n- [x] Top-level \"Start here — pick your role\" sections unchanged; new section sits before \"Common starting points.\"\n- [ ] Live tutorial validation — re-run from a clean clone of `main` and reach `/spec:retro` in <90 minutes. **Deferred to a follow-up PR** so the docs layer can land without blocking on a 90-minute live run; the docs-review-bot tutorial-drift trigger will keep the gap visible.\n- [ ] Replace `@placeholder-*-owner` handles in `.github/CODEOWNERS` once a real owner is named.\n\n## Follow-ups\n\n- Schedule the live tutorial re-validation; flip the tutorial header to `Status: Validated YYYY-MM-DD on commit <sha>` and patch any expected-vs-actual drift.\n- Fill in 🚧 planned recipes as separate PRs (template ready at `docs/how-to/_template.md`).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/35/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191695993,
      "node_id": "PRR_kwDOSNUxQM752DR5",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a46fa38d67`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191695993",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191695993"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35"
        }
      },
      "submitted_at": "2026-04-28T19:12:36Z",
      "commit_id": "a46fa38d67d2bb7ee0c47b50164257c2b9f92227"
    },
    {
      "id": 4191743935,
      "node_id": "PRR_kwDOSNUxQM752O-_",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191743935",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/35#pullrequestreview-4191743935"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35"
        }
      },
      "submitted_at": "2026-04-28T19:21:07Z",
      "commit_id": "b6cb7fe0cb8e4d3a65cd9daae364c3085ee94f52"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156581767",
      "pull_request_review_id": 4191695993,
      "id": 3156581767,
      "node_id": "PRRC_kwDOSNUxQM68JZ2H",
      "diff_hunk": "@@ -42,6 +42,8 @@ Use the canonical four‑tier scale from [`agents/operational/README.md`](../REA\n 4. **Orphaned TODOs:** `TODO` / `FIXME` markers in docs older than 30 days.\n 5. **Dead links:** local relative paths to nonexistent files; broken anchor headings (`#section` that no longer exists in the target).\n 6. **Cross‑doc contradictions:** two docs stating different facts about the same subject.\n+7. **Diátaxis hub drift (`[MAJOR]`):** the most recent commit touches a file directly under `docs/` (excluding `docs/archive/`, `docs/daily-reviews/`, `docs/postmortems/`, `docs/issues/`, `docs/plans/`, `docs/superpowers/`) **without** also touching [`docs/README.md`](../../../docs/README.md). The hub is the index of record; the rule is in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Flag any add / rename / remove that lands without a hub update.",
      "path": "agents/operational/docs-review-bot/PROMPT.md",
      "commit_id": "a46fa38d67d2bb7ee0c47b50164257c2b9f92227",
      "original_commit_id": "a46fa38d67d2bb7ee0c47b50164257c2b9f92227",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Expand hub-drift trigger to nested docs paths**\n\nThe new hub-drift rule only checks commits that touch files \"directly under `docs/`\", but `CONTRIBUTING.md` now requires a hub update for adds/renames/removals anywhere under `docs/`. As written, changes in `docs/how-to/` or `docs/tutorials/` can bypass this check, so the automation will miss the exact drift policy it is supposed to enforce.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T19:12:36Z",
      "updated_at": "2026-04-28T19:12:36Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156581767",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156581767"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156581767"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156581767/reactions",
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
      "original_line": 45,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156624730",
      "pull_request_review_id": 4191743935,
      "id": 3156624730,
      "node_id": "PRRC_kwDOSNUxQM68JkVa",
      "diff_hunk": "@@ -42,6 +42,8 @@ Use the canonical four‑tier scale from [`agents/operational/README.md`](../REA\n 4. **Orphaned TODOs:** `TODO` / `FIXME` markers in docs older than 30 days.\n 5. **Dead links:** local relative paths to nonexistent files; broken anchor headings (`#section` that no longer exists in the target).\n 6. **Cross‑doc contradictions:** two docs stating different facts about the same subject.\n+7. **Diátaxis hub drift (`[MAJOR]`):** the most recent commit touches a file directly under `docs/` (excluding `docs/archive/`, `docs/daily-reviews/`, `docs/postmortems/`, `docs/issues/`, `docs/plans/`, `docs/superpowers/`) **without** also touching [`docs/README.md`](../../../docs/README.md). The hub is the index of record; the rule is in [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Flag any add / rename / remove that lands without a hub update.",
      "path": "agents/operational/docs-review-bot/PROMPT.md",
      "commit_id": "a46fa38d67d2bb7ee0c47b50164257c2b9f92227",
      "original_commit_id": "a46fa38d67d2bb7ee0c47b50164257c2b9f92227",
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
      "body": "Addressed in b6cb7fe — hub-drift trigger now fires on any add/rename/remove anywhere under `docs/` (recursively), with growing-surface sub-collections (`steering/`, `scripts/`, `glossary/`, etc.) explicitly excluded. CONTRIBUTING.md docs-rules section aligned with the table row to drop the inconsistent \"directly\" qualifier. `npm run verify` green locally on the merged tree.",
      "created_at": "2026-04-28T19:21:07Z",
      "updated_at": "2026-04-28T19:21:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156624730",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156624730"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/35#discussion_r3156624730"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/35"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156624730/reactions",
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
      "original_line": 45,
      "side": "RIGHT",
      "in_reply_to_id": 3156581767,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
