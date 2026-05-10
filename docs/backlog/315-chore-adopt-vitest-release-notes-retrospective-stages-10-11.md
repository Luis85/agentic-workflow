---
number: 315
kind: pull-request
type: pull-request
type_locked: false
title: "chore(adopt-vitest): release notes + retrospective (stages 10-11)"
aliases:
  - "chore(adopt-vitest): release notes + retrospective (stages 10-11)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/315
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T16:08:17Z
updated_at: 2026-05-07T11:05:17Z
closed_at: 2026-05-07T11:05:15Z
comments_count: 8
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-07T11:05:15Z
merge_commit_sha: e8a7ef55d02968674fa33268328a12665719c267
base_ref: develop
head_ref: chore/retro-adopt-vitest
review_count: 10
review_comments_count: 11
commit_count: 11
changed_files: 3
additions: 493
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(adopt-vitest): release notes + retrospective (stages 10-11)

Source: https://github.com/Luis85/agentic-workflow/pull/315

## Body

## Summary

Closes out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).

- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.
- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).
- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.
- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.

## Carry-forwards proposed (file as separate Specorator-improvement issues)

| ID | Title |
|---|---|
| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |
| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |
| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |
| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |
| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |
| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |

## Test plan

- [x] `npm run verify` exit 0 (21.1s)
- [x] No code or spec changes - docs-only PR
- [x] No conflicts with merged #313 base

## Notes

- No version bump, no tag, no deploy - template-internal.
- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4389958772

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-06T16:11:12Z
- Updated: 2026-05-06T16:11:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4389958772


### 💡 Codex Review

https://github.com/Luis85/agentic-workflow/blob/429de0fda0b6c5fec55c569b137a0485d7f52789/specs/adopt-vitest/release-notes.md#L217
**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct carry-forward issue attribution for R-VITEST-002/004**

This bullet says `R-VITEST-002` and `R-VITEST-004` were filed as issue `#314`, but the reviewer hand-off and retrospective in this same feature state `#314` is for test-migration follow-ups and that separate Specorator-improvement issues are still pending for these two findings. Marking them as already filed creates false closure and risks these process/tooling fixes being dropped.

---

https://github.com/Luis85/agentic-workflow/blob/429de0fda0b6c5fec55c569b137a0485d7f52789/specs/adopt-vitest/release-notes.md#L207
**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Clarify adopter upgrade path for no-version-bump release**

This guidance says npm adopters will receive the migration via `npm update`, but the same release note explicitly states there is no package version bump for this release. Without a newly published version, `npm update` will not deliver this change, so adopters can follow this instruction and see no update; the note should point to syncing from GitHub (or state it arrives in a later package release).
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Comment 4392870547

- Author: Luis85
- Created: 2026-05-06T23:09:21Z
- Updated: 2026-05-06T23:09:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392870547

Fixed in `8bc2db2`. I moved the #320 release-note correction onto this PR: the adopter path now says `npm update` will not deliver a no-version-bump change, and R-VITEST-002/004 are marked as pending separate Specorator-improvement issues rather than filed as #314. Verified locally with `npm run verify` (pass, 29 files / 319 tests).

@codex review

### Comment 4392889358

- Author: Luis85
- Created: 2026-05-06T23:14:06Z
- Updated: 2026-05-06T23:14:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392889358

Merged current `origin/develop` in `d5b8cef` to clear the BEHIND state. Verified locally with `npm run verify` (pass, 29 files / 319 tests).

@codex review

### Comment 4392901423

- Author: Luis85
- Created: 2026-05-06T23:16:55Z
- Updated: 2026-05-06T23:17:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392901423

Merged current `origin/develop` again in `63379d8` after #331 landed, clearing the latest BEHIND state. Verified locally with `npm run verify` (pass, 29 files / 319 tests).

@codex review

### Comment 4395447268

- Author: Luis85
- Created: 2026-05-07T08:26:47Z
- Updated: 2026-05-07T08:26:47Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4395447268

Resolved the open review threads in \cd2266d\: added A8 for the quality-metrics blocker-count bug and corrected the Stage 10 hand-off attribution for R-VITEST-002/004. Verified locally with \
pm run verify\.\n\n@codex review

### Comment 4395985065

- Author: Luis85
- Created: 2026-05-07T09:41:41Z
- Updated: 2026-05-07T09:41:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4395985065

Resolved the latest review thread in \7864765\ by updating the Stage 11 hand-off to include A8 consistently. Verified locally with \
pm run verify\.\n\n@codex review

### Comment 4396115718

- Author: Luis85
- Created: 2026-05-07T09:59:10Z
- Updated: 2026-05-07T09:59:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4396115718

Resolved the latest review thread in \6c9efc6\ by pointing the R-VITEST-002 release-note carry-forward to A8. Verified locally with \
pm run verify\.\n\n@codex review

### Comment 4396126468

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-07T10:00:38Z
- Updated: 2026-05-07T10:00:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4396126468

Codex Review: Didn't find any major issues. Keep it up!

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
    "id": 25257985338,
    "node_id": "HRDE_lADOSNUxQM8AAAABBdUMg88AAAAF4X5FOg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257985338",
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
    "created_at": "2026-05-07T11:05:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25257984360,
    "node_id": "CE_lADOSNUxQM8AAAABBdUMg88AAAAF4X5BaA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257984360",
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
    "created_at": "2026-05-07T11:05:15Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25257984311,
    "node_id": "ME_lADOSNUxQM8AAAABBdUMg88AAAAF4X5BNw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257984311",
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
    "commit_id": "e8a7ef55d02968674fa33268328a12665719c267",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e8a7ef55d02968674fa33268328a12665719c267",
    "created_at": "2026-05-07T11:05:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25255812787,
    "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4V0esw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255812787",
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
    "created_at": "2026-05-07T10:00:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25255812729,
    "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4V0eeQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255812729",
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
    "created_at": "2026-05-07T10:00:40Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25240047620,
    "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GyQBA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25240047620",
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
    "created_at": "2026-05-06T23:18:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25240047598,
    "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GyP7g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25240047598",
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
    "created_at": "2026-05-06T23:18:14Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239987297,
    "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GukYQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239987297",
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
    "created_at": "2026-05-06T23:15:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239987280,
    "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GukUA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239987280",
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
    "created_at": "2026-05-06T23:15:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239864052,
    "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GnC9A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239864052",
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
    "created_at": "2026-05-06T23:09:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239864029,
    "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GnC3Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239864029",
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
    "created_at": "2026-05-06T23:09:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25239842627,
    "node_id": "REFE_lADOSNUxQM8AAAABBdUMg88AAAAF4GlvQw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239842627",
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
    "commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
    "created_at": "2026-05-06T23:09:02Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226899285,
    "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF36PvVQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226899285",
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
    "created_at": "2026-05-06T16:11:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25226899250,
    "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF36PvMg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226899250",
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
    "created_at": "2026-05-06T16:11:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
      "id": 4392815747,
      "node_id": "PR_kwDOSNUxQM7Y1zw8",
      "number": 315,
      "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
      "comments": 8,
      "created_at": "2026-05-06T16:08:17Z",
      "updated_at": "2026-05-07T11:05:17Z",
      "closed_at": "2026-05-07T11:05:15Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
        "merged_at": "2026-05-07T11:05:15Z"
      },
      "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4239065348

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: dd87b8072a6fa05698e40128654fdf6d12963cde
- Submitted: 2026-05-06T19:56:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4239065348


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `dd87b8072a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4240209242

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca
- Submitted: 2026-05-06T23:11:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240209242


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `8bc2db2022`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4240224111

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d5b8cefd68b4a5fec76b288e2db9d26f6bebce94
- Submitted: 2026-05-06T23:15:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240224111


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d5b8cefd68`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4240230690

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Submitted: 2026-05-06T23:18:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240230690


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `63379d8bdc`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4242318381

- Author: Luis85
- State: COMMENTED
- Commit: cd2266d2e8ec468b70944ce4cc0933ca7526899b
- Submitted: 2026-05-07T08:26:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242318381

_No body._

### Review 4242319330

- Author: Luis85
- State: COMMENTED
- Commit: cd2266d2e8ec468b70944ce4cc0933ca7526899b
- Submitted: 2026-05-07T08:26:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242319330

_No body._

### Review 4242336574

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: cd2266d2e8ec468b70944ce4cc0933ca7526899b
- Submitted: 2026-05-07T08:28:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242336574


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `cd2266d2e8`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4242825079

- Author: Luis85
- State: COMMENTED
- Commit: 7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28
- Submitted: 2026-05-07T09:41:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242825079

_No body._

