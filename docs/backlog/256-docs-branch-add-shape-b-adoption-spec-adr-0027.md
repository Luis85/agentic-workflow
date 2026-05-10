---
number: 256
kind: pull-request
type: pull-request
type_locked: false
title: "docs(branch): add Shape B adoption spec + ADR-0027"
aliases:
  - "docs(branch): add Shape B adoption spec + ADR-0027"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/256
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T11:26:30Z
updated_at: 2026-05-03T11:41:36Z
closed_at: 2026-05-03T11:41:34Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T11:41:34Z
merge_commit_sha: 05c6d40e3e06d182e55faf80e8b62183bfbd15d6
base_ref: main
head_ref: docs/shape-b-branching-adoption
review_count: 1
review_comments_count: 2
commit_count: 2
changed_files: 8
additions: 1450
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(branch): add Shape B adoption spec + ADR-0027

Source: https://github.com/Luis85/agentic-workflow/pull/256

## Body

## Summary

Stages 1–4 planning artifacts for Shape B branching adoption (issue #255).

- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)
- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)
- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`
- `docs/adr/README.md` — index updated

No code changes. No workflow changes. Documentation and spec artifacts only.

## Closes / tracks

Tracks #255. Does not close — implementation gated on #233.

## Test plan

- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria
- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter
- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched
- [ ] Verify gate green (`npm run verify`)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25106407304,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJG26M8AAAAF2HVfiA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407304",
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
    "created_at": "2026-05-03T11:41:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
      "id": 4371625704,
      "node_id": "PR_kwDOSNUxQM7Xw3T8",
      "number": 256,
      "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
      "created_at": "2026-05-03T11:26:30Z",
      "updated_at": "2026-05-03T11:41:36Z",
      "closed_at": "2026-05-03T11:41:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
        "merged_at": "2026-05-03T11:41:34Z"
      },
      "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25106407110,
    "node_id": "CE_lADOSNUxQM8AAAABBJG26M8AAAAF2HVexg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407110",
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
    "created_at": "2026-05-03T11:41:34Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
      "id": 4371625704,
      "node_id": "PR_kwDOSNUxQM7Xw3T8",
      "number": 256,
      "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
      "created_at": "2026-05-03T11:26:30Z",
      "updated_at": "2026-05-03T11:41:36Z",
      "closed_at": "2026-05-03T11:41:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
        "merged_at": "2026-05-03T11:41:34Z"
      },
      "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25106407102,
    "node_id": "ME_lADOSNUxQM8AAAABBJG26M8AAAAF2HVevg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407102",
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
    "commit_id": "05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
    "created_at": "2026-05-03T11:41:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
      "id": 4371625704,
      "node_id": "PR_kwDOSNUxQM7Xw3T8",
      "number": 256,
      "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
      "created_at": "2026-05-03T11:26:30Z",
      "updated_at": "2026-05-03T11:41:36Z",
      "closed_at": "2026-05-03T11:41:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
        "merged_at": "2026-05-03T11:41:34Z"
      },
      "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216234977

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: be9d914c5b4db56991eff6788aae9dbee60dabc2
- Submitted: 2026-05-03T11:28:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/256#pullrequestreview-4216234977


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `be9d914c5b`
    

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

### Review Comment 3178035073

- Author: chatgpt-codex-connector[bot]
- Path: specs/shape-b-branching-adoption/workflow-state.md
- Line: 42
- Commit: be9d914c5b4db56991eff6788aae9dbee60dabc2
- Created: 2026-05-03T11:28:33Z
- Updated: 2026-05-03T11:28:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035073

```diff
@@ -0,0 +1,156 @@
+---
+feature: shape-b-branching-adoption
+area: BRANCH
+current_stage: specification
+status: active
+last_updated: 2026-05-03
+last_agent: architect
+artifacts:
+  idea.md: complete
+  research.md: complete
+  requirements.md: complete
+  design.md: complete
+  spec.md: pending
+  tasks.md: pending
+  implementation-log.md: pending
+  test-plan.md: pending
+  test-report.md: pending
+  review.md: pending
+  traceability.md: pending
+  release-notes.md: pending
+  retrospective.md: pending
+---
+
+# Workflow state — shape-b-branching-adoption
+
+## Stage progress
+
+| Stage | Artifact | Status |
+|---|---|---|
+| 1. Idea | `idea.md` | complete |
+| 2. Research | `research.md` | complete |
+| 3. Requirements | `requirements.md` | complete |
+| 4. Design | `design.md` | complete |
+| 5. Specification | `spec.md` | pending |
+| 6. Tasks | `tasks.md` | pending |
+| 7. Implementation | `implementation-log.md` + code | pending |
+| 8. Testing | `test-plan.md`, `test-report.md` | pending |
+| 9. Review | `review.md`, `traceability.md` | pending |
+| 10. Release | `release-notes.md` | pending |
+| 11. Learning | `retrospective.md` | pending |
+
+> **Statuses:** `pending` | `in-progress` | `complete` | `skipped` | `blocked`. Section semantics + status enums: see [`_shared/state-file-sections.md`](./_shared/state-file-sections.md).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fix broken workflow-state reference link**

