---
number: 329
kind: pull-request
type: pull-request
type_locked: false
title: "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)"
aliases:
  - "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/329
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-06T18:56:03Z
updated_at: 2026-05-06T19:52:45Z
closed_at: 2026-05-06T19:52:43Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-06T19:52:43Z
merge_commit_sha: 9a98eb6fee60c23515a11b24352b7650505a989c
base_ref: develop
head_ref: chore/issue-323-test-templates
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 2
additions: 26
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)

Source: https://github.com/Luis85/agentic-workflow/pull/329

## Body

## Summary

Closes #323. Bakes the "TEST-* IDs go in a non-leading column" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.

- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.
- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).
- Test-report per-requirement table already compliant; callout added for symmetry.

## Test plan

- [x] `npm run check:traceability` — exit 0
- [x] `npm run check:specs` — exit 0
- [x] `npm run check:frontmatter` — exit 0
- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)
- [x] `examples/cli-todo/full/` unchanged, still compliant

## Notes

- Validator unchanged (that's #327 / #321).
- `templates/spec-template.md` unchanged (that's #324).
- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25233857544,
    "node_id": "HRDE_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4cCA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857544",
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
    "created_at": "2026-05-06T19:52:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
      "id": 4393673492,
      "node_id": "PR_kwDOSNUxQM7Y4lpW",
      "number": 329,
      "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
      "created_at": "2026-05-06T18:56:04Z",
      "updated_at": "2026-05-06T19:52:45Z",
      "closed_at": "2026-05-06T19:52:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
        "merged_at": "2026-05-06T19:52:43Z"
      },
      "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25233856781,
    "node_id": "CE_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4ZDQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233856781",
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
    "created_at": "2026-05-06T19:52:43Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
      "id": 4393673492,
      "node_id": "PR_kwDOSNUxQM7Y4lpW",
      "number": 329,
      "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
      "created_at": "2026-05-06T18:56:04Z",
      "updated_at": "2026-05-06T19:52:45Z",
      "closed_at": "2026-05-06T19:52:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
        "merged_at": "2026-05-06T19:52:43Z"
      },
      "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25233856733,
    "node_id": "ME_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4Y3Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233856733",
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
    "commit_id": "9a98eb6fee60c23515a11b24352b7650505a989c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a98eb6fee60c23515a11b24352b7650505a989c",
    "created_at": "2026-05-06T19:52:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
      "id": 4393673492,
      "node_id": "PR_kwDOSNUxQM7Y4lpW",
      "number": 329,
      "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
      "created_at": "2026-05-06T18:56:04Z",
      "updated_at": "2026-05-06T19:52:45Z",
      "closed_at": "2026-05-06T19:52:43Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
        "merged_at": "2026-05-06T19:52:43Z"
      },
      "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
    "id": 3638712918,
    "node_id": "PR_kwDOSNUxQM7Y4lpW",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
    "number": 329,
    "state": "closed",
    "locked": false,
    "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
    "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-06T18:56:03Z",
    "updated_at": "2026-05-06T19:52:45Z",
    "closed_at": "2026-05-06T19:52:43Z",
    "merged_at": "2026-05-06T19:52:43Z",
    "merge_commit_sha": "9a98eb6fee60c23515a11b24352b7650505a989c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b8282bfcddb88219e615025aa4116d94b9fac34c",
    "head": {
      "label": "Luis85:chore/issue-323-test-templates",
      "ref": "chore/issue-323-test-templates",
      "sha": "b8282bfcddb88219e615025aa4116d94b9fac34c",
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
      "sha": "9a3f08717b9772e927eb914dab0907832eced289",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/329"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/b8282bfcddb88219e615025aa4116d94b9fac34c"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 2,
    "additions": 26,
    "deletions": 4
  },
  "comments": [],
  "events": [
    {
      "id": 25233857544,
      "node_id": "HRDE_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4cCA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233857544",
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
      "created_at": "2026-05-06T19:52:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "id": 4393673492,
        "node_id": "PR_kwDOSNUxQM7Y4lpW",
        "number": 329,
        "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
        "created_at": "2026-05-06T18:56:04Z",
        "updated_at": "2026-05-06T19:52:45Z",
        "closed_at": "2026-05-06T19:52:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
          "merged_at": "2026-05-06T19:52:43Z"
        },
        "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25233856781,
      "node_id": "CE_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4ZDQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233856781",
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
      "created_at": "2026-05-06T19:52:43Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "id": 4393673492,
        "node_id": "PR_kwDOSNUxQM7Y4lpW",
        "number": 329,
        "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
        "created_at": "2026-05-06T18:56:04Z",
        "updated_at": "2026-05-06T19:52:45Z",
        "closed_at": "2026-05-06T19:52:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
          "merged_at": "2026-05-06T19:52:43Z"
        },
        "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25233856733,
      "node_id": "ME_lADOSNUxQM8AAAABBeIjFM8AAAAF4A4Y3Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25233856733",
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
      "commit_id": "9a98eb6fee60c23515a11b24352b7650505a989c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9a98eb6fee60c23515a11b24352b7650505a989c",
      "created_at": "2026-05-06T19:52:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
        "id": 4393673492,
        "node_id": "PR_kwDOSNUxQM7Y4lpW",
        "number": 329,
        "title": "chore(templates): TEST-ID column placement guidance for test-plan/test-report (closes #323)",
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
        "created_at": "2026-05-06T18:56:04Z",
        "updated_at": "2026-05-06T19:52:45Z",
        "closed_at": "2026-05-06T19:52:43Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/329",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/329",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/329.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/329.patch",
          "merged_at": "2026-05-06T19:52:43Z"
        },
        "body": "## Summary\n\nCloses #323. Bakes the \"TEST-* IDs go in a non-leading column\" convention into `templates/test-plan-template.md` and `templates/test-report-template.md` so future feature lifecycles avoid the DEFECT-VITEST-003 trap.\n\n- HTML callout above each per-test table explaining the rule + linking to `docs/traceability.md` and `spec.md` as canonical TEST source.\n- Test-plan inventory column reordered: `REQ ID | Test ID | …` (was `Test ID | REQ ID | …`).\n- Test-report per-requirement table already compliant; callout added for symmetry.\n\n## Test plan\n\n- [x] `npm run check:traceability` — exit 0\n- [x] `npm run check:specs` — exit 0\n- [x] `npm run check:frontmatter` — exit 0\n- [x] `npm run verify` — exit 0 (18.8s, 317/317 tests)\n- [x] `examples/cli-todo/full/` unchanged, still compliant\n\n## Notes\n\n- Validator unchanged (that's #327 / #321).\n- `templates/spec-template.md` unchanged (that's #324).\n- Templates use placeholder IDs that don't trigger the validator regex; the fix is structural guidance for when contributors substitute real area codes.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/329/timeline",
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
