---
number: 290
kind: pull-request
type: pull-request
type_locked: false
title: "ci(security): add OpenSSF Scorecard scheduled report"
aliases:
  - "ci(security): add OpenSSF Scorecard scheduled report"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/290
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T21:44:11Z
updated_at: 2026-05-03T22:06:38Z
closed_at: 2026-05-03T22:06:24Z
comments_count: 2
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T22:06:24Z
merge_commit_sha: ea24ca8f561722203f0976d2b36cee7e09f4a98c
base_ref: main
head_ref: ci/ossf-scorecard
review_count: 6
review_comments_count: 6
commit_count: 6
changed_files: 4
additions: 985
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# ci(security): add OpenSSF Scorecard scheduled report

Source: https://github.com/Luis85/agentic-workflow/pull/290

## Body

Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.

## Summary
- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)
- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern
- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note

## Test plan
- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)
- [ ] Workflow YAML is valid — actionlint will confirm on CI
- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`
- [ ] PR closes issue #253

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4367283623

- Author: Luis85
- Created: 2026-05-03T22:03:14Z
- Updated: 2026-05-03T22:03:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#issuecomment-4367283623

@codex review

### Comment 4367290490

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T22:06:38Z
- Updated: 2026-05-03T22:06:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#issuecomment-4367290490

Codex Review: Didn't find any major issues. Chef's kiss.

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
    "id": 25113226724,
    "node_id": "SE_lADOSNUxQM8AAAABBKentM8AAAAF2N1t5A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113226724",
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
    "created_at": "2026-05-03T22:06:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113226710,
    "node_id": "MEE_lADOSNUxQM8AAAABBKentM8AAAAF2N1t1g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113226710",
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
    "created_at": "2026-05-03T22:06:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113223910,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKentM8AAAAF2N1i5g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223910",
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
    "created_at": "2026-05-03T22:06:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113223529,
    "node_id": "CE_lADOSNUxQM8AAAABBKentM8AAAAF2N1haQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223529",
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
    "created_at": "2026-05-03T22:06:24Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113223508,
    "node_id": "ME_lADOSNUxQM8AAAABBKentM8AAAAF2N1hVA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223508",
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
    "commit_id": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea24ca8f561722203f0976d2b36cee7e09f4a98c",
    "created_at": "2026-05-03T22:06:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113188643,
    "node_id": "SE_lADOSNUxQM8AAAABBKentM8AAAAF2NzZIw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113188643",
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
    "created_at": "2026-05-03T22:03:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113188626,
    "node_id": "MEE_lADOSNUxQM8AAAABBKentM8AAAAF2NzZEg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113188626",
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
    "created_at": "2026-05-03T22:03:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
      "id": 4373063604,
      "node_id": "PR_kwDOSNUxQM7X1HmR",
      "number": 290,
      "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
      "created_at": "2026-05-03T21:44:11Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "closed_at": "2026-05-03T22:06:24Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
        "merged_at": "2026-05-03T22:06:24Z"
      },
      "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216878731

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: c0e2e5db75fbb74d5a7207da76db5b6b72c9aba6
- Submitted: 2026-05-03T21:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216878731


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `c0e2e5db75`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216893646

- Author: Luis85
- State: COMMENTED
- Commit: 2fd90add073648e9ac99f97e3981c466e7b87814
- Submitted: 2026-05-03T21:55:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216893646

_No body._

### Review 4216897818

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5e2b79d1051daf39d9130fabcfd194b8334165ac
- Submitted: 2026-05-03T21:59:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216897818


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5e2b79d105`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216898020

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 3d4d1c2e34c43b8577d76e55efb2d178edc7c58d
- Submitted: 2026-05-03T21:59:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216898020

_No body._

### Review 4216899915

- Author: Luis85
- State: COMMENTED
- Commit: aa1dd29fef35e5a7f5819275707214e605b7cadf
- Submitted: 2026-05-03T22:01:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216899915

_No body._

### Review 4216900865

- Author: Luis85
- State: COMMENTED
- Commit: f0b4a954b5f9462eececb5f187a4965a719cd416
- Submitted: 2026-05-03T22:02:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216900865

