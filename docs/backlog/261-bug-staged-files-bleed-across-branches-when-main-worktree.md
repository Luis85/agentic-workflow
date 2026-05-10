---
number: 261
kind: issue
type: issue
type_locked: false
title: "bug: staged files bleed across branches when main worktree is used for feature work"
aliases:
  - "bug: staged files bleed across branches when main worktree is used for feature work"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/261
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: 2026-05-03T12:50:22Z
updated_at: 2026-05-03T19:04:48Z
closed_at: 2026-05-03T19:04:48Z
comments_count: 1
events_count: 3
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
  - bug
  - kind/issue
  - type/issue
  - status/cancelled
---

# bug: staged files bleed across branches when main worktree is used for feature work

Source: https://github.com/Luis85/agentic-workflow/issues/261

## Body

## Summary

Staged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.

## Incident (2026-05-03)

**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:
- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`
- `docs/adr/README.md` (modified)
- `specs/multi-framework-adapters/` (directory)

**Branch B:** `feat/repo-adoption-track` — target of current work.

**Sequence that caused the bleed:**
1. Working on Branch B in the main worktree.
2. `git stash push --include-untracked` run to save Branch A staged work.
3. `git checkout feat/repo-adoption-track` run.
4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.
5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.

**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.

## Root cause

Main working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.

## Impact

- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.
- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.
- No data loss; no pushed artifact affected.

## Fix applied

- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).
- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).
- Main worktree returned to `main`.
- Branch A untracked files moved to their worktree.

## Proposed preventive measures

1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.
2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.
3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.

Relates to #258 (process compliance bug from same session).

## Comments

### Comment 4366244707

- Author: Luis85
- Created: 2026-05-03T13:09:54Z
- Updated: 2026-05-03T13:09:54Z
- URL: https://github.com/Luis85/agentic-workflow/issues/261#issuecomment-4366244707

## Additional incident — 2026-05-03: orchestrator bootstrapped specs in main checkout

A second, related failure occurred in the same session that originally filed this issue.

### What happened

The `/orchestrate` skill was invoked to run the full Lean-depth workflow for the `graphify-integration` feature. The skill called `/spec:start graphify-integration` which created `specs/graphify-integration/` as **untracked files in the main working directory** (`D:/Projects/agentic-workflow/`), while the active branch was `feat/repo-adoption-track`.

The workflow ran through Stages 1–5 (Idea → Spec), producing ~5 files — all untracked and uncommitted. When `git checkout feat/multi-framework-adapters` was run for unrelated work, git discarded all untracked files in `specs/graphify-integration/`, erasing the entire workflow output.

**Recovery:** User had saved a copy to `.worktrees/_parked/graphify-integration/`. A fresh dedicated worktree (`git worktree add .worktrees/graphify-integration -b feat/graphify-integration origin/main`) was created, files moved in, and the five stages re-committed as `2b7675f`.

### Root cause

Neither the `orchestrate` skill nor `/spec:start` check whether the CWD is a dedicated worktree before writing files. The skill writes `specs/<slug>/` unconditionally into whatever directory is active, making uncommitted spec work invisible to any branch-management operation.

This is the same underlying failure mode as the original report — feature work materialises outside a dedicated worktree, becoming vulnerable to branch switches — but triggered differently: here the hazard is the orchestrator's own bootstrap step, not a manual `git add` mistake.

### Proposed fixes

**Option 1 — Worktree bootstrap in `orchestrate` Step 3 (recommended)**  
Before calling `/spec:start`, the orchestrate skill runs:
```bash
git worktree add .worktrees/<slug> -b feat/<slug> origin/main
```
Then performs all subsequent work from inside `.worktrees/<slug>/`. The skill's `EnterWorktree` tool (or `cd`) switches CWD before dispatching stage agents. This is the most complete fix because it removes the hazard entirely: all spec artifacts are created on their own branch from the first write.

**Option 2 — Pre-flight guard in `/spec:start`**  
The `/spec:start` command checks whether CWD is inside a `.worktrees/` directory (e.g., `git worktree list --porcelain` to confirm current path is a non-main worktree). If not, it prints a warning:
```
Warning: CWD appears to be the main checkout, not a dedicated worktree.
Run: git worktree add .worktrees/<slug> -b feat/<slug> origin/main
Then re-run from inside that directory.
```
This is a softer guard but catches the failure without hard-wiring worktree creation into the skill.

**Option 3 — `worktree:ensure` helper skill**  
Extract a reusable `worktree:ensure <slug>` skill that both `orchestrate` and `/spec:start` can call. The skill idempotently creates `.worktrees/<slug>` if absent, switches CWD, and returns the path. Any conductor that needs a worktree calls this first.

**Option 4 — Documentation update (minimum viable)**  
Update `docs/worktrees.md` and the `orchestrate` skill to state explicitly: "Before running `/orchestrate` or `/spec:start` for a new feature, create and enter the dedicated worktree. Invoking these commands from the main checkout risks data loss on branch switch."

### Recommendation

Options 1 + 4 together. Option 1 makes it impossible to forget; Option 4 documents the intent for cases where someone drives manually.

The `EnterWorktree` tool is available to Claude Code agents and would make Option 1 clean to implement without shelling out manually.

Relates to the original incident in this issue (#261) and to #258.

## Issue Events

```json
[
  {
    "id": 25111281597,
    "node_id": "REFE_lADOSNUxQM8AAAABBJUUOs8AAAAF2L-_vQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281597",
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
    "commit_id": "48252d9eb29770c082657450f4da8b38a3391800",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48252d9eb29770c082657450f4da8b38a3391800",
    "created_at": "2026-05-03T19:04:48Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
      "id": 4371846202,
      "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
      "number": 261,
      "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T12:50:22Z",
      "updated_at": "2026-05-03T19:04:48Z",
      "closed_at": "2026-05-03T19:04:48Z",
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
      "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111281594,
    "node_id": "CE_lADOSNUxQM8AAAABBJUUOs8AAAAF2L-_ug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281594",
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
    "created_at": "2026-05-03T19:04:48Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
      "id": 4371846202,
      "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
      "number": 261,
      "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T12:50:22Z",
      "updated_at": "2026-05-03T19:04:48Z",
      "closed_at": "2026-05-03T19:04:48Z",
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
      "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107226042,
    "node_id": "LE_lADOSNUxQM8AAAABBJUUOs8AAAAF2IHdug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107226042",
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
    "created_at": "2026-05-03T12:50:24Z",
    "label": {
      "name": "bug",
      "color": "d73a4a"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
      "id": 4371846202,
      "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
      "number": 261,
      "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
          "id": 10796282314,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
          "name": "bug",
          "color": "d73a4a",
          "default": true,
          "description": "Something isn't working"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-03T12:50:22Z",
      "updated_at": "2026-05-03T19:04:48Z",
      "closed_at": "2026-05-03T19:04:48Z",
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
      "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
    "id": 4371846202,
    "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
    "number": 261,
    "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
        "id": 10796282314,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
        "name": "bug",
        "color": "d73a4a",
        "default": true,
        "description": "Something isn't working"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 1,
    "created_at": "2026-05-03T12:50:22Z",
    "updated_at": "2026-05-03T19:04:48Z",
    "closed_at": "2026-05-03T19:04:48Z",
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
    "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366244707",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/261#issuecomment-4366244707",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
      "id": 4366244707,
      "node_id": "IC_kwDOSNUxQM8AAAABBD-bYw",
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
      "created_at": "2026-05-03T13:09:54Z",
      "updated_at": "2026-05-03T13:09:54Z",
      "body": "## Additional incident — 2026-05-03: orchestrator bootstrapped specs in main checkout\n\nA second, related failure occurred in the same session that originally filed this issue.\n\n### What happened\n\nThe `/orchestrate` skill was invoked to run the full Lean-depth workflow for the `graphify-integration` feature. The skill called `/spec:start graphify-integration` which created `specs/graphify-integration/` as **untracked files in the main working directory** (`D:/Projects/agentic-workflow/`), while the active branch was `feat/repo-adoption-track`.\n\nThe workflow ran through Stages 1–5 (Idea → Spec), producing ~5 files — all untracked and uncommitted. When `git checkout feat/multi-framework-adapters` was run for unrelated work, git discarded all untracked files in `specs/graphify-integration/`, erasing the entire workflow output.\n\n**Recovery:** User had saved a copy to `.worktrees/_parked/graphify-integration/`. A fresh dedicated worktree (`git worktree add .worktrees/graphify-integration -b feat/graphify-integration origin/main`) was created, files moved in, and the five stages re-committed as `2b7675f`.\n\n### Root cause\n\nNeither the `orchestrate` skill nor `/spec:start` check whether the CWD is a dedicated worktree before writing files. The skill writes `specs/<slug>/` unconditionally into whatever directory is active, making uncommitted spec work invisible to any branch-management operation.\n\nThis is the same underlying failure mode as the original report — feature work materialises outside a dedicated worktree, becoming vulnerable to branch switches — but triggered differently: here the hazard is the orchestrator's own bootstrap step, not a manual `git add` mistake.\n\n### Proposed fixes\n\n**Option 1 — Worktree bootstrap in `orchestrate` Step 3 (recommended)**  \nBefore calling `/spec:start`, the orchestrate skill runs:\n```bash\ngit worktree add .worktrees/<slug> -b feat/<slug> origin/main\n```\nThen performs all subsequent work from inside `.worktrees/<slug>/`. The skill's `EnterWorktree` tool (or `cd`) switches CWD before dispatching stage agents. This is the most complete fix because it removes the hazard entirely: all spec artifacts are created on their own branch from the first write.\n\n**Option 2 — Pre-flight guard in `/spec:start`**  \nThe `/spec:start` command checks whether CWD is inside a `.worktrees/` directory (e.g., `git worktree list --porcelain` to confirm current path is a non-main worktree). If not, it prints a warning:\n```\nWarning: CWD appears to be the main checkout, not a dedicated worktree.\nRun: git worktree add .worktrees/<slug> -b feat/<slug> origin/main\nThen re-run from inside that directory.\n```\nThis is a softer guard but catches the failure without hard-wiring worktree creation into the skill.\n\n**Option 3 — `worktree:ensure` helper skill**  \nExtract a reusable `worktree:ensure <slug>` skill that both `orchestrate` and `/spec:start` can call. The skill idempotently creates `.worktrees/<slug>` if absent, switches CWD, and returns the path. Any conductor that needs a worktree calls this first.\n\n**Option 4 — Documentation update (minimum viable)**  \nUpdate `docs/worktrees.md` and the `orchestrate` skill to state explicitly: \"Before running `/orchestrate` or `/spec:start` for a new feature, create and enter the dedicated worktree. Invoking these commands from the main checkout risks data loss on branch switch.\"\n\n### Recommendation\n\nOptions 1 + 4 together. Option 1 makes it impossible to forget; Option 4 documents the intent for cases where someone drives manually.\n\nThe `EnterWorktree` tool is available to Claude Code agents and would make Option 1 clean to implement without shelling out manually.\n\nRelates to the original incident in this issue (#261) and to #258.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366244707/reactions",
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
      "id": 25111281597,
      "node_id": "REFE_lADOSNUxQM8AAAABBJUUOs8AAAAF2L-_vQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281597",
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
      "commit_id": "48252d9eb29770c082657450f4da8b38a3391800",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/48252d9eb29770c082657450f4da8b38a3391800",
      "created_at": "2026-05-03T19:04:48Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
        "id": 4371846202,
        "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
        "number": 261,
        "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T12:50:22Z",
        "updated_at": "2026-05-03T19:04:48Z",
        "closed_at": "2026-05-03T19:04:48Z",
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
        "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111281594,
      "node_id": "CE_lADOSNUxQM8AAAABBJUUOs8AAAAF2L-_ug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111281594",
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
      "created_at": "2026-05-03T19:04:48Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
        "id": 4371846202,
        "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
        "number": 261,
        "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T12:50:22Z",
        "updated_at": "2026-05-03T19:04:48Z",
        "closed_at": "2026-05-03T19:04:48Z",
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
        "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107226042,
      "node_id": "LE_lADOSNUxQM8AAAABBJUUOs8AAAAF2IHdug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107226042",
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
      "created_at": "2026-05-03T12:50:24Z",
      "label": {
        "name": "bug",
        "color": "d73a4a"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/261",
        "id": 4371846202,
        "node_id": "I_kwDOSNUxQM8AAAABBJUUOg",
        "number": 261,
        "title": "bug: staged files bleed across branches when main worktree is used for feature work",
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
            "id": 10796282314,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ixyg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/bug",
            "name": "bug",
            "color": "d73a4a",
            "default": true,
            "description": "Something isn't working"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-03T12:50:22Z",
        "updated_at": "2026-05-03T19:04:48Z",
        "closed_at": "2026-05-03T19:04:48Z",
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
        "body": "## Summary\n\nStaged (but uncommitted) files from one feature branch were accidentally included in a commit on a different feature branch during a session where the main worktree was used for sequential feature work without isolated worktrees.\n\n## Incident (2026-05-03)\n\n**Branch A:** `feat/multi-framework-adapters` — had staged (index-only, not yet committed) files:\n- `docs/adr/0028-*.md`, `docs/adr/0029-*.md`\n- `docs/adr/README.md` (modified)\n- `specs/multi-framework-adapters/` (directory)\n\n**Branch B:** `feat/repo-adoption-track` — target of current work.\n\n**Sequence that caused the bleed:**\n1. Working on Branch B in the main worktree.\n2. `git stash push --include-untracked` run to save Branch A staged work.\n3. `git checkout feat/repo-adoption-track` run.\n4. Branch A files reappeared in the index on Branch B — git carries new/untracked staged files across checkouts when files are not tracked on either branch.\n5. `git add specs/repo-adoption-track/workflow-state.md && git commit` ran — git silently included all staged files, not just the intended one. Commit picked up all Branch A files onto Branch B.\n\n**Recovery:** `git reset HEAD~1` (soft) immediately undone; only the intended file re-staged and committed. Branch A files copied to correct `.worktrees/multi-framework-adapters/` worktree; main cleaned.\n\n## Root cause\n\nMain working directory used for both feature branches instead of dedicated isolated worktrees. When git switches branches and carries staged new files (not tracked on either branch), a selective `git add <specific-file>` does not protect against other files already in the index — git includes all staged files in the commit.\n\n## Impact\n\n- One bad commit on `feat/repo-adoption-track` that included 10 files from `feat/multi-framework-adapters`. Immediately soft-reset; no push occurred.\n- Branch A files temporarily displaced from index (stash consumed); recovered by copy to worktree.\n- No data loss; no pushed artifact affected.\n\n## Fix applied\n\n- Created `.worktrees/repo-adoption-track` (isolated worktree for adoption track work).\n- Created `.worktrees/multi-framework-adapters` (isolated worktree for adapter work).\n- Main worktree returned to `main`.\n- Branch A untracked files moved to their worktree.\n\n## Proposed preventive measures\n\n1. **Enforce worktree-first** — AGENTS.md and `docs/worktrees.md` should state that all feature work begins with `git worktree add .worktrees/<slug> <branch>`, not with `git checkout <branch>` from the main worktree.\n2. **Pre-commit index guard** — hook or verify-gate step that warns when the index contains files that do not belong to the current branch's tracked tree.\n3. **Caveat in docs/worktrees.md** — document the specific failure mode: staged new files bleed across branches on checkout because git does not track them to a branch.\n\nRelates to #258 (process compliance bug from same session).",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/261/timeline",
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
