---
number: 39
kind: pull-request
type: pull-request
type_locked: false
title: "docs(how-to): fill 9 planned stubs to MVP quality"
aliases:
  - "docs(how-to): fill 9 planned stubs to MVP quality"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/39
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:30:52Z
updated_at: 2026-04-28T19:47:03Z
closed_at: 2026-04-28T19:47:01Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:47:01Z
merge_commit_sha: bbe92492ac3bcfe71c8fa2e8e68d6055f062db10
base_ref: main
head_ref: docs/fill-stub-recipes
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 10
additions: 143
deletions: 100
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(how-to): fill 9 planned stubs to MVP quality

Source: https://github.com/Luis85/agentic-workflow/pull/39

## Body

## Summary

Every 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.

Filled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):

| Recipe | What it covers |
|--------|----------------|
| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |
| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |
| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |
| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |
| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |
| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |
| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |
| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |
| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |

[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The "Stubs older than 90 days…" promotion-cadence note is dropped because there are no stubs left to age out.

## Test plan

- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.
- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).
- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.
- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.
- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).

## Out of scope

- Live tutorial validation (deferred to a separate branch as agreed).
- Recipes beyond the original 9 stubs.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24963083053,
    "node_id": "HRDE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-prLQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963083053",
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
    "created_at": "2026-04-28T19:47:03Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
      "id": 4345697634,
      "node_id": "PR_kwDOSNUxQM7Wdo0o",
      "number": 39,
      "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
      "created_at": "2026-04-28T19:30:52Z",
      "updated_at": "2026-04-28T19:47:03Z",
      "closed_at": "2026-04-28T19:47:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
        "merged_at": "2026-04-28T19:47:01Z"
      },
      "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963081773,
    "node_id": "CE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-pmLQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963081773",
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
    "created_at": "2026-04-28T19:47:01Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
      "id": 4345697634,
      "node_id": "PR_kwDOSNUxQM7Wdo0o",
      "number": 39,
      "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
      "created_at": "2026-04-28T19:30:52Z",
      "updated_at": "2026-04-28T19:47:03Z",
      "closed_at": "2026-04-28T19:47:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
        "merged_at": "2026-04-28T19:47:01Z"
      },
      "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24963081729,
    "node_id": "ME_lADOSNUxQM8AAAABAwYVYs8AAAAFz-pmAQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963081729",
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
    "commit_id": "bbe92492ac3bcfe71c8fa2e8e68d6055f062db10",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bbe92492ac3bcfe71c8fa2e8e68d6055f062db10",
    "created_at": "2026-04-28T19:47:01Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
      "id": 4345697634,
      "node_id": "PR_kwDOSNUxQM7Wdo0o",
      "number": 39,
      "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
      "created_at": "2026-04-28T19:30:52Z",
      "updated_at": "2026-04-28T19:47:03Z",
      "closed_at": "2026-04-28T19:47:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
        "merged_at": "2026-04-28T19:47:01Z"
      },
      "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24962848384,
    "node_id": "REFE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-bWgA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962848384",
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
    "commit_id": "d8c575250086923364379ae89d76f648523a0568",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d8c575250086923364379ae89d76f648523a0568",
    "created_at": "2026-04-28T19:40:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
      "id": 4345697634,
      "node_id": "PR_kwDOSNUxQM7Wdo0o",
      "number": 39,
      "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
      "created_at": "2026-04-28T19:30:52Z",
      "updated_at": "2026-04-28T19:47:03Z",
      "closed_at": "2026-04-28T19:47:01Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
        "merged_at": "2026-04-28T19:47:01Z"
      },
      "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4191824701

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 86b8528c994ea272046b4ae9654bb13e8031e1d6
- Submitted: 2026-04-28T19:33:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191824701


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `86b8528c99`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4191858121

- Author: Luis85
- State: COMMENTED
- Commit: d8c575250086923364379ae89d76f648523a0568
- Submitted: 2026-04-28T19:40:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191858121

_No body._

## Review Comments

### Review Comment 3156689553

- Author: chatgpt-codex-connector[bot]
- Path: docs/how-to/bootstrap-operational-bot.md
- Line: 17
- Commit: 86b8528c994ea272046b4ae9654bb13e8031e1d6
- Created: 2026-04-28T19:33:38Z
- Updated: 2026-04-28T19:33:38Z
- URL: https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156689553

