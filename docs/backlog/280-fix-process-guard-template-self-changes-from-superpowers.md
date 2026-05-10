---
number: 280
kind: pull-request
type: pull-request
type_locked: false
title: "fix(process): guard template-self changes from superpowers brainstorm bypass"
aliases:
  - "fix(process): guard template-self changes from superpowers brainstorm bypass"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/280
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T19:18:37Z
updated_at: 2026-05-03T20:28:33Z
closed_at: 2026-05-03T20:28:31Z
comments_count: 8
events_count: 11
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T20:28:31Z
merge_commit_sha: 7f5b82ed2fc885422e0df298d5bf84f88eed758c
base_ref: main
head_ref: fix/258-template-self-routing-guard
review_count: 9
review_comments_count: 9
commit_count: 9
changed_files: 5
additions: 115
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# fix(process): guard template-self changes from superpowers brainstorm bypass

Source: https://github.com/Luis85/agentic-workflow/pull/280

## Body

## Summary

- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.
- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new "When to invoke" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.
- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.

## Test plan

- [x] `npm run check:agents` passes — SKILL.md frontmatter valid
- [x] `npm run check:specs` passes — workflow-state.md conforms
- [x] `npm run check:content` passes — all content checks green
- [x] `npm run check:workflow` passes — all workflow checks green
- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)
- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md "When to invoke" section appears in the loaded skill
- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message

Closes #258

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4366963115

- Author: Luis85
- Created: 2026-05-03T19:21:51Z
- Updated: 2026-05-03T19:21:51Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366963115

Addressed: hook now reads `json.load(sys.stdin)` and extracts `tool_input.command` per the documented Claude Code hook contract. Pushed as 6fec127.

### Comment 4366971406

- Author: Luis85
- Created: 2026-05-03T19:26:18Z
- Updated: 2026-05-03T19:26:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366971406

Addressed: replaced anchored regex with plain `grep -q 'git commit'` — catches all forms including env-var-prefixed and wrapper invocations. Pushed as a5c358f.

### Comment 4366984112

- Author: Luis85
- Created: 2026-05-03T19:32:49Z
- Updated: 2026-05-03T19:32:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366984112

Addressed: replaced `grep -q 'git commit'` with `grep -qE 'git\b[^|;&\n]*\s+commit\b'`. Matches `git -C . commit`, `git --git-dir=x commit`, and all global-option forms. `[^|;&\n]*` prevents cross-separator matches; `\s+commit\b` avoids `--grep=commit` false positives. Pushed as 28ebf97.

### Comment 4366997371

- Author: Luis85
- Created: 2026-05-03T19:39:07Z
- Updated: 2026-05-03T19:39:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366997371

Addressed: removed `\n` from the character class — JSON decodes it to a literal newline before bash runs the command, breaking the grep pattern. Hook command strings don't contain literal newlines so `[^|;&]` is sufficient. Pushed as ac15d4d.

### Comment 4367010549

- Author: Luis85
- Created: 2026-05-03T19:46:18Z
- Updated: 2026-05-03T19:46:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367010549

Addressed: changed to `(^|[|;&]\s*)([A-Z_]+=\S+\s+)*git\b[^|;&]*\s+commit\b`. Anchors match to command-start positions (start of string or after a shell separator), with optional env-var prefix support. `echo "git commit"` and `rg "git commit" README` no longer match; `git -C . commit`, `GIT_EDITOR=vim git commit`, and `git log && git commit` all still match. Verified with Python regex spot-check. Pushed as c2f6800.

### Comment 4367019119

- Author: Luis85
- Created: 2026-05-03T19:50:44Z
- Updated: 2026-05-03T19:50:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367019119

Addressed: widened env-var prefix from `[A-Z_]+=` to `[A-Za-z_][A-Za-z0-9_]*=` — covers all valid shell identifiers including lowercase (`foo=1 git commit` now matches). All 9 spot-check cases pass. Pushed as 798cece.

### Comment 4367070570

- Author: Luis85
- Created: 2026-05-03T20:13:11Z
- Updated: 2026-05-03T20:13:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367070570

**P1 (compound commands) addressed in 7ca1c62.**

Rewrote the hook as a single Python script. Approach:

1. Strip all shell-quoted strings from the command first — using `chr(34)` / `chr(39)` (double/single quote chars) to avoid JSON→bash→Python quoting conflicts. This removes `echo "git commit"`, `rg 'git commit'`, etc. before any pattern matching.

2. Search the cleaned string with `\bgit\b[^|]*\scommit\b`. With quoted substrings gone, patterns like `if true; then git commit -m x; fi` and `(git commit -m x)` now match correctly.

The 14-case spot-check from the previous session verified: compound-command forms ✓ blocked, false positives from quoted mentions ✓ not blocked. `npm run verify` green.

Also fixed a token-budget regression in the same commit: condensed the AGENTS.md template-self routing rule to fit within the 20 480 B always-loaded chain cap (was 21 655 B).

### Comment 4367070923

- Author: Luis85
- Created: 2026-05-03T20:13:17Z
- Updated: 2026-05-03T20:13:17Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367070923

@codex review

## Issue Events