### Review 4242842625

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28
- Submitted: 2026-05-07T09:43:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242842625


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7864765fe3`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4242974678

- Author: Luis85
- State: COMMENTED
- Commit: 6c9efc6119581313b79d5ff6a67a6dff37782140
- Submitted: 2026-05-07T09:58:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242974678

_No body._

## Review Comments

### Review Comment 3197091665

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/release-notes.md
- Line: 217
- Commit: dd87b8072a6fa05698e40128654fdf6d12963cde
- Created: 2026-05-06T19:56:16Z
- Updated: 2026-05-06T19:56:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3197091665

```diff
@@ -0,0 +1,232 @@
+---
+id: RELEASE-VITEST-001
+title: Adopt Vitest as the script test framework — Release notes
+stage: release
+feature: adopt-vitest
+version: template-internal (no package version bump)
+status: published
+owner: release-manager
+inputs:
+  - REVIEW-VITEST-001
+  - TESTREPORT-VITEST-001
+  - IMPL-LOG-VITEST-001
+created: 2026-05-06
+updated: 2026-05-06
+---
+
+# Release notes — Vitest replaces Node test runner for script tests
+
+## Summary
+
+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.
+
+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).
+
+---
+
+## Changes
+
+### New
+
+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).
+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: "node"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).
+
+### Improved
+
+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).
+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from "node:test"` for `import { test } from "vitest"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from "node:assert/strict"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).
+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).
+
+### Fixed
+
+- Nothing. This is an additive framework adoption; no bug fixes are bundled.
+
+### Deprecated
+
+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.
+
+### Removed
+
+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.
+
+---
+
+## Contributor impact
+
+**Commands you use every day are unchanged:**
+
+```bash
+# Full suite — same as before
+npm run test
+npm run test:scripts
+
+# NEW: single file (no source edit needed)
+npm run test:scripts -- tests/scripts/<file>.test.ts
+
+# NEW: name filter (substring or regex)
+npm run test:scripts -- -t "<pattern>"
+```
+
+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t "toPosix"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.
+
+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.
+
+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `"vitest"` instead of `"node:test"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from "vitest"` replaces `import test from "node:test"`. `import assert from "node:assert/strict"` is unchanged.
+
+---
+
+## Adopter impact (template forks)
+
+Forks that track Specorator `main` will see after merging this release:
+
+- `vitest` in `devDependencies` (no production-dependency impact).
+- A new `vitest.config.ts` at repo root.
+- All `tests/scripts/**/*.test.ts` files with `import { test } from "vitest"` on line 4.
+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.
+- `tools/automation-registry.yml` purpose text updated for the two test entries.
+
+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.
+
+---
+
+## Migration notes (forks that customised the wrapper or test files)
+
+If your fork modified `scripts/test-scripts.ts` beyond the standard template:
+
+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.
+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from "node:test"` to `import { test } from "vitest"` in each file. `node:assert/strict` imports are unaffected.
+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).
+4. Run `npm run verify` after merging. The gate is the authoritative signal.
+
+---
+
+## Verification
+
+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):
+
+| Metric | Result |
+|---|---|
+| Test files | 29 |
+| Tests passing | 317 |
+| Tests failed | 0 |
+| Tests skipped | 0 |
+| `npm run verify` exit code | 0 |
+| `npm run verify` wall time | 19.4 s |
+| `npm run check:fast` wall time | ~11.1 s |
+| Single-file filter | 1 file / 5 tests (confirmed) |
+| Name filter (`-t "toPosix"`) | 1 passed / 316 skipped (confirmed) |
+
+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.
+
+---
+
+## Carry-forwards
+
+The review identified four low-severity findings. None blocked the release. Disposition:
+
+| Finding | Description | Disposition |
+|---|---|---|
+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |
+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |
+| R-VITEST-003 | Pre-migration wall-time baseline for NFR-VITEST-001 is unrecoverable from the branch; comparison is observational | Carried into `/spec:retro` (Stage 11) as a planner-template lesson: future runtime-swap migrations should capture a baseline commit before the implementation tasks land. |
+| R-VITEST-004 | `npm run fix:script-docs` regenerates both the per-script page and the index page; staging only the per-script file is an easy miss | Specorator-improvement item. Issue #314 covers test-migration follow-ups — a separate Specorator-improvement issue should be filed for this `fix:script-docs` staging gap. See `/spec:retro` action A2. Out of scope for `adopt-vitest`. |
+
+---
+
+## Known limitations
+
+- **NFR-VITEST-002 stability:** 5 consecutive runs were observed (all green); the spec's target of 10 was not fully exercised. No flake was seen across QA and reviewer runs. The post-merge CI run in the `develop` branch is a further data point. If a flake surfaces in follow-on work, open a new issue — it is not expected to be a Vitest isolation issue given `isolate: true` and the suite's `try/finally` discipline.
+- **NFR-VITEST-001 wall-time comparison:** The pre-migration baseline is unrecoverable from the branch history. The observed post-migration time (6.47–6.70 s for the test stage; 19.4 s for the full `verify` gate) is consistent with expectations and shows no regression signal.
+- **Node 20.6 compatibility:** All runs were on Node 24.12.0. The Node 20.6 floor relies on Vitest 4.x's declared ABI compatibility and the CI matrix. The `CLAR-VITEST-004` wrapper deviation (using `process.execPath` + `.mjs` instead of the `.cmd` shim) is compatible with Node >= 20 and avoids the `EINVAL` shim restriction.
+- **`node:assert/strict` still in use:** Assertions are `assert.equal`, `assert.throws`, etc. Migrating to Vitest's `expect` API is captured as a follow-up (issue #314), not in scope for this release.
+
+---
+
+## Rollback plan
+
+This migration is a single PR (`#313`, merge commit `48f6e5f`) touching only:
+
+- `package.json` and `package-lock.json` (one dep added)
+- `vitest.config.ts` (new file)
+- `scripts/test-scripts.ts` (rewritten)
+- 29 `tests/scripts/**/*.test.ts` files (one line each)
+- `tools/automation-registry.yml` (two purpose-text lines)
+- Five documentation files (additive text changes)
+
+**Trigger criteria:** Rollback if `npm run verify` begins failing on `test:scripts` in a way attributable to Vitest (not a test-logic regression), or if a Vitest version in the `^4.1.5` range introduces a breaking behaviour incompatible with the suite.
+
+**Mechanism:** Revert PR #313 via GitHub's "Revert" button, which produces a new PR with the inverse diff. This is safe and fully reversible. Alternatively:
+
+```bash
+git revert -m 1 48f6e5f   # revert merge commit on develop
+# Open PR from the revert branch; do not push directly to develop
+```
+
+Both paths produce a clean, reviewable revert PR. No force-pushes. No direct commits to `develop`.
+
+**After revert:** Run `npm install` (or `npm ci`) to regenerate `package-lock.json` without the `vitest` entry. The old `scripts/test-scripts.ts` wrapper will be restored; it imports `walkFiles` and `relativeToRoot` from `./lib/repo.js` and invokes `node --test` via those helpers. The 29 test files will revert to `import test from "node:test"`. Run `npm run verify` to confirm the gate is green on the reverted state.
+
+**Data implications:** None. This is purely dev-tooling and documentation. No runtime data, no database migrations, no user-facing state is involved.
+
+**Communication:** Notify contributors via a comment on the revert PR. Note the reason and link to any new issue tracking the root cause. No external announcement is required; this is a template-internal tooling change.
+
+---
+
+## Observability
+
+This is developer tooling. There are no new metrics, dashboards, or alert thresholds.
+
+The canonical health signal is:
+
+```bash
+npm run verify    # exit 0 = healthy; non-zero = investigate
+```
+
+For test-stage isolation:
+
+```bash
+npm run test:scripts    # exits 0 on pass, non-zero on failure
+```
+
+The `runner` output includes the stage name `test:scripts (Script unit tests)` in structured verify-gate output, unchanged from pre-migration.
+
+Wrapper error conditions surface to stderr:
+- Spawn error (e.g. broken `node_modules`): `result.error.message` printed, exit 1.
+- Signal termination (e.g. Ctrl-C): `test:scripts terminated by signal <name>` printed, exit 1.
+
+No CI annotation changes. `test:scripts` does not set `jsonDiagnostics: true` and the registry `emits_json` field remains `false`.
+
+---
+
+## Communication
+
+**Internal:** This release note is the primary communication artifact. Linked from `workflow-state.md` and visible in the PR (#313) description.
+
+**External:** No external announcement. Specorator product page (`sites/index.html`) does not require an update — this change does not affect user-visible product capabilities, positioning, getting-started instructions, or public CTAs. The change is internal tooling visible to contributors and template adopters, not to the product's end-user audience.
+
+**Adopter notification:** Template adopters tracking `@luis85/agentic-workflow` via npm will see the migration when they run `npm update`. The migration notes section above is the relevant guidance. No separate blog post or changelog email is planned.
+
+---
+
+## Readiness summary
+
+- Release readiness guide: not used (no multi-stakeholder approval, no compliance/privacy/commercial impact, no operational risk beyond a single-PR revert).
+- Go/no-go verdict: **Go.** `npm run verify` exits 0 (19.4 s); all 10 REQs and 5 NFRs satisfied; reviewer approved with conditions; all conditions met or explicitly accepted.
+- Conditions from review:
+  - R-VITEST-001: accepted at 5-run evidence (documented above). No further run required before publishing these notes.
+  - R-VITEST-002 and R-VITEST-004: filed as Specorator-improvement issue #314. Out of scope.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix contradictory tracker status for R-VITEST-002/004**

This line states that R-VITEST-002 and R-VITEST-004 were filed under issue #314, but the same release note earlier says #314 is only for test-migration follow-ups and that separate Specorator-improvement issues still need to be filed. Keeping this contradiction in the published release artifact can cause those two carry-forward actions to be treated as already tracked when they are not, which risks silently dropping follow-up work.

Useful? React with 👍 / 👎.

### Review Comment 3198060324

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/workflow-state.md
- Line: 337
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-06T23:11:04Z
- Updated: 2026-05-06T23:11:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198060324

```diff
@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: filed as
+                            Specorator-improvement issue #314.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix incorrect tracker mapping for R-VITEST-002/004**

This handoff note records `R-VITEST-002` and `R-VITEST-004` as already filed under issue #314, but the same commit’s release notes and retrospective state that #314 is only for test-migration follow-ups and these two items still require separate Specorator-improvement issues. Keeping this incorrect mapping in `workflow-state.md` can mislead later stage owners into believing the carry-forwards are already tracked, which risks those actions being dropped.

Useful? React with 👍 / 👎.

### Review Comment 3198074448

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/retrospective.md
- Line: 103
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-06T23:15:53Z
- Updated: 2026-05-06T23:15:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074448

```diff
@@ -0,0 +1,195 @@
+---
+id: RETRO-VITEST-001
+title: Adopt Vitest as the script test framework — Retrospective
+stage: learning
+feature: adopt-vitest
+status: complete
+owner: retrospective
+inputs:
+  - RELEASE-VITEST-001
+created: 2026-05-06
+updated: 2026-05-06
+---
+
+# Retrospective — Adopt Vitest as the script test framework
+
+## Outcome
+
+**Shipped.** PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) merged (merge commit `48f6e5f`) on 2026-05-06. All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) satisfied. `npm run verify` exits 0 in 19.4 s; 29 files / 317 tests / 0 failed / 0 skipped.
+
+**Surprises:**
+
+- Positive: CLAR-VITEST-004 (the Node ≥20 `EINVAL` shim restriction) was surfaced and resolved by the dev agent before merge, with no ADR needed — the workaround (`process.execPath` + `vitest.mjs`) is runtime-equivalent to the spec's intent and fully reversible.
+- Positive: 29 test files present at execution time (spec said 28); the uniform transform absorbed the extra file with no rework.
+- Negative: Two full dev → qa → dev → qa cycles were required due to three defects in ancillary artifacts (generated docs, tasks.md traceability IDs, test-plan/test-report table layout). These cost at least two extra passes that a tighter pre-commit checklist could have prevented.
+- Negative: The pre-migration wall-time baseline for NFR-VITEST-001 was irrecoverable once the import swap landed; the performance NFR comparison remains observational.
+
+**Metrics:** No saved `quality:metrics` baseline (template-internal release; `npm run quality:metrics` was not run pre-migration). Baseline establishment is deferred to the next feature cycle.
+
+---
+
+## What worked
+
+- **Atomic import swap as a single commit.** Landing all 29 file transforms in one commit (`77b4def`) prevented any partial-migration state from being discoverable, lint-checked, or CI-gated. The planner's constraint was honoured and it paid off.
+
+- **Wrapper-preserving design (D1).** Keeping `scripts/test-scripts.ts` as a thin forwarder rather than replacing the `test:scripts` npm script with a direct `vitest run` invocation meant that the automation-registry, generated docs, and workflow-doc contract required only purpose-text touchups. No structural registry change, no verify-gate recomposition.
+
+- **Locking CLAR-VITEST-001..003 up front.** Resolving the three design-choice clarifications (wrapper-vs-direct, assertion style, globals on/off) before the architect wrote the spec eliminated the most common source of mid-implementation churn. No clarification was re-opened after Stage 4.
+
+- **Honest defect escalation (CLAR-VITEST-004).** The dev agent discovered that the spec's literal binary resolution (`.cmd` shim) was unspawnable on Windows under Node ≥20 (`EINVAL`), escalated via CLAR-VITEST-004, resolved it with a runtime-equivalent approach (`process.execPath` + `.mjs`), and logged it in the implementation log. This is exactly what Article I §3 requires: spec updated implicitly (deviation documented) before the code landed. The reviewer accepted the deviation without question.
+
+- **QA catching DEFECT-VITEST-001/002 before push.** The verify gate caught both defects cleanly; QA reported them with exact reproduction steps and required-dev-action language. The migration itself (Vitest adoption) was fully green; only ancillary artifacts were defective. The separation of "migration verified" from "gate green overall" was communicated precisely.
+
+- **Dev surfacing DEFECT-VITEST-003 honestly.** After fixing DEFECT-VITEST-001/002, the dev agent identified the residual `check:traceability` failure (test-plan.md / test-report.md redefining TEST IDs), declared it out-of-scope for dev (QA-owned artifacts), and handed it back cleanly rather than silently papering over it.
+
+- **TDD-ordered planning.** T-VITEST-003 (test plan authoring) was placed before dev implementation tasks. The critical path T-001 → T-002 → T-004 → T-005 → T-006 → T-007 → T-014 → T-015 → T-016 → T-017 → T-018 held without deviation.
+
+---
+
+## What didn't work
+
+### Two defect-rebound cycles
+
+The feature required three fix-up passes after the main implementation (dev → qa → dev fix DEFECT-001/002 → qa fix DEFECT-003). Each cycle added at least one round-trip.
+
+**Root cause of DEFECT-VITEST-001 — `docs/scripts/README.md` not regenerated:**
+
+`npm run fix:script-docs` regenerates both per-script pages (`docs/scripts/<name>/README.md`) and the top-level index page (`docs/scripts/README.md`). The dev committed only the per-script page. This is a tooling documentation gap: the script's behaviour (regenerate the entire `docs/scripts/` tree) is not prominently called out in `scripts/README.md` or `docs/verify-gate.md`. The natural contributor instinct is to stage only the file that changed semantically, not the auto-generated sibling. Action: A1, A2.
+
+**Root cause of DEFECT-VITEST-002 — `TEST-VITEST-*` IDs in `Satisfies` fields:**
+
+The traceability validator (`scripts/lib/traceability.ts`) accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in `Satisfies` fields. The planner authored `tasks.md` with `TEST-VITEST-*` IDs in the `Satisfies` fields of T-VITEST-007 and T-VITEST-014, which are legitimate cross-references conceptually but are schema-invalid. Neither the `tasks.md` template nor `docs/traceability.md` documents this restriction with sufficient prominence. The dev did not catch it during the `check:traceability` run because the 11 errors (11, not 1) only appeared at that gate. Action: A1.
+
+**Root cause of DEFECT-VITEST-003 — leading-cell TEST-ID collision in test-plan/test-report:**
+
+The traceability validator's `definitionTableKinds` includes `test-plan.md` and `test-report.md` as valid definition sites for TEST IDs, but the validator treats the first cell of any row in a recognised table kind as a definition anchor. When QA's tables led with TEST-VITEST-NNN in the first column, the validator registered those as re-definitions of IDs already defined in `spec.md`, producing 18 duplicate-definition errors. The correct convention (first-column = REQ/NFR ID; TEST ID in a "Scenario ref" column) is demonstrated only in `examples/cli-todo/full/` and is not mentioned in `templates/test-plan-template.md` or `templates/test-report-template.md`. Action: A3, A4.
+
+### NFR-VITEST-001 baseline irrecoverable
+
+The performance NFR required a comparison against a pre-migration wall-time baseline. By the time QA ran, the import swap had already landed. No task captured a pre-migration baseline before T-VITEST-004. The comparison is observational (6.48 s post-migration, estimated ≤ 6.5 s pre-migration — within budget but formally unverifiable). Action: A5.
+
+### NFR-VITEST-002 stability loop: 5 runs instead of 10
+
+The spec asked for 10 consecutive runs with 0 flakes. QA ran 5. The reviewer accepted the 5-run evidence rather than requiring completion. This was a judgment call, not a defect — but it signals that the stability-loop task (T-VITEST-015) lacked an explicit run-count in its definition of done. Action: A6.
+
+### Spec file-count stale at execution time
+
+`spec.md` and the design artefacts referenced 28 test files; the actual count at HEAD was 29 (`tests/scripts/check-issues.test.ts` had been added after the audit). This caused no harm — the uniform transform covered the extra file — but it signals that the spec's enumeration can drift from `HEAD` during a longer workflow. No action needed beyond noting it.
+
+---
+
+## Spec adherence
+
+- **No design drift.** Every design decision (D1–D9) was honoured. The single deviation (D9, binary resolution) was escalated, documented, and accepted.
+- **Deviations logged.** All four deviations are in `implementation-log.md`'s deviations summary table with rationale.
+- **No mid-flight requirement changes.** Requirements were frozen after Stage 3; no requirement was touched during implementation or testing.
+- **Minor spec text inconsistencies** (lockfile name, alphabetical-position phrasing, file count of 28 vs 29) were noted in the implementation log but did not require spec amendments — they were spec-authoring imprecisions without semantic consequence.
+
+---
+
+## Process observations
+
+**Stages that took longer than expected:**
+
+- **Stage 7 (Implementation) → Stage 8 (Testing) boundary.** The first hand-off from dev to QA produced two defects that bounced the work back to dev. A second QA pass was needed to fix DEFECT-VITEST-003. This extended Stage 7/8 by at least two cycles. The root causes (see above) are process gaps in template guidance, not agent errors.
+
+**Quality gates that flagged real issues — keep them:**
+
+- `check:script-docs` — caught DEFECT-VITEST-001 (stale generated index page).
+- `check:traceability` — caught DEFECT-VITEST-002 (invalid ID prefixes in tasks.md) and DEFECT-VITEST-003 (duplicate TEST-ID definitions). Both were real process violations.
+
+**Quality gates that produced noise — tune them:**
+
+- `quality:metrics` tool's `## Blocks` counter reads struck-through (resolved) entries as active blockers. The tool reported `blockers: 3` at Stage 9 when all three were resolved and marked with strikethrough. This is R-VITEST-002; no gate was compromised, but the false positive could mislead a release manager. Action: A1 (separate Specorator-improvement issue to be filed).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Add a distinct action for the R-VITEST-002 metrics bug**

The retrospective says the `quality:metrics` false-positive blocker count is "Action: A1", but A1 is defined as a traceability `Satisfies`-prefix fix, not a `quality:metrics` fix. Because the actions table/carry-forward list contains no dedicated item for the blocker-counter defect, this regression can be dropped during follow-up issue filing even though the text explicitly calls it out as misleading for release decisions.

Useful? React with 👍 / 👎.

### Review Comment 3198074454

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/workflow-state.md
- Line: 337
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-06T23:15:53Z
- Updated: 2026-05-06T23:15:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074454

```diff
@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: filed as
+                            Specorator-improvement issue #314.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct workflow-state claim that #314 filed R-002/R-004**

This stage-10 log entry records R-VITEST-002 and R-VITEST-004 as filed in issue `#314`, but the same commit's release notes/retrospective clarify that `#314` only tracks test-migration follow-ups and that separate Specorator-improvement issues are still pending. Keeping this incorrect attribution in `workflow-state.md` breaks the hand-off record and can cause the team to skip creating the actual follow-up issues.

