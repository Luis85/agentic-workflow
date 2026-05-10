---
number: 149
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v04): close T-V04-004 CI readiness for verify.yml contract"
aliases:
  - "feat(v04): close T-V04-004 CI readiness for verify.yml contract"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/149
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T16:10:08Z
updated_at: 2026-05-01T17:16:50Z
closed_at: 2026-05-01T17:16:48Z
comments_count: 4
events_count: 16
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T17:16:48Z
merge_commit_sha: 948a95be5b96bd2d110ad00ac1a8689109506c59
base_ref: main
head_ref: feat/v04-impl-doctor-verify-yml
review_count: 3
review_comments_count: 4
commit_count: 4
changed_files: 4
additions: 423
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(v04): close T-V04-004 CI readiness for verify.yml contract

Source: https://github.com/Luis85/agentic-workflow/pull/149

## Body

## Summary

- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).
- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.
- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.

## Why

T-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.

## What's deliberately not checked

Per §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.

## Trace

- Closes T-V04-004.
- Resolves SPEC-V04-002 (CI readiness contract).
- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).

## Test plan

- [x] `npm run typecheck:scripts` clean
- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)
- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`
- [x] `npm run verify` green locally (worktree)
- [ ] CI `verify` job green on this PR
- [ ] Codex review

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4360327624

- Author: Luis85
- Created: 2026-05-01T16:23:56Z
- Updated: 2026-05-01T16:23:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360327624

@codex review

### Comment 4360430522

- Author: Luis85
- Created: 2026-05-01T16:41:55Z
- Updated: 2026-05-01T16:41:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360430522

@codex review

### Comment 4360487157

- Author: Luis85
- Created: 2026-05-01T16:52:24Z
- Updated: 2026-05-01T16:52:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360487157

@codex review

### Comment 4360505547

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T16:56:14Z
- Updated: 2026-05-01T16:56:14Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360505547

Codex Review: Didn't find any major issues. :rocket:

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
    "id": 25083760177,
    "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1xvOMQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760177",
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
    "event": "referenced",
    "commit_id": "8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
    "created_at": "2026-05-01T21:47:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25083630644,
    "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1xnUNA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630644",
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
    "event": "referenced",
    "commit_id": "6b6009197346949d712159e4bf87032a5728282a",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6b6009197346949d712159e4bf87032a5728282a",
    "created_at": "2026-05-01T21:40:00Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25077113909,
    "node_id": "HRDE_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZkNQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077113909",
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
    "created_at": "2026-05-01T17:16:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25077112512,
    "node_id": "CE_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZewA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077112512",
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
    "created_at": "2026-05-01T17:16:48Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25077112475,
    "node_id": "ME_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZemw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077112475",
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
    "commit_id": "948a95be5b96bd2d110ad00ac1a8689109506c59",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/948a95be5b96bd2d110ad00ac1a8689109506c59",
    "created_at": "2026-05-01T17:16:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076592195,
    "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1q5uQw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076592195",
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
    "created_at": "2026-05-01T16:56:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076592168,
    "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1q5uKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076592168",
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
    "created_at": "2026-05-01T16:56:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076487537,
    "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzVcQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076487537",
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
    "created_at": "2026-05-01T16:52:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076487508,
    "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzVVA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076487508",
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
    "created_at": "2026-05-01T16:52:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076484840,
    "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzK6A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076484840",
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
    "event": "referenced",
    "commit_id": "780934729ec0e75f9422b3b054797d57007afa4d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/780934729ec0e75f9422b3b054797d57007afa4d",
    "created_at": "2026-05-01T16:52:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076191160,
    "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhPuA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076191160",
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
    "created_at": "2026-05-01T16:41:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076191086,
    "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhPbg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076191086",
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
    "created_at": "2026-05-01T16:41:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25076189274,
    "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhIWg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076189274",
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
    "event": "referenced",
    "commit_id": "3800ca0d1e3cee04487448a1aceec6aaabc00ddd",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3800ca0d1e3cee04487448a1aceec6aaabc00ddd",
    "created_at": "2026-05-01T16:41:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075650778,
    "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAQ2g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075650778",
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
    "created_at": "2026-05-01T16:23:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075650742,
    "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAQtg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075650742",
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
    "created_at": "2026-05-01T16:23:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25075648444,
    "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAHvA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075648444",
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
    "event": "referenced",
    "commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/85fb2b179871a6b826dfab85be9928daeb6f6a8c",
    "created_at": "2026-05-01T16:23:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
      "id": 4365375029,
      "node_id": "PR_kwDOSNUxQM7Xd4TF",
      "number": 149,
      "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
      "comments": 4,
      "created_at": "2026-05-01T16:10:08Z",
      "updated_at": "2026-05-01T17:16:50Z",
      "closed_at": "2026-05-01T17:16:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
        "merged_at": "2026-05-01T17:16:48Z"
      },
      "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4212032204

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 107eb89d50a0a8d43407742a1bb33315875c545a
- Submitted: 2026-05-01T16:11:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212032204


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `107eb89d50`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4212109743

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 85fb2b179871a6b826dfab85be9928daeb6f6a8c
- Submitted: 2026-05-01T16:26:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212109743


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `85fb2b1798`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4212207776

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3800ca0d1e3cee04487448a1aceec6aaabc00ddd
- Submitted: 2026-05-01T16:44:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212207776


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3800ca0d1e`
    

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