```json
[
  {
    "id": 25112188976,
    "node_id": "HRDE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2YMA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188976",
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
    "created_at": "2026-05-03T20:28:32Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112188680,
    "node_id": "CE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2XCA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188680",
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
    "created_at": "2026-05-03T20:28:31Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112188668,
    "node_id": "ME_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2W_A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188668",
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
    "commit_id": "7f5b82ed2fc885422e0df298d5bf84f88eed758c",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7f5b82ed2fc885422e0df298d5bf84f88eed758c",
    "created_at": "2026-05-03T20:28:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112003022,
    "node_id": "SE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MrBzg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112003022",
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
    "created_at": "2026-05-03T20:13:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112003001,
    "node_id": "MEE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MrBuQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112003001",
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
    "created_at": "2026-05-03T20:13:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111756442,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2Mb-mg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111756442",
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
    "commit_id": "798cece84b330df0ab362b72689a73217e212638",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/798cece84b330df0ab362b72689a73217e212638",
    "created_at": "2026-05-03T19:50:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111710833,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MZMcQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111710833",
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
    "commit_id": "c2f68005e6aba04eda961d3a983d68eae13f64e1",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c2f68005e6aba04eda961d3a983d68eae13f64e1",
    "created_at": "2026-05-03T19:46:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111635251,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MUlMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111635251",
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
    "commit_id": "ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
    "created_at": "2026-05-03T19:38:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111565954,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MQWgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111565954",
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
    "commit_id": "28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
    "created_at": "2026-05-03T19:32:42Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111498739,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MMP8w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111498739",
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
    "commit_id": "a5c358f14a2ca06efda43498e03d955c92a03c81",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a5c358f14a2ca06efda43498e03d955c92a03c81",
    "created_at": "2026-05-03T19:26:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111453162,
    "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MJd6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111453162",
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
    "commit_id": "6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
    "created_at": "2026-05-03T19:21:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
      "id": 4372723788,
      "node_id": "PR_kwDOSNUxQM7X0G57",
      "number": 280,
      "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
      "created_at": "2026-05-03T19:18:37Z",
      "updated_at": "2026-05-03T20:28:33Z",
      "closed_at": "2026-05-03T20:28:31Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
        "merged_at": "2026-05-03T20:28:31Z"
      },
      "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216722456

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 8fbb7ed282456d9aa2cf5b15e57cd6dfa945d151
- Submitted: 2026-05-03T19:20:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216722456


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `8fbb7ed282`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216726397

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 6fec127fffd581f903a0336e9bc25a0d1f6a59ae
- Submitted: 2026-05-03T19:24:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216726397


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `6fec127fff`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216730180

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a5c358f14a2ca06efda43498e03d955c92a03c81
- Submitted: 2026-05-03T19:28:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216730180


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a5c358f14a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216737499

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 28ebf9783ba179c97b6d7bf3bf48897a6de5d156
- Submitted: 2026-05-03T19:36:00Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216737499


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `28ebf9783b`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216743063

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e
- Submitted: 2026-05-03T19:41:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216743063


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ac15d4d850`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216750633

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: c2f68005e6aba04eda961d3a983d68eae13f64e1
- Submitted: 2026-05-03T19:49:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216750633


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `c2f68005e6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216754860

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 798cece84b330df0ab362b72689a73217e212638
- Submitted: 2026-05-03T19:53:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216754860


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `798cece84b`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216778162

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7ca1c62126ab14621114f04898153edb42653b1a
- Submitted: 2026-05-03T20:15:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216778162


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7ca1c62126`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216787706

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 466ca68c57601eb9cc61e85711fe3860594dbe90
- Submitted: 2026-05-03T20:23:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216787706


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `466ca68c57`
    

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