This new link points to `./_shared/state-file-sections.md`, but that file does not exist under `specs/shape-b-branching-adoption/`, so `npm run check:links` fails and the verify gate is red for this commit. The same broken target is repeated later in the file, so both occurrences should be updated to a valid path (or the referenced file should be added).

Useful? React with 👍 / 👎.

### Review Comment 3178035074

- Author: chatgpt-codex-connector[bot]
- Path: docs/adr/README.md
- Line: 35
- Commit: be9d914c5b4db56991eff6788aae9dbee60dabc2
- Created: 2026-05-03T11:28:33Z
- Updated: 2026-05-03T11:28:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035074

```diff
@@ -32,13 +32,14 @@ Records of architecturally significant decisions. Format follows Michael Nygard'
 | [0017](0017-adopt-inputs-folder-as-canonical-ingestion-zone.md) | Adopt `inputs/` as the canonical ingestion folder for new work packages | Accepted |
 | [0018](0018-sites-consumes-tokens.md) | Flip sites/styles.css to consume design-system tokens | Accepted |
 | [0019](0019-add-design-track.md) | Add a Design Track as an opt-in first-party workflow | Accepted |
-| [0020](0020-v05-release-branch-strategy.md) | Adopt Shape A with release/vX.Y.Z branches for v0.5 releases | Accepted |
+| [0020](0020-v05-release-branch-strategy.md) | Adopt Shape A with release/vX.Y.Z branches for v0.5 releases | Superseded by [ADR-0027](0027-adopt-shape-b-branching-model.md) |
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Regenerate ADR index row instead of custom status text**

This row no longer matches the generated ADR index format (`Status` must be the normalized status value only), so `npm run check:adr-index` now reports the 0020 entry as stale. Keeping custom text in the generated block will continuously break the ADR index check until the row is reverted to the generated form.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
    "id": 3619910908,
    "node_id": "PR_kwDOSNUxQM7Xw3T8",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
    "number": 256,
    "state": "closed",
    "locked": false,
    "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
    "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T11:26:30Z",
    "updated_at": "2026-05-03T11:41:36Z",
    "closed_at": "2026-05-03T11:41:34Z",
    "merged_at": "2026-05-03T11:41:34Z",
    "merge_commit_sha": "05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/54daf3d5fa2d1b0372916c115aef53612720b8c9",
    "head": {
      "label": "Luis85:docs/shape-b-branching-adoption",
      "ref": "docs/shape-b-branching-adoption",
      "sha": "54daf3d5fa2d1b0372916c115aef53612720b8c9",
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
      "sha": "8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/256"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/54daf3d5fa2d1b0372916c115aef53612720b8c9"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 8,
    "additions": 1450,
    "deletions": 3
  },
  "comments": [],
  "events": [
    {
      "id": 25106407304,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJG26M8AAAAF2HVfiA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407304",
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
      "created_at": "2026-05-03T11:41:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "id": 4371625704,
        "node_id": "PR_kwDOSNUxQM7Xw3T8",
        "number": 256,
        "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
        "created_at": "2026-05-03T11:26:30Z",
        "updated_at": "2026-05-03T11:41:36Z",
        "closed_at": "2026-05-03T11:41:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
          "merged_at": "2026-05-03T11:41:34Z"
        },
        "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25106407110,
      "node_id": "CE_lADOSNUxQM8AAAABBJG26M8AAAAF2HVexg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407110",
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
      "created_at": "2026-05-03T11:41:34Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "id": 4371625704,
        "node_id": "PR_kwDOSNUxQM7Xw3T8",
        "number": 256,
        "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
        "created_at": "2026-05-03T11:26:30Z",
        "updated_at": "2026-05-03T11:41:36Z",
        "closed_at": "2026-05-03T11:41:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
          "merged_at": "2026-05-03T11:41:34Z"
        },
        "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25106407102,
      "node_id": "ME_lADOSNUxQM8AAAABBJG26M8AAAAF2HVevg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25106407102",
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
      "commit_id": "05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/05c6d40e3e06d182e55faf80e8b62183bfbd15d6",
      "created_at": "2026-05-03T11:41:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
        "id": 4371625704,
        "node_id": "PR_kwDOSNUxQM7Xw3T8",
        "number": 256,
        "title": "docs(branch): add Shape B adoption spec + ADR-0027",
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
        "created_at": "2026-05-03T11:26:30Z",
        "updated_at": "2026-05-03T11:41:36Z",
        "closed_at": "2026-05-03T11:41:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/256",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/256.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/256.patch",
          "merged_at": "2026-05-03T11:41:34Z"
        },
        "body": "## Summary\n\nStages 1–4 planning artifacts for Shape B branching adoption (issue #255).\n\n- `specs/shape-b-branching-adoption/` — idea, research, requirements, design (15 EARS reqs, 6 NFRs)\n- `docs/adr/0027-adopt-shape-b-branching-model.md` — new ADR (supersedes ADR-0020)\n- `docs/adr/0020-v05-release-branch-strategy.md` — frontmatter update: `status: Superseded`, `superseded-by: [ADR-0027]`\n- `docs/adr/README.md` — index updated\n\nNo code changes. No workflow changes. Documentation and spec artifacts only.\n\n## Closes / tracks\n\nTracks #255. Does not close — implementation gated on #233.\n\n## Test plan\n\n- [ ] Read `specs/shape-b-branching-adoption/requirements.md` — 15 REQ-BRANCH-NNN all have EARS notation and acceptance criteria\n- [ ] Read `docs/adr/0027-adopt-shape-b-branching-model.md` — `supersedes: [ADR-0020]` in frontmatter\n- [ ] Read `docs/adr/0020-v05-release-branch-strategy.md` — `status: Superseded`, `superseded-by: [ADR-0027]` in frontmatter, body untouched\n- [ ] Verify gate green (`npm run verify`)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/256/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216234977,
      "node_id": "PRR_kwDOSNUxQM77TqPh",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `be9d914c5b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256#pullrequestreview-4216234977",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/256#pullrequestreview-4216234977"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256"
        }
      },
      "submitted_at": "2026-05-03T11:28:33Z",
      "commit_id": "be9d914c5b4db56991eff6788aae9dbee60dabc2"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035073",
      "pull_request_review_id": 4216234977,
      "id": 3178035073,
      "node_id": "PRRC_kwDOSNUxQM69bPeB",
      "diff_hunk": "@@ -0,0 +1,156 @@\n+---\n+feature: shape-b-branching-adoption\n+area: BRANCH\n+current_stage: specification\n+status: active\n+last_updated: 2026-05-03\n+last_agent: architect\n+artifacts:\n+  idea.md: complete\n+  research.md: complete\n+  requirements.md: complete\n+  design.md: complete\n+  spec.md: pending\n+  tasks.md: pending\n+  implementation-log.md: pending\n+  test-plan.md: pending\n+  test-report.md: pending\n+  review.md: pending\n+  traceability.md: pending\n+  release-notes.md: pending\n+  retrospective.md: pending\n+---\n+\n+# Workflow state — shape-b-branching-adoption\n+\n+## Stage progress\n+\n+| Stage | Artifact | Status |\n+|---|---|---|\n+| 1. Idea | `idea.md` | complete |\n+| 2. Research | `research.md` | complete |\n+| 3. Requirements | `requirements.md` | complete |\n+| 4. Design | `design.md` | complete |\n+| 5. Specification | `spec.md` | pending |\n+| 6. Tasks | `tasks.md` | pending |\n+| 7. Implementation | `implementation-log.md` + code | pending |\n+| 8. Testing | `test-plan.md`, `test-report.md` | pending |\n+| 9. Review | `review.md`, `traceability.md` | pending |\n+| 10. Release | `release-notes.md` | pending |\n+| 11. Learning | `retrospective.md` | pending |\n+\n+> **Statuses:** `pending` | `in-progress` | `complete` | `skipped` | `blocked`. Section semantics + status enums: see [`_shared/state-file-sections.md`](./_shared/state-file-sections.md).",
      "path": "specs/shape-b-branching-adoption/workflow-state.md",
      "commit_id": "be9d914c5b4db56991eff6788aae9dbee60dabc2",
      "original_commit_id": "be9d914c5b4db56991eff6788aae9dbee60dabc2",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fix broken workflow-state reference link**\n\nThis new link points to `./_shared/state-file-sections.md`, but that file does not exist under `specs/shape-b-branching-adoption/`, so `npm run check:links` fails and the verify gate is red for this commit. The same broken target is repeated later in the file, so both occurrences should be updated to a valid path (or the referenced file should be added).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T11:28:33Z",
      "updated_at": "2026-05-03T11:28:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035073",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035073"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035073"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035073/reactions",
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
      "original_line": 42,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 42,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035074",
      "pull_request_review_id": 4216234977,
      "id": 3178035074,
      "node_id": "PRRC_kwDOSNUxQM69bPeC",
      "diff_hunk": "@@ -32,13 +32,14 @@ Records of architecturally significant decisions. Format follows Michael Nygard'\n | [0017](0017-adopt-inputs-folder-as-canonical-ingestion-zone.md) | Adopt `inputs/` as the canonical ingestion folder for new work packages | Accepted |\n | [0018](0018-sites-consumes-tokens.md) | Flip sites/styles.css to consume design-system tokens | Accepted |\n | [0019](0019-add-design-track.md) | Add a Design Track as an opt-in first-party workflow | Accepted |\n-| [0020](0020-v05-release-branch-strategy.md) | Adopt Shape A with release/vX.Y.Z branches for v0.5 releases | Accepted |\n+| [0020](0020-v05-release-branch-strategy.md) | Adopt Shape A with release/vX.Y.Z branches for v0.5 releases | Superseded by [ADR-0027](0027-adopt-shape-b-branching-model.md) |",
      "path": "docs/adr/README.md",
      "commit_id": "be9d914c5b4db56991eff6788aae9dbee60dabc2",
      "original_commit_id": "be9d914c5b4db56991eff6788aae9dbee60dabc2",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Regenerate ADR index row instead of custom status text**\n\nThis row no longer matches the generated ADR index format (`Status` must be the normalized status value only), so `npm run check:adr-index` now reports the 0020 entry as stale. Keeping custom text in the generated block will continuously break the ADR index check until the row is reverted to the generated form.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T11:28:33Z",
      "updated_at": "2026-05-03T11:28:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035074",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035074"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/256#discussion_r3178035074"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/256"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178035074/reactions",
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
      "original_line": 35,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
