---
number: 78
kind: pull-request
type: pull-request
type_locked: false
title: "docs(plan): obsidian UI layer verification artifact (post-shipment)"
aliases:
  - "docs(plan): obsidian UI layer verification artifact (post-shipment)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/78
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:31:13Z
updated_at: 2026-04-29T15:43:41Z
closed_at: 2026-04-29T15:43:39Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-29T15:43:39Z
merge_commit_sha: 09d1062493e585160f177410cdc5d70ab2e2fe38
base_ref: main
head_ref: docs/obsidian-ui-layer-plan
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 1
additions: 81
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(plan): obsidian UI layer verification artifact (post-shipment)

Source: https://github.com/Luis85/agentic-workflow/pull/78

## Body

## Summary

Plan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.

## What's in this PR

`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.

## Verification expected before merge

- [ ] \`npm run check:frontmatter\` passes
- [ ] \`npm run check:obsidian\` passes
- [ ] \`npm run check:obsidian-assets\` passes
- [ ] \`npm run verify\` passes
- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)

## Drift from spec — captured inline, all non-blocking

- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).
- \`yaml\` package used (already a dep) instead of \`js-yaml\` — implementation reused existing library.
- Implementation factored diagnostics into \`scripts/lib/obsidian-assets.ts\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.
- \`check:obsidian-assets\` runs with \`jsonDiagnostics: true\` for CI annotations.

## Recommended after merge

- Run \`/spec:retro\` for the Obsidian UI layer feature to capture lessons (esp. "writing-plans skill should check git log for in-flight implementation before producing a forward plan").
- Schedule a one-time agent in ~3 months to revisit ADR-0014's \`proposed\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?

## Related

- Spec: \`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\` (PR #73, merged)
- Implementation: PR #74 (merged)
- Policy PR: #77 (no direct commits on main — open)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24997849878,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxh41s8AAAAF0fzrFg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997849878",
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
    "created_at": "2026-04-29T15:43:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
      "id": 4346902742,
      "node_id": "PR_kwDOSNUxQM7WhnLE",
      "number": 78,
      "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
      "created_at": "2026-04-28T23:31:13Z",
      "updated_at": "2026-04-29T15:43:41Z",
      "closed_at": "2026-04-29T15:43:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
        "merged_at": "2026-04-29T15:43:39Z"
      },
      "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24997848653,
    "node_id": "CE_lADOSNUxQM8AAAABAxh41s8AAAAF0fzmTQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997848653",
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
    "created_at": "2026-04-29T15:43:39Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
      "id": 4346902742,
      "node_id": "PR_kwDOSNUxQM7WhnLE",
      "number": 78,
      "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
      "created_at": "2026-04-28T23:31:13Z",
      "updated_at": "2026-04-29T15:43:41Z",
      "closed_at": "2026-04-29T15:43:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
        "merged_at": "2026-04-29T15:43:39Z"
      },
      "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24997848600,
    "node_id": "ME_lADOSNUxQM8AAAABAxh41s8AAAAF0fzmGA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997848600",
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
    "commit_id": "09d1062493e585160f177410cdc5d70ab2e2fe38",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09d1062493e585160f177410cdc5d70ab2e2fe38",
    "created_at": "2026-04-29T15:43:39Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
      "id": 4346902742,
      "node_id": "PR_kwDOSNUxQM7WhnLE",
      "number": 78,
      "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
      "created_at": "2026-04-28T23:31:13Z",
      "updated_at": "2026-04-29T15:43:41Z",
      "closed_at": "2026-04-29T15:43:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
        "merged_at": "2026-04-29T15:43:39Z"
      },
      "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24977862123,
    "node_id": "REFE_lADOSNUxQM8AAAABAxh41s8AAAAF0Mvt6w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977862123",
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
    "commit_id": "9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
    "created_at": "2026-04-29T06:46:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
      "id": 4346902742,
      "node_id": "PR_kwDOSNUxQM7WhnLE",
      "number": 78,
      "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
      "created_at": "2026-04-28T23:31:13Z",
      "updated_at": "2026-04-29T15:43:41Z",
      "closed_at": "2026-04-29T15:43:39Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
        "merged_at": "2026-04-29T15:43:39Z"
      },
      "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193180289

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 1b1d74191713f30adbe19da3195d8988a2047132
- Submitted: 2026-04-28T23:32:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4193180289


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `1b1d741917`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4194704324

- Author: Luis85
- State: COMMENTED
- Commit: 9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2
- Submitted: 2026-04-29T06:46:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4194704324

_No body._

## Review Comments

### Review Comment 3157818229

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md
- Line: 69
- Commit: 1b1d74191713f30adbe19da3195d8988a2047132
- Created: 2026-04-28T23:32:28Z
- Updated: 2026-04-28T23:32:28Z
- URL: https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3157818229

```diff
@@ -0,0 +1,81 @@
+# Obsidian UI Layer — Verification & Gap Report
+
+> **Status:** post-shipment. Work landed on `main` via PR #74 (`feat/obsidian-ui-layer`) before this plan was written. This file is therefore not a forward implementation plan but a verification artifact: each spec acceptance criterion is mapped to the shipped tree, and any drift from the spec is noted.
+
+**Source spec:** `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md` (merged via PR #73).
+**Source PR:** [#74 — feat(obsidian): add optional vault UI layer](https://github.com/Luis85/agentic-workflow/pull/74).
+**Verifier:** plan-document-reviewer subagent (advisory) + this verification pass (this file).
+
+---
+
+## Acceptance criteria — verified against shipped tree
+
+| # | Spec acceptance criterion | Shipped at | Status |
+|---|---|---|---|
+| 1 | ADR-0013 filed (status `proposed`, alternatives, references ADR-0010 + ADR-0014) | `docs/adr/0013-add-obsidian-as-ui-layer.md` | ✅ Met |
+| 2 | ADR-0014 filed (status `proposed`, body outline, references ADR-0010 + ADR-0013) | `docs/adr/0014-shard-log-shaped-artifacts-for-bases.md` | ✅ Met |
+| 3 | `docs/obsidian/README.md` with folder entry-point frontmatter + manual acceptance checklist | `docs/obsidian/README.md` | ✅ Met (one drift, see below) |
+| 4 | Three `.base` files (`specs.base`, `adrs.base`, `glossary.base`) and two `.canvas` files (`home.canvas`, `lifecycle.canvas`); no README in subdirectories | `docs/obsidian/bases/{specs,adrs,glossary}.base`, `docs/obsidian/canvas/{home,lifecycle}.canvas` | ✅ Met |
+| 5 | `.gitignore` ignores `.obsidian/` and `.trash/` | `.gitignore` lines 12–13 | ✅ Met |
+| 6 | `docs/sink.md` includes Layout entries, Ownership rows, and narrative sub-section | `docs/sink.md` (line 37 layout, lines 185–187 ownership, line 329+ narrative) | ✅ Met |
+| 7 | `scripts/check-obsidian-assets.ts` and `tests/scripts/obsidian-assets.test.ts` present | both paths exist | ✅ Met |
+| 8 | `package.json` has `check:obsidian-assets` script | `package.json` | ✅ Met |
+| 9 | `scripts/lib/tasks.ts` `checkTasks` array includes the new check | `scripts/lib/tasks.ts` (with `jsonDiagnostics: true`) | ✅ Met |
+| 10 | `npm run check:frontmatter`, `npm run check:obsidian`, `npm run check:obsidian-assets` all pass | run locally / CI | ⏳ Verify |
+| 11 | `npm run verify` passes locally | run locally | ⏳ Verify |
+| 12 | Manual acceptance checklist walked + time-to-first-render recorded in PR description | PR #74 description | ⏳ Confirm against PR #74 |
+
+## Drift from spec — noted, non-blocking
+
+- **Setup guide explicitly excludes screenshots from the repo** (`docs/obsidian/README.md` line 35: "Do not commit `.obsidian/`, `.trash/`, screenshots, or local workspace layouts."). The spec's component table mentioned a screenshot; the implementation chose to keep all binary artifacts out of git. **Verdict:** the implementation choice is the better one (screenshots rot fast and bloat history). Spec is hereby clarified by this drift note — no further action.
+- **`yaml` package, not `js-yaml`.** `scripts/lib/obsidian-assets.ts` imports `parseDocument` from `yaml` (already a dev-dep at `^2.8.3`). Spec did not pin a YAML library; implementation reused the existing one. **Verdict:** correct call.
+- **Module + thin script split.** Implementation factored the diagnostics into `scripts/lib/obsidian-assets.ts` so the test (`tests/scripts/obsidian-assets.test.ts`) can inject `trackedPaths` / `baseFiles` / `canvasFiles` arguments and unit-test pure functions. The spec acceptance criterion only required the script + test to exist; implementation chose the idiomatic library + thin-script pattern used elsewhere in the repo (mirrors `scripts/check-obsidian.ts` + `scripts/lib/obsidian.ts`). **Verdict:** stronger architecture; no spec change needed.
+- **`check:obsidian-assets` runs with `jsonDiagnostics: true`.** Spec did not specify; implementation enabled JSON diagnostics so CI annotations work. **Verdict:** matches existing `check:obsidian` and `check:frontmatter`; correct.
+
+## Verification steps to run before closing this PR
+
+- [ ] **Step 1: Confirm checks pass on shipped main**
+  - Run: `npm run check:frontmatter`
+  - Run: `npm run check:obsidian`
+  - Run: `npm run check:obsidian-assets`
+  - Run: `npm run verify`
+  - Expected: all green.
+
+- [ ] **Step 2: Confirm three Bases and two Canvas files actually parse**
+  - Each `.base` file under `docs/obsidian/bases/` should parse as YAML.
+  - Each `.canvas` file under `docs/obsidian/canvas/` should parse as JSON.
+  - The `check:obsidian-assets` script enforces both — passing it is sufficient.
+
+- [ ] **Step 3: Walk the manual acceptance checklist**
+  - Open the repo as an Obsidian vault (Obsidian 1.7.x).
+  - Enable core plugins Bases and Canvas.
+  - Open `docs/obsidian/canvas/home.canvas`.
+  - Click into each of the three Bases.
+  - Note time-to-first-render. Target ≤ 10 minutes.
+
+- [ ] **Step 4: Cross-check against ADR-0014's "proposed" status**
+  - Confirm the ADR's body outline lists the six log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan).
+  - Confirm the ADR ships at status `proposed` and explicitly defers per-track shard implementation.
+
+## Lessons for the next plan-after-implementation case
+
+1. **Check `git log` and the integration branch state before writing a plan.** If the work is already shipped, the plan must be reframed as a verification artifact up front — not discovered by the reviewer.
+2. **Plans for shipped work are still useful as verification + drift-analysis artifacts** but should not be authored as if greenfield.
+3. **If the design spec drifts from the shipped implementation, capture the drift in the spec or in a follow-up ADR.** Here, the screenshot exclusion and YAML-library choice are minor and are captured inline. Anything more substantive would need an ADR amendment.
+
+## Recommended next steps
+
+- **Run the verification steps above.** If anything fails, that becomes the actual implementation plan: a small follow-up PR fixing the gap.
+- **Close this PR** if all verification steps pass (the plan-as-verification artifact has served its purpose; it is preserved in git history without merging).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep artifact by avoiding close-without-merge guidance**

This recommendation can cause the verification artifact to be lost from the default branch: if reviewers follow "Close this PR" after checks pass, this new document never lands on `main`, which undermines the stated goal of preserving drift/verification traceability. In the context of this file (a post-shipment record), the safe outcome is to merge (or explicitly archive in a tracked location), not close unmerged.

Useful? React with 👍 / 👎.

### Review Comment 3159074315

- Author: Luis85
- Path: docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md
- Line: 69
- Commit: 1b1d74191713f30adbe19da3195d8988a2047132
- Created: 2026-04-29T06:46:12Z
- Updated: 2026-04-29T06:46:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3159074315

```diff
@@ -0,0 +1,81 @@
+# Obsidian UI Layer — Verification & Gap Report
+
+> **Status:** post-shipment. Work landed on `main` via PR #74 (`feat/obsidian-ui-layer`) before this plan was written. This file is therefore not a forward implementation plan but a verification artifact: each spec acceptance criterion is mapped to the shipped tree, and any drift from the spec is noted.
+
+**Source spec:** `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md` (merged via PR #73).
+**Source PR:** [#74 — feat(obsidian): add optional vault UI layer](https://github.com/Luis85/agentic-workflow/pull/74).
+**Verifier:** plan-document-reviewer subagent (advisory) + this verification pass (this file).
+
+---
+
+## Acceptance criteria — verified against shipped tree
+
+| # | Spec acceptance criterion | Shipped at | Status |
+|---|---|---|---|
+| 1 | ADR-0013 filed (status `proposed`, alternatives, references ADR-0010 + ADR-0014) | `docs/adr/0013-add-obsidian-as-ui-layer.md` | ✅ Met |
+| 2 | ADR-0014 filed (status `proposed`, body outline, references ADR-0010 + ADR-0013) | `docs/adr/0014-shard-log-shaped-artifacts-for-bases.md` | ✅ Met |
+| 3 | `docs/obsidian/README.md` with folder entry-point frontmatter + manual acceptance checklist | `docs/obsidian/README.md` | ✅ Met (one drift, see below) |
+| 4 | Three `.base` files (`specs.base`, `adrs.base`, `glossary.base`) and two `.canvas` files (`home.canvas`, `lifecycle.canvas`); no README in subdirectories | `docs/obsidian/bases/{specs,adrs,glossary}.base`, `docs/obsidian/canvas/{home,lifecycle}.canvas` | ✅ Met |
+| 5 | `.gitignore` ignores `.obsidian/` and `.trash/` | `.gitignore` lines 12–13 | ✅ Met |
+| 6 | `docs/sink.md` includes Layout entries, Ownership rows, and narrative sub-section | `docs/sink.md` (line 37 layout, lines 185–187 ownership, line 329+ narrative) | ✅ Met |
+| 7 | `scripts/check-obsidian-assets.ts` and `tests/scripts/obsidian-assets.test.ts` present | both paths exist | ✅ Met |
+| 8 | `package.json` has `check:obsidian-assets` script | `package.json` | ✅ Met |
+| 9 | `scripts/lib/tasks.ts` `checkTasks` array includes the new check | `scripts/lib/tasks.ts` (with `jsonDiagnostics: true`) | ✅ Met |
+| 10 | `npm run check:frontmatter`, `npm run check:obsidian`, `npm run check:obsidian-assets` all pass | run locally / CI | ⏳ Verify |
+| 11 | `npm run verify` passes locally | run locally | ⏳ Verify |
+| 12 | Manual acceptance checklist walked + time-to-first-render recorded in PR description | PR #74 description | ⏳ Confirm against PR #74 |
+
+## Drift from spec — noted, non-blocking
+
+- **Setup guide explicitly excludes screenshots from the repo** (`docs/obsidian/README.md` line 35: "Do not commit `.obsidian/`, `.trash/`, screenshots, or local workspace layouts."). The spec's component table mentioned a screenshot; the implementation chose to keep all binary artifacts out of git. **Verdict:** the implementation choice is the better one (screenshots rot fast and bloat history). Spec is hereby clarified by this drift note — no further action.
+- **`yaml` package, not `js-yaml`.** `scripts/lib/obsidian-assets.ts` imports `parseDocument` from `yaml` (already a dev-dep at `^2.8.3`). Spec did not pin a YAML library; implementation reused the existing one. **Verdict:** correct call.
+- **Module + thin script split.** Implementation factored the diagnostics into `scripts/lib/obsidian-assets.ts` so the test (`tests/scripts/obsidian-assets.test.ts`) can inject `trackedPaths` / `baseFiles` / `canvasFiles` arguments and unit-test pure functions. The spec acceptance criterion only required the script + test to exist; implementation chose the idiomatic library + thin-script pattern used elsewhere in the repo (mirrors `scripts/check-obsidian.ts` + `scripts/lib/obsidian.ts`). **Verdict:** stronger architecture; no spec change needed.
+- **`check:obsidian-assets` runs with `jsonDiagnostics: true`.** Spec did not specify; implementation enabled JSON diagnostics so CI annotations work. **Verdict:** matches existing `check:obsidian` and `check:frontmatter`; correct.
+
+## Verification steps to run before closing this PR
+
+- [ ] **Step 1: Confirm checks pass on shipped main**
+  - Run: `npm run check:frontmatter`
+  - Run: `npm run check:obsidian`
+  - Run: `npm run check:obsidian-assets`
+  - Run: `npm run verify`
+  - Expected: all green.
+
+- [ ] **Step 2: Confirm three Bases and two Canvas files actually parse**
+  - Each `.base` file under `docs/obsidian/bases/` should parse as YAML.
+  - Each `.canvas` file under `docs/obsidian/canvas/` should parse as JSON.
+  - The `check:obsidian-assets` script enforces both — passing it is sufficient.
+
+- [ ] **Step 3: Walk the manual acceptance checklist**
+  - Open the repo as an Obsidian vault (Obsidian 1.7.x).
+  - Enable core plugins Bases and Canvas.
+  - Open `docs/obsidian/canvas/home.canvas`.
+  - Click into each of the three Bases.
+  - Note time-to-first-render. Target ≤ 10 minutes.
+
+- [ ] **Step 4: Cross-check against ADR-0014's "proposed" status**
+  - Confirm the ADR's body outline lists the six log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan).
+  - Confirm the ADR ships at status `proposed` and explicitly defers per-track shard implementation.
+
+## Lessons for the next plan-after-implementation case
+
+1. **Check `git log` and the integration branch state before writing a plan.** If the work is already shipped, the plan must be reframed as a verification artifact up front — not discovered by the reviewer.
+2. **Plans for shipped work are still useful as verification + drift-analysis artifacts** but should not be authored as if greenfield.
+3. **If the design spec drifts from the shipped implementation, capture the drift in the spec or in a follow-up ADR.** Here, the screenshot exclusion and YAML-library choice are minor and are captured inline. Anything more substantive would need an ADR amendment.
+
+## Recommended next steps
+
+- **Run the verification steps above.** If anything fails, that becomes the actual implementation plan: a small follow-up PR fixing the gap.
+- **Close this PR** if all verification steps pass (the plan-as-verification artifact has served its purpose; it is preserved in git history without merging).
```

Addressed in 9dade1c. Recommendation now reads 'Merge this PR once verification passes' with rationale — closing without merge would lose the traceability from main's git log.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
    "id": 3599135428,
    "node_id": "PR_kwDOSNUxQM7WhnLE",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
    "number": 78,
    "state": "closed",
    "locked": false,
    "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
    "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T23:31:13Z",
    "updated_at": "2026-04-29T15:43:41Z",
    "closed_at": "2026-04-29T15:43:39Z",
    "merged_at": "2026-04-29T15:43:39Z",
    "merge_commit_sha": "09d1062493e585160f177410cdc5d70ab2e2fe38",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
    "head": {
      "label": "Luis85:docs/obsidian-ui-layer-plan",
      "ref": "docs/obsidian-ui-layer-plan",
      "sha": "9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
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
      "sha": "ae686ffe3cc55cca78faa77b7949591dbb5814d5",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/78"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 1,
    "additions": 81,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 24997849878,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxh41s8AAAAF0fzrFg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997849878",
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
      "created_at": "2026-04-29T15:43:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "id": 4346902742,
        "node_id": "PR_kwDOSNUxQM7WhnLE",
        "number": 78,
        "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
        "created_at": "2026-04-28T23:31:13Z",
        "updated_at": "2026-04-29T15:43:41Z",
        "closed_at": "2026-04-29T15:43:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
          "merged_at": "2026-04-29T15:43:39Z"
        },
        "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24997848653,
      "node_id": "CE_lADOSNUxQM8AAAABAxh41s8AAAAF0fzmTQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997848653",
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
      "created_at": "2026-04-29T15:43:39Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "id": 4346902742,
        "node_id": "PR_kwDOSNUxQM7WhnLE",
        "number": 78,
        "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
        "created_at": "2026-04-28T23:31:13Z",
        "updated_at": "2026-04-29T15:43:41Z",
        "closed_at": "2026-04-29T15:43:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
          "merged_at": "2026-04-29T15:43:39Z"
        },
        "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24997848600,
      "node_id": "ME_lADOSNUxQM8AAAABAxh41s8AAAAF0fzmGA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24997848600",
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
      "commit_id": "09d1062493e585160f177410cdc5d70ab2e2fe38",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09d1062493e585160f177410cdc5d70ab2e2fe38",
      "created_at": "2026-04-29T15:43:39Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "id": 4346902742,
        "node_id": "PR_kwDOSNUxQM7WhnLE",
        "number": 78,
        "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
        "created_at": "2026-04-28T23:31:13Z",
        "updated_at": "2026-04-29T15:43:41Z",
        "closed_at": "2026-04-29T15:43:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
          "merged_at": "2026-04-29T15:43:39Z"
        },
        "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24977862123,
      "node_id": "REFE_lADOSNUxQM8AAAABAxh41s8AAAAF0Mvt6w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24977862123",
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
      "commit_id": "9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2",
      "created_at": "2026-04-29T06:46:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
        "id": 4346902742,
        "node_id": "PR_kwDOSNUxQM7WhnLE",
        "number": 78,
        "title": "docs(plan): obsidian UI layer verification artifact (post-shipment)",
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
        "created_at": "2026-04-28T23:31:13Z",
        "updated_at": "2026-04-29T15:43:41Z",
        "closed_at": "2026-04-29T15:43:39Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/78",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/78.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/78.patch",
          "merged_at": "2026-04-29T15:43:39Z"
        },
        "body": "## Summary\n\nPlan PR for the Obsidian UI layer feature — but the implementation already shipped via PR #74 before this plan was authored. Plan-document-reviewer caught it. The plan has been **pivoted to a verification + drift-analysis artifact** instead of greenfield instructions.\n\n## What's in this PR\n\n`docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md` — a 12-row acceptance-criteria-vs-shipped matrix, drift notes, manual verification steps, and lessons captured for the writing-plans skill.\n\n## Verification expected before merge\n\n- [ ] \\`npm run check:frontmatter\\` passes\n- [ ] \\`npm run check:obsidian\\` passes\n- [ ] \\`npm run check:obsidian-assets\\` passes\n- [ ] \\`npm run verify\\` passes\n- [ ] Manual acceptance walked (vault opens, Bases render ≥1 row each, Canvas opens with resolvable links, time-to-first-render ≤10 min)\n\n## Drift from spec — captured inline, all non-blocking\n\n- Setup guide excludes screenshots from the repo (binary artifacts kept out of git — better choice).\n- \\`yaml\\` package used (already a dep) instead of \\`js-yaml\\` — implementation reused existing library.\n- Implementation factored diagnostics into \\`scripts/lib/obsidian-assets.ts\\` with dependency injection for tests — idiomatic for the repo, stronger than the bare script the spec described.\n- \\`check:obsidian-assets\\` runs with \\`jsonDiagnostics: true\\` for CI annotations.\n\n## Recommended after merge\n\n- Run \\`/spec:retro\\` for the Obsidian UI layer feature to capture lessons (esp. \"writing-plans skill should check git log for in-flight implementation before producing a forward plan\").\n- Schedule a one-time agent in ~3 months to revisit ADR-0014's \\`proposed\\` status — does any track want sharded follow-ups yet, or should ADR-0014 be superseded?\n\n## Related\n\n- Spec: \\`docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md\\` (PR #73, merged)\n- Implementation: PR #74 (merged)\n- Policy PR: #77 (no direct commits on main — open)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/78/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193180289,
      "node_id": "PRR_kwDOSNUxQM757tqB",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `1b1d741917`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4193180289",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4193180289"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78"
        }
      },
      "submitted_at": "2026-04-28T23:32:27Z",
      "commit_id": "1b1d74191713f30adbe19da3195d8988a2047132"
    },
    {
      "id": 4194704324,
      "node_id": "PRR_kwDOSNUxQM76BhvE",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4194704324",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/78#pullrequestreview-4194704324"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78"
        }
      },
      "submitted_at": "2026-04-29T06:46:12Z",
      "commit_id": "9dade1cfd1a3a1b67eb796d3d165cf46056e5ee2"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157818229",
      "pull_request_review_id": 4193180289,
      "id": 3157818229,
      "node_id": "PRRC_kwDOSNUxQM68OHt1",
      "diff_hunk": "@@ -0,0 +1,81 @@\n+# Obsidian UI Layer — Verification & Gap Report\n+\n+> **Status:** post-shipment. Work landed on `main` via PR #74 (`feat/obsidian-ui-layer`) before this plan was written. This file is therefore not a forward implementation plan but a verification artifact: each spec acceptance criterion is mapped to the shipped tree, and any drift from the spec is noted.\n+\n+**Source spec:** `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md` (merged via PR #73).\n+**Source PR:** [#74 — feat(obsidian): add optional vault UI layer](https://github.com/Luis85/agentic-workflow/pull/74).\n+**Verifier:** plan-document-reviewer subagent (advisory) + this verification pass (this file).\n+\n+---\n+\n+## Acceptance criteria — verified against shipped tree\n+\n+| # | Spec acceptance criterion | Shipped at | Status |\n+|---|---|---|---|\n+| 1 | ADR-0013 filed (status `proposed`, alternatives, references ADR-0010 + ADR-0014) | `docs/adr/0013-add-obsidian-as-ui-layer.md` | ✅ Met |\n+| 2 | ADR-0014 filed (status `proposed`, body outline, references ADR-0010 + ADR-0013) | `docs/adr/0014-shard-log-shaped-artifacts-for-bases.md` | ✅ Met |\n+| 3 | `docs/obsidian/README.md` with folder entry-point frontmatter + manual acceptance checklist | `docs/obsidian/README.md` | ✅ Met (one drift, see below) |\n+| 4 | Three `.base` files (`specs.base`, `adrs.base`, `glossary.base`) and two `.canvas` files (`home.canvas`, `lifecycle.canvas`); no README in subdirectories | `docs/obsidian/bases/{specs,adrs,glossary}.base`, `docs/obsidian/canvas/{home,lifecycle}.canvas` | ✅ Met |\n+| 5 | `.gitignore` ignores `.obsidian/` and `.trash/` | `.gitignore` lines 12–13 | ✅ Met |\n+| 6 | `docs/sink.md` includes Layout entries, Ownership rows, and narrative sub-section | `docs/sink.md` (line 37 layout, lines 185–187 ownership, line 329+ narrative) | ✅ Met |\n+| 7 | `scripts/check-obsidian-assets.ts` and `tests/scripts/obsidian-assets.test.ts` present | both paths exist | ✅ Met |\n+| 8 | `package.json` has `check:obsidian-assets` script | `package.json` | ✅ Met |\n+| 9 | `scripts/lib/tasks.ts` `checkTasks` array includes the new check | `scripts/lib/tasks.ts` (with `jsonDiagnostics: true`) | ✅ Met |\n+| 10 | `npm run check:frontmatter`, `npm run check:obsidian`, `npm run check:obsidian-assets` all pass | run locally / CI | ⏳ Verify |\n+| 11 | `npm run verify` passes locally | run locally | ⏳ Verify |\n+| 12 | Manual acceptance checklist walked + time-to-first-render recorded in PR description | PR #74 description | ⏳ Confirm against PR #74 |\n+\n+## Drift from spec — noted, non-blocking\n+\n+- **Setup guide explicitly excludes screenshots from the repo** (`docs/obsidian/README.md` line 35: \"Do not commit `.obsidian/`, `.trash/`, screenshots, or local workspace layouts.\"). The spec's component table mentioned a screenshot; the implementation chose to keep all binary artifacts out of git. **Verdict:** the implementation choice is the better one (screenshots rot fast and bloat history). Spec is hereby clarified by this drift note — no further action.\n+- **`yaml` package, not `js-yaml`.** `scripts/lib/obsidian-assets.ts` imports `parseDocument` from `yaml` (already a dev-dep at `^2.8.3`). Spec did not pin a YAML library; implementation reused the existing one. **Verdict:** correct call.\n+- **Module + thin script split.** Implementation factored the diagnostics into `scripts/lib/obsidian-assets.ts` so the test (`tests/scripts/obsidian-assets.test.ts`) can inject `trackedPaths` / `baseFiles` / `canvasFiles` arguments and unit-test pure functions. The spec acceptance criterion only required the script + test to exist; implementation chose the idiomatic library + thin-script pattern used elsewhere in the repo (mirrors `scripts/check-obsidian.ts` + `scripts/lib/obsidian.ts`). **Verdict:** stronger architecture; no spec change needed.\n+- **`check:obsidian-assets` runs with `jsonDiagnostics: true`.** Spec did not specify; implementation enabled JSON diagnostics so CI annotations work. **Verdict:** matches existing `check:obsidian` and `check:frontmatter`; correct.\n+\n+## Verification steps to run before closing this PR\n+\n+- [ ] **Step 1: Confirm checks pass on shipped main**\n+  - Run: `npm run check:frontmatter`\n+  - Run: `npm run check:obsidian`\n+  - Run: `npm run check:obsidian-assets`\n+  - Run: `npm run verify`\n+  - Expected: all green.\n+\n+- [ ] **Step 2: Confirm three Bases and two Canvas files actually parse**\n+  - Each `.base` file under `docs/obsidian/bases/` should parse as YAML.\n+  - Each `.canvas` file under `docs/obsidian/canvas/` should parse as JSON.\n+  - The `check:obsidian-assets` script enforces both — passing it is sufficient.\n+\n+- [ ] **Step 3: Walk the manual acceptance checklist**\n+  - Open the repo as an Obsidian vault (Obsidian 1.7.x).\n+  - Enable core plugins Bases and Canvas.\n+  - Open `docs/obsidian/canvas/home.canvas`.\n+  - Click into each of the three Bases.\n+  - Note time-to-first-render. Target ≤ 10 minutes.\n+\n+- [ ] **Step 4: Cross-check against ADR-0014's \"proposed\" status**\n+  - Confirm the ADR's body outline lists the six log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan).\n+  - Confirm the ADR ships at status `proposed` and explicitly defers per-track shard implementation.\n+\n+## Lessons for the next plan-after-implementation case\n+\n+1. **Check `git log` and the integration branch state before writing a plan.** If the work is already shipped, the plan must be reframed as a verification artifact up front — not discovered by the reviewer.\n+2. **Plans for shipped work are still useful as verification + drift-analysis artifacts** but should not be authored as if greenfield.\n+3. **If the design spec drifts from the shipped implementation, capture the drift in the spec or in a follow-up ADR.** Here, the screenshot exclusion and YAML-library choice are minor and are captured inline. Anything more substantive would need an ADR amendment.\n+\n+## Recommended next steps\n+\n+- **Run the verification steps above.** If anything fails, that becomes the actual implementation plan: a small follow-up PR fixing the gap.\n+- **Close this PR** if all verification steps pass (the plan-as-verification artifact has served its purpose; it is preserved in git history without merging).",
      "path": "docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md",
      "commit_id": "1b1d74191713f30adbe19da3195d8988a2047132",
      "original_commit_id": "1b1d74191713f30adbe19da3195d8988a2047132",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Keep artifact by avoiding close-without-merge guidance**\n\nThis recommendation can cause the verification artifact to be lost from the default branch: if reviewers follow \"Close this PR\" after checks pass, this new document never lands on `main`, which undermines the stated goal of preserving drift/verification traceability. In the context of this file (a post-shipment record), the safe outcome is to merge (or explicitly archive in a tracked location), not close unmerged.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:32:28Z",
      "updated_at": "2026-04-28T23:32:28Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3157818229",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157818229"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3157818229"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157818229/reactions",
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
      "original_line": 69,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 69,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3159074315",
      "pull_request_review_id": 4194704324,
      "id": 3159074315,
      "node_id": "PRRC_kwDOSNUxQM68S6YL",
      "diff_hunk": "@@ -0,0 +1,81 @@\n+# Obsidian UI Layer — Verification & Gap Report\n+\n+> **Status:** post-shipment. Work landed on `main` via PR #74 (`feat/obsidian-ui-layer`) before this plan was written. This file is therefore not a forward implementation plan but a verification artifact: each spec acceptance criterion is mapped to the shipped tree, and any drift from the spec is noted.\n+\n+**Source spec:** `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md` (merged via PR #73).\n+**Source PR:** [#74 — feat(obsidian): add optional vault UI layer](https://github.com/Luis85/agentic-workflow/pull/74).\n+**Verifier:** plan-document-reviewer subagent (advisory) + this verification pass (this file).\n+\n+---\n+\n+## Acceptance criteria — verified against shipped tree\n+\n+| # | Spec acceptance criterion | Shipped at | Status |\n+|---|---|---|---|\n+| 1 | ADR-0013 filed (status `proposed`, alternatives, references ADR-0010 + ADR-0014) | `docs/adr/0013-add-obsidian-as-ui-layer.md` | ✅ Met |\n+| 2 | ADR-0014 filed (status `proposed`, body outline, references ADR-0010 + ADR-0013) | `docs/adr/0014-shard-log-shaped-artifacts-for-bases.md` | ✅ Met |\n+| 3 | `docs/obsidian/README.md` with folder entry-point frontmatter + manual acceptance checklist | `docs/obsidian/README.md` | ✅ Met (one drift, see below) |\n+| 4 | Three `.base` files (`specs.base`, `adrs.base`, `glossary.base`) and two `.canvas` files (`home.canvas`, `lifecycle.canvas`); no README in subdirectories | `docs/obsidian/bases/{specs,adrs,glossary}.base`, `docs/obsidian/canvas/{home,lifecycle}.canvas` | ✅ Met |\n+| 5 | `.gitignore` ignores `.obsidian/` and `.trash/` | `.gitignore` lines 12–13 | ✅ Met |\n+| 6 | `docs/sink.md` includes Layout entries, Ownership rows, and narrative sub-section | `docs/sink.md` (line 37 layout, lines 185–187 ownership, line 329+ narrative) | ✅ Met |\n+| 7 | `scripts/check-obsidian-assets.ts` and `tests/scripts/obsidian-assets.test.ts` present | both paths exist | ✅ Met |\n+| 8 | `package.json` has `check:obsidian-assets` script | `package.json` | ✅ Met |\n+| 9 | `scripts/lib/tasks.ts` `checkTasks` array includes the new check | `scripts/lib/tasks.ts` (with `jsonDiagnostics: true`) | ✅ Met |\n+| 10 | `npm run check:frontmatter`, `npm run check:obsidian`, `npm run check:obsidian-assets` all pass | run locally / CI | ⏳ Verify |\n+| 11 | `npm run verify` passes locally | run locally | ⏳ Verify |\n+| 12 | Manual acceptance checklist walked + time-to-first-render recorded in PR description | PR #74 description | ⏳ Confirm against PR #74 |\n+\n+## Drift from spec — noted, non-blocking\n+\n+- **Setup guide explicitly excludes screenshots from the repo** (`docs/obsidian/README.md` line 35: \"Do not commit `.obsidian/`, `.trash/`, screenshots, or local workspace layouts.\"). The spec's component table mentioned a screenshot; the implementation chose to keep all binary artifacts out of git. **Verdict:** the implementation choice is the better one (screenshots rot fast and bloat history). Spec is hereby clarified by this drift note — no further action.\n+- **`yaml` package, not `js-yaml`.** `scripts/lib/obsidian-assets.ts` imports `parseDocument` from `yaml` (already a dev-dep at `^2.8.3`). Spec did not pin a YAML library; implementation reused the existing one. **Verdict:** correct call.\n+- **Module + thin script split.** Implementation factored the diagnostics into `scripts/lib/obsidian-assets.ts` so the test (`tests/scripts/obsidian-assets.test.ts`) can inject `trackedPaths` / `baseFiles` / `canvasFiles` arguments and unit-test pure functions. The spec acceptance criterion only required the script + test to exist; implementation chose the idiomatic library + thin-script pattern used elsewhere in the repo (mirrors `scripts/check-obsidian.ts` + `scripts/lib/obsidian.ts`). **Verdict:** stronger architecture; no spec change needed.\n+- **`check:obsidian-assets` runs with `jsonDiagnostics: true`.** Spec did not specify; implementation enabled JSON diagnostics so CI annotations work. **Verdict:** matches existing `check:obsidian` and `check:frontmatter`; correct.\n+\n+## Verification steps to run before closing this PR\n+\n+- [ ] **Step 1: Confirm checks pass on shipped main**\n+  - Run: `npm run check:frontmatter`\n+  - Run: `npm run check:obsidian`\n+  - Run: `npm run check:obsidian-assets`\n+  - Run: `npm run verify`\n+  - Expected: all green.\n+\n+- [ ] **Step 2: Confirm three Bases and two Canvas files actually parse**\n+  - Each `.base` file under `docs/obsidian/bases/` should parse as YAML.\n+  - Each `.canvas` file under `docs/obsidian/canvas/` should parse as JSON.\n+  - The `check:obsidian-assets` script enforces both — passing it is sufficient.\n+\n+- [ ] **Step 3: Walk the manual acceptance checklist**\n+  - Open the repo as an Obsidian vault (Obsidian 1.7.x).\n+  - Enable core plugins Bases and Canvas.\n+  - Open `docs/obsidian/canvas/home.canvas`.\n+  - Click into each of the three Bases.\n+  - Note time-to-first-render. Target ≤ 10 minutes.\n+\n+- [ ] **Step 4: Cross-check against ADR-0014's \"proposed\" status**\n+  - Confirm the ADR's body outline lists the six log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan).\n+  - Confirm the ADR ships at status `proposed` and explicitly defers per-track shard implementation.\n+\n+## Lessons for the next plan-after-implementation case\n+\n+1. **Check `git log` and the integration branch state before writing a plan.** If the work is already shipped, the plan must be reframed as a verification artifact up front — not discovered by the reviewer.\n+2. **Plans for shipped work are still useful as verification + drift-analysis artifacts** but should not be authored as if greenfield.\n+3. **If the design spec drifts from the shipped implementation, capture the drift in the spec or in a follow-up ADR.** Here, the screenshot exclusion and YAML-library choice are minor and are captured inline. Anything more substantive would need an ADR amendment.\n+\n+## Recommended next steps\n+\n+- **Run the verification steps above.** If anything fails, that becomes the actual implementation plan: a small follow-up PR fixing the gap.\n+- **Close this PR** if all verification steps pass (the plan-as-verification artifact has served its purpose; it is preserved in git history without merging).",
      "path": "docs/superpowers/plans/2026-04-29-obsidian-ui-layer.md",
      "commit_id": "1b1d74191713f30adbe19da3195d8988a2047132",
      "original_commit_id": "1b1d74191713f30adbe19da3195d8988a2047132",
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
      "body": "Addressed in 9dade1c. Recommendation now reads 'Merge this PR once verification passes' with rationale — closing without merge would lose the traceability from main's git log.",
      "created_at": "2026-04-29T06:46:12Z",
      "updated_at": "2026-04-29T06:46:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3159074315",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3159074315"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/78#discussion_r3159074315"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/78"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3159074315/reactions",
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
      "original_line": 69,
      "side": "RIGHT",
      "in_reply_to_id": 3157818229,
      "author_association": "OWNER",
      "original_position": 69,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
