---
number: 244
kind: issue
type: issue
type_locked: false
title: "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)"
aliases:
  - "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/244
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P2
  - v0.5.2
milestone: v0.5.2
assignees: []
created_at: 2026-05-02T22:59:27Z
updated_at: 2026-05-03T17:39:49Z
closed_at: 2026-05-03T17:39:49Z
comments_count: 0
events_count: 6
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - area:scripts
  - P2
  - v0.5.2
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.5.2
---

# v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)

Source: https://github.com/Luis85/agentic-workflow/issues/244

## Body

## Context

Follow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.

## What the code does today

`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`"enabled" | "disabled" | "denied" | "unknown"`) with the following mapping:

| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |
|---|---|---|
| HTTP 200 + jq `true` | `"enabled"` | ✅ correct |
| HTTP 200 + jq `false` | `"disabled"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |
| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `"denied"` | ✅ correct (round-3 fix on #242) |
| HTTP 404 | `"unknown"` | ❌ should be `"disabled"` per the GitHub REST contract |
| Anything else | `"unknown"` | ✅ correct |

Per the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:

- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).
- **HTTP 200** with `{"enabled": <bool>, "enforced_by_owner": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).

The 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.

## Why it matters (and why it doesn't block)

`checkRepoImmutableSetting()` only emits warnings for `"enabled"` and `"denied"`; both `"disabled"` and `"unknown"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.

The cost of the gap is observability:

- **CI logs** today read "probe returned unknown" on every dispatch against a repo with the setting off. They should read "probe returned disabled".
- A future check that wants to *fail closed* on `"unknown"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.

## Fix

Update `realGitHub()` in `scripts/check-release-readiness.ts`:

1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `"disabled"`.
2. Drop the dead `trimmed === "false"` branch from the success path; the endpoint never returns that shape.
3. Update the comment block to cite the REST contract directly.

Tests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.

## Acceptance

- [ ] `realGitHub().immutableReleasesSetting()` returns `"disabled"` on HTTP 404.
- [ ] Dead `trimmed === "false"` branch removed.
- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).
- [ ] CI log line on a fresh repo reads "probe returned disabled" rather than "probe returned unknown" (or whatever the current log shape is — verify after the change).
- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.

## References

- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.
- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.
- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.
- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.
- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.
- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25110391129,
    "node_id": "CE_lADOSNUxQM8AAAABBH2eHs8AAAAF2LIpWQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110391129",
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
    "created_at": "2026-05-03T17:39:49Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099901378,
    "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZwg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901378",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T22:59:28Z",
    "label": {
      "name": "v0.5.2",
      "color": "ededed"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099901362,
    "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZsg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901362",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T22:59:28Z",
    "label": {
      "name": "P2",
      "color": "d93f0b"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099901336,
    "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZmA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901336",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T22:59:28Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099901317,
    "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZhQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901317",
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
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T22:59:28Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25099901203,
    "node_id": "MIE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZEw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901203",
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
    "event": "milestoned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T22:59:27Z",
    "milestone": {
      "title": "v0.5.2"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
      "id": 4370308638,
      "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
      "number": 244,
      "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10815538356,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
          "name": "area:scripts",
          "color": "5319e7",
          "default": false,
          "description": "Script tooling and verification"
        },
        {
          "id": 10845759289,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
          "name": "P2",
          "color": "d93f0b",
          "default": false,
          "description": "High / next-up, important but not blocking"
        },
        {
          "id": 10848535540,
          "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
          "name": "v0.5.2",
          "color": "ededed",
          "default": false,
          "description": "v0.5.2 patch release"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
        "id": 15774258,
        "node_id": "MI_kwDOSNUxQM4A8LIy",
        "number": 7,
        "title": "v0.5.2",
        "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
        "creator": {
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
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-05-02T22:57:01Z",
        "updated_at": "2026-05-08T09:41:51Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 0,
      "created_at": "2026-05-02T22:59:27Z",
      "updated_at": "2026-05-03T17:39:49Z",
      "closed_at": "2026-05-03T17:39:49Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
    "id": 4370308638,
    "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
    "number": 244,
    "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
    "labels": [
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10815538356,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
        "name": "area:scripts",
        "color": "5319e7",
        "default": false,
        "description": "Script tooling and verification"
      },
      {
        "id": 10845759289,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
        "name": "P2",
        "color": "d93f0b",
        "default": false,
        "description": "High / next-up, important but not blocking"
      },
      {
        "id": 10848535540,
        "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
        "name": "v0.5.2",
        "color": "ededed",
        "default": false,
        "description": "v0.5.2 patch release"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
      "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
      "id": 15774258,
      "node_id": "MI_kwDOSNUxQM4A8LIy",
      "number": 7,
      "title": "v0.5.2",
      "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
      "creator": {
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
      "open_issues": 0,
      "closed_issues": 1,
      "state": "open",
      "created_at": "2026-05-02T22:57:01Z",
      "updated_at": "2026-05-08T09:41:51Z",
      "due_on": null,
      "closed_at": null
    },
    "comments": 0,
    "created_at": "2026-05-02T22:59:27Z",
    "updated_at": "2026-05-03T17:39:49Z",
    "closed_at": "2026-05-03T17:39:49Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
    "closed_by": {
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
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25110391129,
      "node_id": "CE_lADOSNUxQM8AAAABBH2eHs8AAAAF2LIpWQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110391129",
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
      "created_at": "2026-05-03T17:39:49Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099901378,
      "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZwg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901378",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T22:59:28Z",
      "label": {
        "name": "v0.5.2",
        "color": "ededed"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099901362,
      "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZsg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901362",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T22:59:28Z",
      "label": {
        "name": "P2",
        "color": "d93f0b"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099901336,
      "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZmA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901336",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T22:59:28Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099901317,
      "node_id": "LE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZhQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901317",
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
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T22:59:28Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25099901203,
      "node_id": "MIE_lADOSNUxQM8AAAABBH2eHs8AAAAF2BIZEw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25099901203",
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
      "event": "milestoned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T22:59:27Z",
      "milestone": {
        "title": "v0.5.2"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/244",
        "id": 4370308638,
        "node_id": "I_kwDOSNUxQM8AAAABBH2eHg",
        "number": 244,
        "title": "v0.5.2 — Immutable-releases probe: map HTTP 404 to disabled (state-machine completeness)",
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
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10815538356,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEtA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:scripts",
            "name": "area:scripts",
            "color": "5319e7",
            "default": false,
            "description": "Script tooling and verification"
          },
          {
            "id": 10845759289,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnOQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P2",
            "name": "P2",
            "color": "d93f0b",
            "default": false,
            "description": "High / next-up, important but not blocking"
          },
          {
            "id": 10848535540,
            "node_id": "LA_kwDOSNUxQM8AAAAChp-D9A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/v0.5.2",
            "name": "v0.5.2",
            "color": "ededed",
            "default": false,
            "description": "v0.5.2 patch release"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/7",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/7/labels",
          "id": 15774258,
          "node_id": "MI_kwDOSNUxQM4A8LIy",
          "number": 7,
          "title": "v0.5.2",
          "description": "Roadmap milestone for v0.5.2 — issue-breakdown track (post-/spec:tasks workflow integration). Slid from v0.5.1 after #233 immutable-releases recovery consumed v0.5.1.",
          "creator": {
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
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-05-02T22:57:01Z",
          "updated_at": "2026-05-08T09:41:51Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 0,
        "created_at": "2026-05-02T22:59:27Z",
        "updated_at": "2026-05-03T17:39:49Z",
        "closed_at": "2026-05-03T17:39:49Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "## Context\n\nFollow-up flagged in [#233 closeout](https://github.com/Luis85/agentic-workflow/issues/233#issuecomment-4364863658) and during the [#240 round-7 review loop](https://github.com/Luis85/agentic-workflow/pull/240). Not blocking — current behaviour is correct (no false-positive warnings) — but the state machine is incomplete and the docs have already been corrected to the contract while the code lags.\n\n## What the code does today\n\n`scripts/check-release-readiness.ts` `realGitHub().immutableReleasesSetting()` returns `ImmutableSettingProbe` (`\"enabled\" | \"disabled\" | \"denied\" | \"unknown\"`) with the following mapping:\n\n| `gh api repos/{owner}/{repo}/immutable-releases` outcome | Current return | Comment |\n|---|---|---|\n| HTTP 200 + jq `true` | `\"enabled\"` | ✅ correct |\n| HTTP 200 + jq `false` | `\"disabled\"` | dead branch — endpoint does not return 200 with `enabled=false` per the GitHub REST contract |\n| HTTP 401 / 403 / `Bad credentials` / `Resource not accessible` | `\"denied\"` | ✅ correct (round-3 fix on #242) |\n| HTTP 404 | `\"unknown\"` | ❌ should be `\"disabled\"` per the GitHub REST contract |\n| Anything else | `\"unknown\"` | ✅ correct |\n\nPer the GitHub REST docs (`GET /repos/{owner}/{repo}/immutable-releases`), the endpoint returns:\n\n- **HTTP 404** when the setting is **disabled** (the safe state on a freshly created repo).\n- **HTTP 200** with `{\"enabled\": <bool>, \"enforced_by_owner\": <bool>}` when the setting is enabled (`enforced_by_owner` disambiguates repo-level vs org-level toggle).\n\nThe 200-with-`enabled=false` branch in the current code is a dead path; the 404→`unknown` branch silently misses the disabled-confirmation signal.\n\n## Why it matters (and why it doesn't block)\n\n`checkRepoImmutableSetting()` only emits warnings for `\"enabled\"` and `\"denied\"`; both `\"disabled\"` and `\"unknown\"` produce no warning. So the user-facing effect is identical today: no false-positive warning fires when the setting is off.\n\nThe cost of the gap is observability:\n\n- **CI logs** today read \"probe returned unknown\" on every dispatch against a repo with the setting off. They should read \"probe returned disabled\".\n- A future check that wants to *fail closed* on `\"unknown\"` (because that means the probe genuinely could not determine state) will mis-classify every safe-state run as a transient failure.\n\n## Fix\n\nUpdate `realGitHub()` in `scripts/check-release-readiness.ts`:\n\n1. In the `catch` block, distinguish HTTP 404 from other errors. `gh api` exits non-zero on 404 and writes `HTTP 404` to stderr (already pattern-matched alongside 401/403). Add a 404 branch that returns `\"disabled\"`.\n2. Drop the dead `trimmed === \"false\"` branch from the success path; the endpoint never returns that shape.\n3. Update the comment block to cite the REST contract directly.\n\nTests in `tests/scripts/release-readiness.test.ts` already cover all four `ImmutableSettingProbe` states at the `checkRepoImmutableSetting()` layer; the change is in the `realGitHub()` adapter only.\n\n## Acceptance\n\n- [ ] `realGitHub().immutableReleasesSetting()` returns `\"disabled\"` on HTTP 404.\n- [ ] Dead `trimmed === \"false\"` branch removed.\n- [ ] Comment block cites the GitHub REST contract (404 = disabled, 200 = enabled with `enforced_by_owner` field).\n- [ ] CI log line on a fresh repo reads \"probe returned disabled\" rather than \"probe returned unknown\" (or whatever the current log shape is — verify after the change).\n- [ ] No change to `checkRepoImmutableSetting()` warning emission semantics. No change to existing tests.\n\n## References\n\n- [#233](https://github.com/Luis85/agentic-workflow/issues/233) — original incident + closeout.\n- [#242](https://github.com/Luis85/agentic-workflow/pull/242) — added the probe.\n- [#240](https://github.com/Luis85/agentic-workflow/pull/240) — operator-guide §1 pre-condition 5 + §10 warnings table; the doc currently aligns with the REST contract while the code does not.\n- `docs/release-operator-guide.md` §1 pre-condition 5 — already documents 404 = disabled.\n- `scripts/check-release-readiness.ts` `realGitHub()` — site of the fix.\n- `scripts/lib/release-readiness.ts` `ImmutableSettingProbe` — type definition.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/244/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