_No body._

## Review Comments

### Review Comment 3178818322

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/scorecard.yml
- Line: 24
- Commit: aa1dd29fef35e5a7f5819275707214e605b7cadf
- Created: 2026-05-03T21:47:01Z
- Updated: 2026-05-03T21:47:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178818322

```diff
@@ -0,0 +1,49 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
+      id-token: write
+      contents: read
+      actions: read
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Add missing read permissions for private Scorecard runs**

The new workflow only grants `contents`, `actions`, `security-events`, and `id-token`, but `ossf/scorecard-action` requires additional read scopes (`issues`, `pull-requests`, and `checks`) when run in private repositories with the default `GITHUB_TOKEN`; without them, runs can fail with `Resource not accessible by integration` and no SARIF gets published. This means downstream/private uses of this template will have a broken security workflow until those permissions are added.

Useful? React with 👍 / 👎.

### Review Comment 3178828361

- Author: Luis85
- Path: .github/workflows/scorecard.yml
- Line: 24
- Commit: aa1dd29fef35e5a7f5819275707214e605b7cadf
- Created: 2026-05-03T21:55:15Z
- Updated: 2026-05-03T21:55:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178828361

```diff
@@ -0,0 +1,49 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
+      id-token: write
+      contents: read
+      actions: read
```

Fixed in `2fd90ad`. I added `issues: read`, `pull-requests: read`, and `checks: read` to the Scorecard job permissions so private-template runs have the read scopes the action expects. Verified with `npm run verify` after `npm ci`.

### Review Comment 3178833116

- Author: chatgpt-codex-connector[bot]
- Path: .github/workflows/scorecard.yml
- Line: 51
- Commit: f0b4a954b5f9462eececb5f187a4965a719cd416
- Created: 2026-05-03T21:59:19Z
- Updated: 2026-05-03T21:59:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833116

```diff
@@ -0,0 +1,52 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
+      id-token: write
+      contents: read
+      actions: read
+      issues: read
+      pull-requests: read
+      checks: read
+
+    steps:
+      - name: Checkout code
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+
+      - name: Run Scorecard analysis
+        uses: ossf/scorecard-action@4eaacf0543bb3f2c246792bd56e8cdeffafb205a # v2.4.3
+        with:
+          results_file: results.sarif
+          results_format: sarif
+          publish_results: true
+
+      - name: Upload artifact
+        uses: actions/upload-artifact@b4b15b8c7c6ac21ea08fcf65892d2ee8f75cf882 # v4.4.3
+        with:
+          name: SARIF file
+          path: results.sarif
+          retention-days: 5
+
+      - name: Upload to code scanning
+        uses: github/codeql-action/upload-sarif@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Guard SARIF upload for repos without Code Security**

`upload-sarif` is always executed, but this action errors on private/internal repositories where GitHub Code Security (GHAS) is not enabled, causing every `push` run on `main` to fail in that environment. Since this template is meant for downstream reuse, the new workflow introduces a hard failure mode for private adopters unless they preconfigure GHAS; add a repository-visibility/license guard (or equivalent fallback) so Scorecard can still run without breaking CI.

Useful? React with 👍 / 👎.

### Review Comment 3178833396

- Author: github-advanced-security[bot]
- Path: .github/workflows/scorecard.yml
- Line: 21
- Commit: aa1dd29fef35e5a7f5819275707214e605b7cadf
- Created: 2026-05-03T21:59:33Z
- Updated: 2026-05-03T21:59:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833396

```diff
@@ -0,0 +1,52 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
```

## zizmor / 

permissions without explanatory comments

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/46)

### Review Comment 3178836048

- Author: Luis85
- Path: .github/workflows/scorecard.yml
- Line: 51
- Commit: f0b4a954b5f9462eececb5f187a4965a719cd416
- Created: 2026-05-03T22:01:50Z
- Updated: 2026-05-03T22:01:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178836048