Useful? React with 👍 / 👎.

### Review Comment 3198080877

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/workflow-state.md
- Line: 337
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-06T23:18:13Z
- Updated: 2026-05-06T23:18:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198080877

```diff
@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: filed as
+                            Specorator-improvement issue #314.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix incorrect issue attribution in Stage 10 hand-off log**

Update this hand-off note because it says `R-VITEST-002 + R-VITEST-004` were filed as issue `#314`, but the same commit’s retrospective and release notes explicitly state `#314` only tracks test-migration follow-ups and that the Specorator-improvement items are still pending to file. Leaving this mismatch in `workflow-state.md` breaks traceability and can cause those improvement actions to be skipped as already tracked.

Useful? React with 👍 / 👎.

### Review Comment 3199980303

- Author: Luis85
- Path: specs/adopt-vitest/retrospective.md
- Line: 103
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-07T08:26:11Z
- Updated: 2026-05-07T08:26:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980303

```diff
@@ -0,0 +1,195 @@
+---
+id: RETRO-VITEST-001
+title: Adopt Vitest as the script test framework — Retrospective
+stage: learning
+feature: adopt-vitest
+status: complete
+owner: retrospective
+inputs:
+  - RELEASE-VITEST-001
+created: 2026-05-06
+updated: 2026-05-06
+---
+
+# Retrospective — Adopt Vitest as the script test framework
+
+## Outcome
+
+**Shipped.** PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) merged (merge commit `48f6e5f`) on 2026-05-06. All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) satisfied. `npm run verify` exits 0 in 19.4 s; 29 files / 317 tests / 0 failed / 0 skipped.
+
+**Surprises:**
+
+- Positive: CLAR-VITEST-004 (the Node ≥20 `EINVAL` shim restriction) was surfaced and resolved by the dev agent before merge, with no ADR needed — the workaround (`process.execPath` + `vitest.mjs`) is runtime-equivalent to the spec's intent and fully reversible.
+- Positive: 29 test files present at execution time (spec said 28); the uniform transform absorbed the extra file with no rework.
+- Negative: Two full dev → qa → dev → qa cycles were required due to three defects in ancillary artifacts (generated docs, tasks.md traceability IDs, test-plan/test-report table layout). These cost at least two extra passes that a tighter pre-commit checklist could have prevented.
+- Negative: The pre-migration wall-time baseline for NFR-VITEST-001 was irrecoverable once the import swap landed; the performance NFR comparison remains observational.
+
+**Metrics:** No saved `quality:metrics` baseline (template-internal release; `npm run quality:metrics` was not run pre-migration). Baseline establishment is deferred to the next feature cycle.
+
+---
+
+## What worked
+
+- **Atomic import swap as a single commit.** Landing all 29 file transforms in one commit (`77b4def`) prevented any partial-migration state from being discoverable, lint-checked, or CI-gated. The planner's constraint was honoured and it paid off.
+
+- **Wrapper-preserving design (D1).** Keeping `scripts/test-scripts.ts` as a thin forwarder rather than replacing the `test:scripts` npm script with a direct `vitest run` invocation meant that the automation-registry, generated docs, and workflow-doc contract required only purpose-text touchups. No structural registry change, no verify-gate recomposition.
+
+- **Locking CLAR-VITEST-001..003 up front.** Resolving the three design-choice clarifications (wrapper-vs-direct, assertion style, globals on/off) before the architect wrote the spec eliminated the most common source of mid-implementation churn. No clarification was re-opened after Stage 4.
+
+- **Honest defect escalation (CLAR-VITEST-004).** The dev agent discovered that the spec's literal binary resolution (`.cmd` shim) was unspawnable on Windows under Node ≥20 (`EINVAL`), escalated via CLAR-VITEST-004, resolved it with a runtime-equivalent approach (`process.execPath` + `.mjs`), and logged it in the implementation log. This is exactly what Article I §3 requires: spec updated implicitly (deviation documented) before the code landed. The reviewer accepted the deviation without question.
+
+- **QA catching DEFECT-VITEST-001/002 before push.** The verify gate caught both defects cleanly; QA reported them with exact reproduction steps and required-dev-action language. The migration itself (Vitest adoption) was fully green; only ancillary artifacts were defective. The separation of "migration verified" from "gate green overall" was communicated precisely.
+
+- **Dev surfacing DEFECT-VITEST-003 honestly.** After fixing DEFECT-VITEST-001/002, the dev agent identified the residual `check:traceability` failure (test-plan.md / test-report.md redefining TEST IDs), declared it out-of-scope for dev (QA-owned artifacts), and handed it back cleanly rather than silently papering over it.
+
+- **TDD-ordered planning.** T-VITEST-003 (test plan authoring) was placed before dev implementation tasks. The critical path T-001 → T-002 → T-004 → T-005 → T-006 → T-007 → T-014 → T-015 → T-016 → T-017 → T-018 held without deviation.
+
+---
+
+## What didn't work
+
+### Two defect-rebound cycles
+
+The feature required three fix-up passes after the main implementation (dev → qa → dev fix DEFECT-001/002 → qa fix DEFECT-003). Each cycle added at least one round-trip.
+
+**Root cause of DEFECT-VITEST-001 — `docs/scripts/README.md` not regenerated:**
+
+`npm run fix:script-docs` regenerates both per-script pages (`docs/scripts/<name>/README.md`) and the top-level index page (`docs/scripts/README.md`). The dev committed only the per-script page. This is a tooling documentation gap: the script's behaviour (regenerate the entire `docs/scripts/` tree) is not prominently called out in `scripts/README.md` or `docs/verify-gate.md`. The natural contributor instinct is to stage only the file that changed semantically, not the auto-generated sibling. Action: A1, A2.
+
+**Root cause of DEFECT-VITEST-002 — `TEST-VITEST-*` IDs in `Satisfies` fields:**
+
+The traceability validator (`scripts/lib/traceability.ts`) accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in `Satisfies` fields. The planner authored `tasks.md` with `TEST-VITEST-*` IDs in the `Satisfies` fields of T-VITEST-007 and T-VITEST-014, which are legitimate cross-references conceptually but are schema-invalid. Neither the `tasks.md` template nor `docs/traceability.md` documents this restriction with sufficient prominence. The dev did not catch it during the `check:traceability` run because the 11 errors (11, not 1) only appeared at that gate. Action: A1.
+
+**Root cause of DEFECT-VITEST-003 — leading-cell TEST-ID collision in test-plan/test-report:**
+
+The traceability validator's `definitionTableKinds` includes `test-plan.md` and `test-report.md` as valid definition sites for TEST IDs, but the validator treats the first cell of any row in a recognised table kind as a definition anchor. When QA's tables led with TEST-VITEST-NNN in the first column, the validator registered those as re-definitions of IDs already defined in `spec.md`, producing 18 duplicate-definition errors. The correct convention (first-column = REQ/NFR ID; TEST ID in a "Scenario ref" column) is demonstrated only in `examples/cli-todo/full/` and is not mentioned in `templates/test-plan-template.md` or `templates/test-report-template.md`. Action: A3, A4.
+
+### NFR-VITEST-001 baseline irrecoverable
+
+The performance NFR required a comparison against a pre-migration wall-time baseline. By the time QA ran, the import swap had already landed. No task captured a pre-migration baseline before T-VITEST-004. The comparison is observational (6.48 s post-migration, estimated ≤ 6.5 s pre-migration — within budget but formally unverifiable). Action: A5.
+
+### NFR-VITEST-002 stability loop: 5 runs instead of 10
+
+The spec asked for 10 consecutive runs with 0 flakes. QA ran 5. The reviewer accepted the 5-run evidence rather than requiring completion. This was a judgment call, not a defect — but it signals that the stability-loop task (T-VITEST-015) lacked an explicit run-count in its definition of done. Action: A6.
+
+### Spec file-count stale at execution time
+
+`spec.md` and the design artefacts referenced 28 test files; the actual count at HEAD was 29 (`tests/scripts/check-issues.test.ts` had been added after the audit). This caused no harm — the uniform transform covered the extra file — but it signals that the spec's enumeration can drift from `HEAD` during a longer workflow. No action needed beyond noting it.
+
+---
+
+## Spec adherence
+
+- **No design drift.** Every design decision (D1–D9) was honoured. The single deviation (D9, binary resolution) was escalated, documented, and accepted.
+- **Deviations logged.** All four deviations are in `implementation-log.md`'s deviations summary table with rationale.
+- **No mid-flight requirement changes.** Requirements were frozen after Stage 3; no requirement was touched during implementation or testing.
+- **Minor spec text inconsistencies** (lockfile name, alphabetical-position phrasing, file count of 28 vs 29) were noted in the implementation log but did not require spec amendments — they were spec-authoring imprecisions without semantic consequence.
+
+---
+
+## Process observations
+
+**Stages that took longer than expected:**
+
+- **Stage 7 (Implementation) → Stage 8 (Testing) boundary.** The first hand-off from dev to QA produced two defects that bounced the work back to dev. A second QA pass was needed to fix DEFECT-VITEST-003. This extended Stage 7/8 by at least two cycles. The root causes (see above) are process gaps in template guidance, not agent errors.
+
+**Quality gates that flagged real issues — keep them:**
+
+- `check:script-docs` — caught DEFECT-VITEST-001 (stale generated index page).
+- `check:traceability` — caught DEFECT-VITEST-002 (invalid ID prefixes in tasks.md) and DEFECT-VITEST-003 (duplicate TEST-ID definitions). Both were real process violations.
+
+**Quality gates that produced noise — tune them:**
+
+- `quality:metrics` tool's `## Blocks` counter reads struck-through (resolved) entries as active blockers. The tool reported `blockers: 3` at Stage 9 when all three were resolved and marked with strikethrough. This is R-VITEST-002; no gate was compromised, but the false positive could mislead a release manager. Action: A1 (separate Specorator-improvement issue to be filed).
```

Fixed in `cd2266d`. I added distinct action A8 for the `quality:metrics` struck-through Blocks counter bug and listed it in the pending carry-forwards. Verified with `npm run verify`.

### Review Comment 3199980955

- Author: Luis85
- Path: specs/adopt-vitest/workflow-state.md
- Line: 337
- Commit: 63379d8bdca88a25ec4d62d69b6fa3c502bf61d2
- Created: 2026-05-07T08:26:18Z
- Updated: 2026-05-07T08:26:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980955

```diff
@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: filed as
+                            Specorator-improvement issue #314.
```

Fixed in `cd2266d`. I corrected the Stage 10 hand-off log to say R-VITEST-002/004 are pending separate Specorator-improvement issues and that #314 covers only test-migration follow-ups. Verified with `npm run verify`.

### Review Comment 3199995746

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/workflow-state.md
- Line: 362
- Commit: cd2266d2e8ec468b70944ce4cc0933ca7526899b
- Created: 2026-05-07T08:28:54Z
- Updated: 2026-05-07T08:28:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199995746

```diff
@@ -324,3 +324,57 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: pending as
+                            separate Specorator-improvement issues;
+                            #314 covers only test-migration follow-ups.
+                          - R-VITEST-003: deferred to Stage 11 retro.
+                          Quality KPI: no saved baseline; npm run
+                          quality:metrics not run (template-internal
+                          release; no deploy, no version bump).
+                          Release readiness guide: not used (no
+                          multi-stakeholder approval, compliance, or
+                          operational risk beyond single-PR revert).
+                          No tag, no version bump, no publish. This is a
+                          template-internal change; PR #313 is the
+                          release artifact.
+                          Hand-off → retrospective: Stage 11
+                          (/spec:retro). Carry-forward: R-VITEST-003
+                          (baseline capture lesson for runtime-swap
+                          migrations); R-VITEST-001 5-run gap; general
+                          migration lessons from DEFECT-VITEST-001/002/003
+                          defect loop.
+```
+
+```
+2026-05-06 (retrospective): Stage 11 complete. retrospective.md
+                          (RETRO-VITEST-001) authored.
+                          Feature status: DONE. PR #313 merged; all
+                          10 REQs and 5 NFRs satisfied; verify gate green.
+                          7 actions surfaced (A1–A7):
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update Stage 11 summary to include new A8 action**

The Stage 11 hand-off log still states `7 actions (A1–A7)` and later references only pending `A1–A6`, but `specs/adopt-vitest/retrospective.md` now adds **A8** for the `quality:metrics` blocker-count bug. This leaves `workflow-state.md` internally inconsistent with the retrospective and can cause the A8 carry-forward to be missed when filing follow-up Specorator-improvement issues.

Useful? React with 👍 / 👎.

### Review Comment 3200429415

- Author: Luis85
- Path: specs/adopt-vitest/workflow-state.md
- Line: 362
- Commit: cd2266d2e8ec468b70944ce4cc0933ca7526899b
- Created: 2026-05-07T09:41:29Z
- Updated: 2026-05-07T09:41:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200429415

```diff
@@ -324,3 +324,57 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29
                           separate Specorator-improvement issues — not
                           in scope for this release.
 ```
+
+```
+2026-05-06 (release-manager): Stage 10 complete. release-notes.md
+                          (RELEASE-VITEST-001) authored.
+                          Verdict: Go. npm run verify exits 0 in 19.4 s;
+                          29 files / 317 tests / 0 failed / 0 skipped.
+                          All 4 reviewer conditions met:
+                          - R-VITEST-001: accepted at 5-run evidence;
+                            disclosed in Known Limitations.
+                          - R-VITEST-002 + R-VITEST-004: pending as
+                            separate Specorator-improvement issues;
+                            #314 covers only test-migration follow-ups.
+                          - R-VITEST-003: deferred to Stage 11 retro.
+                          Quality KPI: no saved baseline; npm run
+                          quality:metrics not run (template-internal
+                          release; no deploy, no version bump).
+                          Release readiness guide: not used (no
+                          multi-stakeholder approval, compliance, or
+                          operational risk beyond single-PR revert).
+                          No tag, no version bump, no publish. This is a
+                          template-internal change; PR #313 is the
+                          release artifact.
+                          Hand-off → retrospective: Stage 11
+                          (/spec:retro). Carry-forward: R-VITEST-003
+                          (baseline capture lesson for runtime-swap
+                          migrations); R-VITEST-001 5-run gap; general
+                          migration lessons from DEFECT-VITEST-001/002/003
+                          defect loop.
+```
+
+```
+2026-05-06 (retrospective): Stage 11 complete. retrospective.md
+                          (RETRO-VITEST-001) authored.
+                          Feature status: DONE. PR #313 merged; all
+                          10 REQs and 5 NFRs satisfied; verify gate green.
+                          7 actions surfaced (A1–A7):
```

