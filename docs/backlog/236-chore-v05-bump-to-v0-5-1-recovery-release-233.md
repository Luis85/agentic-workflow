---
number: 236
kind: pull-request
type: pull-request
type_locked: false
title: "chore(v05): bump to v0.5.1 recovery release (#233)"
aliases:
  - "chore(v05): bump to v0.5.1 recovery release (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/236
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T19:30:18Z
updated_at: 2026-05-02T19:40:48Z
closed_at: 2026-05-02T19:40:46Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T19:40:46Z
merge_commit_sha: 8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05
base_ref: main
head_ref: release/v0.5.1
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 7
additions: 21
deletions: 11
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(v05): bump to v0.5.1 recovery release (#233)

Source: https://github.com/Luis85/agentic-workflow/pull/236

## Body

## Summary

- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).
- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.
- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.

## Changes

- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1
- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release
- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)
- `docs/specorator.md`: version line + recovery framing paragraph
- `sites/index.html`: status pill
- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page

## Test plan

- [x] `npm run verify` green locally
- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)
- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes
- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves
- [ ] Smoke-install per `package-contract.md` §7
- [ ] Delete orphan draft `316716256` after dispatch completes

Refs #233. Companion incident notes already merged (#234).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4364570414

- Author: Luis85
- Created: 2026-05-02T19:36:12Z
- Updated: 2026-05-02T19:36:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/236#issuecomment-4364570414

@codex review

### Comment 4364571779

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-02T19:37:02Z
- Updated: 2026-05-02T19:37:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/236#issuecomment-4364571779

Codex Review: Didn't find any major issues. Another round soon, please!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25097838543,
    "node_id": "HRDE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_Kfzw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838543",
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
    "created_at": "2026-05-02T19:40:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097838280,
    "node_id": "CE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_KeyA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838280",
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
    "created_at": "2026-05-02T19:40:46Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097838262,
    "node_id": "ME_lADOSNUxQM8AAAABBHYzNM8AAAAF1_Ketg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838262",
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
    "commit_id": "8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05",
    "created_at": "2026-05-02T19:40:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097806193,
    "node_id": "SE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IhcQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097806193",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T19:37:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097806179,
    "node_id": "MEE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IhYw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097806179",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T19:37:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097798378,
    "node_id": "SE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IC6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097798378",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T19:36:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25097798366,
    "node_id": "MEE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IC3g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097798366",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T19:36:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
      "id": 4369822516,
      "node_id": "PR_kwDOSNUxQM7XrkkD",
      "number": 236,
      "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
      "created_at": "2026-05-02T19:30:18Z",
      "updated_at": "2026-05-02T19:40:48Z",
      "closed_at": "2026-05-02T19:40:46Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
        "merged_at": "2026-05-02T19:40:46Z"
      },
      "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4215425863

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: cf5cf015c667683bbc55b319cf89f65b01289b13
- Submitted: 2026-05-02T19:33:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/236#pullrequestreview-4215425863


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `cf5cf015c6`
    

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

### Review Comment 3177117568

- Author: chatgpt-codex-connector[bot]
- Path: README.md
- Line: 9
- Commit: cf5cf015c667683bbc55b319cf89f65b01289b13
- Created: 2026-05-02T19:33:09Z
- Updated: 2026-05-02T19:33:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/236#discussion_r3177117568