```diff
@@ -0,0 +1,52 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
+      id-token: write
+      contents: read
+      actions: read
+      issues: read
+      pull-requests: read
+      checks: read
+
+    steps:
+      - name: Checkout code
+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
+        with:
+          persist-credentials: false
+
+      - name: Run Scorecard analysis
+        uses: ossf/scorecard-action@4eaacf0543bb3f2c246792bd56e8cdeffafb205a # v2.4.3
+        with:
+          results_file: results.sarif
+          results_format: sarif
+          publish_results: true
+
+      - name: Upload artifact
+        uses: actions/upload-artifact@b4b15b8c7c6ac21ea08fcf65892d2ee8f75cf882 # v4.4.3
+        with:
+          name: SARIF file
+          path: results.sarif
+          retention-days: 5
+
+      - name: Upload to code scanning
+        uses: github/codeql-action/upload-sarif@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2
```

Fixed in `aa1dd29`. I guarded the `upload-sarif` step to run only for public repositories, while keeping the SARIF artifact upload for every repo, and updated the docs/automation registry to describe that behavior. Verified with `npm run verify`.

### Review Comment 3178837273

- Author: Luis85
- Path: .github/workflows/scorecard.yml
- Line: 21
- Commit: aa1dd29fef35e5a7f5819275707214e605b7cadf
- Created: 2026-05-03T22:02:59Z
- Updated: 2026-05-03T22:02:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178837273

```diff
@@ -0,0 +1,52 @@
+name: Scorecard supply-chain security
+
+on:
+  schedule:
+    - cron: '30 2 * * 1'
+  push:
+    branches:
+      - main
+
+permissions: {}
+
+concurrency:
+  group: ${{ github.workflow }}-${{ github.ref }}
+  cancel-in-progress: true
+
+jobs:
+  analysis:
+    name: Scorecard analysis
+    runs-on: ubuntu-latest
+    permissions:
+      security-events: write
```