```diff
@@ -1,27 +1,32 @@
 # How to bootstrap a new operational bot
 
-> 🚧 **Planned recipe — not written yet.** This stub is a placeholder so the entry in [`docs/how-to/README.md`](./README.md) resolves; the steps below will be filled in.
+**Goal:** add a new bot under `agents/operational/<name>/` with the eight-section common shape, wired to the project's scheduling harness.
 
-**Goal:** add a new scheduled bot under `agents/operational/<name>/` that follows the eight-section common shape and integrates with the project's scheduling harness.
-
-**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation — that should run on a cron, not on demand.
+**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation, alert triage — that should run on a cron, not on demand.
 
 **Prerequisites:**
 
-- _TBD_
+- A clear answer to: what input the bot reads, what output it produces, on what cadence, and what severity scale it uses.
+- An existing bot you can mirror (e.g. [`agents/operational/docs-review-bot/`](../../agents/operational/docs-review-bot/)).
+- Working tree on a topic branch.
 
 ## Steps
 
-1. _TBD_
+1. Pick a slug. Convention — `<area>-<verb>-bot` (e.g. `pr-triage-bot`, `dep-bump-bot`).
+2. Create `agents/operational/<slug>/` with two files: `PROMPT.md` (the source of truth the scheduled run loads) and `README.md` (the contributor-facing docs).
+3. Open [`agents/operational/README.md`](../../agents/operational/README.md) and read the eight-section common shape. The required sections in `PROMPT.md` are — Role, Scope this run, Severity, What to flag, Process, Hard rules, Output, Idempotency, Failure handling, Dry-run mode, Do not.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the canonical eight bot prompt sections**

This step tells readers that `PROMPT.md` must include eleven required sections (including `Severity`, `What to flag`, and `Do not`), but the canonical contract in `agents/operational/README.md` says operational prompts must use exactly eight top-level sections with fixed headings. Following this recipe produces prompts that violate the shared shape and can cause review churn or automation/docs checks to reject new bots because their headings no longer match the required template.

Useful? React with 👍 / 👎.

### Review Comment 3156720917

- Author: Luis85
- Path: docs/how-to/bootstrap-operational-bot.md
- Line: 17
- Commit: 86b8528c994ea272046b4ae9654bb13e8031e1d6
- Created: 2026-04-28T19:40:05Z
- Updated: 2026-04-28T19:40:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156720917

```diff
@@ -1,27 +1,32 @@
 # How to bootstrap a new operational bot
 
-> 🚧 **Planned recipe — not written yet.** This stub is a placeholder so the entry in [`docs/how-to/README.md`](./README.md) resolves; the steps below will be filled in.
+**Goal:** add a new bot under `agents/operational/<name>/` with the eight-section common shape, wired to the project's scheduling harness.
 
-**Goal:** add a new scheduled bot under `agents/operational/<name>/` that follows the eight-section common shape and integrates with the project's scheduling harness.
-
-**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation — that should run on a cron, not on demand.
+**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation, alert triage — that should run on a cron, not on demand.
 
 **Prerequisites:**
 
-- _TBD_
+- A clear answer to: what input the bot reads, what output it produces, on what cadence, and what severity scale it uses.
+- An existing bot you can mirror (e.g. [`agents/operational/docs-review-bot/`](../../agents/operational/docs-review-bot/)).
+- Working tree on a topic branch.
 
 ## Steps
 