### Review Comment 3178631187

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 8fbb7ed282456d9aa2cf5b15e57cd6dfa945d151
- Created: 2026-05-03T19:20:05Z
- Updated: 2026-05-03T19:20:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178631187

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json,os; d=json.loads(os.environ.get(\"CLAUDE_TOOL_INPUT\",\"{}\")); print(d.get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE '(^|[;&|])\\s*git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Read hook input from stdin before enforcing branch guard**

The new `PreToolUse` hook never inspects the Bash command payload Claude actually sends, so the `git commit` block on `main`/`develop` is effectively bypassed. Claude hook input is provided as JSON on stdin with the command at `tool_input.command`; this script instead reads an undocumented `CLAUDE_TOOL_INPUT` env var and looks for a top-level `command`, which resolves to empty in the documented input shape. As a result, the `grep ... git commit` check exits early and commits are not blocked.

Useful? React with 👍 / 👎.

### Review Comment 3178636503

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 6fec127fffd581f903a0336e9bc25a0d1f6a59ae
- Created: 2026-05-03T19:24:19Z
- Updated: 2026-05-03T19:24:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178636503

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE '(^|[;&|])\\s*git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Match prefixed git commit forms in branch guard**

The new `PreToolUse` branch guard only checks `(^|[;&|])\s*git commit`, so it misses valid commit invocations that are prefixed by assignments or wrappers (for example `GIT_EDITOR=true git commit -m ...` or `timeout 30 git commit ...`). In those cases the hook exits early and allows commits on `main`/`develop`, which defeats the policy this change is intended to enforce. This is reproducible on any environment where Claude emits prefixed commands, and Claude’s own hook docs call out these forms as normal Bash subcommands.

Useful? React with 👍 / 👎.

### Review Comment 3178641732

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: a5c358f14a2ca06efda43498e03d955c92a03c81
- Created: 2026-05-03T19:28:30Z
- Updated: 2026-05-03T19:28:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178641732

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -q 'git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block git commits when options appear before subcommand**

The new branch guard only matches the literal text `git commit`, so valid commit invocations like `git -C . commit -m ...` (or other `git <global-option> commit ...` forms) do not trigger the check and exit before the main/develop block runs. In those cases, commits on protected branches still go through, which defeats the policy this hook was added to enforce.

Useful? React with 👍 / 👎.

### Review Comment 3178650955

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 28ebf9783ba179c97b6d7bf3bf48897a6de5d156
- Created: 2026-05-03T19:36:01Z
- Updated: 2026-05-03T19:36:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178650955

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE 'git\\b[^|;&\n]*\\s+commit\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Escape newline in grep pattern for branch guard**

The hook command uses `\n` inside a JSON string (`'git\\b[^|;&\n]*\\s+commit\\b'`), which JSON decodes into a literal newline before Bash runs it. That newline splits the grep pattern, producing `grep: Unmatched [` (exit code 2); because the script then does `grep ... || exit 0`, it exits early and never reaches the `main`/`develop` branch check. In practice this means `git commit` on protected branches is still allowed, so the new guard is ineffective.

Useful? React with 👍 / 👎.

### Review Comment 3178657595

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e
- Created: 2026-05-03T19:41:33Z
- Updated: 2026-05-03T19:41:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178657595

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE 'git\\b[^|;&]*\\s+commit\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Match executable git commit calls only**

The branch guard currently greps the raw Bash string for `git ... commit`, so on `main`/`develop` it also blocks harmless commands that merely mention that text (for example `rg "git commit" README.md` or `echo "git commit"`). This creates false positives and can prevent normal read-only workflow on protected branches even when no commit would run. Restrict the check to parsed Bash subcommands (for example via a hook `if` rule) so only actual `git commit` executions are denied.

Useful? React with 👍 / 👎.

### Review Comment 3178667282

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: c2f68005e6aba04eda961d3a983d68eae13f64e1
- Created: 2026-05-03T19:49:03Z
- Updated: 2026-05-03T19:49:03Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178667282

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE '(^|[|;&]\\s*)([A-Z_]+=\\S+\\s+)*git\\b[^|;&]*\\s+commit\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept lowercase env prefixes in git-commit branch guard**

The new `PreToolUse` guard still allows commits on `main`/`develop` when the command uses a lowercase env prefix (for example, `foo=1 git commit -m "..."`). The regex only permits prefixes matching `[A-Z_]+=...`, so these valid shell forms fail the match and hit `exit 0` before the branch check runs. Fresh evidence in this commit is the hard-coded uppercase character class in the added hook pattern, which makes the protection trivially bypassable for prefixed commits.

Useful? React with 👍 / 👎.

### Review Comment 3178672956

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 798cece84b330df0ab362b72689a73217e212638
- Created: 2026-05-03T19:53:31Z
- Updated: 2026-05-03T19:53:31Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178672956

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\"tool_input\",{}).get(\"command\",\"\"))' 2>/dev/null || echo ''); echo \"$cmd\" | grep -qE '(^|[|;&]\\s*)([A-Za-z_][A-Za-z0-9_]*=\\S+\\s+)*git\\b[^|;&]*\\s+commit\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \"$branch\" != \"main\" ] && [ \"$branch\" != \"develop\" ] && exit 0; echo \"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\"; exit 2"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Detect commits inside Bash compound commands**

The guard regex only matches `git ... commit` when it appears at the start of the command string (or right after `|`, `;`, or `&`), so valid Bash forms like `if true; then git commit -m x; fi` or `(git commit -m x)` are missed and hit `exit 0` before the branch check runs. Bash explicitly allows `if COMMANDS; then COMMANDS; fi` (`help if`), so this is a real bypass path on `main`/`develop` rather than a theoretical edge case.

Useful? React with 👍 / 👎.

### Review Comment 3178700099

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 466ca68c57601eb9cc61e85711fe3860594dbe90
- Created: 2026-05-03T20:15:37Z
- Updated: 2026-05-03T20:15:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178700099

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "python3 -c 'import sys,json,re,subprocess; d=json.load(sys.stdin); cmd=d.get(\"tool_input\",{}).get(\"command\",\"\"); dq=chr(34); sq=chr(39); cleaned=re.sub(dq+r\"[^\"+dq+r\"]*\"+dq+r\"|\"+sq+r\"[^\"+sq+r\"]*\"+sq,\"\",cmd); re.search(r\"\\bgit\\b[^|]*\\scommit\\b\",cleaned) or sys.exit(0); b=subprocess.run([\"git\",\"symbolic-ref\",\"--short\",\"HEAD\"],capture_output=True,text=True).stdout.strip(); b in(\"main\",\"develop\") and (print(\"[branch-guard] Commit on\",repr(b),\"blocked. Use a topic branch.\") or sys.exit(2))' 2>/dev/null || exit 0"
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve nonzero exit from branch-guard hook**

The `PreToolUse` guard never blocks commits because the command ends with `|| exit 0`: when the Python snippet intentionally exits `2` on `main`/`develop`, the shell immediately converts that to success, so Claude treats the hook as allowed and runs `git commit` anyway. This breaks the new local-deny control in exactly the scenario it is meant to protect (direct commits on protected branches); per Claude hooks behavior, blocking depends on propagating a nonzero/deny outcome, so the fallback should not unconditionally force exit `0`.

Useful? React with 👍 / 👎.

### Review Comment 3178711737

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 100
- Commit: 466ca68c57601eb9cc61e85711fe3860594dbe90
- Created: 2026-05-03T20:23:49Z
- Updated: 2026-05-03T20:23:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178711737

```diff
@@ -90,6 +90,17 @@
           }
         ]
       }
+    ],
+    "PreToolUse": [
+      {
+        "matcher": "Bash",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "python3 -c 'import sys,json,re,subprocess; d=json.load(sys.stdin); cmd=d.get(\"tool_input\",{}).get(\"command\",\"\"); dq=chr(34); sq=chr(39); cleaned=re.sub(dq+r\"[^\"+dq+r\"]*\"+dq+r\"|\"+sq+r\"[^\"+sq+r\"]*\"+sq,\"\",cmd); re.search(r\"\\bgit\\b[^|]*\\scommit\\b\",cleaned) or sys.exit(0); b=subprocess.run([\"git\",\"symbolic-ref\",\"--short\",\"HEAD\"],capture_output=True,text=True).stdout.strip(); b in(\"main\",\"develop\") and (print(\"[branch-guard] Commit on\",repr(b),\"blocked. Use a topic branch.\") or sys.exit(2))' 2>/dev/null || exit 0"
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Check branch in the same repo as the commit target**

The branch guard computes `b` with `git symbolic-ref --short HEAD` in the hook process’s current directory, but it never resolves the repository that the intercepted command will actually commit to. A command like `git -C /path/to/repo commit ...` (or other repo-targeting forms) can therefore be evaluated against the wrong branch, allowing commits to `main`/`develop` in the target repo when the hook cwd is on a different branch. Parse the commit command’s repo context before checking `HEAD` so the guard applies to the same repository being committed.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
    "id": 3620761211,
    "node_id": "PR_kwDOSNUxQM7X0G57",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
    "number": 280,
    "state": "closed",
    "locked": false,
    "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
    "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T19:18:37Z",
    "updated_at": "2026-05-03T20:28:33Z",
    "closed_at": "2026-05-03T20:28:31Z",
    "merged_at": "2026-05-03T20:28:31Z",
    "merge_commit_sha": "7f5b82ed2fc885422e0df298d5bf84f88eed758c",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/466ca68c57601eb9cc61e85711fe3860594dbe90",
    "head": {
      "label": "Luis85:fix/258-template-self-routing-guard",
      "ref": "fix/258-template-self-routing-guard",
      "sha": "466ca68c57601eb9cc61e85711fe3860594dbe90",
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
      "sha": "5ae0eb53a6b5ea49c5744abf003fa1018f6425db",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/280"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/466ca68c57601eb9cc61e85711fe3860594dbe90"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 9,
    "changed_files": 5,
    "additions": 115,
    "deletions": 1
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366963115",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366963115",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4366963115,
      "node_id": "IC_kwDOSNUxQM8AAAABBEqRqw",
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
      "created_at": "2026-05-03T19:21:51Z",
      "updated_at": "2026-05-03T19:21:51Z",
      "body": "Addressed: hook now reads `json.load(sys.stdin)` and extracts `tool_input.command` per the documented Claude Code hook contract. Pushed as 6fec127.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366963115/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366971406",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366971406",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4366971406,
      "node_id": "IC_kwDOSNUxQM8AAAABBEqyDg",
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
      "created_at": "2026-05-03T19:26:18Z",
      "updated_at": "2026-05-03T19:26:18Z",
      "body": "Addressed: replaced anchored regex with plain `grep -q 'git commit'` — catches all forms including env-var-prefixed and wrapper invocations. Pushed as a5c358f.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366971406/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366984112",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366984112",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4366984112,
      "node_id": "IC_kwDOSNUxQM8AAAABBErjsA",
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
      "created_at": "2026-05-03T19:32:49Z",
      "updated_at": "2026-05-03T19:32:49Z",
      "body": "Addressed: replaced `grep -q 'git commit'` with `grep -qE 'git\\b[^|;&\\n]*\\s+commit\\b'`. Matches `git -C . commit`, `git --git-dir=x commit`, and all global-option forms. `[^|;&\\n]*` prevents cross-separator matches; `\\s+commit\\b` avoids `--grep=commit` false positives. Pushed as 28ebf97.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366984112/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366997371",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4366997371",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4366997371,
      "node_id": "IC_kwDOSNUxQM8AAAABBEsXew",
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
      "created_at": "2026-05-03T19:39:07Z",
      "updated_at": "2026-05-03T19:39:07Z",
      "body": "Addressed: removed `\\n` from the character class — JSON decodes it to a literal newline before bash runs the command, breaking the grep pattern. Hook command strings don't contain literal newlines so `[^|;&]` is sufficient. Pushed as ac15d4d.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366997371/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367010549",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367010549",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4367010549,
      "node_id": "IC_kwDOSNUxQM8AAAABBEtK9Q",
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
      "created_at": "2026-05-03T19:46:18Z",
      "updated_at": "2026-05-03T19:46:18Z",
      "body": "Addressed: changed to `(^|[|;&]\\s*)([A-Z_]+=\\S+\\s+)*git\\b[^|;&]*\\s+commit\\b`. Anchors match to command-start positions (start of string or after a shell separator), with optional env-var prefix support. `echo \"git commit\"` and `rg \"git commit\" README` no longer match; `git -C . commit`, `GIT_EDITOR=vim git commit`, and `git log && git commit` all still match. Verified with Python regex spot-check. Pushed as c2f6800.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367010549/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367019119",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367019119",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4367019119,
      "node_id": "IC_kwDOSNUxQM8AAAABBEtsbw",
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
      "created_at": "2026-05-03T19:50:44Z",
      "updated_at": "2026-05-03T19:50:44Z",
      "body": "Addressed: widened env-var prefix from `[A-Z_]+=` to `[A-Za-z_][A-Za-z0-9_]*=` — covers all valid shell identifiers including lowercase (`foo=1 git commit` now matches). All 9 spot-check cases pass. Pushed as 798cece.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367019119/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367070570",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367070570",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4367070570,
      "node_id": "IC_kwDOSNUxQM8AAAABBEw1ag",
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
      "created_at": "2026-05-03T20:13:11Z",
      "updated_at": "2026-05-03T20:13:11Z",
      "body": "**P1 (compound commands) addressed in 7ca1c62.**\n\nRewrote the hook as a single Python script. Approach:\n\n1. Strip all shell-quoted strings from the command first — using `chr(34)` / `chr(39)` (double/single quote chars) to avoid JSON→bash→Python quoting conflicts. This removes `echo \"git commit\"`, `rg 'git commit'`, etc. before any pattern matching.\n\n2. Search the cleaned string with `\\bgit\\b[^|]*\\scommit\\b`. With quoted substrings gone, patterns like `if true; then git commit -m x; fi` and `(git commit -m x)` now match correctly.\n\nThe 14-case spot-check from the previous session verified: compound-command forms ✓ blocked, false positives from quoted mentions ✓ not blocked. `npm run verify` green.\n\nAlso fixed a token-budget regression in the same commit: condensed the AGENTS.md template-self routing rule to fit within the 20 480 B always-loaded chain cap (was 21 655 B).",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367070570/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367070923",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#issuecomment-4367070923",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
      "id": 4367070923,
      "node_id": "IC_kwDOSNUxQM8AAAABBEw2yw",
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
      "created_at": "2026-05-03T20:13:17Z",
      "updated_at": "2026-05-03T20:13:17Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4367070923/reactions",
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
    }
  ],
  "events": [
    {
      "id": 25112188976,
      "node_id": "HRDE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2YMA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188976",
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
      "created_at": "2026-05-03T20:28:32Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112188680,
      "node_id": "CE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2XCA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188680",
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
      "created_at": "2026-05-03T20:28:31Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112188668,
      "node_id": "ME_lADOSNUxQM8AAAABBKJ4TM8AAAAF2M2W_A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112188668",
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
      "commit_id": "7f5b82ed2fc885422e0df298d5bf84f88eed758c",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7f5b82ed2fc885422e0df298d5bf84f88eed758c",
      "created_at": "2026-05-03T20:28:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112003022,
      "node_id": "SE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MrBzg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112003022",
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
      "created_at": "2026-05-03T20:13:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112003001,
      "node_id": "MEE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MrBuQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112003001",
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
      "created_at": "2026-05-03T20:13:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111756442,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2Mb-mg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111756442",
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
      "commit_id": "798cece84b330df0ab362b72689a73217e212638",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/798cece84b330df0ab362b72689a73217e212638",
      "created_at": "2026-05-03T19:50:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111710833,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MZMcQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111710833",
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
      "commit_id": "c2f68005e6aba04eda961d3a983d68eae13f64e1",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/c2f68005e6aba04eda961d3a983d68eae13f64e1",
      "created_at": "2026-05-03T19:46:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111635251,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MUlMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111635251",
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
      "commit_id": "ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
      "created_at": "2026-05-03T19:38:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111565954,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MQWgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111565954",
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
      "commit_id": "28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
      "created_at": "2026-05-03T19:32:42Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111498739,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MMP8w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111498739",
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
      "commit_id": "a5c358f14a2ca06efda43498e03d955c92a03c81",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a5c358f14a2ca06efda43498e03d955c92a03c81",
      "created_at": "2026-05-03T19:26:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111453162,
      "node_id": "REFE_lADOSNUxQM8AAAABBKJ4TM8AAAAF2MJd6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111453162",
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
      "commit_id": "6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
      "created_at": "2026-05-03T19:21:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
        "id": 4372723788,
        "node_id": "PR_kwDOSNUxQM7X0G57",
        "number": 280,
        "title": "fix(process): guard template-self changes from superpowers brainstorm bypass",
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
        "created_at": "2026-05-03T19:18:37Z",
        "updated_at": "2026-05-03T20:28:33Z",
        "closed_at": "2026-05-03T20:28:31Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/280",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/280.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/280.patch",
          "merged_at": "2026-05-03T20:28:31Z"
        },
        "body": "## Summary\n\n- **Option A**: `CLAUDE.md` and `AGENTS.md` now carry explicit routing rules — template-self changes touching `docs/`, `.claude/`, `scripts/`, `templates/`, `memory/`, `AGENTS.md`, or `CLAUDE.md` must route through `/specorator:update` *before* any generic brainstorming or planning skill fires.\n- **Option D**: `specorator-improvement` SKILL.md `description` frontmatter updated with `TRIGGER`/`SKIP` keyword block; new \"When to invoke\" section added with explicit trigger phrases (`new track`, `new agent`, `new skill`, `new workflow`, etc.) so the skill auto-fires ahead of brainstorming for template-self work.\n- **Comment remediation**: adds a `PreToolUse` Bash hook in `.claude/settings.json` that refuses `git commit` when `HEAD` is `main` or `develop`, providing local-deny to mirror the existing push-deny.\n\n## Test plan\n\n- [x] `npm run check:agents` passes — SKILL.md frontmatter valid\n- [x] `npm run check:specs` passes — workflow-state.md conforms\n- [x] `npm run check:content` passes — all content checks green\n- [x] `npm run check:workflow` passes — all workflow checks green\n- [x] Pre-existing test-ordering failure in `npm run test:scripts` confirmed unrelated to this change (passes in isolation)\n- [ ] Manual: invoke `/specorator:update` for a template-self task and confirm SKILL.md \"When to invoke\" section appears in the loaded skill\n- [ ] Manual: attempt `git commit` on `main` and confirm PreToolUse hook blocks with `[branch-guard]` message\n\nCloses #258\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/280/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216722456,
      "node_id": "PRR_kwDOSNUxQM77VhQY",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `8fbb7ed282`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216722456",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216722456"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:20:05Z",
      "commit_id": "8fbb7ed282456d9aa2cf5b15e57cd6dfa945d151"
    },
    {
      "id": 4216726397,
      "node_id": "PRR_kwDOSNUxQM77ViN9",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `6fec127fff`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216726397",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216726397"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:24:18Z",
      "commit_id": "6fec127fffd581f903a0336e9bc25a0d1f6a59ae"
    },
    {
      "id": 4216730180,
      "node_id": "PRR_kwDOSNUxQM77VjJE",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a5c358f14a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216730180",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216730180"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:28:30Z",
      "commit_id": "a5c358f14a2ca06efda43498e03d955c92a03c81"
    },
    {
      "id": 4216737499,
      "node_id": "PRR_kwDOSNUxQM77Vk7b",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `28ebf9783b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216737499",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216737499"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:36:00Z",
      "commit_id": "28ebf9783ba179c97b6d7bf3bf48897a6de5d156"
    },
    {
      "id": 4216743063,
      "node_id": "PRR_kwDOSNUxQM77VmSX",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ac15d4d850`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216743063",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216743063"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:41:33Z",
      "commit_id": "ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e"
    },
    {
      "id": 4216750633,
      "node_id": "PRR_kwDOSNUxQM77VoIp",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `c2f68005e6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216750633",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216750633"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:49:03Z",
      "commit_id": "c2f68005e6aba04eda961d3a983d68eae13f64e1"
    },
    {
      "id": 4216754860,
      "node_id": "PRR_kwDOSNUxQM77VpKs",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `798cece84b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216754860",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216754860"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T19:53:31Z",
      "commit_id": "798cece84b330df0ab362b72689a73217e212638"
    },
    {
      "id": 4216778162,
      "node_id": "PRR_kwDOSNUxQM77Vu2y",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7ca1c62126`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216778162",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216778162"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T20:15:37Z",
      "commit_id": "7ca1c62126ab14621114f04898153edb42653b1a"
    },
    {
      "id": 4216787706,
      "node_id": "PRR_kwDOSNUxQM77VxL6",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `466ca68c57`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216787706",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#pullrequestreview-4216787706"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "submitted_at": "2026-05-03T20:23:49Z",
      "commit_id": "466ca68c57601eb9cc61e85711fe3860594dbe90"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178631187",
      "pull_request_review_id": 4216722456,
      "id": 3178631187,
      "node_id": "PRRC_kwDOSNUxQM69dhAT",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json,os; d=json.loads(os.environ.get(\\\"CLAUDE_TOOL_INPUT\\\",\\\"{}\\\")); print(d.get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE '(^|[;&|])\\\\s*git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "8fbb7ed282456d9aa2cf5b15e57cd6dfa945d151",
      "original_commit_id": "8fbb7ed282456d9aa2cf5b15e57cd6dfa945d151",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Read hook input from stdin before enforcing branch guard**\n\nThe new `PreToolUse` hook never inspects the Bash command payload Claude actually sends, so the `git commit` block on `main`/`develop` is effectively bypassed. Claude hook input is provided as JSON on stdin with the command at `tool_input.command`; this script instead reads an undocumented `CLAUDE_TOOL_INPUT` env var and looks for a top-level `command`, which resolves to empty in the documented input shape. As a result, the `grep ... git commit` check exits early and commits are not blocked.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:20:05Z",
      "updated_at": "2026-05-03T19:20:05Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178631187",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178631187"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178631187"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178631187/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178636503",
      "pull_request_review_id": 4216726397,
      "id": 3178636503,
      "node_id": "PRRC_kwDOSNUxQM69diTX",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE '(^|[;&|])\\\\s*git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
      "original_commit_id": "6fec127fffd581f903a0336e9bc25a0d1f6a59ae",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Match prefixed git commit forms in branch guard**\n\nThe new `PreToolUse` branch guard only checks `(^|[;&|])\\s*git commit`, so it misses valid commit invocations that are prefixed by assignments or wrappers (for example `GIT_EDITOR=true git commit -m ...` or `timeout 30 git commit ...`). In those cases the hook exits early and allows commits on `main`/`develop`, which defeats the policy this change is intended to enforce. This is reproducible on any environment where Claude emits prefixed commands, and Claude’s own hook docs call out these forms as normal Bash subcommands.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:24:19Z",
      "updated_at": "2026-05-03T19:24:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178636503",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178636503"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178636503"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178636503/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178641732",
      "pull_request_review_id": 4216730180,
      "id": 3178641732,
      "node_id": "PRRC_kwDOSNUxQM69djlE",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -q 'git commit' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "a5c358f14a2ca06efda43498e03d955c92a03c81",
      "original_commit_id": "a5c358f14a2ca06efda43498e03d955c92a03c81",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block git commits when options appear before subcommand**\n\nThe new branch guard only matches the literal text `git commit`, so valid commit invocations like `git -C . commit -m ...` (or other `git <global-option> commit ...` forms) do not trigger the check and exit before the main/develop block runs. In those cases, commits on protected branches still go through, which defeats the policy this hook was added to enforce.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:28:30Z",
      "updated_at": "2026-05-03T19:28:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178641732",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178641732"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178641732"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178641732/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178650955",
      "pull_request_review_id": 4216737499,
      "id": 3178650955,
      "node_id": "PRRC_kwDOSNUxQM69dl1L",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE 'git\\\\b[^|;&\\n]*\\\\s+commit\\\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
      "original_commit_id": "28ebf9783ba179c97b6d7bf3bf48897a6de5d156",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Escape newline in grep pattern for branch guard**\n\nThe hook command uses `\\n` inside a JSON string (`'git\\\\b[^|;&\\n]*\\\\s+commit\\\\b'`), which JSON decodes into a literal newline before Bash runs it. That newline splits the grep pattern, producing `grep: Unmatched [` (exit code 2); because the script then does `grep ... || exit 0`, it exits early and never reaches the `main`/`develop` branch check. In practice this means `git commit` on protected branches is still allowed, so the new guard is ineffective.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:36:01Z",
      "updated_at": "2026-05-03T19:36:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178650955",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178650955"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178650955"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178650955/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178657595",
      "pull_request_review_id": 4216743063,
      "id": 3178657595,
      "node_id": "PRRC_kwDOSNUxQM69dnc7",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE 'git\\\\b[^|;&]*\\\\s+commit\\\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
      "original_commit_id": "ac15d4d8507d87afcb5aa5d3e6ae13297ad17c0e",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Match executable git commit calls only**\n\nThe branch guard currently greps the raw Bash string for `git ... commit`, so on `main`/`develop` it also blocks harmless commands that merely mention that text (for example `rg \"git commit\" README.md` or `echo \"git commit\"`). This creates false positives and can prevent normal read-only workflow on protected branches even when no commit would run. Restrict the check to parsed Bash subcommands (for example via a hook `if` rule) so only actual `git commit` executions are denied.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:41:33Z",
      "updated_at": "2026-05-03T19:41:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178657595",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178657595"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178657595"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178657595/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178667282",
      "pull_request_review_id": 4216750633,
      "id": 3178667282,
      "node_id": "PRRC_kwDOSNUxQM69dp0S",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE '(^|[|;&]\\\\s*)([A-Z_]+=\\\\S+\\\\s+)*git\\\\b[^|;&]*\\\\s+commit\\\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "c2f68005e6aba04eda961d3a983d68eae13f64e1",
      "original_commit_id": "c2f68005e6aba04eda961d3a983d68eae13f64e1",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept lowercase env prefixes in git-commit branch guard**\n\nThe new `PreToolUse` guard still allows commits on `main`/`develop` when the command uses a lowercase env prefix (for example, `foo=1 git commit -m \"...\"`). The regex only permits prefixes matching `[A-Z_]+=...`, so these valid shell forms fail the match and hit `exit 0` before the branch check runs. Fresh evidence in this commit is the hard-coded uppercase character class in the added hook pattern, which makes the protection trivially bypassable for prefixed commits.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:49:03Z",
      "updated_at": "2026-05-03T19:49:03Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178667282",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178667282"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178667282"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178667282/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178672956",
      "pull_request_review_id": 4216754860,
      "id": 3178672956,
      "node_id": "PRRC_kwDOSNUxQM69drM8",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"cmd=$(python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"))' 2>/dev/null || echo ''); echo \\\"$cmd\\\" | grep -qE '(^|[|;&]\\\\s*)([A-Za-z_][A-Za-z0-9_]*=\\\\S+\\\\s+)*git\\\\b[^|;&]*\\\\s+commit\\\\b' || exit 0; branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo ''); [ \\\"$branch\\\" != \\\"main\\\" ] && [ \\\"$branch\\\" != \\\"develop\\\" ] && exit 0; echo \\\"[branch-guard] Commit on '$branch' is blocked. Switch to a topic branch first.\\\"; exit 2\"",
      "path": ".claude/settings.json",
      "commit_id": "798cece84b330df0ab362b72689a73217e212638",
      "original_commit_id": "798cece84b330df0ab362b72689a73217e212638",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Detect commits inside Bash compound commands**\n\nThe guard regex only matches `git ... commit` when it appears at the start of the command string (or right after `|`, `;`, or `&`), so valid Bash forms like `if true; then git commit -m x; fi` or `(git commit -m x)` are missed and hit `exit 0` before the branch check runs. Bash explicitly allows `if COMMANDS; then COMMANDS; fi` (`help if`), so this is a real bypass path on `main`/`develop` rather than a theoretical edge case.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T19:53:31Z",
      "updated_at": "2026-05-03T19:53:31Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178672956",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178672956"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178672956"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178672956/reactions",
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
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178700099",
      "pull_request_review_id": 4216778162,
      "id": 3178700099,
      "node_id": "PRRC_kwDOSNUxQM69dx1D",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"python3 -c 'import sys,json,re,subprocess; d=json.load(sys.stdin); cmd=d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"); dq=chr(34); sq=chr(39); cleaned=re.sub(dq+r\\\"[^\\\"+dq+r\\\"]*\\\"+dq+r\\\"|\\\"+sq+r\\\"[^\\\"+sq+r\\\"]*\\\"+sq,\\\"\\\",cmd); re.search(r\\\"\\\\bgit\\\\b[^|]*\\\\scommit\\\\b\\\",cleaned) or sys.exit(0); b=subprocess.run([\\\"git\\\",\\\"symbolic-ref\\\",\\\"--short\\\",\\\"HEAD\\\"],capture_output=True,text=True).stdout.strip(); b in(\\\"main\\\",\\\"develop\\\") and (print(\\\"[branch-guard] Commit on\\\",repr(b),\\\"blocked. Use a topic branch.\\\") or sys.exit(2))' 2>/dev/null || exit 0\"",
      "path": ".claude/settings.json",
      "commit_id": "466ca68c57601eb9cc61e85711fe3860594dbe90",
      "original_commit_id": "7ca1c62126ab14621114f04898153edb42653b1a",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve nonzero exit from branch-guard hook**\n\nThe `PreToolUse` guard never blocks commits because the command ends with `|| exit 0`: when the Python snippet intentionally exits `2` on `main`/`develop`, the shell immediately converts that to success, so Claude treats the hook as allowed and runs `git commit` anyway. This breaks the new local-deny control in exactly the scenario it is meant to protect (direct commits on protected branches); per Claude hooks behavior, blocking depends on propagating a nonzero/deny outcome, so the fallback should not unconditionally force exit `0`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T20:15:37Z",
      "updated_at": "2026-05-03T20:15:37Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178700099",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178700099"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178700099"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178700099/reactions",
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
      "line": 100,
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 11,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178711737",
      "pull_request_review_id": 4216787706,
      "id": 3178711737,
      "node_id": "PRRC_kwDOSNUxQM69d0q5",
      "diff_hunk": "@@ -90,6 +90,17 @@\n           }\n         ]\n       }\n+    ],\n+    \"PreToolUse\": [\n+      {\n+        \"matcher\": \"Bash\",\n+        \"hooks\": [\n+          {\n+            \"type\": \"command\",\n+            \"command\": \"python3 -c 'import sys,json,re,subprocess; d=json.load(sys.stdin); cmd=d.get(\\\"tool_input\\\",{}).get(\\\"command\\\",\\\"\\\"); dq=chr(34); sq=chr(39); cleaned=re.sub(dq+r\\\"[^\\\"+dq+r\\\"]*\\\"+dq+r\\\"|\\\"+sq+r\\\"[^\\\"+sq+r\\\"]*\\\"+sq,\\\"\\\",cmd); re.search(r\\\"\\\\bgit\\\\b[^|]*\\\\scommit\\\\b\\\",cleaned) or sys.exit(0); b=subprocess.run([\\\"git\\\",\\\"symbolic-ref\\\",\\\"--short\\\",\\\"HEAD\\\"],capture_output=True,text=True).stdout.strip(); b in(\\\"main\\\",\\\"develop\\\") and (print(\\\"[branch-guard] Commit on\\\",repr(b),\\\"blocked. Use a topic branch.\\\") or sys.exit(2))' 2>/dev/null || exit 0\"",
      "path": ".claude/settings.json",
      "commit_id": "466ca68c57601eb9cc61e85711fe3860594dbe90",
      "original_commit_id": "466ca68c57601eb9cc61e85711fe3860594dbe90",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Check branch in the same repo as the commit target**\n\nThe branch guard computes `b` with `git symbolic-ref --short HEAD` in the hook process’s current directory, but it never resolves the repository that the intercepted command will actually commit to. A command like `git -C /path/to/repo commit ...` (or other repo-targeting forms) can therefore be evaluated against the wrong branch, allowing commits to `main`/`develop` in the target repo when the hook cwd is on a different branch. Parse the commit command’s repo context before checking `HEAD` so the guard applies to the same repository being committed.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T20:23:49Z",
      "updated_at": "2026-05-03T20:23:50Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178711737",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178711737"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/280#discussion_r3178711737"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/280"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178711737/reactions",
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
      "line": 100,
      "original_line": 100,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 11,
      "position": 11,
      "subject_type": "line"
    }
  ]
}
```

</details>
