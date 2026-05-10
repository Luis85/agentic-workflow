---
number: 292
kind: issue
type: issue
type_locked: false
title: Block feature work until quality tooling is debt-free
aliases:
  - Block feature work until quality tooling is debt-free
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/292
author: Luis85
labels:
  - area:ci
  - area:scripts
  - P1
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-03T22:28:53Z
updated_at: 2026-05-08T09:29:18Z
closed_at: null
comments_count: 2
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - area:ci
  - area:scripts
  - P1
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/planned
---

# Block feature work until quality tooling is debt-free

Source: https://github.com/Luis85/agentic-workflow/issues/292

## Body

## Blocker

This issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.

## Baseline To Achieve

Success is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:

1. `npm run verify` exits `0`.
2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.
3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.
4. `npm run test:scripts` exits `0`.
5. All checks included by `npm run verify` exit `0`:
   - `check:automation-registry`
   - `check:agents`
   - `check:links`
   - `check:adr-index`
   - `check:commands`
   - `check:script-docs`
   - `check:workflow-docs`
   - `check:product-page`
   - `check:public-surfaces`
   - `check:sites-tokens-mirror`
   - `check:frontmatter`
   - `check:obsidian`
   - `check:obsidian-assets`
   - `check:specs`
   - `check:roadmaps`
   - `check:traceability`
   - `check:token-budget`
6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.
7. The cleanup PR's GitHub Actions checks pass.
8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.

## Clean Means

For this blocker, a check is clean only if:

- the command exits successfully
- there are no tool-reported errors
- there are no tool-reported warnings that represent actionable project debt
- there are no hidden generated-file changes after running the command
- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria

## Scope

Sweep and fix all currently reported issues from the project's verification commands, including but not limited to:

- TypeScript or static type errors
- TypeDoc warnings/errors and broken API documentation references
- ESLint or other linter findings if a lint command or linter configuration is present or added
- formatter drift if a formatter check is present or added
- test failures
- build warnings/errors if a build command is present or added
- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates
- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline

## Acceptance Criteria

- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.
- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.
- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.
- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.
- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.
- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.
- [ ] Confirm CI passes on the cleanup PR.
- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.
- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.

## Policy

No new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.

## Comments

### Comment 4367347639

- Author: Luis85
- Created: 2026-05-03T22:37:48Z
- Updated: 2026-05-03T22:37:48Z
- URL: https://github.com/Luis85/agentic-workflow/issues/292#issuecomment-4367347639

Triage refresh (2026-05-03): labeled this as `P1`, `area:scripts`, and `area:ci` because it blocks current feature work until the local/CI quality baseline is clean.

Current evidence from open PR state: #291 has a failing `Verify` check on head `c301ff1`, while the v0.6 draft PRs #176-#181 currently show green `Verify` checks. The next concrete action remains a cleanup PR/worktree that captures and fixes the full local baseline named in this issue.

### Comment 4405315020

- Author: Luis85
- Created: 2026-05-08T09:29:18Z
- Updated: 2026-05-08T09:29:18Z
- URL: https://github.com/Luis85/agentic-workflow/issues/292#issuecomment-4405315020

Decomposed the current fresh-worktree baseline into child issues from observed failures on 2026-05-08:

1. #356 — Fix Windows `typecheck:sites-tests` bootstrap in `npm run verify`.
2. #357 — Regenerate script API docs for current TypeDoc output.
3. #358 — Remove actionable warnings from script-doc verification.

Baseline evidence from `.worktrees/issue-292-quality-baseline` cut from `origin/develop@09885d3`:

- `npm ci`: pass.
- First `npm run verify`: fails at `typecheck:sites-tests` with `spawnSync npm.cmd EINVAL` while trying to install `sites/` deps.
- `npm run typecheck:scripts`: pass.
- `npm run docs:scripts`: pass but leaves tracked generated docs drift under `docs/scripts/`.
- `npm run test:scripts`: pass with 319 tests when `sites/node_modules/` is absent.
- After manual `npm --prefix sites ci`, `npm run verify` reaches `check:script-docs` and fails on 77 out-of-date generated docs files, while also emitting warnings tracked in #358.