### Review Comment 3173996916

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/doctor.ts
- Line: 60
- Commit: 780934729ec0e75f9422b3b054797d57007afa4d
- Created: 2026-05-01T16:11:32Z
- Updated: 2026-05-01T16:11:32Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3173996916

```diff
@@ -30,19 +30,37 @@ type PackageJson = {
   optionalDependencies?: Record<string, string>;
 };
 
+type WorkflowPattern = {
+  description: string;
+  pattern: RegExp;
+};
+
 type WorkflowContract = {
   name: string;
   filePath: string;
   requiredMarkers: string[];
+  requiredPatterns?: WorkflowPattern[];
   hint: string;
 };
 
 const workflowContracts: WorkflowContract[] = [
   {
     name: "verify workflow",
     filePath: ".github/workflows/verify.yml",
-    requiredMarkers: ["actions/checkout", "actions/setup-node", "cache: npm", "npm ci", "npm run verify"],
-    hint: "restore the verify workflow contract so CI mirrors the local verify gate",
+    requiredMarkers: [
+      "pull_request:",
+      "- main",
+      "actions/checkout",
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce `push` trigger in verify workflow contract**

The new verify contract checks for `pull_request:` and `- main`, but it never requires a `push:` block, so `workflowReadinessChecks` can pass when `verify.yml` runs only on PRs (or when `- main` appears under a different trigger). This misses the documented requirement that CI must run on every push to `main`, allowing a real contract regression to slip through local `doctor` checks.

Useful? React with 👍 / 👎.

### Review Comment 3174061698

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/doctor.ts
- Line: 62
- Commit: 85fb2b179871a6b826dfab85be9928daeb6f6a8c
- Created: 2026-05-01T16:26:29Z
- Updated: 2026-05-01T16:26:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061698

```diff
@@ -30,19 +30,41 @@ type PackageJson = {
   optionalDependencies?: Record<string, string>;
 };
 