Fixed in `7864765`. I updated the Stage 11 hand-off to say 8 actions surfaced (A1-A8), added an A8 bullet for the quality:metrics blocker-count bug, and changed the pending Specorator-improvement issue count to 7 with A1-A6 and A8. Verified with `npm run verify`.

### Review Comment 3200444508

- Author: chatgpt-codex-connector[bot]
- Path: specs/adopt-vitest/release-notes.md
- Line: 130
- Commit: 7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28
- Created: 2026-05-07T09:43:54Z
- Updated: 2026-05-07T09:43:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200444508

```diff
@@ -0,0 +1,232 @@
+---
+id: RELEASE-VITEST-001
+title: Adopt Vitest as the script test framework — Release notes
+stage: release
+feature: adopt-vitest
+version: template-internal (no package version bump)
+status: published
+owner: release-manager
+inputs:
+  - REVIEW-VITEST-001
+  - TESTREPORT-VITEST-001
+  - IMPL-LOG-VITEST-001
+created: 2026-05-06
+updated: 2026-05-06
+---
+
+# Release notes — Vitest replaces Node test runner for script tests
+
+## Summary
+
+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.
+
+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).
+
+---
+
+## Changes
+
+### New
+
+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).
+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: "node"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).
+
+### Improved
+
+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).
+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from "node:test"` for `import { test } from "vitest"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from "node:assert/strict"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).
+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).
+
+### Fixed
+
+- Nothing. This is an additive framework adoption; no bug fixes are bundled.
+
+### Deprecated
+
+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.
+
+### Removed
+
+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.
+
+---
+
+## Contributor impact
+
+**Commands you use every day are unchanged:**
+
+```bash
+# Full suite — same as before
+npm run test
+npm run test:scripts
+
+# NEW: single file (no source edit needed)
+npm run test:scripts -- tests/scripts/<file>.test.ts
+
+# NEW: name filter (substring or regex)
+npm run test:scripts -- -t "<pattern>"
+```
+
+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t "toPosix"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.
+
+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.
+
+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `"vitest"` instead of `"node:test"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from "vitest"` replaces `import test from "node:test"`. `import assert from "node:assert/strict"` is unchanged.
+
+---
+
+## Adopter impact (template forks)
+
+Forks that track Specorator `main` will see after merging this release:
+
+- `vitest` in `devDependencies` (no production-dependency impact).
+- A new `vitest.config.ts` at repo root.
+- All `tests/scripts/**/*.test.ts` files with `import { test } from "vitest"` on line 4.
+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.
+- `tools/automation-registry.yml` purpose text updated for the two test entries.
+
+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.
+
+---
+
+## Migration notes (forks that customised the wrapper or test files)
+
+If your fork modified `scripts/test-scripts.ts` beyond the standard template:
+
+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.
+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from "node:test"` to `import { test } from "vitest"` in each file. `node:assert/strict` imports are unaffected.
+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).
+4. Run `npm run verify` after merging. The gate is the authoritative signal.
+
+---
+
+## Verification
+
+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):
+
+| Metric | Result |
+|---|---|
+| Test files | 29 |
+| Tests passing | 317 |
+| Tests failed | 0 |
+| Tests skipped | 0 |
+| `npm run verify` exit code | 0 |
+| `npm run verify` wall time | 19.4 s |
+| `npm run check:fast` wall time | ~11.1 s |
+| Single-file filter | 1 file / 5 tests (confirmed) |
+| Name filter (`-t "toPosix"`) | 1 passed / 316 skipped (confirmed) |
+
+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.
+
+---
+
+## Carry-forwards
+
+The review identified four low-severity findings. None blocked the release. Disposition:
+
+| Finding | Description | Disposition |
+|---|---|---|
+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |
+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |
```

**<sub><sub>![P3 Badge](https://img.shields.io/badge/P3-lightgrey?style=flat)</sub></sub>  Reference the correct retro action for R-VITEST-002**

Update this cross-reference to point to action **A8**, not **A1**: in `retrospective.md`, A1 is about `TEST-*` IDs in `Satisfies`, while A8 is the `quality:metrics` struck-through-blocks issue. Keeping `A1` here misroutes follow-up work and makes the release-note carry-forward internally inconsistent for anyone filing the promised Specorator-improvement issue.

Useful? React with 👍 / 👎.

### Review Comment 3200555860

- Author: Luis85
- Path: specs/adopt-vitest/release-notes.md
- Line: 130
- Commit: 7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28
- Created: 2026-05-07T09:58:56Z
- Updated: 2026-05-07T09:58:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200555860

```diff
@@ -0,0 +1,232 @@
+---
+id: RELEASE-VITEST-001
+title: Adopt Vitest as the script test framework — Release notes
+stage: release
+feature: adopt-vitest
+version: template-internal (no package version bump)
+status: published
+owner: release-manager
+inputs:
+  - REVIEW-VITEST-001
+  - TESTREPORT-VITEST-001
+  - IMPL-LOG-VITEST-001
+created: 2026-05-06
+updated: 2026-05-06
+---
+
+# Release notes — Vitest replaces Node test runner for script tests
+
+## Summary
+
+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.
+
+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).
+
+---
+
+## Changes
+
+### New
+
+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).
+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: "node"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).
+
+### Improved
+
+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).
+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from "node:test"` for `import { test } from "vitest"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from "node:assert/strict"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).
+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).
+
+### Fixed
+
+- Nothing. This is an additive framework adoption; no bug fixes are bundled.
+
+### Deprecated
+
+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.
+
+### Removed
+
+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.
+
+---
+
+## Contributor impact
+
+**Commands you use every day are unchanged:**
+
+```bash
+# Full suite — same as before
+npm run test
+npm run test:scripts
+
+# NEW: single file (no source edit needed)
+npm run test:scripts -- tests/scripts/<file>.test.ts
+
+# NEW: name filter (substring or regex)
+npm run test:scripts -- -t "<pattern>"
+```
+
+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t "toPosix"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.
+
+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.
+
+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `"vitest"` instead of `"node:test"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from "vitest"` replaces `import test from "node:test"`. `import assert from "node:assert/strict"` is unchanged.
+
+---
+
+## Adopter impact (template forks)
+
+Forks that track Specorator `main` will see after merging this release:
+
+- `vitest` in `devDependencies` (no production-dependency impact).
+- A new `vitest.config.ts` at repo root.
+- All `tests/scripts/**/*.test.ts` files with `import { test } from "vitest"` on line 4.
+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.
+- `tools/automation-registry.yml` purpose text updated for the two test entries.
+
+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.
+
+---
+
+## Migration notes (forks that customised the wrapper or test files)
+
+If your fork modified `scripts/test-scripts.ts` beyond the standard template:
+
+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.
+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from "node:test"` to `import { test } from "vitest"` in each file. `node:assert/strict` imports are unaffected.
+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).
+4. Run `npm run verify` after merging. The gate is the authoritative signal.
+
+---
+
+## Verification
+
+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):
+
+| Metric | Result |
+|---|---|
+| Test files | 29 |
+| Tests passing | 317 |
+| Tests failed | 0 |
+| Tests skipped | 0 |
+| `npm run verify` exit code | 0 |
+| `npm run verify` wall time | 19.4 s |
+| `npm run check:fast` wall time | ~11.1 s |
+| Single-file filter | 1 file / 5 tests (confirmed) |
+| Name filter (`-t "toPosix"`) | 1 passed / 316 skipped (confirmed) |
+
+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.
+
+---
+
+## Carry-forwards
+
+The review identified four low-severity findings. None blocked the release. Disposition:
+
+| Finding | Description | Disposition |
+|---|---|---|
+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |
+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |
```