Starting with #356 first.

## Issue Events

```json
[
  {
    "id": 25189827924,
    "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF3W5FVA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189827924",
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
    "created_at": "2026-05-05T18:49:02Z",
    "label": {
      "name": "roadmap:quality-debt-cleanup",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
      "id": 4373159786,
      "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
      "number": 292,
      "title": "Block feature work until quality tooling is debt-free",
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
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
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
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 2,
      "created_at": "2026-05-03T22:28:53Z",
      "updated_at": "2026-05-08T09:29:18Z",
      "closed_at": null,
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
      "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
      },
      "state_reason": null,
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25113520852,
    "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHq1A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520852",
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
    "created_at": "2026-05-03T22:37:25Z",
    "label": {
      "name": "P1",
      "color": "b60205"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
      "id": 4373159786,
      "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
      "number": 292,
      "title": "Block feature work until quality tooling is debt-free",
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
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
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
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 2,
      "created_at": "2026-05-03T22:28:53Z",
      "updated_at": "2026-05-08T09:29:18Z",
      "closed_at": null,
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
      "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
      },
      "state_reason": null,
      "pinned_comment": null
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
    "id": 25113520844,
    "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHqzA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520844",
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
    "created_at": "2026-05-03T22:37:25Z",
    "label": {
      "name": "area:scripts",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
      "id": 4373159786,
      "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
      "number": 292,
      "title": "Block feature work until quality tooling is debt-free",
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
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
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
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 2,
      "created_at": "2026-05-03T22:28:53Z",
      "updated_at": "2026-05-08T09:29:18Z",
      "closed_at": null,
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
      "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
      },
      "state_reason": null,
      "pinned_comment": null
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
    "id": 25113520836,
    "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHqxA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520836",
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
    "created_at": "2026-05-03T22:37:25Z",
    "label": {
      "name": "area:ci",
      "color": "1d76db"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
      "id": 4373159786,
      "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
      "number": 292,
      "title": "Block feature work until quality tooling is debt-free",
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
          "id": 10815538355,
          "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
          "name": "area:ci",
          "color": "1d76db",
          "default": false,
          "description": "CI and automation workflows"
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
          "id": 10845759248,
          "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
          "name": "P1",
          "color": "b60205",
          "default": false,
          "description": "Critical / blocks current release"
        },
        {
          "id": 10872208125,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
          "name": "roadmap:quality-debt-cleanup",
          "color": "22d3ee",
          "default": false,
          "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
        }
      ],
      "state": "open",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 2,
      "created_at": "2026-05-03T22:28:53Z",
      "updated_at": "2026-05-08T09:29:18Z",
      "closed_at": null,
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
      "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
      },
      "state_reason": null,
      "pinned_comment": null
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
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
    "id": 4373159786,
    "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
    "number": 292,
    "title": "Block feature work until quality tooling is debt-free",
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
        "id": 10815538355,
        "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
        "name": "area:ci",
        "color": "1d76db",
        "default": false,
        "description": "CI and automation workflows"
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
        "id": 10845759248,
        "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
        "name": "P1",
        "color": "b60205",
        "default": false,
        "description": "Critical / blocks current release"
      },
      {
        "id": 10872208125,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee",
        "default": false,
        "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
      }
    ],
    "state": "open",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 2,
    "created_at": "2026-05-03T22:28:53Z",
    "updated_at": "2026-05-08T09:29:18Z",
    "closed_at": null,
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
    "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
    "closed_by": null,
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
    },
    "state_reason": null,
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347639",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292#issuecomment-4367347639",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "id": 4367347639,
      "node_id": "IC_kwDOSNUxQM8AAAABBFBvtw",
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
      "created_at": "2026-05-03T22:37:48Z",
      "updated_at": "2026-05-03T22:37:48Z",
      "body": "Triage refresh (2026-05-03): labeled this as `P1`, `area:scripts`, and `area:ci` because it blocks current feature work until the local/CI quality baseline is clean.\n\nCurrent evidence from open PR state: #291 has a failing `Verify` check on head `c301ff1`, while the v0.6 draft PRs #176-#181 currently show green `Verify` checks. The next concrete action remains a cleanup PR/worktree that captures and fixes the full local baseline named in this issue.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367347639/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405315020",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/292#issuecomment-4405315020",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
      "id": 4405315020,
      "node_id": "IC_kwDOSNUxQM8AAAABBpPFzA",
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
      "created_at": "2026-05-08T09:29:18Z",
      "updated_at": "2026-05-08T09:29:18Z",
      "body": "Decomposed the current fresh-worktree baseline into child issues from observed failures on 2026-05-08:\n\n1. #356 — Fix Windows `typecheck:sites-tests` bootstrap in `npm run verify`.\n2. #357 — Regenerate script API docs for current TypeDoc output.\n3. #358 — Remove actionable warnings from script-doc verification.\n\nBaseline evidence from `.worktrees/issue-292-quality-baseline` cut from `origin/develop@09885d3`:\n\n- `npm ci`: pass.\n- First `npm run verify`: fails at `typecheck:sites-tests` with `spawnSync npm.cmd EINVAL` while trying to install `sites/` deps.\n- `npm run typecheck:scripts`: pass.\n- `npm run docs:scripts`: pass but leaves tracked generated docs drift under `docs/scripts/`.\n- `npm run test:scripts`: pass with 319 tests when `sites/node_modules/` is absent.\n- After manual `npm --prefix sites ci`, `npm run verify` reaches `check:script-docs` and fails on 77 out-of-date generated docs files, while also emitting warnings tracked in #358.\n\nStarting with #356 first.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4405315020/reactions",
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
      "id": 25189827924,
      "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF3W5FVA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189827924",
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
      "created_at": "2026-05-05T18:49:02Z",
      "label": {
        "name": "roadmap:quality-debt-cleanup",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
        "id": 4373159786,
        "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
        "number": 292,
        "title": "Block feature work until quality tooling is debt-free",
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
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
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
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 2,
        "created_at": "2026-05-03T22:28:53Z",
        "updated_at": "2026-05-08T09:29:18Z",
        "closed_at": null,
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
        "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
        },
        "state_reason": null,
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25113520852,
      "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHq1A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520852",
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
      "created_at": "2026-05-03T22:37:25Z",
      "label": {
        "name": "P1",
        "color": "b60205"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
        "id": 4373159786,
        "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
        "number": 292,
        "title": "Block feature work until quality tooling is debt-free",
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
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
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
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 2,
        "created_at": "2026-05-03T22:28:53Z",
        "updated_at": "2026-05-08T09:29:18Z",
        "closed_at": null,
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
        "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
        },
        "state_reason": null,
        "pinned_comment": null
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
      "id": 25113520844,
      "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHqzA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520844",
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
      "created_at": "2026-05-03T22:37:25Z",
      "label": {
        "name": "area:scripts",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
        "id": 4373159786,
        "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
        "number": 292,
        "title": "Block feature work until quality tooling is debt-free",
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
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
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
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 2,
        "created_at": "2026-05-03T22:28:53Z",
        "updated_at": "2026-05-08T09:29:18Z",
        "closed_at": null,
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
        "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
        },
        "state_reason": null,
        "pinned_comment": null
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
      "id": 25113520836,
      "node_id": "LE_lADOSNUxQM8AAAABBKkfas8AAAAF2OHqxA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25113520836",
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
      "created_at": "2026-05-03T22:37:25Z",
      "label": {
        "name": "area:ci",
        "color": "1d76db"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/292",
        "id": 4373159786,
        "node_id": "I_kwDOSNUxQM8AAAABBKkfag",
        "number": 292,
        "title": "Block feature work until quality tooling is debt-free",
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
            "id": 10815538355,
            "node_id": "LA_kwDOSNUxQM8AAAAChKgEsw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/area:ci",
            "name": "area:ci",
            "color": "1d76db",
            "default": false,
            "description": "CI and automation workflows"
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
            "id": 10845759248,
            "node_id": "LA_kwDOSNUxQM8AAAAChnUnEA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/P1",
            "name": "P1",
            "color": "b60205",
            "default": false,
            "description": "Critical / blocks current release"
          },
          {
            "id": 10872208125,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6_Q",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:quality-debt-cleanup",
            "name": "roadmap:quality-debt-cleanup",
            "color": "22d3ee",
            "default": false,
            "description": "Burn down quality debt — verify gate green, Vitest, project-review carry-forwards"
          }
        ],
        "state": "open",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 2,
        "created_at": "2026-05-03T22:28:53Z",
        "updated_at": "2026-05-08T09:29:18Z",
        "closed_at": null,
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
        "body": "## Blocker\n\nThis issue blocks new feature work until the project has a clean local and CI quality baseline. The goal is to sweep all current issues, warnings, and errors from type checking, TypeDoc, linting, formatting, tests, and related verification tooling so future work starts from a debt-free environment.\n\n## Baseline To Achieve\n\nSuccess is testable only when the following baseline is true from a fresh topic worktree created from the integration branch and installed with `npm ci`:\n\n1. `npm run verify` exits `0`.\n2. `npm run typecheck:scripts` exits `0` with no TypeScript errors.\n3. `npm run docs:scripts` exits `0` with no TypeDoc errors or warnings.\n4. `npm run test:scripts` exits `0`.\n5. All checks included by `npm run verify` exit `0`:\n   - `check:automation-registry`\n   - `check:agents`\n   - `check:links`\n   - `check:adr-index`\n   - `check:commands`\n   - `check:script-docs`\n   - `check:workflow-docs`\n   - `check:product-page`\n   - `check:public-surfaces`\n   - `check:sites-tokens-mirror`\n   - `check:frontmatter`\n   - `check:obsidian`\n   - `check:obsidian-assets`\n   - `check:specs`\n   - `check:roadmaps`\n   - `check:traceability`\n   - `check:token-budget`\n6. Running the full gate does not leave generated-output drift. `git status --short` after verification must show no changed tracked files caused by verification.\n7. The cleanup PR's GitHub Actions checks pass.\n8. Any newly discovered quality command that is expected to be part of the project gate is either added to the baseline or recorded as a separate follow-up issue before this blocker closes.\n\n## Clean Means\n\nFor this blocker, a check is clean only if:\n\n- the command exits successfully\n- there are no tool-reported errors\n- there are no tool-reported warnings that represent actionable project debt\n- there are no hidden generated-file changes after running the command\n- any intentional exception is documented in a separate issue with owner, rationale, reproduction command, and acceptance criteria\n\n## Scope\n\nSweep and fix all currently reported issues from the project's verification commands, including but not limited to:\n\n- TypeScript or static type errors\n- TypeDoc warnings/errors and broken API documentation references\n- ESLint or other linter findings if a lint command or linter configuration is present or added\n- formatter drift if a formatter check is present or added\n- test failures\n- build warnings/errors if a build command is present or added\n- markdown, link, spell, or docs checks included in `npm run verify` or repository-specific gates\n- stale suppressions, TODO debt, or configuration drift discovered while restoring a clean baseline\n\n## Acceptance Criteria\n\n- [ ] Create the cleanup branch/worktree from the integration branch and install with `npm ci`.\n- [ ] Run `npm run verify`, `npm run typecheck:scripts`, `npm run docs:scripts`, and `npm run test:scripts`; capture the initial failures and warnings in the PR body or linked notes.\n- [ ] Fix all reported type checking, TypeDoc, lint, format, test, build, and docs-check failures in scope.\n- [ ] Re-run `npm run verify` and confirm it passes with exit code `0`.\n- [ ] Re-run `npm run docs:scripts` and confirm TypeDoc passes with no errors or actionable warnings.\n- [ ] Confirm `git status --short` has no tracked generated-output drift after verification.\n- [ ] Confirm CI passes on the cleanup PR.\n- [ ] Update any relevant docs, workflow state, or quality notes if the verification process itself changes.\n- [ ] Document any deliberately deferred item as a separate issue before closing this blocker.\n\n## Policy\n\nNo new feature implementation should proceed while this issue remains open, except work required to resolve this blocker or urgent production/security fixes explicitly approved by the human maintainer.",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/292/timeline",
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
        },
        "state_reason": null,
        "pinned_comment": null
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
  ]
}
```

</details>