+type WorkflowPattern = {
+  description: string;
+  pattern: RegExp;
+};
+
 type WorkflowContract = {
   name: string;
   filePath: string;
   requiredMarkers: string[];
+  requiredPatterns?: WorkflowPattern[];
   hint: string;
 };
 
 const workflowContracts: WorkflowContract[] = [
   {
     name: "verify workflow",
     filePath: ".github/workflows/verify.yml",
-    requiredMarkers: ["actions/checkout", "actions/setup-node", "cache: npm", "npm ci", "npm run verify"],
-    hint: "restore the verify workflow contract so CI mirrors the local verify gate",
+    requiredMarkers: [
+      "pull_request:",
+      "push:",
+      "actions/checkout",
+      "actions/setup-node",
+      "cache: npm",
+      "npm ci",
+      "npm run verify",
+    ],
+    requiredPatterns: [
+      {
+        description: "push trigger covers main branch",
+        pattern: /push:\s*[\s\S]*?branches:[\s\S]*?-\s*main\b/,
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict push/main regex to the push event block**

The `push` branch check can be bypassed when `push:` appears before a `pull_request` block that contains `branches: - main`, because `/push:\s*[\s\S]*?branches:[\s\S]*?-\s*main\b/` is allowed to scan past the end of the `push` event. In that layout, a workflow with `push:` but no `push.branches` will incorrectly pass this readiness gate, even though the contract requires `push` to target `main` explicitly.

Useful? React with 👍 / 👎.

### Review Comment 3174061701

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/doctor.ts
- Line: 62
- Commit: 85fb2b179871a6b826dfab85be9928daeb6f6a8c
- Created: 2026-05-01T16:26:29Z
- Updated: 2026-05-01T16:26:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061701

```diff
@@ -30,19 +30,41 @@ type PackageJson = {
   optionalDependencies?: Record<string, string>;
 };
 
+type WorkflowPattern = {
+  description: string;
+  pattern: RegExp;
+};
+
 type WorkflowContract = {
   name: string;
   filePath: string;
   requiredMarkers: string[];
+  requiredPatterns?: WorkflowPattern[];
   hint: string;
 };
 
 const workflowContracts: WorkflowContract[] = [
   {
     name: "verify workflow",
     filePath: ".github/workflows/verify.yml",
-    requiredMarkers: ["actions/checkout", "actions/setup-node", "cache: npm", "npm ci", "npm run verify"],
-    hint: "restore the verify workflow contract so CI mirrors the local verify gate",
+    requiredMarkers: [
+      "pull_request:",
+      "push:",
+      "actions/checkout",
+      "actions/setup-node",
+      "cache: npm",
+      "npm ci",
+      "npm run verify",
+    ],
+    requiredPatterns: [
+      {
+        description: "push trigger covers main branch",
+        pattern: /push:\s*[\s\S]*?branches:[\s\S]*?-\s*main\b/,
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept inline `branches: [main]` in push trigger check**

The regex only matches list-style `- main` entries, so a valid equivalent YAML form like `push:\n  branches: [main]` is reported as missing the main-branch trigger. This creates false failures for contributors who reformat the workflow without changing behavior, reducing trust in `npm run doctor` as a deterministic readiness check.

Useful? React with 👍 / 👎.

### Review Comment 3174149971

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/doctor.ts
- Line: 237
- Commit: 780934729ec0e75f9422b3b054797d57007afa4d
- Created: 2026-05-01T16:44:58Z
- Updated: 2026-05-01T16:44:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174149971

```diff
@@ -199,11 +230,18 @@ function workflowReadinessCheck(root: string, contract: WorkflowContract): Check
 
   const text = fs.readFileSync(absolutePath, "utf8");
   const missingMarkers = contract.requiredMarkers.filter((marker) => !text.includes(marker));
-  if (missingMarkers.length > 0) {
+  const missingPatterns = (contract.requiredPatterns ?? []).filter((entry) => !entry.pattern.test(text));
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict SHA-pin validation to verify job steps**

The new SHA-pin checks run `entry.pattern.test(text)` over the entire workflow file, so they pass if **any** job contains a SHA-pinned `actions/checkout`/`actions/setup-node`, even when the `verify` job itself regresses to `@v6`. GitHub workflows can contain multiple jobs (`jobs` is one-or-more), so this creates a real bypass of the contract this change is trying to enforce: adding a separate pinned job can mask an unpinned verify gate. Parse `jobs.verify.steps` (similar to the `push` evaluator) and validate pinning there to avoid false passes.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
    "id": 3614934213,
    "node_id": "PR_kwDOSNUxQM7Xd4TF",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
    "number": 149,
    "state": "closed",
    "locked": false,
    "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
    "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T16:10:08Z",
    "updated_at": "2026-05-01T17:16:50Z",
    "closed_at": "2026-05-01T17:16:48Z",
    "merged_at": "2026-05-01T17:16:48Z",
    "merge_commit_sha": "948a95be5b96bd2d110ad00ac1a8689109506c59",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/780934729ec0e75f9422b3b054797d57007afa4d",
    "head": {
      "label": "Luis85:feat/v04-impl-doctor-verify-yml",
      "ref": "feat/v04-impl-doctor-verify-yml",
      "sha": "780934729ec0e75f9422b3b054797d57007afa4d",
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
      "sha": "5fc3dc68f33ecc9249fa94295ed79606c3e73844",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/149"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/780934729ec0e75f9422b3b054797d57007afa4d"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 4,
    "changed_files": 4,
    "additions": 423,
    "deletions": 18
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360327624",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360327624",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "id": 4360327624,
      "node_id": "IC_kwDOSNUxQM8AAAABA-VRyA",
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
      "created_at": "2026-05-01T16:23:56Z",
      "updated_at": "2026-05-01T16:23:56Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360327624/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360430522",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360430522",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "id": 4360430522,
      "node_id": "IC_kwDOSNUxQM8AAAABA-bjug",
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
      "created_at": "2026-05-01T16:41:55Z",
      "updated_at": "2026-05-01T16:41:55Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360430522/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360487157",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360487157",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "id": 4360487157,
      "node_id": "IC_kwDOSNUxQM8AAAABA-fA9Q",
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
      "created_at": "2026-05-01T16:52:24Z",
      "updated_at": "2026-05-01T16:52:24Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360487157/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360505547",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#issuecomment-4360505547",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
      "id": 4360505547,
      "node_id": "IC_kwDOSNUxQM8AAAABA-gIyw",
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
      "created_at": "2026-05-01T16:56:14Z",
      "updated_at": "2026-05-01T16:56:14Z",
      "body": "Codex Review: Didn't find any major issues. :rocket:\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360505547/reactions",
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
      "id": 25083760177,
      "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1xvOMQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083760177",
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
      "event": "referenced",
      "commit_id": "8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8e057e7bf9fdcf57ff9684067f67f7af2dd75325",
      "created_at": "2026-05-01T21:47:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25083630644,
      "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1xnUNA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083630644",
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
      "event": "referenced",
      "commit_id": "6b6009197346949d712159e4bf87032a5728282a",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6b6009197346949d712159e4bf87032a5728282a",
      "created_at": "2026-05-01T21:40:00Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25077113909,
      "node_id": "HRDE_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZkNQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077113909",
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
      "created_at": "2026-05-01T17:16:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25077112512,
      "node_id": "CE_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZewA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077112512",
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
      "created_at": "2026-05-01T17:16:48Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25077112475,
      "node_id": "ME_lADOSNUxQM8AAAABBDJWNc8AAAAF1rZemw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25077112475",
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
      "commit_id": "948a95be5b96bd2d110ad00ac1a8689109506c59",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/948a95be5b96bd2d110ad00ac1a8689109506c59",
      "created_at": "2026-05-01T17:16:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076592195,
      "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1q5uQw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076592195",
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
      "created_at": "2026-05-01T16:56:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076592168,
      "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1q5uKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076592168",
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
      "created_at": "2026-05-01T16:56:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076487537,
      "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzVcQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076487537",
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
      "created_at": "2026-05-01T16:52:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076487508,
      "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzVVA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076487508",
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
      "created_at": "2026-05-01T16:52:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076484840,
      "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qzK6A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076484840",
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
      "event": "referenced",
      "commit_id": "780934729ec0e75f9422b3b054797d57007afa4d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/780934729ec0e75f9422b3b054797d57007afa4d",
      "created_at": "2026-05-01T16:52:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076191160,
      "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhPuA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076191160",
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
      "created_at": "2026-05-01T16:41:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076191086,
      "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhPbg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076191086",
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
      "created_at": "2026-05-01T16:41:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25076189274,
      "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qhIWg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25076189274",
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
      "event": "referenced",
      "commit_id": "3800ca0d1e3cee04487448a1aceec6aaabc00ddd",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3800ca0d1e3cee04487448a1aceec6aaabc00ddd",
      "created_at": "2026-05-01T16:41:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075650778,
      "node_id": "SE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAQ2g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075650778",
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
      "created_at": "2026-05-01T16:23:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075650742,
      "node_id": "MEE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAQtg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075650742",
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
      "created_at": "2026-05-01T16:23:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25075648444,
      "node_id": "REFE_lADOSNUxQM8AAAABBDJWNc8AAAAF1qAHvA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25075648444",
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
      "event": "referenced",
      "commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/85fb2b179871a6b826dfab85be9928daeb6f6a8c",
      "created_at": "2026-05-01T16:23:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
        "id": 4365375029,
        "node_id": "PR_kwDOSNUxQM7Xd4TF",
        "number": 149,
        "title": "feat(v04): close T-V04-004 CI readiness for verify.yml contract",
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
        "comments": 4,
        "created_at": "2026-05-01T16:10:08Z",
        "updated_at": "2026-05-01T17:16:50Z",
        "closed_at": "2026-05-01T17:16:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/149",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/149.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/149.patch",
          "merged_at": "2026-05-01T17:16:48Z"
        },
        "body": "## Summary\n\n- Extend `scripts/lib/doctor.ts` `workflowReadinessChecks` so the `verify.yml` contract enforces the markers in `docs/pr-ci-gate.md` §Workflow file contract: `pull_request:` trigger, `- main` push branch, and SHA-pinned `actions/checkout` + `actions/setup-node` (40-hex regex).\n- Add a `requiredPatterns` field to `WorkflowContract` so regex enforcement composes with the existing substring `requiredMarkers` — pages.yml's contract is unchanged.\n- Add four focused tests under `tests/scripts/doctor.test.ts` covering each new fail mode. Total tests 150 → 154.\n\n## Why\n\nT-V04-002 published the §Workflow file contract; T-V04-003 confirmed the existing `verify.yml` satisfies it. T-V04-004 codifies the contract markers in `npm run doctor` so future drift (e.g. a contributor downgrades `actions/checkout@<sha>` back to `@v6`, or removes the `push: main` trigger) surfaces locally before CI.\n\n## What's deliberately not checked\n\nPer §Workflow file contract scope, the doctor check does not enforce Node version, concurrency-group shape, or the `permissions: contents: read` block. Those cadences differ (action bumps, zizmor security scan) and aren't the right responsibility for a structural readiness check.\n\n## Trace\n\n- Closes T-V04-004.\n- Resolves SPEC-V04-002 (CI readiness contract).\n- Satisfies REQ-V04-001 (PR CI gates), REQ-V04-002 (preserve local-first), NFR-V04-002 (deterministic + low-noise readiness signal).\n\n## Test plan\n\n- [x] `npm run typecheck:scripts` clean\n- [x] `npm run test:scripts` — 154 pass, 0 fail (was 150)\n- [x] `npm run doctor` passes against the real `.github/workflows/verify.yml`\n- [x] `npm run verify` green locally (worktree)\n- [ ] CI `verify` job green on this PR\n- [ ] Codex review\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/149/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4212032204,
      "node_id": "PRR_kwDOSNUxQM77DoLM",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `107eb89d50`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212032204",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212032204"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "submitted_at": "2026-05-01T16:11:31Z",
      "commit_id": "107eb89d50a0a8d43407742a1bb33315875c545a"
    },
    {
      "id": 4212109743,
      "node_id": "PRR_kwDOSNUxQM77D7Gv",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `85fb2b1798`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212109743",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212109743"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "submitted_at": "2026-05-01T16:26:29Z",
      "commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c"
    },
    {
      "id": 4212207776,
      "node_id": "PRR_kwDOSNUxQM77ETCg",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3800ca0d1e`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212207776",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#pullrequestreview-4212207776"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "submitted_at": "2026-05-01T16:44:58Z",
      "commit_id": "3800ca0d1e3cee04487448a1aceec6aaabc00ddd"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173996916",
      "pull_request_review_id": 4212032204,
      "id": 3173996916,
      "node_id": "PRRC_kwDOSNUxQM69L1l0",
      "diff_hunk": "@@ -30,19 +30,37 @@ type PackageJson = {\n   optionalDependencies?: Record<string, string>;\n };\n \n+type WorkflowPattern = {\n+  description: string;\n+  pattern: RegExp;\n+};\n+\n type WorkflowContract = {\n   name: string;\n   filePath: string;\n   requiredMarkers: string[];\n+  requiredPatterns?: WorkflowPattern[];\n   hint: string;\n };\n \n const workflowContracts: WorkflowContract[] = [\n   {\n     name: \"verify workflow\",\n     filePath: \".github/workflows/verify.yml\",\n-    requiredMarkers: [\"actions/checkout\", \"actions/setup-node\", \"cache: npm\", \"npm ci\", \"npm run verify\"],\n-    hint: \"restore the verify workflow contract so CI mirrors the local verify gate\",\n+    requiredMarkers: [\n+      \"pull_request:\",\n+      \"- main\",\n+      \"actions/checkout\",",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "780934729ec0e75f9422b3b054797d57007afa4d",
      "original_commit_id": "107eb89d50a0a8d43407742a1bb33315875c545a",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce `push` trigger in verify workflow contract**\n\nThe new verify contract checks for `pull_request:` and `- main`, but it never requires a `push:` block, so `workflowReadinessChecks` can pass when `verify.yml` runs only on PRs (or when `- main` appears under a different trigger). This misses the documented requirement that CI must run on every push to `main`, allowing a real contract regression to slip through local `doctor` checks.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:11:32Z",
      "updated_at": "2026-05-01T16:11:32Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3173996916",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173996916"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3173996916"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173996916/reactions",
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
      "start_line": 57,
      "original_start_line": 50,
      "start_side": "RIGHT",
      "line": 60,
      "original_line": 53,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 26,
      "position": 39,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061698",
      "pull_request_review_id": 4212109743,
      "id": 3174061698,
      "node_id": "PRRC_kwDOSNUxQM69MFaC",
      "diff_hunk": "@@ -30,19 +30,41 @@ type PackageJson = {\n   optionalDependencies?: Record<string, string>;\n };\n \n+type WorkflowPattern = {\n+  description: string;\n+  pattern: RegExp;\n+};\n+\n type WorkflowContract = {\n   name: string;\n   filePath: string;\n   requiredMarkers: string[];\n+  requiredPatterns?: WorkflowPattern[];\n   hint: string;\n };\n \n const workflowContracts: WorkflowContract[] = [\n   {\n     name: \"verify workflow\",\n     filePath: \".github/workflows/verify.yml\",\n-    requiredMarkers: [\"actions/checkout\", \"actions/setup-node\", \"cache: npm\", \"npm ci\", \"npm run verify\"],\n-    hint: \"restore the verify workflow contract so CI mirrors the local verify gate\",\n+    requiredMarkers: [\n+      \"pull_request:\",\n+      \"push:\",\n+      \"actions/checkout\",\n+      \"actions/setup-node\",\n+      \"cache: npm\",\n+      \"npm ci\",\n+      \"npm run verify\",\n+    ],\n+    requiredPatterns: [\n+      {\n+        description: \"push trigger covers main branch\",\n+        pattern: /push:\\s*[\\s\\S]*?branches:[\\s\\S]*?-\\s*main\\b/,",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
      "original_commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict push/main regex to the push event block**\n\nThe `push` branch check can be bypassed when `push:` appears before a `pull_request` block that contains `branches: - main`, because `/push:\\s*[\\s\\S]*?branches:[\\s\\S]*?-\\s*main\\b/` is allowed to scan past the end of the `push` event. In that layout, a workflow with `push:` but no `push.branches` will incorrectly pass this readiness gate, even though the contract requires `push` to target `main` explicitly.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:26:29Z",
      "updated_at": "2026-05-01T16:26:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061698",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061698"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061698"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061698/reactions",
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
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 35,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061701",
      "pull_request_review_id": 4212109743,
      "id": 3174061701,
      "node_id": "PRRC_kwDOSNUxQM69MFaF",
      "diff_hunk": "@@ -30,19 +30,41 @@ type PackageJson = {\n   optionalDependencies?: Record<string, string>;\n };\n \n+type WorkflowPattern = {\n+  description: string;\n+  pattern: RegExp;\n+};\n+\n type WorkflowContract = {\n   name: string;\n   filePath: string;\n   requiredMarkers: string[];\n+  requiredPatterns?: WorkflowPattern[];\n   hint: string;\n };\n \n const workflowContracts: WorkflowContract[] = [\n   {\n     name: \"verify workflow\",\n     filePath: \".github/workflows/verify.yml\",\n-    requiredMarkers: [\"actions/checkout\", \"actions/setup-node\", \"cache: npm\", \"npm ci\", \"npm run verify\"],\n-    hint: \"restore the verify workflow contract so CI mirrors the local verify gate\",\n+    requiredMarkers: [\n+      \"pull_request:\",\n+      \"push:\",\n+      \"actions/checkout\",\n+      \"actions/setup-node\",\n+      \"cache: npm\",\n+      \"npm ci\",\n+      \"npm run verify\",\n+    ],\n+    requiredPatterns: [\n+      {\n+        description: \"push trigger covers main branch\",\n+        pattern: /push:\\s*[\\s\\S]*?branches:[\\s\\S]*?-\\s*main\\b/,",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
      "original_commit_id": "85fb2b179871a6b826dfab85be9928daeb6f6a8c",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept inline `branches: [main]` in push trigger check**\n\nThe regex only matches list-style `- main` entries, so a valid equivalent YAML form like `push:\\n  branches: [main]` is reported as missing the main-branch trigger. This creates false failures for contributors who reformat the workflow without changing behavior, reducing trust in `npm run doctor` as a deterministic readiness check.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:26:29Z",
      "updated_at": "2026-05-01T16:26:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061701",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061701"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174061701"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174061701/reactions",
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
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 35,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174149971",
      "pull_request_review_id": 4212207776,
      "id": 3174149971,
      "node_id": "PRRC_kwDOSNUxQM69Ma9T",
      "diff_hunk": "@@ -199,11 +230,18 @@ function workflowReadinessCheck(root: string, contract: WorkflowContract): Check\n \n   const text = fs.readFileSync(absolutePath, \"utf8\");\n   const missingMarkers = contract.requiredMarkers.filter((marker) => !text.includes(marker));\n-  if (missingMarkers.length > 0) {\n+  const missingPatterns = (contract.requiredPatterns ?? []).filter((entry) => !entry.pattern.test(text));",
      "path": "scripts/lib/doctor.ts",
      "commit_id": "780934729ec0e75f9422b3b054797d57007afa4d",
      "original_commit_id": "3800ca0d1e3cee04487448a1aceec6aaabc00ddd",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Restrict SHA-pin validation to verify job steps**\n\nThe new SHA-pin checks run `entry.pattern.test(text)` over the entire workflow file, so they pass if **any** job contains a SHA-pinned `actions/checkout`/`actions/setup-node`, even when the `verify` job itself regresses to `@v6`. GitHub workflows can contain multiple jobs (`jobs` is one-or-more), so this creates a real bypass of the contract this change is trying to enforce: adding a separate pinned job can mask an unpinned verify gate. Parse `jobs.verify.steps` (similar to the `push` evaluator) and validate pinning there to avoid false passes.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T16:44:58Z",
      "updated_at": "2026-05-01T16:44:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174149971",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174149971"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/149#discussion_r3174149971"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/149"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3174149971/reactions",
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
      "line": 237,
      "original_line": 233,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 64,
      "position": 68,
      "subject_type": "line"
    }
  ]
}
```

</details>