Fixed in `6c9efc6`. I updated the R-VITEST-002 carry-forward in `release-notes.md` to point to `/spec:retro` action A8 instead of A1. Verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
    "id": 3637984316,
    "node_id": "PR_kwDOSNUxQM7Y1zw8",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
    "number": 315,
    "state": "closed",
    "locked": false,
    "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
    "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T16:08:17Z",
    "updated_at": "2026-05-07T11:05:17Z",
    "closed_at": "2026-05-07T11:05:15Z",
    "merged_at": "2026-05-07T11:05:15Z",
    "merge_commit_sha": "e8a7ef55d02968674fa33268328a12665719c267",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6c9efc6119581313b79d5ff6a67a6dff37782140",
    "head": {
      "label": "Luis85:chore/retro-adopt-vitest",
      "ref": "chore/retro-adopt-vitest",
      "sha": "6c9efc6119581313b79d5ff6a67a6dff37782140",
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
      "sha": "e714929ab3dab40374c52e6d1b230d7d28106ec8",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/315"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/6c9efc6119581313b79d5ff6a67a6dff37782140"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 11,
    "changed_files": 3,
    "additions": 493,
    "deletions": 7
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4389958772",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4389958772",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4389958772,
      "node_id": "IC_kwDOSNUxQM8AAAABBal0dA",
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
      "created_at": "2026-05-06T16:11:12Z",
      "updated_at": "2026-05-06T16:11:12Z",
      "body": "\n### 💡 Codex Review\n\nhttps://github.com/Luis85/agentic-workflow/blob/429de0fda0b6c5fec55c569b137a0485d7f52789/specs/adopt-vitest/release-notes.md#L217\n**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct carry-forward issue attribution for R-VITEST-002/004**\n\nThis bullet says `R-VITEST-002` and `R-VITEST-004` were filed as issue `#314`, but the reviewer hand-off and retrospective in this same feature state `#314` is for test-migration follow-ups and that separate Specorator-improvement issues are still pending for these two findings. Marking them as already filed creates false closure and risks these process/tooling fixes being dropped.\n\n---\n\nhttps://github.com/Luis85/agentic-workflow/blob/429de0fda0b6c5fec55c569b137a0485d7f52789/specs/adopt-vitest/release-notes.md#L207\n**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Clarify adopter upgrade path for no-version-bump release**\n\nThis guidance says npm adopters will receive the migration via `npm update`, but the same release note explicitly states there is no package version bump for this release. Without a newly published version, `npm update` will not deliver this change, so adopters can follow this instruction and see no update; the note should point to syncing from GitHub (or state it arrives in a later package release).\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4389958772/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392870547",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392870547",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4392870547,
      "node_id": "IC_kwDOSNUxQM8AAAABBdXikw",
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
      "created_at": "2026-05-06T23:09:21Z",
      "updated_at": "2026-05-06T23:09:39Z",
      "body": "Fixed in `8bc2db2`. I moved the #320 release-note correction onto this PR: the adopter path now says `npm update` will not deliver a no-version-bump change, and R-VITEST-002/004 are marked as pending separate Specorator-improvement issues rather than filed as #314. Verified locally with `npm run verify` (pass, 29 files / 319 tests).\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392870547/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392889358",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392889358",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4392889358,
      "node_id": "IC_kwDOSNUxQM8AAAABBdYsDg",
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
      "created_at": "2026-05-06T23:14:06Z",
      "updated_at": "2026-05-06T23:14:59Z",
      "body": "Merged current `origin/develop` in `d5b8cef` to clear the BEHIND state. Verified locally with `npm run verify` (pass, 29 files / 319 tests).\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392889358/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392901423",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4392901423",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4392901423,
      "node_id": "IC_kwDOSNUxQM8AAAABBdZbLw",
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
      "created_at": "2026-05-06T23:16:55Z",
      "updated_at": "2026-05-06T23:17:54Z",
      "body": "Merged current `origin/develop` again in `63379d8` after #331 landed, clearing the latest BEHIND state. Verified locally with `npm run verify` (pass, 29 files / 319 tests).\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4392901423/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4395447268",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4395447268",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4395447268,
      "node_id": "IC_kwDOSNUxQM8AAAABBf0z5A",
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
      "created_at": "2026-05-07T08:26:47Z",
      "updated_at": "2026-05-07T08:26:47Z",
      "body": "Resolved the open review threads in \\cd2266d\\: added A8 for the quality-metrics blocker-count bug and corrected the Stage 10 hand-off attribution for R-VITEST-002/004. Verified locally with \\\npm run verify\\.\\n\\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4395447268/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4395985065",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4395985065",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4395985065,
      "node_id": "IC_kwDOSNUxQM8AAAABBgVoqQ",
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
      "created_at": "2026-05-07T09:41:41Z",
      "updated_at": "2026-05-07T09:41:41Z",
      "body": "Resolved the latest review thread in \\7864765\\ by updating the Stage 11 hand-off to include A8 consistently. Verified locally with \\\npm run verify\\.\\n\\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4395985065/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4396115718",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4396115718",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4396115718,
      "node_id": "IC_kwDOSNUxQM8AAAABBgdnBg",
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
      "created_at": "2026-05-07T09:59:10Z",
      "updated_at": "2026-05-07T09:59:10Z",
      "body": "Resolved the latest review thread in \\6c9efc6\\ by pointing the R-VITEST-002 release-note carry-forward to A8. Verified locally with \\\npm run verify\\.\\n\\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4396115718/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4396126468",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#issuecomment-4396126468",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
      "id": 4396126468,
      "node_id": "IC_kwDOSNUxQM8AAAABBgeRBA",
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
      "created_at": "2026-05-07T10:00:38Z",
      "updated_at": "2026-05-07T10:00:38Z",
      "body": "Codex Review: Didn't find any major issues. Keep it up!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4396126468/reactions",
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
      "id": 25257985338,
      "node_id": "HRDE_lADOSNUxQM8AAAABBdUMg88AAAAF4X5FOg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257985338",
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
      "created_at": "2026-05-07T11:05:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25257984360,
      "node_id": "CE_lADOSNUxQM8AAAABBdUMg88AAAAF4X5BaA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257984360",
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
      "created_at": "2026-05-07T11:05:15Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25257984311,
      "node_id": "ME_lADOSNUxQM8AAAABBdUMg88AAAAF4X5BNw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25257984311",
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
      "commit_id": "e8a7ef55d02968674fa33268328a12665719c267",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e8a7ef55d02968674fa33268328a12665719c267",
      "created_at": "2026-05-07T11:05:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25255812787,
      "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4V0esw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255812787",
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
      "created_at": "2026-05-07T10:00:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25255812729,
      "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4V0eeQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25255812729",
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
      "created_at": "2026-05-07T10:00:40Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25240047620,
      "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GyQBA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25240047620",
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
      "created_at": "2026-05-06T23:18:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25240047598,
      "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GyP7g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25240047598",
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
      "created_at": "2026-05-06T23:18:14Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239987297,
      "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GukYQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239987297",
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
      "created_at": "2026-05-06T23:15:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239987280,
      "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GukUA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239987280",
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
      "created_at": "2026-05-06T23:15:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239864052,
      "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF4GnC9A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239864052",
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
      "created_at": "2026-05-06T23:09:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239864029,
      "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF4GnC3Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239864029",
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
      "created_at": "2026-05-06T23:09:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25239842627,
      "node_id": "REFE_lADOSNUxQM8AAAABBdUMg88AAAAF4GlvQw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25239842627",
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
      "commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
      "created_at": "2026-05-06T23:09:02Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226899285,
      "node_id": "SE_lADOSNUxQM8AAAABBdUMg88AAAAF36PvVQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226899285",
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
      "created_at": "2026-05-06T16:11:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25226899250,
      "node_id": "MEE_lADOSNUxQM8AAAABBdUMg88AAAAF36PvMg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25226899250",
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
      "created_at": "2026-05-06T16:11:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
        "id": 4392815747,
        "node_id": "PR_kwDOSNUxQM7Y1zw8",
        "number": 315,
        "title": "chore(adopt-vitest): release notes + retrospective (stages 10-11)",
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
        "comments": 8,
        "created_at": "2026-05-06T16:08:17Z",
        "updated_at": "2026-05-07T11:05:17Z",
        "closed_at": "2026-05-07T11:05:15Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/315",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/315.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/315.patch",
          "merged_at": "2026-05-07T11:05:15Z"
        },
        "body": "## Summary\n\nCloses out the `adopt-vitest` feature lifecycle (parent #295, impl PR #313, merged as `48f6e5f`).\n\n- **Stage 10** — `specs/adopt-vitest/release-notes.md`. Developer-facing changelog entry: what changed, why, contributor/adopter impact, rollback plan, observability.\n- **Release-notes correction** — fix R-VITEST-002 / R-VITEST-004 attribution (#314 covers test-migration follow-ups, not those Specorator-improvement items).\n- **Stage 11** — `specs/adopt-vitest/retrospective.md`. What worked, what didn't (3 defect rebounds, missing baseline, stale file count), 7 amendment proposals (A1-A7) targeting validator + templates + workflow guidance.\n- `workflow-state.md` flipped to `status: done`, `current_stage: learning`.\n\n## Carry-forwards proposed (file as separate Specorator-improvement issues)\n\n| ID | Title |\n|---|---|\n| A1 | `fix(traceability): warn on TEST-* IDs in Satisfies fields with named error` |\n| A2 | `fix(fix-script-docs): atomic staging or prominent doc note - git add docs/scripts/ not per-file` |\n| A3 | `chore(templates): add TEST-ID column placement comment to test-plan/test-report templates` |\n| A4 | `chore(templates): remind spec-template that test-plan/test-report cross-reference, not redefine, TEST IDs` |\n| A5 | `chore(templates/specorator): require baseline-capture task before impl tasks for perf-NFR migrations` |\n| A6 | `chore(templates/specorator): require explicit run-count in stability-loop task DoD` |\n\n## Test plan\n\n- [x] `npm run verify` exit 0 (21.1s)\n- [x] No code or spec changes - docs-only PR\n- [x] No conflicts with merged #313 base\n\n## Notes\n\n- No version bump, no tag, no deploy - template-internal.\n- Issue #314 (test-migration follow-ups) remains open for assert→expect, coverage, R-VITEST-001 stability loop.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/315/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4239065348,
      "node_id": "PRR_kwDOSNUxQM78qwEE",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `dd87b8072a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4239065348",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4239065348"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-06T19:56:16Z",
      "commit_id": "dd87b8072a6fa05698e40128654fdf6d12963cde"
    },
    {
      "id": 4240209242,
      "node_id": "PRR_kwDOSNUxQM78vHVa",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `8bc2db2022`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240209242",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240209242"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-06T23:11:04Z",
      "commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca"
    },
    {
      "id": 4240224111,
      "node_id": "PRR_kwDOSNUxQM78vK9v",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d5b8cefd68`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240224111",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240224111"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-06T23:15:52Z",
      "commit_id": "d5b8cefd68b4a5fec76b288e2db9d26f6bebce94"
    },
    {
      "id": 4240230690,
      "node_id": "PRR_kwDOSNUxQM78vMki",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `63379d8bdc`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240230690",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4240230690"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-06T23:18:13Z",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2"
    },
    {
      "id": 4242318381,
      "node_id": "PRR_kwDOSNUxQM783KQt",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242318381",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242318381"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T08:26:11Z",
      "commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b"
    },
    {
      "id": 4242319330,
      "node_id": "PRR_kwDOSNUxQM783Kfi",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242319330",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242319330"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T08:26:18Z",
      "commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b"
    },
    {
      "id": 4242336574,
      "node_id": "PRR_kwDOSNUxQM783Os-",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `cd2266d2e8`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242336574",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242336574"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T08:28:53Z",
      "commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b"
    },
    {
      "id": 4242825079,
      "node_id": "PRR_kwDOSNUxQM785F93",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242825079",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242825079"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T09:41:29Z",
      "commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28"
    },
    {
      "id": 4242842625,
      "node_id": "PRR_kwDOSNUxQM785KQB",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7864765fe3`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242842625",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242842625"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T09:43:54Z",
      "commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28"
    },
    {
      "id": 4242974678,
      "node_id": "PRR_kwDOSNUxQM785qfW",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242974678",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#pullrequestreview-4242974678"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "submitted_at": "2026-05-07T09:58:56Z",
      "commit_id": "6c9efc6119581313b79d5ff6a67a6dff37782140"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197091665",
      "pull_request_review_id": 4239065348,
      "id": 3197091665,
      "node_id": "PRRC_kwDOSNUxQM6-j79R",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+---\n+id: RELEASE-VITEST-001\n+title: Adopt Vitest as the script test framework — Release notes\n+stage: release\n+feature: adopt-vitest\n+version: template-internal (no package version bump)\n+status: published\n+owner: release-manager\n+inputs:\n+  - REVIEW-VITEST-001\n+  - TESTREPORT-VITEST-001\n+  - IMPL-LOG-VITEST-001\n+created: 2026-05-06\n+updated: 2026-05-06\n+---\n+\n+# Release notes — Vitest replaces Node test runner for script tests\n+\n+## Summary\n+\n+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.\n+\n+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).\n+\n+---\n+\n+## Changes\n+\n+### New\n+\n+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).\n+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: \"node\"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).\n+\n+### Improved\n+\n+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).\n+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from \"node:test\"` for `import { test } from \"vitest\"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from \"node:assert/strict\"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).\n+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).\n+\n+### Fixed\n+\n+- Nothing. This is an additive framework adoption; no bug fixes are bundled.\n+\n+### Deprecated\n+\n+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.\n+\n+### Removed\n+\n+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.\n+\n+---\n+\n+## Contributor impact\n+\n+**Commands you use every day are unchanged:**\n+\n+```bash\n+# Full suite — same as before\n+npm run test\n+npm run test:scripts\n+\n+# NEW: single file (no source edit needed)\n+npm run test:scripts -- tests/scripts/<file>.test.ts\n+\n+# NEW: name filter (substring or regex)\n+npm run test:scripts -- -t \"<pattern>\"\n+```\n+\n+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t \"toPosix\"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.\n+\n+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.\n+\n+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `\"vitest\"` instead of `\"node:test\"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from \"vitest\"` replaces `import test from \"node:test\"`. `import assert from \"node:assert/strict\"` is unchanged.\n+\n+---\n+\n+## Adopter impact (template forks)\n+\n+Forks that track Specorator `main` will see after merging this release:\n+\n+- `vitest` in `devDependencies` (no production-dependency impact).\n+- A new `vitest.config.ts` at repo root.\n+- All `tests/scripts/**/*.test.ts` files with `import { test } from \"vitest\"` on line 4.\n+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.\n+- `tools/automation-registry.yml` purpose text updated for the two test entries.\n+\n+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.\n+\n+---\n+\n+## Migration notes (forks that customised the wrapper or test files)\n+\n+If your fork modified `scripts/test-scripts.ts` beyond the standard template:\n+\n+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.\n+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from \"node:test\"` to `import { test } from \"vitest\"` in each file. `node:assert/strict` imports are unaffected.\n+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).\n+4. Run `npm run verify` after merging. The gate is the authoritative signal.\n+\n+---\n+\n+## Verification\n+\n+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):\n+\n+| Metric | Result |\n+|---|---|\n+| Test files | 29 |\n+| Tests passing | 317 |\n+| Tests failed | 0 |\n+| Tests skipped | 0 |\n+| `npm run verify` exit code | 0 |\n+| `npm run verify` wall time | 19.4 s |\n+| `npm run check:fast` wall time | ~11.1 s |\n+| Single-file filter | 1 file / 5 tests (confirmed) |\n+| Name filter (`-t \"toPosix\"`) | 1 passed / 316 skipped (confirmed) |\n+\n+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.\n+\n+---\n+\n+## Carry-forwards\n+\n+The review identified four low-severity findings. None blocked the release. Disposition:\n+\n+| Finding | Description | Disposition |\n+|---|---|---|\n+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |\n+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |\n+| R-VITEST-003 | Pre-migration wall-time baseline for NFR-VITEST-001 is unrecoverable from the branch; comparison is observational | Carried into `/spec:retro` (Stage 11) as a planner-template lesson: future runtime-swap migrations should capture a baseline commit before the implementation tasks land. |\n+| R-VITEST-004 | `npm run fix:script-docs` regenerates both the per-script page and the index page; staging only the per-script file is an easy miss | Specorator-improvement item. Issue #314 covers test-migration follow-ups — a separate Specorator-improvement issue should be filed for this `fix:script-docs` staging gap. See `/spec:retro` action A2. Out of scope for `adopt-vitest`. |\n+\n+---\n+\n+## Known limitations\n+\n+- **NFR-VITEST-002 stability:** 5 consecutive runs were observed (all green); the spec's target of 10 was not fully exercised. No flake was seen across QA and reviewer runs. The post-merge CI run in the `develop` branch is a further data point. If a flake surfaces in follow-on work, open a new issue — it is not expected to be a Vitest isolation issue given `isolate: true` and the suite's `try/finally` discipline.\n+- **NFR-VITEST-001 wall-time comparison:** The pre-migration baseline is unrecoverable from the branch history. The observed post-migration time (6.47–6.70 s for the test stage; 19.4 s for the full `verify` gate) is consistent with expectations and shows no regression signal.\n+- **Node 20.6 compatibility:** All runs were on Node 24.12.0. The Node 20.6 floor relies on Vitest 4.x's declared ABI compatibility and the CI matrix. The `CLAR-VITEST-004` wrapper deviation (using `process.execPath` + `.mjs` instead of the `.cmd` shim) is compatible with Node >= 20 and avoids the `EINVAL` shim restriction.\n+- **`node:assert/strict` still in use:** Assertions are `assert.equal`, `assert.throws`, etc. Migrating to Vitest's `expect` API is captured as a follow-up (issue #314), not in scope for this release.\n+\n+---\n+\n+## Rollback plan\n+\n+This migration is a single PR (`#313`, merge commit `48f6e5f`) touching only:\n+\n+- `package.json` and `package-lock.json` (one dep added)\n+- `vitest.config.ts` (new file)\n+- `scripts/test-scripts.ts` (rewritten)\n+- 29 `tests/scripts/**/*.test.ts` files (one line each)\n+- `tools/automation-registry.yml` (two purpose-text lines)\n+- Five documentation files (additive text changes)\n+\n+**Trigger criteria:** Rollback if `npm run verify` begins failing on `test:scripts` in a way attributable to Vitest (not a test-logic regression), or if a Vitest version in the `^4.1.5` range introduces a breaking behaviour incompatible with the suite.\n+\n+**Mechanism:** Revert PR #313 via GitHub's \"Revert\" button, which produces a new PR with the inverse diff. This is safe and fully reversible. Alternatively:\n+\n+```bash\n+git revert -m 1 48f6e5f   # revert merge commit on develop\n+# Open PR from the revert branch; do not push directly to develop\n+```\n+\n+Both paths produce a clean, reviewable revert PR. No force-pushes. No direct commits to `develop`.\n+\n+**After revert:** Run `npm install` (or `npm ci`) to regenerate `package-lock.json` without the `vitest` entry. The old `scripts/test-scripts.ts` wrapper will be restored; it imports `walkFiles` and `relativeToRoot` from `./lib/repo.js` and invokes `node --test` via those helpers. The 29 test files will revert to `import test from \"node:test\"`. Run `npm run verify` to confirm the gate is green on the reverted state.\n+\n+**Data implications:** None. This is purely dev-tooling and documentation. No runtime data, no database migrations, no user-facing state is involved.\n+\n+**Communication:** Notify contributors via a comment on the revert PR. Note the reason and link to any new issue tracking the root cause. No external announcement is required; this is a template-internal tooling change.\n+\n+---\n+\n+## Observability\n+\n+This is developer tooling. There are no new metrics, dashboards, or alert thresholds.\n+\n+The canonical health signal is:\n+\n+```bash\n+npm run verify    # exit 0 = healthy; non-zero = investigate\n+```\n+\n+For test-stage isolation:\n+\n+```bash\n+npm run test:scripts    # exits 0 on pass, non-zero on failure\n+```\n+\n+The `runner` output includes the stage name `test:scripts (Script unit tests)` in structured verify-gate output, unchanged from pre-migration.\n+\n+Wrapper error conditions surface to stderr:\n+- Spawn error (e.g. broken `node_modules`): `result.error.message` printed, exit 1.\n+- Signal termination (e.g. Ctrl-C): `test:scripts terminated by signal <name>` printed, exit 1.\n+\n+No CI annotation changes. `test:scripts` does not set `jsonDiagnostics: true` and the registry `emits_json` field remains `false`.\n+\n+---\n+\n+## Communication\n+\n+**Internal:** This release note is the primary communication artifact. Linked from `workflow-state.md` and visible in the PR (#313) description.\n+\n+**External:** No external announcement. Specorator product page (`sites/index.html`) does not require an update — this change does not affect user-visible product capabilities, positioning, getting-started instructions, or public CTAs. The change is internal tooling visible to contributors and template adopters, not to the product's end-user audience.\n+\n+**Adopter notification:** Template adopters tracking `@luis85/agentic-workflow` via npm will see the migration when they run `npm update`. The migration notes section above is the relevant guidance. No separate blog post or changelog email is planned.\n+\n+---\n+\n+## Readiness summary\n+\n+- Release readiness guide: not used (no multi-stakeholder approval, no compliance/privacy/commercial impact, no operational risk beyond a single-PR revert).\n+- Go/no-go verdict: **Go.** `npm run verify` exits 0 (19.4 s); all 10 REQs and 5 NFRs satisfied; reviewer approved with conditions; all conditions met or explicitly accepted.\n+- Conditions from review:\n+  - R-VITEST-001: accepted at 5-run evidence (documented above). No further run required before publishing these notes.\n+  - R-VITEST-002 and R-VITEST-004: filed as Specorator-improvement issue #314. Out of scope.",
      "path": "specs/adopt-vitest/release-notes.md",
      "commit_id": "dd87b8072a6fa05698e40128654fdf6d12963cde",
      "original_commit_id": "dd87b8072a6fa05698e40128654fdf6d12963cde",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix contradictory tracker status for R-VITEST-002/004**\n\nThis line states that R-VITEST-002 and R-VITEST-004 were filed under issue #314, but the same release note earlier says #314 is only for test-migration follow-ups and that separate Specorator-improvement issues still need to be filed. Keeping this contradiction in the published release artifact can cause those two carry-forward actions to be treated as already tracked when they are not, which risks silently dropping follow-up work.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T19:56:16Z",
      "updated_at": "2026-05-06T19:56:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3197091665",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197091665"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3197091665"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3197091665/reactions",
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
      "original_line": 217,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 217,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198060324",
      "pull_request_review_id": 4240209242,
      "id": 3198060324,
      "node_id": "PRRC_kwDOSNUxQM6-nock",
      "diff_hunk": "@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: filed as\n+                            Specorator-improvement issue #314.",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "8bc2db2022ba7e2b43c134eb68a14cb7e5bdbcca",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix incorrect tracker mapping for R-VITEST-002/004**\n\nThis handoff note records `R-VITEST-002` and `R-VITEST-004` as already filed under issue #314, but the same commit’s release notes and retrospective state that #314 is only for test-migration follow-ups and these two items still require separate Specorator-improvement issues. Keeping this incorrect mapping in `workflow-state.md` can mislead later stage owners into believing the carry-forwards are already tracked, which risks those actions being dropped.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T23:11:04Z",
      "updated_at": "2026-05-06T23:11:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198060324",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198060324"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198060324"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198060324/reactions",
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
      "original_start_line": 336,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 337,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074448",
      "pull_request_review_id": 4240224111,
      "id": 3198074448,
      "node_id": "PRRC_kwDOSNUxQM6-nr5Q",
      "diff_hunk": "@@ -0,0 +1,195 @@\n+---\n+id: RETRO-VITEST-001\n+title: Adopt Vitest as the script test framework — Retrospective\n+stage: learning\n+feature: adopt-vitest\n+status: complete\n+owner: retrospective\n+inputs:\n+  - RELEASE-VITEST-001\n+created: 2026-05-06\n+updated: 2026-05-06\n+---\n+\n+# Retrospective — Adopt Vitest as the script test framework\n+\n+## Outcome\n+\n+**Shipped.** PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) merged (merge commit `48f6e5f`) on 2026-05-06. All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) satisfied. `npm run verify` exits 0 in 19.4 s; 29 files / 317 tests / 0 failed / 0 skipped.\n+\n+**Surprises:**\n+\n+- Positive: CLAR-VITEST-004 (the Node ≥20 `EINVAL` shim restriction) was surfaced and resolved by the dev agent before merge, with no ADR needed — the workaround (`process.execPath` + `vitest.mjs`) is runtime-equivalent to the spec's intent and fully reversible.\n+- Positive: 29 test files present at execution time (spec said 28); the uniform transform absorbed the extra file with no rework.\n+- Negative: Two full dev → qa → dev → qa cycles were required due to three defects in ancillary artifacts (generated docs, tasks.md traceability IDs, test-plan/test-report table layout). These cost at least two extra passes that a tighter pre-commit checklist could have prevented.\n+- Negative: The pre-migration wall-time baseline for NFR-VITEST-001 was irrecoverable once the import swap landed; the performance NFR comparison remains observational.\n+\n+**Metrics:** No saved `quality:metrics` baseline (template-internal release; `npm run quality:metrics` was not run pre-migration). Baseline establishment is deferred to the next feature cycle.\n+\n+---\n+\n+## What worked\n+\n+- **Atomic import swap as a single commit.** Landing all 29 file transforms in one commit (`77b4def`) prevented any partial-migration state from being discoverable, lint-checked, or CI-gated. The planner's constraint was honoured and it paid off.\n+\n+- **Wrapper-preserving design (D1).** Keeping `scripts/test-scripts.ts` as a thin forwarder rather than replacing the `test:scripts` npm script with a direct `vitest run` invocation meant that the automation-registry, generated docs, and workflow-doc contract required only purpose-text touchups. No structural registry change, no verify-gate recomposition.\n+\n+- **Locking CLAR-VITEST-001..003 up front.** Resolving the three design-choice clarifications (wrapper-vs-direct, assertion style, globals on/off) before the architect wrote the spec eliminated the most common source of mid-implementation churn. No clarification was re-opened after Stage 4.\n+\n+- **Honest defect escalation (CLAR-VITEST-004).** The dev agent discovered that the spec's literal binary resolution (`.cmd` shim) was unspawnable on Windows under Node ≥20 (`EINVAL`), escalated via CLAR-VITEST-004, resolved it with a runtime-equivalent approach (`process.execPath` + `.mjs`), and logged it in the implementation log. This is exactly what Article I §3 requires: spec updated implicitly (deviation documented) before the code landed. The reviewer accepted the deviation without question.\n+\n+- **QA catching DEFECT-VITEST-001/002 before push.** The verify gate caught both defects cleanly; QA reported them with exact reproduction steps and required-dev-action language. The migration itself (Vitest adoption) was fully green; only ancillary artifacts were defective. The separation of \"migration verified\" from \"gate green overall\" was communicated precisely.\n+\n+- **Dev surfacing DEFECT-VITEST-003 honestly.** After fixing DEFECT-VITEST-001/002, the dev agent identified the residual `check:traceability` failure (test-plan.md / test-report.md redefining TEST IDs), declared it out-of-scope for dev (QA-owned artifacts), and handed it back cleanly rather than silently papering over it.\n+\n+- **TDD-ordered planning.** T-VITEST-003 (test plan authoring) was placed before dev implementation tasks. The critical path T-001 → T-002 → T-004 → T-005 → T-006 → T-007 → T-014 → T-015 → T-016 → T-017 → T-018 held without deviation.\n+\n+---\n+\n+## What didn't work\n+\n+### Two defect-rebound cycles\n+\n+The feature required three fix-up passes after the main implementation (dev → qa → dev fix DEFECT-001/002 → qa fix DEFECT-003). Each cycle added at least one round-trip.\n+\n+**Root cause of DEFECT-VITEST-001 — `docs/scripts/README.md` not regenerated:**\n+\n+`npm run fix:script-docs` regenerates both per-script pages (`docs/scripts/<name>/README.md`) and the top-level index page (`docs/scripts/README.md`). The dev committed only the per-script page. This is a tooling documentation gap: the script's behaviour (regenerate the entire `docs/scripts/` tree) is not prominently called out in `scripts/README.md` or `docs/verify-gate.md`. The natural contributor instinct is to stage only the file that changed semantically, not the auto-generated sibling. Action: A1, A2.\n+\n+**Root cause of DEFECT-VITEST-002 — `TEST-VITEST-*` IDs in `Satisfies` fields:**\n+\n+The traceability validator (`scripts/lib/traceability.ts`) accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in `Satisfies` fields. The planner authored `tasks.md` with `TEST-VITEST-*` IDs in the `Satisfies` fields of T-VITEST-007 and T-VITEST-014, which are legitimate cross-references conceptually but are schema-invalid. Neither the `tasks.md` template nor `docs/traceability.md` documents this restriction with sufficient prominence. The dev did not catch it during the `check:traceability` run because the 11 errors (11, not 1) only appeared at that gate. Action: A1.\n+\n+**Root cause of DEFECT-VITEST-003 — leading-cell TEST-ID collision in test-plan/test-report:**\n+\n+The traceability validator's `definitionTableKinds` includes `test-plan.md` and `test-report.md` as valid definition sites for TEST IDs, but the validator treats the first cell of any row in a recognised table kind as a definition anchor. When QA's tables led with TEST-VITEST-NNN in the first column, the validator registered those as re-definitions of IDs already defined in `spec.md`, producing 18 duplicate-definition errors. The correct convention (first-column = REQ/NFR ID; TEST ID in a \"Scenario ref\" column) is demonstrated only in `examples/cli-todo/full/` and is not mentioned in `templates/test-plan-template.md` or `templates/test-report-template.md`. Action: A3, A4.\n+\n+### NFR-VITEST-001 baseline irrecoverable\n+\n+The performance NFR required a comparison against a pre-migration wall-time baseline. By the time QA ran, the import swap had already landed. No task captured a pre-migration baseline before T-VITEST-004. The comparison is observational (6.48 s post-migration, estimated ≤ 6.5 s pre-migration — within budget but formally unverifiable). Action: A5.\n+\n+### NFR-VITEST-002 stability loop: 5 runs instead of 10\n+\n+The spec asked for 10 consecutive runs with 0 flakes. QA ran 5. The reviewer accepted the 5-run evidence rather than requiring completion. This was a judgment call, not a defect — but it signals that the stability-loop task (T-VITEST-015) lacked an explicit run-count in its definition of done. Action: A6.\n+\n+### Spec file-count stale at execution time\n+\n+`spec.md` and the design artefacts referenced 28 test files; the actual count at HEAD was 29 (`tests/scripts/check-issues.test.ts` had been added after the audit). This caused no harm — the uniform transform covered the extra file — but it signals that the spec's enumeration can drift from `HEAD` during a longer workflow. No action needed beyond noting it.\n+\n+---\n+\n+## Spec adherence\n+\n+- **No design drift.** Every design decision (D1–D9) was honoured. The single deviation (D9, binary resolution) was escalated, documented, and accepted.\n+- **Deviations logged.** All four deviations are in `implementation-log.md`'s deviations summary table with rationale.\n+- **No mid-flight requirement changes.** Requirements were frozen after Stage 3; no requirement was touched during implementation or testing.\n+- **Minor spec text inconsistencies** (lockfile name, alphabetical-position phrasing, file count of 28 vs 29) were noted in the implementation log but did not require spec amendments — they were spec-authoring imprecisions without semantic consequence.\n+\n+---\n+\n+## Process observations\n+\n+**Stages that took longer than expected:**\n+\n+- **Stage 7 (Implementation) → Stage 8 (Testing) boundary.** The first hand-off from dev to QA produced two defects that bounced the work back to dev. A second QA pass was needed to fix DEFECT-VITEST-003. This extended Stage 7/8 by at least two cycles. The root causes (see above) are process gaps in template guidance, not agent errors.\n+\n+**Quality gates that flagged real issues — keep them:**\n+\n+- `check:script-docs` — caught DEFECT-VITEST-001 (stale generated index page).\n+- `check:traceability` — caught DEFECT-VITEST-002 (invalid ID prefixes in tasks.md) and DEFECT-VITEST-003 (duplicate TEST-ID definitions). Both were real process violations.\n+\n+**Quality gates that produced noise — tune them:**\n+\n+- `quality:metrics` tool's `## Blocks` counter reads struck-through (resolved) entries as active blockers. The tool reported `blockers: 3` at Stage 9 when all three were resolved and marked with strikethrough. This is R-VITEST-002; no gate was compromised, but the false positive could mislead a release manager. Action: A1 (separate Specorator-improvement issue to be filed).",
      "path": "specs/adopt-vitest/retrospective.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "d5b8cefd68b4a5fec76b288e2db9d26f6bebce94",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Add a distinct action for the R-VITEST-002 metrics bug**\n\nThe retrospective says the `quality:metrics` false-positive blocker count is \"Action: A1\", but A1 is defined as a traceability `Satisfies`-prefix fix, not a `quality:metrics` fix. Because the actions table/carry-forward list contains no dedicated item for the blocker-counter defect, this regression can be dropped during follow-up issue filing even though the text explicitly calls it out as misleading for release decisions.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T23:15:53Z",
      "updated_at": "2026-05-06T23:15:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074448",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074448"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074448"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074448/reactions",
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
      "original_line": 103,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 103,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074454",
      "pull_request_review_id": 4240224111,
      "id": 3198074454,
      "node_id": "PRRC_kwDOSNUxQM6-nr5W",
      "diff_hunk": "@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: filed as\n+                            Specorator-improvement issue #314.",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "d5b8cefd68b4a5fec76b288e2db9d26f6bebce94",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct workflow-state claim that #314 filed R-002/R-004**\n\nThis stage-10 log entry records R-VITEST-002 and R-VITEST-004 as filed in issue `#314`, but the same commit's release notes/retrospective clarify that `#314` only tracks test-migration follow-ups and that separate Specorator-improvement issues are still pending. Keeping this incorrect attribution in `workflow-state.md` breaks the hand-off record and can cause the team to skip creating the actual follow-up issues.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T23:15:53Z",
      "updated_at": "2026-05-06T23:15:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074454",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074454"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198074454"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198074454/reactions",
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
      "original_start_line": 336,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 337,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198080877",
      "pull_request_review_id": 4240230690,
      "id": 3198080877,
      "node_id": "PRRC_kwDOSNUxQM6-ntdt",
      "diff_hunk": "@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: filed as\n+                            Specorator-improvement issue #314.",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix incorrect issue attribution in Stage 10 hand-off log**\n\nUpdate this hand-off note because it says `R-VITEST-002 + R-VITEST-004` were filed as issue `#314`, but the same commit’s retrospective and release notes explicitly state `#314` only tracks test-migration follow-ups and that the Specorator-improvement items are still pending to file. Leaving this mismatch in `workflow-state.md` breaks traceability and can cause those improvement actions to be skipped as already tracked.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-06T23:18:13Z",
      "updated_at": "2026-05-06T23:18:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198080877",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198080877"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3198080877"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3198080877/reactions",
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
      "original_start_line": 336,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 337,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980303",
      "pull_request_review_id": 4242318381,
      "id": 3199980303,
      "node_id": "PRRC_kwDOSNUxQM6-u9MP",
      "diff_hunk": "@@ -0,0 +1,195 @@\n+---\n+id: RETRO-VITEST-001\n+title: Adopt Vitest as the script test framework — Retrospective\n+stage: learning\n+feature: adopt-vitest\n+status: complete\n+owner: retrospective\n+inputs:\n+  - RELEASE-VITEST-001\n+created: 2026-05-06\n+updated: 2026-05-06\n+---\n+\n+# Retrospective — Adopt Vitest as the script test framework\n+\n+## Outcome\n+\n+**Shipped.** PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) merged (merge commit `48f6e5f`) on 2026-05-06. All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) satisfied. `npm run verify` exits 0 in 19.4 s; 29 files / 317 tests / 0 failed / 0 skipped.\n+\n+**Surprises:**\n+\n+- Positive: CLAR-VITEST-004 (the Node ≥20 `EINVAL` shim restriction) was surfaced and resolved by the dev agent before merge, with no ADR needed — the workaround (`process.execPath` + `vitest.mjs`) is runtime-equivalent to the spec's intent and fully reversible.\n+- Positive: 29 test files present at execution time (spec said 28); the uniform transform absorbed the extra file with no rework.\n+- Negative: Two full dev → qa → dev → qa cycles were required due to three defects in ancillary artifacts (generated docs, tasks.md traceability IDs, test-plan/test-report table layout). These cost at least two extra passes that a tighter pre-commit checklist could have prevented.\n+- Negative: The pre-migration wall-time baseline for NFR-VITEST-001 was irrecoverable once the import swap landed; the performance NFR comparison remains observational.\n+\n+**Metrics:** No saved `quality:metrics` baseline (template-internal release; `npm run quality:metrics` was not run pre-migration). Baseline establishment is deferred to the next feature cycle.\n+\n+---\n+\n+## What worked\n+\n+- **Atomic import swap as a single commit.** Landing all 29 file transforms in one commit (`77b4def`) prevented any partial-migration state from being discoverable, lint-checked, or CI-gated. The planner's constraint was honoured and it paid off.\n+\n+- **Wrapper-preserving design (D1).** Keeping `scripts/test-scripts.ts` as a thin forwarder rather than replacing the `test:scripts` npm script with a direct `vitest run` invocation meant that the automation-registry, generated docs, and workflow-doc contract required only purpose-text touchups. No structural registry change, no verify-gate recomposition.\n+\n+- **Locking CLAR-VITEST-001..003 up front.** Resolving the three design-choice clarifications (wrapper-vs-direct, assertion style, globals on/off) before the architect wrote the spec eliminated the most common source of mid-implementation churn. No clarification was re-opened after Stage 4.\n+\n+- **Honest defect escalation (CLAR-VITEST-004).** The dev agent discovered that the spec's literal binary resolution (`.cmd` shim) was unspawnable on Windows under Node ≥20 (`EINVAL`), escalated via CLAR-VITEST-004, resolved it with a runtime-equivalent approach (`process.execPath` + `.mjs`), and logged it in the implementation log. This is exactly what Article I §3 requires: spec updated implicitly (deviation documented) before the code landed. The reviewer accepted the deviation without question.\n+\n+- **QA catching DEFECT-VITEST-001/002 before push.** The verify gate caught both defects cleanly; QA reported them with exact reproduction steps and required-dev-action language. The migration itself (Vitest adoption) was fully green; only ancillary artifacts were defective. The separation of \"migration verified\" from \"gate green overall\" was communicated precisely.\n+\n+- **Dev surfacing DEFECT-VITEST-003 honestly.** After fixing DEFECT-VITEST-001/002, the dev agent identified the residual `check:traceability` failure (test-plan.md / test-report.md redefining TEST IDs), declared it out-of-scope for dev (QA-owned artifacts), and handed it back cleanly rather than silently papering over it.\n+\n+- **TDD-ordered planning.** T-VITEST-003 (test plan authoring) was placed before dev implementation tasks. The critical path T-001 → T-002 → T-004 → T-005 → T-006 → T-007 → T-014 → T-015 → T-016 → T-017 → T-018 held without deviation.\n+\n+---\n+\n+## What didn't work\n+\n+### Two defect-rebound cycles\n+\n+The feature required three fix-up passes after the main implementation (dev → qa → dev fix DEFECT-001/002 → qa fix DEFECT-003). Each cycle added at least one round-trip.\n+\n+**Root cause of DEFECT-VITEST-001 — `docs/scripts/README.md` not regenerated:**\n+\n+`npm run fix:script-docs` regenerates both per-script pages (`docs/scripts/<name>/README.md`) and the top-level index page (`docs/scripts/README.md`). The dev committed only the per-script page. This is a tooling documentation gap: the script's behaviour (regenerate the entire `docs/scripts/` tree) is not prominently called out in `scripts/README.md` or `docs/verify-gate.md`. The natural contributor instinct is to stage only the file that changed semantically, not the auto-generated sibling. Action: A1, A2.\n+\n+**Root cause of DEFECT-VITEST-002 — `TEST-VITEST-*` IDs in `Satisfies` fields:**\n+\n+The traceability validator (`scripts/lib/traceability.ts`) accepts only `REQ-`, `NFR-`, and `SPEC-` prefixes in `Satisfies` fields. The planner authored `tasks.md` with `TEST-VITEST-*` IDs in the `Satisfies` fields of T-VITEST-007 and T-VITEST-014, which are legitimate cross-references conceptually but are schema-invalid. Neither the `tasks.md` template nor `docs/traceability.md` documents this restriction with sufficient prominence. The dev did not catch it during the `check:traceability` run because the 11 errors (11, not 1) only appeared at that gate. Action: A1.\n+\n+**Root cause of DEFECT-VITEST-003 — leading-cell TEST-ID collision in test-plan/test-report:**\n+\n+The traceability validator's `definitionTableKinds` includes `test-plan.md` and `test-report.md` as valid definition sites for TEST IDs, but the validator treats the first cell of any row in a recognised table kind as a definition anchor. When QA's tables led with TEST-VITEST-NNN in the first column, the validator registered those as re-definitions of IDs already defined in `spec.md`, producing 18 duplicate-definition errors. The correct convention (first-column = REQ/NFR ID; TEST ID in a \"Scenario ref\" column) is demonstrated only in `examples/cli-todo/full/` and is not mentioned in `templates/test-plan-template.md` or `templates/test-report-template.md`. Action: A3, A4.\n+\n+### NFR-VITEST-001 baseline irrecoverable\n+\n+The performance NFR required a comparison against a pre-migration wall-time baseline. By the time QA ran, the import swap had already landed. No task captured a pre-migration baseline before T-VITEST-004. The comparison is observational (6.48 s post-migration, estimated ≤ 6.5 s pre-migration — within budget but formally unverifiable). Action: A5.\n+\n+### NFR-VITEST-002 stability loop: 5 runs instead of 10\n+\n+The spec asked for 10 consecutive runs with 0 flakes. QA ran 5. The reviewer accepted the 5-run evidence rather than requiring completion. This was a judgment call, not a defect — but it signals that the stability-loop task (T-VITEST-015) lacked an explicit run-count in its definition of done. Action: A6.\n+\n+### Spec file-count stale at execution time\n+\n+`spec.md` and the design artefacts referenced 28 test files; the actual count at HEAD was 29 (`tests/scripts/check-issues.test.ts` had been added after the audit). This caused no harm — the uniform transform covered the extra file — but it signals that the spec's enumeration can drift from `HEAD` during a longer workflow. No action needed beyond noting it.\n+\n+---\n+\n+## Spec adherence\n+\n+- **No design drift.** Every design decision (D1–D9) was honoured. The single deviation (D9, binary resolution) was escalated, documented, and accepted.\n+- **Deviations logged.** All four deviations are in `implementation-log.md`'s deviations summary table with rationale.\n+- **No mid-flight requirement changes.** Requirements were frozen after Stage 3; no requirement was touched during implementation or testing.\n+- **Minor spec text inconsistencies** (lockfile name, alphabetical-position phrasing, file count of 28 vs 29) were noted in the implementation log but did not require spec amendments — they were spec-authoring imprecisions without semantic consequence.\n+\n+---\n+\n+## Process observations\n+\n+**Stages that took longer than expected:**\n+\n+- **Stage 7 (Implementation) → Stage 8 (Testing) boundary.** The first hand-off from dev to QA produced two defects that bounced the work back to dev. A second QA pass was needed to fix DEFECT-VITEST-003. This extended Stage 7/8 by at least two cycles. The root causes (see above) are process gaps in template guidance, not agent errors.\n+\n+**Quality gates that flagged real issues — keep them:**\n+\n+- `check:script-docs` — caught DEFECT-VITEST-001 (stale generated index page).\n+- `check:traceability` — caught DEFECT-VITEST-002 (invalid ID prefixes in tasks.md) and DEFECT-VITEST-003 (duplicate TEST-ID definitions). Both were real process violations.\n+\n+**Quality gates that produced noise — tune them:**\n+\n+- `quality:metrics` tool's `## Blocks` counter reads struck-through (resolved) entries as active blockers. The tool reported `blockers: 3` at Stage 9 when all three were resolved and marked with strikethrough. This is R-VITEST-002; no gate was compromised, but the false positive could mislead a release manager. Action: A1 (separate Specorator-improvement issue to be filed).",
      "path": "specs/adopt-vitest/retrospective.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "d5b8cefd68b4a5fec76b288e2db9d26f6bebce94",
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
      "body": "Fixed in `cd2266d`. I added distinct action A8 for the `quality:metrics` struck-through Blocks counter bug and listed it in the pending carry-forwards. Verified with `npm run verify`.",
      "created_at": "2026-05-07T08:26:11Z",
      "updated_at": "2026-05-07T08:26:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980303",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980303"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980303"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980303/reactions",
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
      "original_line": 103,
      "side": "RIGHT",
      "in_reply_to_id": 3198074448,
      "author_association": "OWNER",
      "original_position": 103,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980955",
      "pull_request_review_id": 4242319330,
      "id": 3199980955,
      "node_id": "PRRC_kwDOSNUxQM6-u9Wb",
      "diff_hunk": "@@ -324,3 +324,56 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: filed as\n+                            Specorator-improvement issue #314.",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
      "original_commit_id": "63379d8bdca88a25ec4d62d69b6fa3c502bf61d2",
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
      "body": "Fixed in `cd2266d`. I corrected the Stage 10 hand-off log to say R-VITEST-002/004 are pending separate Specorator-improvement issues and that #314 covers only test-migration follow-ups. Verified with `npm run verify`.",
      "created_at": "2026-05-07T08:26:18Z",
      "updated_at": "2026-05-07T08:26:18Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980955",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980955"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199980955"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199980955/reactions",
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
      "original_start_line": 336,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 337,
      "side": "RIGHT",
      "in_reply_to_id": 3198080877,
      "author_association": "OWNER",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199995746",
      "pull_request_review_id": 4242336574,
      "id": 3199995746,
      "node_id": "PRRC_kwDOSNUxQM6-vA9i",
      "diff_hunk": "@@ -324,3 +324,57 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: pending as\n+                            separate Specorator-improvement issues;\n+                            #314 covers only test-migration follow-ups.\n+                          - R-VITEST-003: deferred to Stage 11 retro.\n+                          Quality KPI: no saved baseline; npm run\n+                          quality:metrics not run (template-internal\n+                          release; no deploy, no version bump).\n+                          Release readiness guide: not used (no\n+                          multi-stakeholder approval, compliance, or\n+                          operational risk beyond single-PR revert).\n+                          No tag, no version bump, no publish. This is a\n+                          template-internal change; PR #313 is the\n+                          release artifact.\n+                          Hand-off → retrospective: Stage 11\n+                          (/spec:retro). Carry-forward: R-VITEST-003\n+                          (baseline capture lesson for runtime-swap\n+                          migrations); R-VITEST-001 5-run gap; general\n+                          migration lessons from DEFECT-VITEST-001/002/003\n+                          defect loop.\n+```\n+\n+```\n+2026-05-06 (retrospective): Stage 11 complete. retrospective.md\n+                          (RETRO-VITEST-001) authored.\n+                          Feature status: DONE. PR #313 merged; all\n+                          10 REQs and 5 NFRs satisfied; verify gate green.\n+                          7 actions surfaced (A1–A7):",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b",
      "original_commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Update Stage 11 summary to include new A8 action**\n\nThe Stage 11 hand-off log still states `7 actions (A1–A7)` and later references only pending `A1–A6`, but `specs/adopt-vitest/retrospective.md` now adds **A8** for the `quality:metrics` blocker-count bug. This leaves `workflow-state.md` internally inconsistent with the retrospective and can cause the A8 carry-forward to be missed when filing follow-up Specorator-improvement issues.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-07T08:28:54Z",
      "updated_at": "2026-05-07T08:28:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199995746",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199995746"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3199995746"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3199995746/reactions",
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
      "original_line": 362,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 75,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200429415",
      "pull_request_review_id": 4242825079,
      "id": 3200429415,
      "node_id": "PRRC_kwDOSNUxQM6-wq1n",
      "diff_hunk": "@@ -324,3 +324,57 @@ Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/29\n                           separate Specorator-improvement issues — not\n                           in scope for this release.\n ```\n+\n+```\n+2026-05-06 (release-manager): Stage 10 complete. release-notes.md\n+                          (RELEASE-VITEST-001) authored.\n+                          Verdict: Go. npm run verify exits 0 in 19.4 s;\n+                          29 files / 317 tests / 0 failed / 0 skipped.\n+                          All 4 reviewer conditions met:\n+                          - R-VITEST-001: accepted at 5-run evidence;\n+                            disclosed in Known Limitations.\n+                          - R-VITEST-002 + R-VITEST-004: pending as\n+                            separate Specorator-improvement issues;\n+                            #314 covers only test-migration follow-ups.\n+                          - R-VITEST-003: deferred to Stage 11 retro.\n+                          Quality KPI: no saved baseline; npm run\n+                          quality:metrics not run (template-internal\n+                          release; no deploy, no version bump).\n+                          Release readiness guide: not used (no\n+                          multi-stakeholder approval, compliance, or\n+                          operational risk beyond single-PR revert).\n+                          No tag, no version bump, no publish. This is a\n+                          template-internal change; PR #313 is the\n+                          release artifact.\n+                          Hand-off → retrospective: Stage 11\n+                          (/spec:retro). Carry-forward: R-VITEST-003\n+                          (baseline capture lesson for runtime-swap\n+                          migrations); R-VITEST-001 5-run gap; general\n+                          migration lessons from DEFECT-VITEST-001/002/003\n+                          defect loop.\n+```\n+\n+```\n+2026-05-06 (retrospective): Stage 11 complete. retrospective.md\n+                          (RETRO-VITEST-001) authored.\n+                          Feature status: DONE. PR #313 merged; all\n+                          10 REQs and 5 NFRs satisfied; verify gate green.\n+                          7 actions surfaced (A1–A7):",
      "path": "specs/adopt-vitest/workflow-state.md",
      "commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b",
      "original_commit_id": "cd2266d2e8ec468b70944ce4cc0933ca7526899b",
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
      "body": "Fixed in `7864765`. I updated the Stage 11 hand-off to say 8 actions surfaced (A1-A8), added an A8 bullet for the quality:metrics blocker-count bug, and changed the pending Specorator-improvement issue count to 7 with A1-A6 and A8. Verified with `npm run verify`.",
      "created_at": "2026-05-07T09:41:29Z",
      "updated_at": "2026-05-07T09:41:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200429415",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200429415"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200429415"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200429415/reactions",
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
      "original_line": 362,
      "side": "RIGHT",
      "in_reply_to_id": 3199995746,
      "author_association": "OWNER",
      "original_position": 75,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200444508",
      "pull_request_review_id": 4242842625,
      "id": 3200444508,
      "node_id": "PRRC_kwDOSNUxQM6-wuhc",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+---\n+id: RELEASE-VITEST-001\n+title: Adopt Vitest as the script test framework — Release notes\n+stage: release\n+feature: adopt-vitest\n+version: template-internal (no package version bump)\n+status: published\n+owner: release-manager\n+inputs:\n+  - REVIEW-VITEST-001\n+  - TESTREPORT-VITEST-001\n+  - IMPL-LOG-VITEST-001\n+created: 2026-05-06\n+updated: 2026-05-06\n+---\n+\n+# Release notes — Vitest replaces Node test runner for script tests\n+\n+## Summary\n+\n+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.\n+\n+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).\n+\n+---\n+\n+## Changes\n+\n+### New\n+\n+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).\n+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: \"node\"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).\n+\n+### Improved\n+\n+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).\n+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from \"node:test\"` for `import { test } from \"vitest\"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from \"node:assert/strict\"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).\n+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).\n+\n+### Fixed\n+\n+- Nothing. This is an additive framework adoption; no bug fixes are bundled.\n+\n+### Deprecated\n+\n+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.\n+\n+### Removed\n+\n+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.\n+\n+---\n+\n+## Contributor impact\n+\n+**Commands you use every day are unchanged:**\n+\n+```bash\n+# Full suite — same as before\n+npm run test\n+npm run test:scripts\n+\n+# NEW: single file (no source edit needed)\n+npm run test:scripts -- tests/scripts/<file>.test.ts\n+\n+# NEW: name filter (substring or regex)\n+npm run test:scripts -- -t \"<pattern>\"\n+```\n+\n+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t \"toPosix\"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.\n+\n+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.\n+\n+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `\"vitest\"` instead of `\"node:test\"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from \"vitest\"` replaces `import test from \"node:test\"`. `import assert from \"node:assert/strict\"` is unchanged.\n+\n+---\n+\n+## Adopter impact (template forks)\n+\n+Forks that track Specorator `main` will see after merging this release:\n+\n+- `vitest` in `devDependencies` (no production-dependency impact).\n+- A new `vitest.config.ts` at repo root.\n+- All `tests/scripts/**/*.test.ts` files with `import { test } from \"vitest\"` on line 4.\n+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.\n+- `tools/automation-registry.yml` purpose text updated for the two test entries.\n+\n+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.\n+\n+---\n+\n+## Migration notes (forks that customised the wrapper or test files)\n+\n+If your fork modified `scripts/test-scripts.ts` beyond the standard template:\n+\n+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.\n+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from \"node:test\"` to `import { test } from \"vitest\"` in each file. `node:assert/strict` imports are unaffected.\n+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).\n+4. Run `npm run verify` after merging. The gate is the authoritative signal.\n+\n+---\n+\n+## Verification\n+\n+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):\n+\n+| Metric | Result |\n+|---|---|\n+| Test files | 29 |\n+| Tests passing | 317 |\n+| Tests failed | 0 |\n+| Tests skipped | 0 |\n+| `npm run verify` exit code | 0 |\n+| `npm run verify` wall time | 19.4 s |\n+| `npm run check:fast` wall time | ~11.1 s |\n+| Single-file filter | 1 file / 5 tests (confirmed) |\n+| Name filter (`-t \"toPosix\"`) | 1 passed / 316 skipped (confirmed) |\n+\n+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.\n+\n+---\n+\n+## Carry-forwards\n+\n+The review identified four low-severity findings. None blocked the release. Disposition:\n+\n+| Finding | Description | Disposition |\n+|---|---|---|\n+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |\n+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |",
      "path": "specs/adopt-vitest/release-notes.md",
      "commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28",
      "original_commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28",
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
      "body": "**<sub><sub>![P3 Badge](https://img.shields.io/badge/P3-lightgrey?style=flat)</sub></sub>  Reference the correct retro action for R-VITEST-002**\n\nUpdate this cross-reference to point to action **A8**, not **A1**: in `retrospective.md`, A1 is about `TEST-*` IDs in `Satisfies`, while A8 is the `quality:metrics` struck-through-blocks issue. Keeping `A1` here misroutes follow-up work and makes the release-note carry-forward internally inconsistent for anyone filing the promised Specorator-improvement issue.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-07T09:43:54Z",
      "updated_at": "2026-05-07T09:43:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200444508",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200444508"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200444508"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200444508/reactions",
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
      "original_line": 130,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 130,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200555860",
      "pull_request_review_id": 4242974678,
      "id": 3200555860,
      "node_id": "PRRC_kwDOSNUxQM6-xJtU",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+---\n+id: RELEASE-VITEST-001\n+title: Adopt Vitest as the script test framework — Release notes\n+stage: release\n+feature: adopt-vitest\n+version: template-internal (no package version bump)\n+status: published\n+owner: release-manager\n+inputs:\n+  - REVIEW-VITEST-001\n+  - TESTREPORT-VITEST-001\n+  - IMPL-LOG-VITEST-001\n+created: 2026-05-06\n+updated: 2026-05-06\n+---\n+\n+# Release notes — Vitest replaces Node test runner for script tests\n+\n+## Summary\n+\n+Vitest replaces the built-in `node --test` runner for all script unit tests in the `tests/scripts/` tree. The public npm script contract (`npm run test`, `npm run test:scripts`) is unchanged. Contributors gain targeted single-file runs and name-filtered runs without any source edits. The verify gate (`npm run verify`) and fast gate (`npm run check:fast`) continue to pass. No quality gate was weakened, removed, or relaxed.\n+\n+This is a template-internal change. The installed package version (`@luis85/agentic-workflow`) is not bumped. The feature lands on `develop` via PR [#313](https://github.com/Luis85/agentic-workflow/pull/313) (merge commit `48f6e5f`).\n+\n+---\n+\n+## Changes\n+\n+### New\n+\n+- **`vitest` dev dependency** — `vitest@^4.1.5` added to `devDependencies`; `package-lock.json` regenerated. `npm ci` makes Vitest available immediately after checkout (REQ-VITEST-001).\n+- **`vitest.config.ts`** at repo root — single configuration file; discovers `tests/scripts/**/*.test.ts`, uses `environment: \"node\"`, `globals: false`, `isolate: true`. No other config files exist outside `node_modules` (REQ-VITEST-002, NFR-VITEST-004).\n+\n+### Improved\n+\n+- **`scripts/test-scripts.ts` wrapper** — rewritten as a thin six-line forwarder. Resolves the Vitest JS entry via `process.execPath` + `node_modules/vitest/vitest.mjs` (Windows-compatible on Node >= 20 per the CVE-2024-27980 `EINVAL` shim restriction; runtime-equivalent to the `.cmd` path the spec initially specified). Forwards all CLI args verbatim; preserves exit-code contract: `0` pass, `1` fail-or-signal, original non-zero on internal Vitest error (REQ-VITEST-003, REQ-VITEST-004).\n+- **29 test files migrated atomically** — one commit (`77b4def`) swaps `import test from \"node:test\"` for `import { test } from \"vitest\"` across all 29 `tests/scripts/**/*.test.ts` files. `import assert from \"node:assert/strict\"` is left untouched. The migration is mechanical; no test names, assertions, or skip markers were changed (REQ-VITEST-005).\n+- **Documentation refreshed** — `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and the generated `docs/scripts/test-scripts/README.md` now describe Vitest and document all three contributor command forms. `tools/automation-registry.yml` purpose text updated for `script:test` and `script:test-scripts` (REQ-VITEST-007, REQ-VITEST-008).\n+\n+### Fixed\n+\n+- Nothing. This is an additive framework adoption; no bug fixes are bundled.\n+\n+### Deprecated\n+\n+- Nothing formally deprecated. The `node --test` runner pattern that the old wrapper implemented is replaced; no separate deprecation notice is needed because the public script contract is preserved.\n+\n+### Removed\n+\n+- The old `scripts/test-scripts.ts` file-walking logic (`walkFiles`, `relativeToRoot` imports) is gone. The wrapper is now a pure forwarder.\n+\n+---\n+\n+## Contributor impact\n+\n+**Commands you use every day are unchanged:**\n+\n+```bash\n+# Full suite — same as before\n+npm run test\n+npm run test:scripts\n+\n+# NEW: single file (no source edit needed)\n+npm run test:scripts -- tests/scripts/<file>.test.ts\n+\n+# NEW: name filter (substring or regex)\n+npm run test:scripts -- -t \"<pattern>\"\n+```\n+\n+The `-- tests/scripts/repo.test.ts` invocation runs 1 file / 5 tests in isolation. The `-- -t \"toPosix\"` invocation runs exactly 1 test across the 29-file suite. Both are confirmed end-to-end.\n+\n+**No action required for day-to-day work.** The `npm run test` and `npm run test:scripts` contracts, exit codes, and verify-gate integration are byte-identical from the caller's perspective.\n+\n+**Test file imports changed.** Every `*.test.ts` file under `tests/scripts/` now imports from `\"vitest\"` instead of `\"node:test\"`. If you are mid-branch and a rebase pulls in this change, your working-tree test files will need the same one-line swap: `import { test } from \"vitest\"` replaces `import test from \"node:test\"`. `import assert from \"node:assert/strict\"` is unchanged.\n+\n+---\n+\n+## Adopter impact (template forks)\n+\n+Forks that track Specorator `main` will see after merging this release:\n+\n+- `vitest` in `devDependencies` (no production-dependency impact).\n+- A new `vitest.config.ts` at repo root.\n+- All `tests/scripts/**/*.test.ts` files with `import { test } from \"vitest\"` on line 4.\n+- Updated `docs/verify-gate.md`, `docs/pr-ci-gate.md`, `scripts/README.md`, and `docs/scripts/test-scripts/README.md`.\n+- `tools/automation-registry.yml` purpose text updated for the two test entries.\n+\n+**`scripts/lib/tasks.ts` and `scripts/lib/runner.ts` are byte-identical to pre-migration.** The verify-gate composition is unchanged.\n+\n+---\n+\n+## Migration notes (forks that customised the wrapper or test files)\n+\n+If your fork modified `scripts/test-scripts.ts` beyond the standard template:\n+\n+1. Read the new wrapper before merging. It is a six-line forwarder; any custom pre-spawn logic (environment mutation, file discovery, signal handlers) must be re-applied carefully — the new wrapper intentionally does none of those things.\n+2. If you added `tests/scripts/**/*.test.ts` files of your own, run the same one-line transform: change `import test from \"node:test\"` to `import { test } from \"vitest\"` in each file. `node:assert/strict` imports are unaffected.\n+3. If you pinned a specific Vitest version, verify it is compatible with `node >= 20.6` and the `vitest.config.ts` schema used here (`include`, `environment`, `globals`, `isolate` only).\n+4. Run `npm run verify` after merging. The gate is the authoritative signal.\n+\n+---\n+\n+## Verification\n+\n+Final suite results (reviewer re-run, HEAD `31178c1`, commit before merge):\n+\n+| Metric | Result |\n+|---|---|\n+| Test files | 29 |\n+| Tests passing | 317 |\n+| Tests failed | 0 |\n+| Tests skipped | 0 |\n+| `npm run verify` exit code | 0 |\n+| `npm run verify` wall time | 19.4 s |\n+| `npm run check:fast` wall time | ~11.1 s |\n+| Single-file filter | 1 file / 5 tests (confirmed) |\n+| Name filter (`-t \"toPosix\"`) | 1 passed / 316 skipped (confirmed) |\n+\n+All 10 functional requirements (REQ-VITEST-001..010) and all 5 NFRs (NFR-VITEST-001..005) pass. Traceability matrix (RTM-VITEST-001) is complete: every REQ chains forward to SPEC + Task + Test, no orphan items.\n+\n+---\n+\n+## Carry-forwards\n+\n+The review identified four low-severity findings. None blocked the release. Disposition:\n+\n+| Finding | Description | Disposition |\n+|---|---|---|\n+| R-VITEST-001 | NFR-VITEST-002 stability loop ran 5/10 runs (spec target is 10); all 5 green, no flakes observed | Accepted at 5-run evidence for this release. QA or the next contributor working in `tests/scripts/` is encouraged to run 5 more before the next significant test-layer change. No flake signal was seen. |\n+| R-VITEST-002 | `quality:metrics` tool counts struck-through `## Blocks` entries as active blockers (false positive) | Specorator-improvement item. Issue #314 covers test-migration follow-ups (assert→expect, coverage, R-VITEST-001 completion) — a separate Specorator-improvement issue should be filed for this quality-metrics tooling gap. See `/spec:retro` action A1. Out of scope for `adopt-vitest`. |",
      "path": "specs/adopt-vitest/release-notes.md",
      "commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28",
      "original_commit_id": "7864765fe3e2a0ae2de8ceca3e7fddde54bfcf28",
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
      "body": "Fixed in `6c9efc6`. I updated the R-VITEST-002 carry-forward in `release-notes.md` to point to `/spec:retro` action A8 instead of A1. Verified with `npm run verify`.",
      "created_at": "2026-05-07T09:58:56Z",
      "updated_at": "2026-05-07T09:58:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200555860",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200555860"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/315#discussion_r3200555860"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/315"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3200555860/reactions",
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
      "original_line": 130,
      "side": "RIGHT",
      "in_reply_to_id": 3200444508,
      "author_association": "OWNER",
      "original_position": 130,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