Fixed in `f0b4a95`. I added inline explanations for every Scorecard job token scope so the permissions block is documented. Verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
    "id": 3621026193,
    "node_id": "PR_kwDOSNUxQM7X1HmR",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
    "number": 290,
    "state": "closed",
    "locked": false,
    "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
    "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T21:44:11Z",
    "updated_at": "2026-05-03T22:06:38Z",
    "closed_at": "2026-05-03T22:06:24Z",
    "merged_at": "2026-05-03T22:06:24Z",
    "merge_commit_sha": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/f0b4a954b5f9462eececb5f187a4965a719cd416",
    "head": {
      "label": "Luis85:ci/ossf-scorecard",
      "ref": "ci/ossf-scorecard",
      "sha": "f0b4a954b5f9462eececb5f187a4965a719cd416",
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
      "sha": "bfbc409c5c8567c3577e7976ebd09bc656b33117",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/290"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/f0b4a954b5f9462eececb5f187a4965a719cd416"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 4,
    "additions": 985,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367283623",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#issuecomment-4367283623",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "id": 4367283623,
      "node_id": "IC_kwDOSNUxQM8AAAABBE91pw",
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
      "created_at": "2026-05-03T22:03:14Z",
      "updated_at": "2026-05-03T22:03:14Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367283623/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367290490",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#issuecomment-4367290490",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
      "id": 4367290490,
      "node_id": "IC_kwDOSNUxQM8AAAABBE-Qeg",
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
      "created_at": "2026-05-03T22:06:38Z",
      "updated_at": "2026-05-03T22:06:38Z",
      "body": "Codex Review: Didn't find any major issues. Chef's kiss.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367290490/reactions",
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
      "id": 25113226724,
      "node_id": "SE_lADOSNUxQM8AAAABBKentM8AAAAF2N1t5A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113226724",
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
      "created_at": "2026-05-03T22:06:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113226710,
      "node_id": "MEE_lADOSNUxQM8AAAABBKentM8AAAAF2N1t1g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113226710",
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
      "created_at": "2026-05-03T22:06:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113223910,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKentM8AAAAF2N1i5g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223910",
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
      "created_at": "2026-05-03T22:06:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113223529,
      "node_id": "CE_lADOSNUxQM8AAAABBKentM8AAAAF2N1haQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223529",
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
      "created_at": "2026-05-03T22:06:24Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113223508,
      "node_id": "ME_lADOSNUxQM8AAAABBKentM8AAAAF2N1hVA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113223508",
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
      "commit_id": "ea24ca8f561722203f0976d2b36cee7e09f4a98c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ea24ca8f561722203f0976d2b36cee7e09f4a98c",
      "created_at": "2026-05-03T22:06:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113188643,
      "node_id": "SE_lADOSNUxQM8AAAABBKentM8AAAAF2NzZIw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113188643",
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
      "created_at": "2026-05-03T22:03:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113188626,
      "node_id": "MEE_lADOSNUxQM8AAAABBKentM8AAAAF2NzZEg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113188626",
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
      "created_at": "2026-05-03T22:03:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
        "id": 4373063604,
        "node_id": "PR_kwDOSNUxQM7X1HmR",
        "number": 290,
        "title": "ci(security): add OpenSSF Scorecard scheduled report",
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
        "created_at": "2026-05-03T21:44:11Z",
        "updated_at": "2026-05-03T22:06:38Z",
        "closed_at": "2026-05-03T22:06:24Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/290",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/290.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/290.patch",
          "merged_at": "2026-05-03T22:06:24Z"
        },
        "body": "Closes #253. Adds weekly Scorecard workflow (Monday 02:30 UTC + push to main) with SARIF upload to code scanning. publish_results: true for public badge. Findings are advisory; triage via Security tab before promoting any check to required. Updates security-ci.md posture map and automation registry.\n\n## Summary\n- Creates `.github/workflows/scorecard.yml` with SHA-pinned `ossf/scorecard-action@v2.4.3` (`4eaacf05`)\n- Registers `workflow:scorecard` in `tools/automation-registry.yml` following the existing workflow entry pattern\n- Moves Scorecard from Deferred → Implemented in `docs/security-ci.md` and adds advisory triage note\n\n## Test plan\n- [ ] `npm run verify` passes (all checks green except pre-existing `check:script-docs` which requires `npm ci` in the worktree)\n- [ ] Workflow YAML is valid — actionlint will confirm on CI\n- [ ] zizmor passes — all actions are SHA-pinned, permissions are minimal, `publish_results: true` requires `id-token: write`\n- [ ] PR closes issue #253\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/290/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216878731,
      "node_id": "PRR_kwDOSNUxQM77WHaL",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `c0e2e5db75`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216878731",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216878731"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T21:47:01Z",
      "commit_id": "c0e2e5db75fbb74d5a7207da76db5b6b72c9aba6"
    },
    {
      "id": 4216893646,
      "node_id": "PRR_kwDOSNUxQM77WLDO",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216893646",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216893646"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T21:55:15Z",
      "commit_id": "2fd90add073648e9ac99f97e3981c466e7b87814"
    },
    {
      "id": 4216897818,
      "node_id": "PRR_kwDOSNUxQM77WMEa",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5e2b79d105`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216897818",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216897818"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T21:59:18Z",
      "commit_id": "5e2b79d1051daf39d9130fabcfd194b8334165ac"
    },
    {
      "id": 4216898020,
      "node_id": "PRR_kwDOSNUxQM77WMHk",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216898020",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216898020"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T21:59:33Z",
      "commit_id": "3d4d1c2e34c43b8577d76e55efb2d178edc7c58d"
    },
    {
      "id": 4216899915,
      "node_id": "PRR_kwDOSNUxQM77WMlL",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216899915",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216899915"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T22:01:50Z",
      "commit_id": "aa1dd29fef35e5a7f5819275707214e605b7cadf"
    },
    {
      "id": 4216900865,
      "node_id": "PRR_kwDOSNUxQM77WM0B",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216900865",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#pullrequestreview-4216900865"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "submitted_at": "2026-05-03T22:02:59Z",
      "commit_id": "f0b4a954b5f9462eececb5f187a4965a719cd416"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178818322",
      "pull_request_review_id": 4216878731,
      "id": 3178818322,
      "node_id": "PRRC_kwDOSNUxQM69eOsS",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write\n+      id-token: write\n+      contents: read\n+      actions: read",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "aa1dd29fef35e5a7f5819275707214e605b7cadf",
      "original_commit_id": "c0e2e5db75fbb74d5a7207da76db5b6b72c9aba6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Add missing read permissions for private Scorecard runs**\n\nThe new workflow only grants `contents`, `actions`, `security-events`, and `id-token`, but `ossf/scorecard-action` requires additional read scopes (`issues`, `pull-requests`, and `checks`) when run in private repositories with the default `GITHUB_TOKEN`; without them, runs can fail with `Resource not accessible by integration` and no SARIF gets published. This means downstream/private uses of this template will have a broken security workflow until those permissions are added.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T21:47:01Z",
      "updated_at": "2026-05-03T21:47:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178818322",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178818322"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178818322"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178818322/reactions",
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
      "original_start_line": 20,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 24,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 24,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178828361",
      "pull_request_review_id": 4216893646,
      "id": 3178828361,
      "node_id": "PRRC_kwDOSNUxQM69eRJJ",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write\n+      id-token: write\n+      contents: read\n+      actions: read",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "aa1dd29fef35e5a7f5819275707214e605b7cadf",
      "original_commit_id": "c0e2e5db75fbb74d5a7207da76db5b6b72c9aba6",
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
      "body": "Fixed in `2fd90ad`. I added `issues: read`, `pull-requests: read`, and `checks: read` to the Scorecard job permissions so private-template runs have the read scopes the action expects. Verified with `npm run verify` after `npm ci`.",
      "created_at": "2026-05-03T21:55:15Z",
      "updated_at": "2026-05-03T21:55:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178828361",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178828361"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178828361"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178828361/reactions",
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
      "original_start_line": 20,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 24,
      "side": "RIGHT",
      "in_reply_to_id": 3178818322,
      "author_association": "OWNER",
      "original_position": 24,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833116",
      "pull_request_review_id": 4216897818,
      "id": 3178833116,
      "node_id": "PRRC_kwDOSNUxQM69eSTc",
      "diff_hunk": "@@ -0,0 +1,52 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write\n+      id-token: write\n+      contents: read\n+      actions: read\n+      issues: read\n+      pull-requests: read\n+      checks: read\n+\n+    steps:\n+      - name: Checkout code\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+\n+      - name: Run Scorecard analysis\n+        uses: ossf/scorecard-action@4eaacf0543bb3f2c246792bd56e8cdeffafb205a # v2.4.3\n+        with:\n+          results_file: results.sarif\n+          results_format: sarif\n+          publish_results: true\n+\n+      - name: Upload artifact\n+        uses: actions/upload-artifact@b4b15b8c7c6ac21ea08fcf65892d2ee8f75cf882 # v4.4.3\n+        with:\n+          name: SARIF file\n+          path: results.sarif\n+          retention-days: 5\n+\n+      - name: Upload to code scanning\n+        uses: github/codeql-action/upload-sarif@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "f0b4a954b5f9462eececb5f187a4965a719cd416",
      "original_commit_id": "5e2b79d1051daf39d9130fabcfd194b8334165ac",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Guard SARIF upload for repos without Code Security**\n\n`upload-sarif` is always executed, but this action errors on private/internal repositories where GitHub Code Security (GHAS) is not enabled, causing every `push` run on `main` to fail in that environment. Since this template is meant for downstream reuse, the new workflow introduces a hard failure mode for private adopters unless they preconfigure GHAS; add a repository-visibility/license guard (or equivalent fallback) so Scorecard can still run without breaking CI.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T21:59:19Z",
      "updated_at": "2026-05-03T21:59:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833116",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833116"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833116"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833116/reactions",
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
      "start_line": 49,
      "original_start_line": 49,
      "start_side": "RIGHT",
      "line": 51,
      "original_line": 50,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 51,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833396",
      "pull_request_review_id": 4216898020,
      "id": 3178833396,
      "node_id": "PRRC_kwDOSNUxQM69eSX0",
      "diff_hunk": "@@ -0,0 +1,52 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "aa1dd29fef35e5a7f5819275707214e605b7cadf",
      "original_commit_id": "3d4d1c2e34c43b8577d76e55efb2d178edc7c58d",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\npermissions without explanatory comments\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/46)",
      "created_at": "2026-05-03T21:59:33Z",
      "updated_at": "2026-05-03T21:59:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833396",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833396"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178833396"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178833396/reactions",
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
      "original_line": 21,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 21,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178836048",
      "pull_request_review_id": 4216899915,
      "id": 3178836048,
      "node_id": "PRRC_kwDOSNUxQM69eTBQ",
      "diff_hunk": "@@ -0,0 +1,52 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write\n+      id-token: write\n+      contents: read\n+      actions: read\n+      issues: read\n+      pull-requests: read\n+      checks: read\n+\n+    steps:\n+      - name: Checkout code\n+        uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2\n+        with:\n+          persist-credentials: false\n+\n+      - name: Run Scorecard analysis\n+        uses: ossf/scorecard-action@4eaacf0543bb3f2c246792bd56e8cdeffafb205a # v2.4.3\n+        with:\n+          results_file: results.sarif\n+          results_format: sarif\n+          publish_results: true\n+\n+      - name: Upload artifact\n+        uses: actions/upload-artifact@b4b15b8c7c6ac21ea08fcf65892d2ee8f75cf882 # v4.4.3\n+        with:\n+          name: SARIF file\n+          path: results.sarif\n+          retention-days: 5\n+\n+      - name: Upload to code scanning\n+        uses: github/codeql-action/upload-sarif@95e58e9a2cdfd71adc6e0353d5c52f41a045d225 # v4.35.2",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "f0b4a954b5f9462eececb5f187a4965a719cd416",
      "original_commit_id": "5e2b79d1051daf39d9130fabcfd194b8334165ac",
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
      "body": "Fixed in `aa1dd29`. I guarded the `upload-sarif` step to run only for public repositories, while keeping the SARIF artifact upload for every repo, and updated the docs/automation registry to describe that behavior. Verified with `npm run verify`.",
      "created_at": "2026-05-03T22:01:50Z",
      "updated_at": "2026-05-03T22:01:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178836048",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178836048"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178836048"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178836048/reactions",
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
      "start_line": 49,
      "original_start_line": 49,
      "start_side": "RIGHT",
      "line": 51,
      "original_line": 50,
      "side": "RIGHT",
      "in_reply_to_id": 3178833116,
      "author_association": "OWNER",
      "original_position": 50,
      "position": 51,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178837273",
      "pull_request_review_id": 4216900865,
      "id": 3178837273,
      "node_id": "PRRC_kwDOSNUxQM69eTUZ",
      "diff_hunk": "@@ -0,0 +1,52 @@\n+name: Scorecard supply-chain security\n+\n+on:\n+  schedule:\n+    - cron: '30 2 * * 1'\n+  push:\n+    branches:\n+      - main\n+\n+permissions: {}\n+\n+concurrency:\n+  group: ${{ github.workflow }}-${{ github.ref }}\n+  cancel-in-progress: true\n+\n+jobs:\n+  analysis:\n+    name: Scorecard analysis\n+    runs-on: ubuntu-latest\n+    permissions:\n+      security-events: write",
      "path": ".github/workflows/scorecard.yml",
      "commit_id": "aa1dd29fef35e5a7f5819275707214e605b7cadf",
      "original_commit_id": "3d4d1c2e34c43b8577d76e55efb2d178edc7c58d",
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
      "body": "Fixed in `f0b4a95`. I added inline explanations for every Scorecard job token scope so the permissions block is documented. Verified with `npm run verify`.",
      "created_at": "2026-05-03T22:02:59Z",
      "updated_at": "2026-05-03T22:02:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178837273",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178837273"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/290#discussion_r3178837273"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/290"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178837273/reactions",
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
      "original_line": 21,
      "side": "RIGHT",
      "in_reply_to_id": 3178833396,
      "author_association": "OWNER",
      "original_position": 21,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