```diff
@@ -1,12 +1,12 @@
 # Specorator — Agentic Development Workflow
 
-![Version](https://img.shields.io/badge/version-v0.5.0-blue) ![License](https://img.shields.io/badge/license-MIT-green)
+![Version](https://img.shields.io/badge/version-v0.5.1-blue) ![License](https://img.shields.io/badge/license-MIT-green)
 
 [![Verify](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml) [![gitleaks](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml) [![typos](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml) [![zizmor](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml)
 
 **Build software the right way with AI.** Specorator is a spec-driven workflow template: humans decide what to build, specialist agents handle how, and every requirement, decision, task, test, and release note stays traceable.
 
-> **Status:** v0.5.0 — release infrastructure and fresh-surface packaging are in place. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs.
+> **Status:** v0.5.1 — recovery release for v0.5 (republished GitHub Release page after the [Immutable Releases incident](https://github.com/Luis85/agentic-workflow/issues/233)). Package contents byte-equivalent to v0.5.0. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct v0.5.1 byte-equivalent package claim**

This status line says v0.5.1 is "byte-equivalent to v0.5.0," but this commit changes several packaged artifacts (for example `README.md`, `CHANGELOG.md`, `docs/specorator.md`, `sites/index.html`, and `specs/version-0-5-plan/release-notes.md`), so users comparing published tarballs or checksums will observe real content differences. Since `package.json` publishes broad docs/site paths, this wording is factually incorrect and can mislead release validation or incident follow-ups; it should be narrowed to "no behavioral/runtime changes" instead.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
    "id": 3618523395,
    "node_id": "PR_kwDOSNUxQM7XrkkD",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
    "number": 236,
    "state": "closed",
    "locked": false,
    "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
    "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T19:30:18Z",
    "updated_at": "2026-05-02T19:40:48Z",
    "closed_at": "2026-05-02T19:40:46Z",
    "merged_at": "2026-05-02T19:40:46Z",
    "merge_commit_sha": "8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1db97885a6b634581f8ca5d3a7d20a28fac988ee",
    "head": {
      "label": "Luis85:release/v0.5.1",
      "ref": "release/v0.5.1",
      "sha": "1db97885a6b634581f8ca5d3a7d20a28fac988ee",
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
      "sha": "9e174843bc64bd46bcae0eb34208434ed62737b9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/236"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/1db97885a6b634581f8ca5d3a7d20a28fac988ee"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 7,
    "additions": 21,
    "deletions": 11
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364570414",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236#issuecomment-4364570414",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "id": 4364570414,
      "node_id": "IC_kwDOSNUxQM8AAAABBCYPLg",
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
      "created_at": "2026-05-02T19:36:12Z",
      "updated_at": "2026-05-02T19:36:12Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364570414/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364571779",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236#issuecomment-4364571779",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
      "id": 4364571779,
      "node_id": "IC_kwDOSNUxQM8AAAABBCYUgw",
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
      "created_at": "2026-05-02T19:37:02Z",
      "updated_at": "2026-05-02T19:37:02Z",
      "body": "Codex Review: Didn't find any major issues. Another round soon, please!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4364571779/reactions",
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
      "id": 25097838543,
      "node_id": "HRDE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_Kfzw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838543",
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
      "created_at": "2026-05-02T19:40:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097838280,
      "node_id": "CE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_KeyA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838280",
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
      "created_at": "2026-05-02T19:40:46Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097838262,
      "node_id": "ME_lADOSNUxQM8AAAABBHYzNM8AAAAF1_Ketg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097838262",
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
      "commit_id": "8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e7bcef5baa9cf5105477cdad0c8d16d3ac8db05",
      "created_at": "2026-05-02T19:40:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097806193,
      "node_id": "SE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IhcQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097806193",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T19:37:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097806179,
      "node_id": "MEE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IhYw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097806179",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T19:37:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097798378,
      "node_id": "SE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IC6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097798378",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T19:36:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25097798366,
      "node_id": "MEE_lADOSNUxQM8AAAABBHYzNM8AAAAF1_IC3g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25097798366",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T19:36:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
        "id": 4369822516,
        "node_id": "PR_kwDOSNUxQM7XrkkD",
        "number": 236,
        "title": "chore(v05): bump to v0.5.1 recovery release (#233)",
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
        "created_at": "2026-05-02T19:30:18Z",
        "updated_at": "2026-05-02T19:40:48Z",
        "closed_at": "2026-05-02T19:40:46Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/236",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/236.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/236.patch",
          "merged_at": "2026-05-02T19:40:46Z"
        },
        "body": "## Summary\n\n- Recovery release for v0.5: republishes the GitHub Release page after the v0.5.0 publish dispatch tripped GitHub's Immutable Releases setting and permanently burned the `v0.5.0` tag for new Releases (#233).\n- No behavioural / runtime changes versus v0.5.0. The tarball differs in version metadata and in the documentation surfaces that mirror the version.\n- Re-tasks the issue-breakdown patch to `v0.5.2` so the v0.5.1 row carries the recovery release.\n\n## Changes\n\n- `package.json` + `package-lock.json`: 0.5.0 → 0.5.1\n- `CHANGELOG.md`: new `[v0.5.1]` entry; cross-link from `[v0.5.0]` notes to the recovery release\n- `README.md`: badge, status line, roadmap row (v0.5.1 = Done, v0.5.2 = Planned for issue-breakdown patch)\n- `docs/specorator.md`: version line + recovery framing paragraph\n- `sites/index.html`: status pill\n- `specs/version-0-5-plan/release-notes.md`: known-limitations entry now points at v0.5.1 as the stable Release page\n\n## Test plan\n\n- [x] `npm run verify` green locally\n- [ ] After merge: cut tag `v0.5.1` at merge sha, dispatch `release.yml` (dry-run → draft+prerelease → stable+publish)\n- [ ] Verify `https://github.com/Luis85/agentic-workflow/releases/tag/v0.5.1` is stable with tarball + notes\n- [ ] `npm view @luis85/agentic-workflow@0.5.1` resolves\n- [ ] Smoke-install per `package-contract.md` §7\n- [ ] Delete orphan draft `316716256` after dispatch completes\n\nRefs #233. Companion incident notes already merged (#234).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/236/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4215425863,
      "node_id": "PRR_kwDOSNUxQM77QktH",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `cf5cf015c6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236#pullrequestreview-4215425863",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/236#pullrequestreview-4215425863"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236"
        }
      },
      "submitted_at": "2026-05-02T19:33:09Z",
      "commit_id": "cf5cf015c667683bbc55b319cf89f65b01289b13"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177117568",
      "pull_request_review_id": 4215425863,
      "id": 3177117568,
      "node_id": "PRRC_kwDOSNUxQM69XveA",
      "diff_hunk": "@@ -1,12 +1,12 @@\n # Specorator — Agentic Development Workflow\n \n-![Version](https://img.shields.io/badge/version-v0.5.0-blue) ![License](https://img.shields.io/badge/license-MIT-green)\n+![Version](https://img.shields.io/badge/version-v0.5.1-blue) ![License](https://img.shields.io/badge/license-MIT-green)\n \n [![Verify](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml) [![gitleaks](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml) [![typos](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml) [![zizmor](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml)\n \n **Build software the right way with AI.** Specorator is a spec-driven workflow template: humans decide what to build, specialist agents handle how, and every requirement, decision, task, test, and release note stays traceable.\n \n-> **Status:** v0.5.0 — release infrastructure and fresh-surface packaging are in place. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs.\n+> **Status:** v0.5.1 — recovery release for v0.5 (republished GitHub Release page after the [Immutable Releases incident](https://github.com/Luis85/agentic-workflow/issues/233)). Package contents byte-equivalent to v0.5.0. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs.",
      "path": "README.md",
      "commit_id": "cf5cf015c667683bbc55b319cf89f65b01289b13",
      "original_commit_id": "cf5cf015c667683bbc55b319cf89f65b01289b13",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct v0.5.1 byte-equivalent package claim**\n\nThis status line says v0.5.1 is \"byte-equivalent to v0.5.0,\" but this commit changes several packaged artifacts (for example `README.md`, `CHANGELOG.md`, `docs/specorator.md`, `sites/index.html`, and `specs/version-0-5-plan/release-notes.md`), so users comparing published tarballs or checksums will observe real content differences. Since `package.json` publishes broad docs/site paths, this wording is factually incorrect and can mislead release validation or incident follow-ups; it should be narrowed to \"no behavioral/runtime changes\" instead.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T19:33:09Z",
      "updated_at": "2026-05-02T19:33:09Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/236#discussion_r3177117568",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177117568"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/236#discussion_r3177117568"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/236"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3177117568/reactions",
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
      "original_line": 9,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