-1. _TBD_
+1. Pick a slug. Convention — `<area>-<verb>-bot` (e.g. `pr-triage-bot`, `dep-bump-bot`).
+2. Create `agents/operational/<slug>/` with two files: `PROMPT.md` (the source of truth the scheduled run loads) and `README.md` (the contributor-facing docs).
+3. Open [`agents/operational/README.md`](../../agents/operational/README.md) and read the eight-section common shape. The required sections in `PROMPT.md` are — Role, Scope this run, Severity, What to flag, Process, Hard rules, Output, Idempotency, Failure handling, Dry-run mode, Do not.
```

Addressed in the next commit. Step 3 now lists the eight canonical headings exactly — `## Role`, `## Scope this run`, `## Process`, `## Hard rules`, `## Output`, `## Idempotency`, `## Failure handling`, `## Dry-run mode` — calls out "do not rename," and clarifies that `## Severity` / `## What to flag` / `## Do not` are common additions (e.g. docs-review-bot uses all three) but not part of the eight-section contract. `npm run verify` green locally.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
    "id": 3598093608,
    "node_id": "PR_kwDOSNUxQM7Wdo0o",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
    "number": 39,
    "state": "closed",
    "locked": false,
    "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
    "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T19:30:52Z",
    "updated_at": "2026-04-28T19:47:03Z",
    "closed_at": "2026-04-28T19:47:01Z",
    "merged_at": "2026-04-28T19:47:01Z",
    "merge_commit_sha": "bbe92492ac3bcfe71c8fa2e8e68d6055f062db10",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d8c575250086923364379ae89d76f648523a0568",
    "head": {
      "label": "Luis85:docs/fill-stub-recipes",
      "ref": "docs/fill-stub-recipes",
      "sha": "d8c575250086923364379ae89d76f648523a0568",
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
      "sha": "c4017a4d059f2b83e0cfa32d3d9530d1798b7fb9",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/39"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/d8c575250086923364379ae89d76f648523a0568"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 10,
    "additions": 143,
    "deletions": 100
  },
  "comments": [],
  "events": [
    {
      "id": 24963083053,
      "node_id": "HRDE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-prLQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963083053",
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
      "created_at": "2026-04-28T19:47:03Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "id": 4345697634,
        "node_id": "PR_kwDOSNUxQM7Wdo0o",
        "number": 39,
        "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
        "created_at": "2026-04-28T19:30:52Z",
        "updated_at": "2026-04-28T19:47:03Z",
        "closed_at": "2026-04-28T19:47:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
          "merged_at": "2026-04-28T19:47:01Z"
        },
        "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963081773,
      "node_id": "CE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-pmLQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963081773",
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
      "created_at": "2026-04-28T19:47:01Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "id": 4345697634,
        "node_id": "PR_kwDOSNUxQM7Wdo0o",
        "number": 39,
        "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
        "created_at": "2026-04-28T19:30:52Z",
        "updated_at": "2026-04-28T19:47:03Z",
        "closed_at": "2026-04-28T19:47:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
          "merged_at": "2026-04-28T19:47:01Z"
        },
        "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24963081729,
      "node_id": "ME_lADOSNUxQM8AAAABAwYVYs8AAAAFz-pmAQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24963081729",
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
      "commit_id": "bbe92492ac3bcfe71c8fa2e8e68d6055f062db10",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bbe92492ac3bcfe71c8fa2e8e68d6055f062db10",
      "created_at": "2026-04-28T19:47:01Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "id": 4345697634,
        "node_id": "PR_kwDOSNUxQM7Wdo0o",
        "number": 39,
        "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
        "created_at": "2026-04-28T19:30:52Z",
        "updated_at": "2026-04-28T19:47:03Z",
        "closed_at": "2026-04-28T19:47:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
          "merged_at": "2026-04-28T19:47:01Z"
        },
        "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24962848384,
      "node_id": "REFE_lADOSNUxQM8AAAABAwYVYs8AAAAFz-bWgA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24962848384",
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
      "commit_id": "d8c575250086923364379ae89d76f648523a0568",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d8c575250086923364379ae89d76f648523a0568",
      "created_at": "2026-04-28T19:40:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
        "id": 4345697634,
        "node_id": "PR_kwDOSNUxQM7Wdo0o",
        "number": 39,
        "title": "docs(how-to): fill 9 planned stubs to MVP quality",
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
        "created_at": "2026-04-28T19:30:52Z",
        "updated_at": "2026-04-28T19:47:03Z",
        "closed_at": "2026-04-28T19:47:01Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/39",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/39.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/39.patch",
          "merged_at": "2026-04-28T19:47:01Z"
        },
        "body": "## Summary\n\nEvery 🚧 planned stub introduced in #35 is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.\n\nFilled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):\n\n| Recipe | What it covers |\n|--------|----------------|\n| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |\n| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |\n| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |\n| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |\n| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |\n| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |\n| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |\n| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |\n| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |\n\n[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The \"Stubs older than 90 days…\" promotion-cadence note is dropped because there are no stubs left to age out.\n\n## Test plan\n\n- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.\n- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).\n- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.\n- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.\n- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in #35).\n\n## Out of scope\n\n- Live tutorial validation (deferred to a separate branch as agreed).\n- Recipes beyond the original 9 stubs.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/39/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4191824701,
      "node_id": "PRR_kwDOSNUxQM752is9",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `86b8528c99`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191824701",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191824701"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39"
        }
      },
      "submitted_at": "2026-04-28T19:33:38Z",
      "commit_id": "86b8528c994ea272046b4ae9654bb13e8031e1d6"
    },
    {
      "id": 4191858121,
      "node_id": "PRR_kwDOSNUxQM752q3J",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191858121",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/39#pullrequestreview-4191858121"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39"
        }
      },
      "submitted_at": "2026-04-28T19:40:05Z",
      "commit_id": "d8c575250086923364379ae89d76f648523a0568"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156689553",
      "pull_request_review_id": 4191824701,
      "id": 3156689553,
      "node_id": "PRRC_kwDOSNUxQM68J0KR",
      "diff_hunk": "@@ -1,27 +1,32 @@\n # How to bootstrap a new operational bot\n \n-> 🚧 **Planned recipe — not written yet.** This stub is a placeholder so the entry in [`docs/how-to/README.md`](./README.md) resolves; the steps below will be filled in.\n+**Goal:** add a new bot under `agents/operational/<name>/` with the eight-section common shape, wired to the project's scheduling harness.\n \n-**Goal:** add a new scheduled bot under `agents/operational/<name>/` that follows the eight-section common shape and integrates with the project's scheduling harness.\n-\n-**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation — that should run on a cron, not on demand.\n+**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation, alert triage — that should run on a cron, not on demand.\n \n **Prerequisites:**\n \n-- _TBD_\n+- A clear answer to: what input the bot reads, what output it produces, on what cadence, and what severity scale it uses.\n+- An existing bot you can mirror (e.g. [`agents/operational/docs-review-bot/`](../../agents/operational/docs-review-bot/)).\n+- Working tree on a topic branch.\n \n ## Steps\n \n-1. _TBD_\n+1. Pick a slug. Convention — `<area>-<verb>-bot` (e.g. `pr-triage-bot`, `dep-bump-bot`).\n+2. Create `agents/operational/<slug>/` with two files: `PROMPT.md` (the source of truth the scheduled run loads) and `README.md` (the contributor-facing docs).\n+3. Open [`agents/operational/README.md`](../../agents/operational/README.md) and read the eight-section common shape. The required sections in `PROMPT.md` are — Role, Scope this run, Severity, What to flag, Process, Hard rules, Output, Idempotency, Failure handling, Dry-run mode, Do not.",
      "path": "docs/how-to/bootstrap-operational-bot.md",
      "commit_id": "86b8528c994ea272046b4ae9654bb13e8031e1d6",
      "original_commit_id": "86b8528c994ea272046b4ae9654bb13e8031e1d6",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the canonical eight bot prompt sections**\n\nThis step tells readers that `PROMPT.md` must include eleven required sections (including `Severity`, `What to flag`, and `Do not`), but the canonical contract in `agents/operational/README.md` says operational prompts must use exactly eight top-level sections with fixed headings. Following this recipe produces prompts that violate the shared shape and can cause review churn or automation/docs checks to reject new bots because their headings no longer match the required template.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T19:33:38Z",
      "updated_at": "2026-04-28T19:33:38Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156689553",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156689553"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156689553"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156689553/reactions",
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
      "original_line": 17,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156720917",
      "pull_request_review_id": 4191858121,
      "id": 3156720917,
      "node_id": "PRRC_kwDOSNUxQM68J70V",
      "diff_hunk": "@@ -1,27 +1,32 @@\n # How to bootstrap a new operational bot\n \n-> 🚧 **Planned recipe — not written yet.** This stub is a placeholder so the entry in [`docs/how-to/README.md`](./README.md) resolves; the steps below will be filled in.\n+**Goal:** add a new bot under `agents/operational/<name>/` with the eight-section common shape, wired to the project's scheduling harness.\n \n-**Goal:** add a new scheduled bot under `agents/operational/<name>/` that follows the eight-section common shape and integrates with the project's scheduling harness.\n-\n-**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation — that should run on a cron, not on demand.\n+**When to use:** you have a recurring repo task — drift detection, dep triage, plan reconciliation, alert triage — that should run on a cron, not on demand.\n \n **Prerequisites:**\n \n-- _TBD_\n+- A clear answer to: what input the bot reads, what output it produces, on what cadence, and what severity scale it uses.\n+- An existing bot you can mirror (e.g. [`agents/operational/docs-review-bot/`](../../agents/operational/docs-review-bot/)).\n+- Working tree on a topic branch.\n \n ## Steps\n \n-1. _TBD_\n+1. Pick a slug. Convention — `<area>-<verb>-bot` (e.g. `pr-triage-bot`, `dep-bump-bot`).\n+2. Create `agents/operational/<slug>/` with two files: `PROMPT.md` (the source of truth the scheduled run loads) and `README.md` (the contributor-facing docs).\n+3. Open [`agents/operational/README.md`](../../agents/operational/README.md) and read the eight-section common shape. The required sections in `PROMPT.md` are — Role, Scope this run, Severity, What to flag, Process, Hard rules, Output, Idempotency, Failure handling, Dry-run mode, Do not.",
      "path": "docs/how-to/bootstrap-operational-bot.md",
      "commit_id": "86b8528c994ea272046b4ae9654bb13e8031e1d6",
      "original_commit_id": "86b8528c994ea272046b4ae9654bb13e8031e1d6",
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
      "body": "Addressed in the next commit. Step 3 now lists the eight canonical headings exactly — `## Role`, `## Scope this run`, `## Process`, `## Hard rules`, `## Output`, `## Idempotency`, `## Failure handling`, `## Dry-run mode` — calls out \"do not rename,\" and clarifies that `## Severity` / `## What to flag` / `## Do not` are common additions (e.g. docs-review-bot uses all three) but not part of the eight-section contract. `npm run verify` green locally.",
      "created_at": "2026-04-28T19:40:05Z",
      "updated_at": "2026-04-28T19:40:05Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156720917",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156720917"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/39#discussion_r3156720917"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/39"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3156720917/reactions",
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
      "original_line": 17,
      "side": "RIGHT",
      "in_reply_to_id": 3156689553,
      "author_association": "OWNER",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
