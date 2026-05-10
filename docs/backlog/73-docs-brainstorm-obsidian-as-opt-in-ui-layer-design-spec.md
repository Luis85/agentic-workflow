---
number: 73
kind: pull-request
type: pull-request
type_locked: false
title: "docs(brainstorm): obsidian as opt-in UI layer design spec"
aliases:
  - "docs(brainstorm): obsidian as opt-in UI layer design spec"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/73
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T22:58:42Z
updated_at: 2026-04-28T23:10:07Z
closed_at: 2026-04-28T23:10:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T23:10:05Z
merge_commit_sha: e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5
base_ref: main
head_ref: docs/obsidian-ui-layer-design
review_count: 2
review_comments_count: 2
commit_count: 6
changed_files: 1
additions: 310
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(brainstorm): obsidian as opt-in UI layer design spec

Source: https://github.com/Luis85/agentic-workflow/pull/73

## Body

## Summary

- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.
- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.
- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.

## What's in this PR

Single design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.

## Process

- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).
- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \`check:obsidian\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \`.base\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.

## Test plan

- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).
- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.
- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24968996668,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESnPA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968996668",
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
    "created_at": "2026-04-28T23:10:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
      "id": 4346768605,
      "node_id": "PR_kwDOSNUxQM7WhK2t",
      "number": 73,
      "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
      "created_at": "2026-04-28T22:58:42Z",
      "updated_at": "2026-04-28T23:10:07Z",
      "closed_at": "2026-04-28T23:10:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
        "merged_at": "2026-04-28T23:10:05Z"
      },
      "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968995671,
    "node_id": "CE_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESjVw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968995671",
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
    "created_at": "2026-04-28T23:10:05Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
      "id": 4346768605,
      "node_id": "PR_kwDOSNUxQM7WhK2t",
      "number": 73,
      "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
      "created_at": "2026-04-28T22:58:42Z",
      "updated_at": "2026-04-28T23:10:07Z",
      "closed_at": "2026-04-28T23:10:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
        "merged_at": "2026-04-28T23:10:05Z"
      },
      "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24968995641,
    "node_id": "ME_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESjOQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968995641",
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
    "commit_id": "e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5",
    "created_at": "2026-04-28T23:10:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
      "id": 4346768605,
      "node_id": "PR_kwDOSNUxQM7WhK2t",
      "number": 73,
      "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
      "created_at": "2026-04-28T22:58:42Z",
      "updated_at": "2026-04-28T23:10:07Z",
      "closed_at": "2026-04-28T23:10:05Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
        "merged_at": "2026-04-28T23:10:05Z"
      },
      "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4193050467

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff
- Submitted: 2026-04-28T23:00:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193050467


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `01b4e4827d`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4193089169

- Author: Luis85
- State: COMMENTED
- Commit: 533f07618c8db8ea8b115a7e4630a01062342dcb
- Submitted: 2026-04-28T23:08:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193089169

_No body._

## Review Comments

### Review Comment 3157712079

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md
- Line: 235
- Commit: 01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff
- Created: 2026-04-28T23:00:39Z
- Updated: 2026-04-28T23:00:39Z
- URL: https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157712079

```diff
@@ -0,0 +1,291 @@
+---
+title: Obsidian as opt-in UI layer for the Specorator template
+date: 2026-04-29
+status: draft
+phase: design (pre-/spec:idea)
+authors:
+  - human + claude (brainstorming)
+related:
+  - docs/sink.md
+  - memory/constitution.md
+  - .claude/memory/MEMORY.md
+  - docs/adr/0010-shard-glossary-into-one-file-per-term.md
+---
+
+# Obsidian as opt-in UI layer
+
+## Problem
+
+The Specorator repo is markdown-native: every artifact under `specs/`, `docs/`, `projects/`, `discovery/`, `portfolio/`, `roadmaps/`, `quality/`, `sales/`, `stock-taking/`, and `scaffolding/` is markdown with YAML frontmatter, version-controlled in git and quality-assured by GitHub Actions. There is no UI for navigating, querying, or visualising the workflow state — readers fall back to terminal `ls` / `grep` and a text editor.
+
+A team adopting the template needs:
+
+- **Onboarding** — a new contributor opens the repo and immediately sees what stage every feature is in, what ADRs exist, what's defined in the glossary, and which followups are open.
+- **Authoring** — a contributor edits artifacts with frontmatter awareness; new artifacts still go through the canonical slash commands.
+- **Navigating** — a contributor finds related artifacts via live queries (e.g., "all REQ-AUTH-* across specs", "all open project followups", "ADRs touching architecture") and sees relationships visually.
+
+Obsidian fits: it treats a folder of markdown as a vault, supports YAML frontmatter natively, has Bases (live database-style queries over frontmatter), Canvas (spatial freeform layouts), backlinks, and graph view out of the box. The repo is *already* an Obsidian vault — it just needs setup.
+
+Reversibility note (Constitution Article IX): phase 1 is fully reversible. Removing the layer is `rm -r docs/obsidian/` plus a `.gitignore` revert; canonical artifacts are untouched.
+
+## Scope
+
+**In scope (phase 1):**
+- Vault config conventions (`.obsidian/` and `.trash/` ignored; per-user state stays local).
+- Setup guide explaining how to open the repo as a vault, which Obsidian version to use, and which plugins to install.
+- Curated, committed Bases queries over existing frontmatter (`specs.base`, `adrs.base`, `glossary.base`, `project-followups.base`).
+- Curated, committed Canvas layouts (`home.canvas`, `lifecycle.canvas`).
+- ADR recording the decision to add Obsidian as the official opt-in UI layer.
+- Sink doc updated with new paths, Ownership rows, and a narrative sub-section for the Obsidian UI layer.
+- New CI guard (`check:obsidian-assets`) covering: no `.obsidian/` or `.trash/` files tracked, every shipped `.base` parses as YAML, every shipped `.canvas` parses as JSON. Wired into the existing verify-gate via `scripts/lib/tasks.ts` and `package.json`.
+
+**Out of scope (deferred):**
+- Custom Obsidian plugin to surface workflow state, dispatch slash commands, or embed an agent UI. Will be specced separately.
+- Templater / QuickAdd / Shell-commands plugin integration that wraps `/spec:*`, `/adr:new`, `/glossary:new`, etc. Authoring stays in the terminal in v0.1.
+- Opinions about which non-core Obsidian plugins users *must* install beyond the recommended baseline.
+- Any guardrails inside Obsidian against breaking the workflow state machine — v0.1 trusts the user with full edit authority.
+- Adding followup-style queries beyond `projects/<*>/followup-register.md` (e.g., `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`). Phase 1 deliberately ships *one* followup Base scoped to the Project Manager Track.
+
+## Goals
+
+1. From `git clone` to a rendered `Specs Base` showing ≥1 row, with Bases and Canvas plugins enabled and `home.canvas` opened, in under 10 minutes — without the user manually editing any JSON, YAML, or symlinks.
+2. The repo's canonical artifacts and frontmatter schema have **no required schema change**. Bases consume existing frontmatter; the Obsidian layer introduces no new required keys. Users may add optional keys via Bases' property editor — those are user-owned and ignored by agents until promoted via ADR.
+3. Per-user vault state never leaks into git.
+4. Future additions (more Bases, more Canvases, additional followup queries) ship as their own PRs without touching unrelated parts of the template.
+
+## Non-goals
+
+- Replacing the terminal or slash commands as the workflow control plane.
+- Enforcing Obsidian as the only UI. The repo remains usable from any markdown-aware editor.
+- Bidirectional schema enforcement. Users may add custom frontmatter via Obsidian's property editor; the workflow tolerates unknown keys.
+
+## Approach
+
+**Approach 1 — Thin scaffolding, in-place assets (selected).** Obsidian is opened on the repo root, so committed Bases and Canvas live at paths Obsidian opens by default. No copy step.
+
+A single PR ships:
+- ADR-0013 recording the decision (with cross-references to ADR-0010 since glossary sharding shaped the `glossary.base` schema).
+- `docs/obsidian/README.md` — setup guide with required folder entry-point frontmatter, Obsidian version pin, plugin recommendations, screenshot, manual acceptance checklist, link to ADR-0013.
+- `docs/obsidian/bases/{specs,adrs,glossary,project-followups}.base` — four Bases queries (in-place, no copy step required).
+- `docs/obsidian/canvas/{home,lifecycle}.canvas` — two Canvas files (in-place).
+- `.gitignore` adds `.obsidian/` and `.trash/`.
+- `docs/sink.md` rows for `docs/obsidian/`, plus a new narrative sub-section "Obsidian UI layer".
+- `scripts/check-obsidian-assets.ts` plus `tests/scripts/obsidian-assets.test.ts`, wired into the verify gate via `scripts/lib/tasks.ts` and `package.json` (`check:obsidian-assets`).
+
+**Approaches considered and rejected:**
+
+- **Approach 2 — Scaffolding + authoring helpers.** Add Templater snippets that wrap `/adr:new`, `/glossary:new`, `/spec:start`. Rejected for v0.1: duplicates slash-command logic, drift risk, larger review surface. Reconsider in phase 2.
+- **Approach 3 — Progressive ship across 4 PRs.** Split setup, Bases, Canvas, sink updates into separate PRs. Rejected: 4× review overhead, slower convergence on a coherent first cut. The same gradual-rollout intent is preserved by deferring phase 2 entirely and shipping future Bases / Canvases as their own follow-up PRs.
+- **Approach 4 — Assets under `templates/obsidian/`.** Rejected after sink review: `templates/` per `docs/sink.md` holds blank artifacts that "stages copy + fill" (`*-template.md`). Bases and Canvas files are *committed reference artifacts* used in place, not stage-fill templates — putting them in `templates/` is a category mismatch. `docs/obsidian/` co-locates them with the setup guide, matches the setup-guide-plus-assets shape, and avoids inventing a new top-level folder.
+
+## Architecture
+
+```
+Repo (markdown + git + CI)
+├── canonical artifacts (specs/, docs/, projects/, ...)
+├── slash commands + agents (.claude/)
+├── vault gitignore (.obsidian/, .trash/)
+└── Obsidian UI layer (docs/obsidian/)
+    ├── README.md                        ← setup guide, plugin recs, manual acceptance
+    ├── bases/                           ← live queries (read + property edit)
+    │   ├── specs.base
+    │   ├── adrs.base
+    │   ├── glossary.base
+    │   └── project-followups.base
+    └── canvas/                          ← spatial layouts
+        ├── home.canvas
+        └── lifecycle.canvas
+```
+
+**Boundary:**
+- Repo owns canonical artifacts and frontmatter schema.
+- `docs/obsidian/` owns setup guide and committed Bases / Canvas files.
+- Slash commands and agents are unchanged. They tolerate user-added frontmatter keys (already do — schema is permissive).
+- No Obsidian-specific files outside `docs/obsidian/`.
+
+**User flow:**
+1. Clone repo. Vault root = repo root.
+2. Install Obsidian (pinned version range — see setup guide).
+3. Open the repo folder as a vault.
+4. Enable core plugins Bases and Canvas (and any community plugins explicitly recommended in the setup guide).
+5. Open `docs/obsidian/canvas/home.canvas`. Read.
+6. Click into any of the four Bases under `docs/obsidian/bases/`. They read the canonical frontmatter and render rows.
+
+No copy step. Files live where they are committed; Obsidian opens them in place.
+
+## Components
+
+| Component | Path | Purpose |
+|---|---|---|
+| Setup guide | `docs/obsidian/README.md` | Folder entry point with required frontmatter (`title`, `folder`, `description`, `entry_point: true`). Install steps, Obsidian version pin, plugin list, opening instructions, screenshot, manual acceptance checklist (rows for the 10-minute target), link to ADR-0013. |
+| Specs Base | `docs/obsidian/bases/specs.base` | Table over `specs/*/workflow-state.md`. Columns: `feature`, `area`, `current_stage`, `status`, `last_updated`, `last_agent`. Default filter: `status == "active"`. |
+| ADRs Base | `docs/obsidian/bases/adrs.base` | Table over `docs/adr/*.md`. Columns: `id`, `title`, `status`, `date`, `supersedes`, `superseded-by`. Default sort: `id` asc. **Plan-stage prerequisite:** audit existing ADR-0001…0012 frontmatter to confirm every accepted ADR carries an `id: ADR-NNNN` key (sample of ADR-0012 confirms; full audit owned by the planner before writing the Base). |
+| Glossary Base | `docs/obsidian/bases/glossary.base` | Table over `docs/glossary/*.md` per ADR-0010. Columns: `term`, `aliases`, `status`, `last-updated`, `tags`. Default sort: `term` asc. |
+| Project Followups Base | `docs/obsidian/bases/project-followups.base` | Table over `projects/*/followup-register.md`. Columns: `id`, `type`, `owner`, `status`, `due`. **Scope is explicit:** Project Manager Track only. Out of scope for phase 1: `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`, `sales/<*>/revisions/`. Empty until Project Manager Track is in use. |
+| Home Canvas | `docs/obsidian/canvas/home.canvas` | Landing hub. Cards link to README, AGENTS, constitution, MEMORY index, sink, traceability docs, ADR index, glossary index, each Base, each track doc. |
+| Lifecycle Canvas | `docs/obsidian/canvas/lifecycle.canvas` | Stages 1–11 as labelled nodes wired with edges showing artifact flow. Side branches show optional tracks (Stock-taking, Discovery, Sales, Project, Roadmap, Portfolio, Quality, Scaffolding). |
+| READMEs in `bases/` and `canvas/` | (none) | **Explicit non-deliverable.** Following the `docs/glossary/` precedent (per ADR-0010), the directory listing is the index. No `README.md` in `docs/obsidian/bases/` or `docs/obsidian/canvas/`. `npm run check:frontmatter` will not flag these directories because no README exists. |
+| Gitignore additions | `.gitignore` | `.obsidian/` and `.trash/`. |
+| Sink updates | `docs/sink.md` | (1) Layout-table addition for `docs/obsidian/` showing `README.md`, `bases/`, `canvas/`. (2) Ownership-table rows for the setup guide, the Bases assets, and the Canvas assets, with mutability notes. (3) New narrative sub-section "Obsidian UI layer sub-tree" mirroring the existing track sub-section style. |
+| ADR-0013 | `docs/adr/0013-add-obsidian-as-ui-layer.md` | Records the decision. Status: proposed. Numbering after current ADR-0012. References ADR-0010 since glossary sharding shapes the `glossary.base` schema. |
+| State guard script | `scripts/check-obsidian-assets.ts` | TypeScript script invoked via `tsx`. Verifies (1) no `.obsidian/` or `.trash/` paths are tracked in git; (2) every shipped `*.base` under `docs/obsidian/bases/` parses as YAML; (3) every shipped `*.canvas` under `docs/obsidian/canvas/` parses as JSON. **Distinct from the existing `scripts/check-obsidian.ts`** (which validates Obsidian-compatibility of repo markdown). The two scripts coexist; the new check focuses on vault-asset hygiene. |
+| State guard test | `tests/scripts/obsidian-assets.test.ts` | Colocated with existing `tests/scripts/*.test.ts` and exercised by `npm run test:scripts` (driven by `scripts/test-scripts.ts`). Covers: (1) clean repo passes; (2) tracked `.obsidian/workspace.json` fails; (3) malformed `.base` (invalid YAML) fails; (4) malformed `.canvas` (invalid JSON) fails. |
+| Verify-gate wiring | `package.json` + `scripts/lib/tasks.ts` | (1) Add `"check:obsidian-assets": "tsx scripts/check-obsidian-assets.ts"` to `package.json` scripts. (2) Add a corresponding entry to the `checkTasks` array in `scripts/lib/tasks.ts` (consumed by `scripts/verify.ts`) so `npm run verify` runs the new check. |
+
+## Data flow
+
+```
+Author runs /spec:* | /adr:new | /glossary:new (terminal)
+        │
+        ▼
+Markdown artifact created/updated under specs/, docs/, projects/, ...
+        │
+        ▼
+Frontmatter (YAML) + body persisted; git tracks change
+        │
+        ▼
+─────────────────────────────────────────────
+Obsidian vault (= repo root, .obsidian/ ignored)
+  ├─ Bases at docs/obsidian/bases/*.base read frontmatter live → table view
+  │   (also support inline edit via property panel)
+  ├─ Canvas at docs/obsidian/canvas/*.canvas reads file links → spatial view
+  └─ Backlinks/graph reads [[wikilinks]] + plain links
+        │
+        ▼
+Reader navigates, edits inline, or drops to terminal for stage transitions
+```
+
+**Edit paths (v0.1 stance — full user control):**
+- User has full edit authority in Obsidian — frontmatter, body, properties, state — via Bases UI, the property editor, or text editing.
+- Slash commands remain the *recommended* path for stage transitions and new-artifact creation (frontmatter pre-fill, sink path correctness, downstream agent inputs preserved). The setup guide says so but does not enforce.
+- If the user breaks workflow state via Obsidian, that is user error in v0.1. CI / git revert is the recovery path. Phase 2 plugin is where guardrails could come back.
+
+**Invariants:**
+- Bases and Canvas are bidirectional editing surfaces — Bases especially, because the user can add new frontmatter keys through the property editor.
+- New user-added frontmatter keys are tolerated by agents (the schema is already permissive). Such keys remain user-owned and are not consumed by workflow agents until promoted into the canonical schema via an ADR.
+- `.obsidian/` per-user state stays local and never reaches git.
+
+## `.base` schema decision (resolved at design stage, not deferred)
+
+**Pinned:** Obsidian 1.7+ ships Bases as a core plugin (no Community Plugins install needed). Setup guide pins "tested with Obsidian 1.7.x and Bases as enabled core plugin." Older Obsidian users are out of scope for v0.1 — the setup guide tells them to upgrade.
+
+**Per-Base schema sketch** (final YAML keys validated during plan stage against the Obsidian 1.7 release notes; the *shape* below is design-locked):
+
+```yaml
+# specs.base
+filters:
+  - and:
+      - file.path.startsWith("specs/")
+      - file.name == "workflow-state.md"
+formulas:
+  feature: file.frontmatter.feature
+  area: file.frontmatter.area
+  current_stage: file.frontmatter.current_stage
+  status: file.frontmatter.status
+  last_updated: file.frontmatter.last_updated
+  last_agent: file.frontmatter.last_agent
+views:
+  - type: table
+    columns: [feature, area, current_stage, status, last_updated, last_agent]
+    sort: [{ column: last_updated, direction: desc }]
+    filter: status == "active"
+```
+
+```yaml
+# adrs.base
+filters:
+  - and:
+      - file.path.startsWith("docs/adr/")
+      - file.frontmatter.id startsWith "ADR-"
+formulas:
+  id: file.frontmatter.id
+  title: file.frontmatter.title
+  status: file.frontmatter.status
+  date: file.frontmatter.date
+  supersedes: file.frontmatter.supersedes
+  superseded_by: file.frontmatter["superseded-by"]
+views:
+  - type: table
+    columns: [id, title, status, date, supersedes, superseded_by]
+    sort: [{ column: id, direction: asc }]
+```
+
+```yaml
+# glossary.base — per ADR-0010 (one file per term)
+filters:
+  - file.path.startsWith("docs/glossary/")
+formulas:
+  term: file.frontmatter.term
+  aliases: file.frontmatter.aliases
+  status: file.frontmatter.status
+  last_updated: file.frontmatter["last-updated"]
+  tags: file.frontmatter.tags
+views:
+  - type: table
+    columns: [term, aliases, status, last_updated, tags]
+    sort: [{ column: term, direction: asc }]
+```
+
+```yaml
+# project-followups.base — Project Manager Track only
+filters:
+  - and:
+      - file.path.startsWith("projects/")
+      - file.name == "followup-register.md"
+formulas: {} # rows come from per-row frontmatter inside the register
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Redesign followups Base to match file-per-row semantics**

This spec line assumes Bases can create rows from “per-row frontmatter inside the register,” but in this repo `followup-register.md` entries are markdown sections/tables (see `templates/followup-register-template.md`), not per-note properties. As written, the Base will produce one row per `followup-register.md` file and the declared columns (`id`, `type`, `owner`, `status`, `due`) will be empty or unusable, so the Project Followups dashboard goal cannot be met without changing the data model (e.g., one note per follow-up) or using a different parser path.

Useful? React with 👍 / 👎.

### Review Comment 3157743411

- Author: Luis85
- Path: docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md
- Line: 235
- Commit: 01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff
- Created: 2026-04-28T23:08:27Z
- Updated: 2026-04-28T23:08:27Z
- URL: https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157743411

```diff
@@ -0,0 +1,291 @@
+---
+title: Obsidian as opt-in UI layer for the Specorator template
+date: 2026-04-29
+status: draft
+phase: design (pre-/spec:idea)
+authors:
+  - human + claude (brainstorming)
+related:
+  - docs/sink.md
+  - memory/constitution.md
+  - .claude/memory/MEMORY.md
+  - docs/adr/0010-shard-glossary-into-one-file-per-term.md
+---
+
+# Obsidian as opt-in UI layer
+
+## Problem
+
+The Specorator repo is markdown-native: every artifact under `specs/`, `docs/`, `projects/`, `discovery/`, `portfolio/`, `roadmaps/`, `quality/`, `sales/`, `stock-taking/`, and `scaffolding/` is markdown with YAML frontmatter, version-controlled in git and quality-assured by GitHub Actions. There is no UI for navigating, querying, or visualising the workflow state — readers fall back to terminal `ls` / `grep` and a text editor.
+
+A team adopting the template needs:
+
+- **Onboarding** — a new contributor opens the repo and immediately sees what stage every feature is in, what ADRs exist, what's defined in the glossary, and which followups are open.
+- **Authoring** — a contributor edits artifacts with frontmatter awareness; new artifacts still go through the canonical slash commands.
+- **Navigating** — a contributor finds related artifacts via live queries (e.g., "all REQ-AUTH-* across specs", "all open project followups", "ADRs touching architecture") and sees relationships visually.
+
+Obsidian fits: it treats a folder of markdown as a vault, supports YAML frontmatter natively, has Bases (live database-style queries over frontmatter), Canvas (spatial freeform layouts), backlinks, and graph view out of the box. The repo is *already* an Obsidian vault — it just needs setup.
+
+Reversibility note (Constitution Article IX): phase 1 is fully reversible. Removing the layer is `rm -r docs/obsidian/` plus a `.gitignore` revert; canonical artifacts are untouched.
+
+## Scope
+
+**In scope (phase 1):**
+- Vault config conventions (`.obsidian/` and `.trash/` ignored; per-user state stays local).
+- Setup guide explaining how to open the repo as a vault, which Obsidian version to use, and which plugins to install.
+- Curated, committed Bases queries over existing frontmatter (`specs.base`, `adrs.base`, `glossary.base`, `project-followups.base`).
+- Curated, committed Canvas layouts (`home.canvas`, `lifecycle.canvas`).
+- ADR recording the decision to add Obsidian as the official opt-in UI layer.
+- Sink doc updated with new paths, Ownership rows, and a narrative sub-section for the Obsidian UI layer.
+- New CI guard (`check:obsidian-assets`) covering: no `.obsidian/` or `.trash/` files tracked, every shipped `.base` parses as YAML, every shipped `.canvas` parses as JSON. Wired into the existing verify-gate via `scripts/lib/tasks.ts` and `package.json`.
+
+**Out of scope (deferred):**
+- Custom Obsidian plugin to surface workflow state, dispatch slash commands, or embed an agent UI. Will be specced separately.
+- Templater / QuickAdd / Shell-commands plugin integration that wraps `/spec:*`, `/adr:new`, `/glossary:new`, etc. Authoring stays in the terminal in v0.1.
+- Opinions about which non-core Obsidian plugins users *must* install beyond the recommended baseline.
+- Any guardrails inside Obsidian against breaking the workflow state machine — v0.1 trusts the user with full edit authority.
+- Adding followup-style queries beyond `projects/<*>/followup-register.md` (e.g., `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`). Phase 1 deliberately ships *one* followup Base scoped to the Project Manager Track.
+
+## Goals
+
+1. From `git clone` to a rendered `Specs Base` showing ≥1 row, with Bases and Canvas plugins enabled and `home.canvas` opened, in under 10 minutes — without the user manually editing any JSON, YAML, or symlinks.
+2. The repo's canonical artifacts and frontmatter schema have **no required schema change**. Bases consume existing frontmatter; the Obsidian layer introduces no new required keys. Users may add optional keys via Bases' property editor — those are user-owned and ignored by agents until promoted via ADR.
+3. Per-user vault state never leaks into git.
+4. Future additions (more Bases, more Canvases, additional followup queries) ship as their own PRs without touching unrelated parts of the template.
+
+## Non-goals
+
+- Replacing the terminal or slash commands as the workflow control plane.
+- Enforcing Obsidian as the only UI. The repo remains usable from any markdown-aware editor.
+- Bidirectional schema enforcement. Users may add custom frontmatter via Obsidian's property editor; the workflow tolerates unknown keys.
+
+## Approach
+
+**Approach 1 — Thin scaffolding, in-place assets (selected).** Obsidian is opened on the repo root, so committed Bases and Canvas live at paths Obsidian opens by default. No copy step.
+
+A single PR ships:
+- ADR-0013 recording the decision (with cross-references to ADR-0010 since glossary sharding shaped the `glossary.base` schema).
+- `docs/obsidian/README.md` — setup guide with required folder entry-point frontmatter, Obsidian version pin, plugin recommendations, screenshot, manual acceptance checklist, link to ADR-0013.
+- `docs/obsidian/bases/{specs,adrs,glossary,project-followups}.base` — four Bases queries (in-place, no copy step required).
+- `docs/obsidian/canvas/{home,lifecycle}.canvas` — two Canvas files (in-place).
+- `.gitignore` adds `.obsidian/` and `.trash/`.
+- `docs/sink.md` rows for `docs/obsidian/`, plus a new narrative sub-section "Obsidian UI layer".
+- `scripts/check-obsidian-assets.ts` plus `tests/scripts/obsidian-assets.test.ts`, wired into the verify gate via `scripts/lib/tasks.ts` and `package.json` (`check:obsidian-assets`).
+
+**Approaches considered and rejected:**
+
+- **Approach 2 — Scaffolding + authoring helpers.** Add Templater snippets that wrap `/adr:new`, `/glossary:new`, `/spec:start`. Rejected for v0.1: duplicates slash-command logic, drift risk, larger review surface. Reconsider in phase 2.
+- **Approach 3 — Progressive ship across 4 PRs.** Split setup, Bases, Canvas, sink updates into separate PRs. Rejected: 4× review overhead, slower convergence on a coherent first cut. The same gradual-rollout intent is preserved by deferring phase 2 entirely and shipping future Bases / Canvases as their own follow-up PRs.
+- **Approach 4 — Assets under `templates/obsidian/`.** Rejected after sink review: `templates/` per `docs/sink.md` holds blank artifacts that "stages copy + fill" (`*-template.md`). Bases and Canvas files are *committed reference artifacts* used in place, not stage-fill templates — putting them in `templates/` is a category mismatch. `docs/obsidian/` co-locates them with the setup guide, matches the setup-guide-plus-assets shape, and avoids inventing a new top-level folder.
+
+## Architecture
+
+```
+Repo (markdown + git + CI)
+├── canonical artifacts (specs/, docs/, projects/, ...)
+├── slash commands + agents (.claude/)
+├── vault gitignore (.obsidian/, .trash/)
+└── Obsidian UI layer (docs/obsidian/)
+    ├── README.md                        ← setup guide, plugin recs, manual acceptance
+    ├── bases/                           ← live queries (read + property edit)
+    │   ├── specs.base
+    │   ├── adrs.base
+    │   ├── glossary.base
+    │   └── project-followups.base
+    └── canvas/                          ← spatial layouts
+        ├── home.canvas
+        └── lifecycle.canvas
+```
+
+**Boundary:**
+- Repo owns canonical artifacts and frontmatter schema.
+- `docs/obsidian/` owns setup guide and committed Bases / Canvas files.
+- Slash commands and agents are unchanged. They tolerate user-added frontmatter keys (already do — schema is permissive).
+- No Obsidian-specific files outside `docs/obsidian/`.
+
+**User flow:**
+1. Clone repo. Vault root = repo root.
+2. Install Obsidian (pinned version range — see setup guide).
+3. Open the repo folder as a vault.
+4. Enable core plugins Bases and Canvas (and any community plugins explicitly recommended in the setup guide).
+5. Open `docs/obsidian/canvas/home.canvas`. Read.
+6. Click into any of the four Bases under `docs/obsidian/bases/`. They read the canonical frontmatter and render rows.
+
+No copy step. Files live where they are committed; Obsidian opens them in place.
+
+## Components
+
+| Component | Path | Purpose |
+|---|---|---|
+| Setup guide | `docs/obsidian/README.md` | Folder entry point with required frontmatter (`title`, `folder`, `description`, `entry_point: true`). Install steps, Obsidian version pin, plugin list, opening instructions, screenshot, manual acceptance checklist (rows for the 10-minute target), link to ADR-0013. |
+| Specs Base | `docs/obsidian/bases/specs.base` | Table over `specs/*/workflow-state.md`. Columns: `feature`, `area`, `current_stage`, `status`, `last_updated`, `last_agent`. Default filter: `status == "active"`. |
+| ADRs Base | `docs/obsidian/bases/adrs.base` | Table over `docs/adr/*.md`. Columns: `id`, `title`, `status`, `date`, `supersedes`, `superseded-by`. Default sort: `id` asc. **Plan-stage prerequisite:** audit existing ADR-0001…0012 frontmatter to confirm every accepted ADR carries an `id: ADR-NNNN` key (sample of ADR-0012 confirms; full audit owned by the planner before writing the Base). |
+| Glossary Base | `docs/obsidian/bases/glossary.base` | Table over `docs/glossary/*.md` per ADR-0010. Columns: `term`, `aliases`, `status`, `last-updated`, `tags`. Default sort: `term` asc. |
+| Project Followups Base | `docs/obsidian/bases/project-followups.base` | Table over `projects/*/followup-register.md`. Columns: `id`, `type`, `owner`, `status`, `due`. **Scope is explicit:** Project Manager Track only. Out of scope for phase 1: `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`, `sales/<*>/revisions/`. Empty until Project Manager Track is in use. |
+| Home Canvas | `docs/obsidian/canvas/home.canvas` | Landing hub. Cards link to README, AGENTS, constitution, MEMORY index, sink, traceability docs, ADR index, glossary index, each Base, each track doc. |
+| Lifecycle Canvas | `docs/obsidian/canvas/lifecycle.canvas` | Stages 1–11 as labelled nodes wired with edges showing artifact flow. Side branches show optional tracks (Stock-taking, Discovery, Sales, Project, Roadmap, Portfolio, Quality, Scaffolding). |
+| READMEs in `bases/` and `canvas/` | (none) | **Explicit non-deliverable.** Following the `docs/glossary/` precedent (per ADR-0010), the directory listing is the index. No `README.md` in `docs/obsidian/bases/` or `docs/obsidian/canvas/`. `npm run check:frontmatter` will not flag these directories because no README exists. |
+| Gitignore additions | `.gitignore` | `.obsidian/` and `.trash/`. |
+| Sink updates | `docs/sink.md` | (1) Layout-table addition for `docs/obsidian/` showing `README.md`, `bases/`, `canvas/`. (2) Ownership-table rows for the setup guide, the Bases assets, and the Canvas assets, with mutability notes. (3) New narrative sub-section "Obsidian UI layer sub-tree" mirroring the existing track sub-section style. |
+| ADR-0013 | `docs/adr/0013-add-obsidian-as-ui-layer.md` | Records the decision. Status: proposed. Numbering after current ADR-0012. References ADR-0010 since glossary sharding shapes the `glossary.base` schema. |
+| State guard script | `scripts/check-obsidian-assets.ts` | TypeScript script invoked via `tsx`. Verifies (1) no `.obsidian/` or `.trash/` paths are tracked in git; (2) every shipped `*.base` under `docs/obsidian/bases/` parses as YAML; (3) every shipped `*.canvas` under `docs/obsidian/canvas/` parses as JSON. **Distinct from the existing `scripts/check-obsidian.ts`** (which validates Obsidian-compatibility of repo markdown). The two scripts coexist; the new check focuses on vault-asset hygiene. |
+| State guard test | `tests/scripts/obsidian-assets.test.ts` | Colocated with existing `tests/scripts/*.test.ts` and exercised by `npm run test:scripts` (driven by `scripts/test-scripts.ts`). Covers: (1) clean repo passes; (2) tracked `.obsidian/workspace.json` fails; (3) malformed `.base` (invalid YAML) fails; (4) malformed `.canvas` (invalid JSON) fails. |
+| Verify-gate wiring | `package.json` + `scripts/lib/tasks.ts` | (1) Add `"check:obsidian-assets": "tsx scripts/check-obsidian-assets.ts"` to `package.json` scripts. (2) Add a corresponding entry to the `checkTasks` array in `scripts/lib/tasks.ts` (consumed by `scripts/verify.ts`) so `npm run verify` runs the new check. |
+
+## Data flow
+
+```
+Author runs /spec:* | /adr:new | /glossary:new (terminal)
+        │
+        ▼
+Markdown artifact created/updated under specs/, docs/, projects/, ...
+        │
+        ▼
+Frontmatter (YAML) + body persisted; git tracks change
+        │
+        ▼
+─────────────────────────────────────────────
+Obsidian vault (= repo root, .obsidian/ ignored)
+  ├─ Bases at docs/obsidian/bases/*.base read frontmatter live → table view
+  │   (also support inline edit via property panel)
+  ├─ Canvas at docs/obsidian/canvas/*.canvas reads file links → spatial view
+  └─ Backlinks/graph reads [[wikilinks]] + plain links
+        │
+        ▼
+Reader navigates, edits inline, or drops to terminal for stage transitions
+```
+
+**Edit paths (v0.1 stance — full user control):**
+- User has full edit authority in Obsidian — frontmatter, body, properties, state — via Bases UI, the property editor, or text editing.
+- Slash commands remain the *recommended* path for stage transitions and new-artifact creation (frontmatter pre-fill, sink path correctness, downstream agent inputs preserved). The setup guide says so but does not enforce.
+- If the user breaks workflow state via Obsidian, that is user error in v0.1. CI / git revert is the recovery path. Phase 2 plugin is where guardrails could come back.
+
+**Invariants:**
+- Bases and Canvas are bidirectional editing surfaces — Bases especially, because the user can add new frontmatter keys through the property editor.
+- New user-added frontmatter keys are tolerated by agents (the schema is already permissive). Such keys remain user-owned and are not consumed by workflow agents until promoted into the canonical schema via an ADR.
+- `.obsidian/` per-user state stays local and never reaches git.
+
+## `.base` schema decision (resolved at design stage, not deferred)
+
+**Pinned:** Obsidian 1.7+ ships Bases as a core plugin (no Community Plugins install needed). Setup guide pins "tested with Obsidian 1.7.x and Bases as enabled core plugin." Older Obsidian users are out of scope for v0.1 — the setup guide tells them to upgrade.
+
+**Per-Base schema sketch** (final YAML keys validated during plan stage against the Obsidian 1.7 release notes; the *shape* below is design-locked):
+
+```yaml
+# specs.base
+filters:
+  - and:
+      - file.path.startsWith("specs/")
+      - file.name == "workflow-state.md"
+formulas:
+  feature: file.frontmatter.feature
+  area: file.frontmatter.area
+  current_stage: file.frontmatter.current_stage
+  status: file.frontmatter.status
+  last_updated: file.frontmatter.last_updated
+  last_agent: file.frontmatter.last_agent
+views:
+  - type: table
+    columns: [feature, area, current_stage, status, last_updated, last_agent]
+    sort: [{ column: last_updated, direction: desc }]
+    filter: status == "active"
+```
+
+```yaml
+# adrs.base
+filters:
+  - and:
+      - file.path.startsWith("docs/adr/")
+      - file.frontmatter.id startsWith "ADR-"
+formulas:
+  id: file.frontmatter.id
+  title: file.frontmatter.title
+  status: file.frontmatter.status
+  date: file.frontmatter.date
+  supersedes: file.frontmatter.supersedes
+  superseded_by: file.frontmatter["superseded-by"]
+views:
+  - type: table
+    columns: [id, title, status, date, supersedes, superseded_by]
+    sort: [{ column: id, direction: asc }]
+```
+
+```yaml
+# glossary.base — per ADR-0010 (one file per term)
+filters:
+  - file.path.startsWith("docs/glossary/")
+formulas:
+  term: file.frontmatter.term
+  aliases: file.frontmatter.aliases
+  status: file.frontmatter.status
+  last_updated: file.frontmatter["last-updated"]
+  tags: file.frontmatter.tags
+views:
+  - type: table
+    columns: [term, aliases, status, last_updated, tags]
+    sort: [{ column: term, direction: asc }]
+```
+
+```yaml
+# project-followups.base — Project Manager Track only
+filters:
+  - and:
+      - file.path.startsWith("projects/")
+      - file.name == "followup-register.md"
+formulas: {} # rows come from per-row frontmatter inside the register
```

Addressed in 533f076. Confirmed Bases is file-granularity. Phase 1 now ships 3 Bases over file-per-entity artifacts only (specs, ADRs, glossary). New ADR-0014 (status: proposed) records the shard pattern for the 6 log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan), modelled on ADR-0010. Per-track shards + their Bases land in future per-track PRs.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
    "id": 3599019437,
    "node_id": "PR_kwDOSNUxQM7WhK2t",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
    "number": 73,
    "state": "closed",
    "locked": false,
    "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
    "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T22:58:42Z",
    "updated_at": "2026-04-28T23:10:07Z",
    "closed_at": "2026-04-28T23:10:05Z",
    "merged_at": "2026-04-28T23:10:05Z",
    "merge_commit_sha": "e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/58dd7a6639fe2cccf2396936cc4c87b7fb8a86e6",
    "head": {
      "label": "Luis85:docs/obsidian-ui-layer-design",
      "ref": "docs/obsidian-ui-layer-design",
      "sha": "58dd7a6639fe2cccf2396936cc4c87b7fb8a86e6",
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
      "sha": "c6cc2e099f8cfff8bb3a0ca8f175d42d9b58692b",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/73"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/58dd7a6639fe2cccf2396936cc4c87b7fb8a86e6"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 6,
    "changed_files": 1,
    "additions": 310,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 24968996668,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESnPA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968996668",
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
      "created_at": "2026-04-28T23:10:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "id": 4346768605,
        "node_id": "PR_kwDOSNUxQM7WhK2t",
        "number": 73,
        "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
        "created_at": "2026-04-28T22:58:42Z",
        "updated_at": "2026-04-28T23:10:07Z",
        "closed_at": "2026-04-28T23:10:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
          "merged_at": "2026-04-28T23:10:05Z"
        },
        "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968995671,
      "node_id": "CE_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESjVw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968995671",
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
      "created_at": "2026-04-28T23:10:05Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "id": 4346768605,
        "node_id": "PR_kwDOSNUxQM7WhK2t",
        "number": 73,
        "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
        "created_at": "2026-04-28T22:58:42Z",
        "updated_at": "2026-04-28T23:10:07Z",
        "closed_at": "2026-04-28T23:10:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
          "merged_at": "2026-04-28T23:10:05Z"
        },
        "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24968995641,
      "node_id": "ME_lADOSNUxQM8AAAABAxZs3c8AAAAF0ESjOQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24968995641",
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
      "commit_id": "e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/e52c86844389a2b2bdcc5eb5058a6cef0a0cf5f5",
      "created_at": "2026-04-28T23:10:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
        "id": 4346768605,
        "node_id": "PR_kwDOSNUxQM7WhK2t",
        "number": 73,
        "title": "docs(brainstorm): obsidian as opt-in UI layer design spec",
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
        "created_at": "2026-04-28T22:58:42Z",
        "updated_at": "2026-04-28T23:10:07Z",
        "closed_at": "2026-04-28T23:10:05Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/73",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/73.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/73.patch",
          "merged_at": "2026-04-28T23:10:05Z"
        },
        "body": "## Summary\n\n- Brainstorming-stage design spec for adding Obsidian as the official opt-in UI layer over the markdown-native Specorator repo.\n- Phase 1 ships: vault config conventions (`.obsidian/` ignored), setup guide, four committed Bases queries (specs / ADRs / glossary / project-followups), two Canvas layouts (home + lifecycle), ADR-0013, sink updates, and a new CI guard `check:obsidian-assets`.\n- Phase 2 (custom Obsidian plugin with workflow control) is explicitly deferred — not part of this spec.\n\n## What's in this PR\n\nSingle design document under the brainstorming sink: `docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md`. No code, no canonical artifacts changed. This PR exists so the spec can be reviewed before `/spec:start` opens a feature folder and writing-plans builds the implementation plan.\n\n## Process\n\n- Followed the brainstorming skill end-to-end (intent → approaches → sectioned design → spec → reviewer loop).\n- Spec-document-reviewer ran twice. Iteration 1 surfaced 9 substantive issues (script convention mismatch, naming collision with existing \\`check:obsidian\\`, verify-gate wiring incompleteness, gitignore-vs-Bases tension, sink fit, deferred \\`.base\\` schema, etc.). Iteration 2 approved with three advisory notes, all folded in.\n\n## Test plan\n\n- [ ] Repo maintainer reads the design doc and confirms it respects the constitution and existing conventions (sink, ADR numbering, frontmatter rules, verify gate).\n- [ ] Confirm the four .base schema sketches read as accurate against your installed Obsidian Bases version.\n- [ ] Approve to proceed to `/spec:start obsidian-ui-layer` and writing-plans; or request changes here first.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/73/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4193050467,
      "node_id": "PRR_kwDOSNUxQM757N9j",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `01b4e4827d`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193050467",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193050467"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73"
        }
      },
      "submitted_at": "2026-04-28T23:00:39Z",
      "commit_id": "01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff"
    },
    {
      "id": 4193089169,
      "node_id": "PRR_kwDOSNUxQM757XaR",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193089169",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/73#pullrequestreview-4193089169"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73"
        }
      },
      "submitted_at": "2026-04-28T23:08:27Z",
      "commit_id": "533f07618c8db8ea8b115a7e4630a01062342dcb"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157712079",
      "pull_request_review_id": 4193050467,
      "id": 3157712079,
      "node_id": "PRRC_kwDOSNUxQM68NtzP",
      "diff_hunk": "@@ -0,0 +1,291 @@\n+---\n+title: Obsidian as opt-in UI layer for the Specorator template\n+date: 2026-04-29\n+status: draft\n+phase: design (pre-/spec:idea)\n+authors:\n+  - human + claude (brainstorming)\n+related:\n+  - docs/sink.md\n+  - memory/constitution.md\n+  - .claude/memory/MEMORY.md\n+  - docs/adr/0010-shard-glossary-into-one-file-per-term.md\n+---\n+\n+# Obsidian as opt-in UI layer\n+\n+## Problem\n+\n+The Specorator repo is markdown-native: every artifact under `specs/`, `docs/`, `projects/`, `discovery/`, `portfolio/`, `roadmaps/`, `quality/`, `sales/`, `stock-taking/`, and `scaffolding/` is markdown with YAML frontmatter, version-controlled in git and quality-assured by GitHub Actions. There is no UI for navigating, querying, or visualising the workflow state — readers fall back to terminal `ls` / `grep` and a text editor.\n+\n+A team adopting the template needs:\n+\n+- **Onboarding** — a new contributor opens the repo and immediately sees what stage every feature is in, what ADRs exist, what's defined in the glossary, and which followups are open.\n+- **Authoring** — a contributor edits artifacts with frontmatter awareness; new artifacts still go through the canonical slash commands.\n+- **Navigating** — a contributor finds related artifacts via live queries (e.g., \"all REQ-AUTH-* across specs\", \"all open project followups\", \"ADRs touching architecture\") and sees relationships visually.\n+\n+Obsidian fits: it treats a folder of markdown as a vault, supports YAML frontmatter natively, has Bases (live database-style queries over frontmatter), Canvas (spatial freeform layouts), backlinks, and graph view out of the box. The repo is *already* an Obsidian vault — it just needs setup.\n+\n+Reversibility note (Constitution Article IX): phase 1 is fully reversible. Removing the layer is `rm -r docs/obsidian/` plus a `.gitignore` revert; canonical artifacts are untouched.\n+\n+## Scope\n+\n+**In scope (phase 1):**\n+- Vault config conventions (`.obsidian/` and `.trash/` ignored; per-user state stays local).\n+- Setup guide explaining how to open the repo as a vault, which Obsidian version to use, and which plugins to install.\n+- Curated, committed Bases queries over existing frontmatter (`specs.base`, `adrs.base`, `glossary.base`, `project-followups.base`).\n+- Curated, committed Canvas layouts (`home.canvas`, `lifecycle.canvas`).\n+- ADR recording the decision to add Obsidian as the official opt-in UI layer.\n+- Sink doc updated with new paths, Ownership rows, and a narrative sub-section for the Obsidian UI layer.\n+- New CI guard (`check:obsidian-assets`) covering: no `.obsidian/` or `.trash/` files tracked, every shipped `.base` parses as YAML, every shipped `.canvas` parses as JSON. Wired into the existing verify-gate via `scripts/lib/tasks.ts` and `package.json`.\n+\n+**Out of scope (deferred):**\n+- Custom Obsidian plugin to surface workflow state, dispatch slash commands, or embed an agent UI. Will be specced separately.\n+- Templater / QuickAdd / Shell-commands plugin integration that wraps `/spec:*`, `/adr:new`, `/glossary:new`, etc. Authoring stays in the terminal in v0.1.\n+- Opinions about which non-core Obsidian plugins users *must* install beyond the recommended baseline.\n+- Any guardrails inside Obsidian against breaking the workflow state machine — v0.1 trusts the user with full edit authority.\n+- Adding followup-style queries beyond `projects/<*>/followup-register.md` (e.g., `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`). Phase 1 deliberately ships *one* followup Base scoped to the Project Manager Track.\n+\n+## Goals\n+\n+1. From `git clone` to a rendered `Specs Base` showing ≥1 row, with Bases and Canvas plugins enabled and `home.canvas` opened, in under 10 minutes — without the user manually editing any JSON, YAML, or symlinks.\n+2. The repo's canonical artifacts and frontmatter schema have **no required schema change**. Bases consume existing frontmatter; the Obsidian layer introduces no new required keys. Users may add optional keys via Bases' property editor — those are user-owned and ignored by agents until promoted via ADR.\n+3. Per-user vault state never leaks into git.\n+4. Future additions (more Bases, more Canvases, additional followup queries) ship as their own PRs without touching unrelated parts of the template.\n+\n+## Non-goals\n+\n+- Replacing the terminal or slash commands as the workflow control plane.\n+- Enforcing Obsidian as the only UI. The repo remains usable from any markdown-aware editor.\n+- Bidirectional schema enforcement. Users may add custom frontmatter via Obsidian's property editor; the workflow tolerates unknown keys.\n+\n+## Approach\n+\n+**Approach 1 — Thin scaffolding, in-place assets (selected).** Obsidian is opened on the repo root, so committed Bases and Canvas live at paths Obsidian opens by default. No copy step.\n+\n+A single PR ships:\n+- ADR-0013 recording the decision (with cross-references to ADR-0010 since glossary sharding shaped the `glossary.base` schema).\n+- `docs/obsidian/README.md` — setup guide with required folder entry-point frontmatter, Obsidian version pin, plugin recommendations, screenshot, manual acceptance checklist, link to ADR-0013.\n+- `docs/obsidian/bases/{specs,adrs,glossary,project-followups}.base` — four Bases queries (in-place, no copy step required).\n+- `docs/obsidian/canvas/{home,lifecycle}.canvas` — two Canvas files (in-place).\n+- `.gitignore` adds `.obsidian/` and `.trash/`.\n+- `docs/sink.md` rows for `docs/obsidian/`, plus a new narrative sub-section \"Obsidian UI layer\".\n+- `scripts/check-obsidian-assets.ts` plus `tests/scripts/obsidian-assets.test.ts`, wired into the verify gate via `scripts/lib/tasks.ts` and `package.json` (`check:obsidian-assets`).\n+\n+**Approaches considered and rejected:**\n+\n+- **Approach 2 — Scaffolding + authoring helpers.** Add Templater snippets that wrap `/adr:new`, `/glossary:new`, `/spec:start`. Rejected for v0.1: duplicates slash-command logic, drift risk, larger review surface. Reconsider in phase 2.\n+- **Approach 3 — Progressive ship across 4 PRs.** Split setup, Bases, Canvas, sink updates into separate PRs. Rejected: 4× review overhead, slower convergence on a coherent first cut. The same gradual-rollout intent is preserved by deferring phase 2 entirely and shipping future Bases / Canvases as their own follow-up PRs.\n+- **Approach 4 — Assets under `templates/obsidian/`.** Rejected after sink review: `templates/` per `docs/sink.md` holds blank artifacts that \"stages copy + fill\" (`*-template.md`). Bases and Canvas files are *committed reference artifacts* used in place, not stage-fill templates — putting them in `templates/` is a category mismatch. `docs/obsidian/` co-locates them with the setup guide, matches the setup-guide-plus-assets shape, and avoids inventing a new top-level folder.\n+\n+## Architecture\n+\n+```\n+Repo (markdown + git + CI)\n+├── canonical artifacts (specs/, docs/, projects/, ...)\n+├── slash commands + agents (.claude/)\n+├── vault gitignore (.obsidian/, .trash/)\n+└── Obsidian UI layer (docs/obsidian/)\n+    ├── README.md                        ← setup guide, plugin recs, manual acceptance\n+    ├── bases/                           ← live queries (read + property edit)\n+    │   ├── specs.base\n+    │   ├── adrs.base\n+    │   ├── glossary.base\n+    │   └── project-followups.base\n+    └── canvas/                          ← spatial layouts\n+        ├── home.canvas\n+        └── lifecycle.canvas\n+```\n+\n+**Boundary:**\n+- Repo owns canonical artifacts and frontmatter schema.\n+- `docs/obsidian/` owns setup guide and committed Bases / Canvas files.\n+- Slash commands and agents are unchanged. They tolerate user-added frontmatter keys (already do — schema is permissive).\n+- No Obsidian-specific files outside `docs/obsidian/`.\n+\n+**User flow:**\n+1. Clone repo. Vault root = repo root.\n+2. Install Obsidian (pinned version range — see setup guide).\n+3. Open the repo folder as a vault.\n+4. Enable core plugins Bases and Canvas (and any community plugins explicitly recommended in the setup guide).\n+5. Open `docs/obsidian/canvas/home.canvas`. Read.\n+6. Click into any of the four Bases under `docs/obsidian/bases/`. They read the canonical frontmatter and render rows.\n+\n+No copy step. Files live where they are committed; Obsidian opens them in place.\n+\n+## Components\n+\n+| Component | Path | Purpose |\n+|---|---|---|\n+| Setup guide | `docs/obsidian/README.md` | Folder entry point with required frontmatter (`title`, `folder`, `description`, `entry_point: true`). Install steps, Obsidian version pin, plugin list, opening instructions, screenshot, manual acceptance checklist (rows for the 10-minute target), link to ADR-0013. |\n+| Specs Base | `docs/obsidian/bases/specs.base` | Table over `specs/*/workflow-state.md`. Columns: `feature`, `area`, `current_stage`, `status`, `last_updated`, `last_agent`. Default filter: `status == \"active\"`. |\n+| ADRs Base | `docs/obsidian/bases/adrs.base` | Table over `docs/adr/*.md`. Columns: `id`, `title`, `status`, `date`, `supersedes`, `superseded-by`. Default sort: `id` asc. **Plan-stage prerequisite:** audit existing ADR-0001…0012 frontmatter to confirm every accepted ADR carries an `id: ADR-NNNN` key (sample of ADR-0012 confirms; full audit owned by the planner before writing the Base). |\n+| Glossary Base | `docs/obsidian/bases/glossary.base` | Table over `docs/glossary/*.md` per ADR-0010. Columns: `term`, `aliases`, `status`, `last-updated`, `tags`. Default sort: `term` asc. |\n+| Project Followups Base | `docs/obsidian/bases/project-followups.base` | Table over `projects/*/followup-register.md`. Columns: `id`, `type`, `owner`, `status`, `due`. **Scope is explicit:** Project Manager Track only. Out of scope for phase 1: `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`, `sales/<*>/revisions/`. Empty until Project Manager Track is in use. |\n+| Home Canvas | `docs/obsidian/canvas/home.canvas` | Landing hub. Cards link to README, AGENTS, constitution, MEMORY index, sink, traceability docs, ADR index, glossary index, each Base, each track doc. |\n+| Lifecycle Canvas | `docs/obsidian/canvas/lifecycle.canvas` | Stages 1–11 as labelled nodes wired with edges showing artifact flow. Side branches show optional tracks (Stock-taking, Discovery, Sales, Project, Roadmap, Portfolio, Quality, Scaffolding). |\n+| READMEs in `bases/` and `canvas/` | (none) | **Explicit non-deliverable.** Following the `docs/glossary/` precedent (per ADR-0010), the directory listing is the index. No `README.md` in `docs/obsidian/bases/` or `docs/obsidian/canvas/`. `npm run check:frontmatter` will not flag these directories because no README exists. |\n+| Gitignore additions | `.gitignore` | `.obsidian/` and `.trash/`. |\n+| Sink updates | `docs/sink.md` | (1) Layout-table addition for `docs/obsidian/` showing `README.md`, `bases/`, `canvas/`. (2) Ownership-table rows for the setup guide, the Bases assets, and the Canvas assets, with mutability notes. (3) New narrative sub-section \"Obsidian UI layer sub-tree\" mirroring the existing track sub-section style. |\n+| ADR-0013 | `docs/adr/0013-add-obsidian-as-ui-layer.md` | Records the decision. Status: proposed. Numbering after current ADR-0012. References ADR-0010 since glossary sharding shapes the `glossary.base` schema. |\n+| State guard script | `scripts/check-obsidian-assets.ts` | TypeScript script invoked via `tsx`. Verifies (1) no `.obsidian/` or `.trash/` paths are tracked in git; (2) every shipped `*.base` under `docs/obsidian/bases/` parses as YAML; (3) every shipped `*.canvas` under `docs/obsidian/canvas/` parses as JSON. **Distinct from the existing `scripts/check-obsidian.ts`** (which validates Obsidian-compatibility of repo markdown). The two scripts coexist; the new check focuses on vault-asset hygiene. |\n+| State guard test | `tests/scripts/obsidian-assets.test.ts` | Colocated with existing `tests/scripts/*.test.ts` and exercised by `npm run test:scripts` (driven by `scripts/test-scripts.ts`). Covers: (1) clean repo passes; (2) tracked `.obsidian/workspace.json` fails; (3) malformed `.base` (invalid YAML) fails; (4) malformed `.canvas` (invalid JSON) fails. |\n+| Verify-gate wiring | `package.json` + `scripts/lib/tasks.ts` | (1) Add `\"check:obsidian-assets\": \"tsx scripts/check-obsidian-assets.ts\"` to `package.json` scripts. (2) Add a corresponding entry to the `checkTasks` array in `scripts/lib/tasks.ts` (consumed by `scripts/verify.ts`) so `npm run verify` runs the new check. |\n+\n+## Data flow\n+\n+```\n+Author runs /spec:* | /adr:new | /glossary:new (terminal)\n+        │\n+        ▼\n+Markdown artifact created/updated under specs/, docs/, projects/, ...\n+        │\n+        ▼\n+Frontmatter (YAML) + body persisted; git tracks change\n+        │\n+        ▼\n+─────────────────────────────────────────────\n+Obsidian vault (= repo root, .obsidian/ ignored)\n+  ├─ Bases at docs/obsidian/bases/*.base read frontmatter live → table view\n+  │   (also support inline edit via property panel)\n+  ├─ Canvas at docs/obsidian/canvas/*.canvas reads file links → spatial view\n+  └─ Backlinks/graph reads [[wikilinks]] + plain links\n+        │\n+        ▼\n+Reader navigates, edits inline, or drops to terminal for stage transitions\n+```\n+\n+**Edit paths (v0.1 stance — full user control):**\n+- User has full edit authority in Obsidian — frontmatter, body, properties, state — via Bases UI, the property editor, or text editing.\n+- Slash commands remain the *recommended* path for stage transitions and new-artifact creation (frontmatter pre-fill, sink path correctness, downstream agent inputs preserved). The setup guide says so but does not enforce.\n+- If the user breaks workflow state via Obsidian, that is user error in v0.1. CI / git revert is the recovery path. Phase 2 plugin is where guardrails could come back.\n+\n+**Invariants:**\n+- Bases and Canvas are bidirectional editing surfaces — Bases especially, because the user can add new frontmatter keys through the property editor.\n+- New user-added frontmatter keys are tolerated by agents (the schema is already permissive). Such keys remain user-owned and are not consumed by workflow agents until promoted into the canonical schema via an ADR.\n+- `.obsidian/` per-user state stays local and never reaches git.\n+\n+## `.base` schema decision (resolved at design stage, not deferred)\n+\n+**Pinned:** Obsidian 1.7+ ships Bases as a core plugin (no Community Plugins install needed). Setup guide pins \"tested with Obsidian 1.7.x and Bases as enabled core plugin.\" Older Obsidian users are out of scope for v0.1 — the setup guide tells them to upgrade.\n+\n+**Per-Base schema sketch** (final YAML keys validated during plan stage against the Obsidian 1.7 release notes; the *shape* below is design-locked):\n+\n+```yaml\n+# specs.base\n+filters:\n+  - and:\n+      - file.path.startsWith(\"specs/\")\n+      - file.name == \"workflow-state.md\"\n+formulas:\n+  feature: file.frontmatter.feature\n+  area: file.frontmatter.area\n+  current_stage: file.frontmatter.current_stage\n+  status: file.frontmatter.status\n+  last_updated: file.frontmatter.last_updated\n+  last_agent: file.frontmatter.last_agent\n+views:\n+  - type: table\n+    columns: [feature, area, current_stage, status, last_updated, last_agent]\n+    sort: [{ column: last_updated, direction: desc }]\n+    filter: status == \"active\"\n+```\n+\n+```yaml\n+# adrs.base\n+filters:\n+  - and:\n+      - file.path.startsWith(\"docs/adr/\")\n+      - file.frontmatter.id startsWith \"ADR-\"\n+formulas:\n+  id: file.frontmatter.id\n+  title: file.frontmatter.title\n+  status: file.frontmatter.status\n+  date: file.frontmatter.date\n+  supersedes: file.frontmatter.supersedes\n+  superseded_by: file.frontmatter[\"superseded-by\"]\n+views:\n+  - type: table\n+    columns: [id, title, status, date, supersedes, superseded_by]\n+    sort: [{ column: id, direction: asc }]\n+```\n+\n+```yaml\n+# glossary.base — per ADR-0010 (one file per term)\n+filters:\n+  - file.path.startsWith(\"docs/glossary/\")\n+formulas:\n+  term: file.frontmatter.term\n+  aliases: file.frontmatter.aliases\n+  status: file.frontmatter.status\n+  last_updated: file.frontmatter[\"last-updated\"]\n+  tags: file.frontmatter.tags\n+views:\n+  - type: table\n+    columns: [term, aliases, status, last_updated, tags]\n+    sort: [{ column: term, direction: asc }]\n+```\n+\n+```yaml\n+# project-followups.base — Project Manager Track only\n+filters:\n+  - and:\n+      - file.path.startsWith(\"projects/\")\n+      - file.name == \"followup-register.md\"\n+formulas: {} # rows come from per-row frontmatter inside the register",
      "path": "docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md",
      "commit_id": "01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff",
      "original_commit_id": "01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Redesign followups Base to match file-per-row semantics**\n\nThis spec line assumes Bases can create rows from “per-row frontmatter inside the register,” but in this repo `followup-register.md` entries are markdown sections/tables (see `templates/followup-register-template.md`), not per-note properties. As written, the Base will produce one row per `followup-register.md` file and the declared columns (`id`, `type`, `owner`, `status`, `due`) will be empty or unusable, so the Project Followups dashboard goal cannot be met without changing the data model (e.g., one note per follow-up) or using a different parser path.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-28T23:00:39Z",
      "updated_at": "2026-04-28T23:00:39Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157712079",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157712079"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157712079"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157712079/reactions",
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
      "original_line": 235,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 235,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157743411",
      "pull_request_review_id": 4193089169,
      "id": 3157743411,
      "node_id": "PRRC_kwDOSNUxQM68N1cz",
      "diff_hunk": "@@ -0,0 +1,291 @@\n+---\n+title: Obsidian as opt-in UI layer for the Specorator template\n+date: 2026-04-29\n+status: draft\n+phase: design (pre-/spec:idea)\n+authors:\n+  - human + claude (brainstorming)\n+related:\n+  - docs/sink.md\n+  - memory/constitution.md\n+  - .claude/memory/MEMORY.md\n+  - docs/adr/0010-shard-glossary-into-one-file-per-term.md\n+---\n+\n+# Obsidian as opt-in UI layer\n+\n+## Problem\n+\n+The Specorator repo is markdown-native: every artifact under `specs/`, `docs/`, `projects/`, `discovery/`, `portfolio/`, `roadmaps/`, `quality/`, `sales/`, `stock-taking/`, and `scaffolding/` is markdown with YAML frontmatter, version-controlled in git and quality-assured by GitHub Actions. There is no UI for navigating, querying, or visualising the workflow state — readers fall back to terminal `ls` / `grep` and a text editor.\n+\n+A team adopting the template needs:\n+\n+- **Onboarding** — a new contributor opens the repo and immediately sees what stage every feature is in, what ADRs exist, what's defined in the glossary, and which followups are open.\n+- **Authoring** — a contributor edits artifacts with frontmatter awareness; new artifacts still go through the canonical slash commands.\n+- **Navigating** — a contributor finds related artifacts via live queries (e.g., \"all REQ-AUTH-* across specs\", \"all open project followups\", \"ADRs touching architecture\") and sees relationships visually.\n+\n+Obsidian fits: it treats a folder of markdown as a vault, supports YAML frontmatter natively, has Bases (live database-style queries over frontmatter), Canvas (spatial freeform layouts), backlinks, and graph view out of the box. The repo is *already* an Obsidian vault — it just needs setup.\n+\n+Reversibility note (Constitution Article IX): phase 1 is fully reversible. Removing the layer is `rm -r docs/obsidian/` plus a `.gitignore` revert; canonical artifacts are untouched.\n+\n+## Scope\n+\n+**In scope (phase 1):**\n+- Vault config conventions (`.obsidian/` and `.trash/` ignored; per-user state stays local).\n+- Setup guide explaining how to open the repo as a vault, which Obsidian version to use, and which plugins to install.\n+- Curated, committed Bases queries over existing frontmatter (`specs.base`, `adrs.base`, `glossary.base`, `project-followups.base`).\n+- Curated, committed Canvas layouts (`home.canvas`, `lifecycle.canvas`).\n+- ADR recording the decision to add Obsidian as the official opt-in UI layer.\n+- Sink doc updated with new paths, Ownership rows, and a narrative sub-section for the Obsidian UI layer.\n+- New CI guard (`check:obsidian-assets`) covering: no `.obsidian/` or `.trash/` files tracked, every shipped `.base` parses as YAML, every shipped `.canvas` parses as JSON. Wired into the existing verify-gate via `scripts/lib/tasks.ts` and `package.json`.\n+\n+**Out of scope (deferred):**\n+- Custom Obsidian plugin to surface workflow state, dispatch slash commands, or embed an agent UI. Will be specced separately.\n+- Templater / QuickAdd / Shell-commands plugin integration that wraps `/spec:*`, `/adr:new`, `/glossary:new`, etc. Authoring stays in the terminal in v0.1.\n+- Opinions about which non-core Obsidian plugins users *must* install beyond the recommended baseline.\n+- Any guardrails inside Obsidian against breaking the workflow state machine — v0.1 trusts the user with full edit authority.\n+- Adding followup-style queries beyond `projects/<*>/followup-register.md` (e.g., `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`). Phase 1 deliberately ships *one* followup Base scoped to the Project Manager Track.\n+\n+## Goals\n+\n+1. From `git clone` to a rendered `Specs Base` showing ≥1 row, with Bases and Canvas plugins enabled and `home.canvas` opened, in under 10 minutes — without the user manually editing any JSON, YAML, or symlinks.\n+2. The repo's canonical artifacts and frontmatter schema have **no required schema change**. Bases consume existing frontmatter; the Obsidian layer introduces no new required keys. Users may add optional keys via Bases' property editor — those are user-owned and ignored by agents until promoted via ADR.\n+3. Per-user vault state never leaks into git.\n+4. Future additions (more Bases, more Canvases, additional followup queries) ship as their own PRs without touching unrelated parts of the template.\n+\n+## Non-goals\n+\n+- Replacing the terminal or slash commands as the workflow control plane.\n+- Enforcing Obsidian as the only UI. The repo remains usable from any markdown-aware editor.\n+- Bidirectional schema enforcement. Users may add custom frontmatter via Obsidian's property editor; the workflow tolerates unknown keys.\n+\n+## Approach\n+\n+**Approach 1 — Thin scaffolding, in-place assets (selected).** Obsidian is opened on the repo root, so committed Bases and Canvas live at paths Obsidian opens by default. No copy step.\n+\n+A single PR ships:\n+- ADR-0013 recording the decision (with cross-references to ADR-0010 since glossary sharding shaped the `glossary.base` schema).\n+- `docs/obsidian/README.md` — setup guide with required folder entry-point frontmatter, Obsidian version pin, plugin recommendations, screenshot, manual acceptance checklist, link to ADR-0013.\n+- `docs/obsidian/bases/{specs,adrs,glossary,project-followups}.base` — four Bases queries (in-place, no copy step required).\n+- `docs/obsidian/canvas/{home,lifecycle}.canvas` — two Canvas files (in-place).\n+- `.gitignore` adds `.obsidian/` and `.trash/`.\n+- `docs/sink.md` rows for `docs/obsidian/`, plus a new narrative sub-section \"Obsidian UI layer\".\n+- `scripts/check-obsidian-assets.ts` plus `tests/scripts/obsidian-assets.test.ts`, wired into the verify gate via `scripts/lib/tasks.ts` and `package.json` (`check:obsidian-assets`).\n+\n+**Approaches considered and rejected:**\n+\n+- **Approach 2 — Scaffolding + authoring helpers.** Add Templater snippets that wrap `/adr:new`, `/glossary:new`, `/spec:start`. Rejected for v0.1: duplicates slash-command logic, drift risk, larger review surface. Reconsider in phase 2.\n+- **Approach 3 — Progressive ship across 4 PRs.** Split setup, Bases, Canvas, sink updates into separate PRs. Rejected: 4× review overhead, slower convergence on a coherent first cut. The same gradual-rollout intent is preserved by deferring phase 2 entirely and shipping future Bases / Canvases as their own follow-up PRs.\n+- **Approach 4 — Assets under `templates/obsidian/`.** Rejected after sink review: `templates/` per `docs/sink.md` holds blank artifacts that \"stages copy + fill\" (`*-template.md`). Bases and Canvas files are *committed reference artifacts* used in place, not stage-fill templates — putting them in `templates/` is a category mismatch. `docs/obsidian/` co-locates them with the setup guide, matches the setup-guide-plus-assets shape, and avoids inventing a new top-level folder.\n+\n+## Architecture\n+\n+```\n+Repo (markdown + git + CI)\n+├── canonical artifacts (specs/, docs/, projects/, ...)\n+├── slash commands + agents (.claude/)\n+├── vault gitignore (.obsidian/, .trash/)\n+└── Obsidian UI layer (docs/obsidian/)\n+    ├── README.md                        ← setup guide, plugin recs, manual acceptance\n+    ├── bases/                           ← live queries (read + property edit)\n+    │   ├── specs.base\n+    │   ├── adrs.base\n+    │   ├── glossary.base\n+    │   └── project-followups.base\n+    └── canvas/                          ← spatial layouts\n+        ├── home.canvas\n+        └── lifecycle.canvas\n+```\n+\n+**Boundary:**\n+- Repo owns canonical artifacts and frontmatter schema.\n+- `docs/obsidian/` owns setup guide and committed Bases / Canvas files.\n+- Slash commands and agents are unchanged. They tolerate user-added frontmatter keys (already do — schema is permissive).\n+- No Obsidian-specific files outside `docs/obsidian/`.\n+\n+**User flow:**\n+1. Clone repo. Vault root = repo root.\n+2. Install Obsidian (pinned version range — see setup guide).\n+3. Open the repo folder as a vault.\n+4. Enable core plugins Bases and Canvas (and any community plugins explicitly recommended in the setup guide).\n+5. Open `docs/obsidian/canvas/home.canvas`. Read.\n+6. Click into any of the four Bases under `docs/obsidian/bases/`. They read the canonical frontmatter and render rows.\n+\n+No copy step. Files live where they are committed; Obsidian opens them in place.\n+\n+## Components\n+\n+| Component | Path | Purpose |\n+|---|---|---|\n+| Setup guide | `docs/obsidian/README.md` | Folder entry point with required frontmatter (`title`, `folder`, `description`, `entry_point: true`). Install steps, Obsidian version pin, plugin list, opening instructions, screenshot, manual acceptance checklist (rows for the 10-minute target), link to ADR-0013. |\n+| Specs Base | `docs/obsidian/bases/specs.base` | Table over `specs/*/workflow-state.md`. Columns: `feature`, `area`, `current_stage`, `status`, `last_updated`, `last_agent`. Default filter: `status == \"active\"`. |\n+| ADRs Base | `docs/obsidian/bases/adrs.base` | Table over `docs/adr/*.md`. Columns: `id`, `title`, `status`, `date`, `supersedes`, `superseded-by`. Default sort: `id` asc. **Plan-stage prerequisite:** audit existing ADR-0001…0012 frontmatter to confirm every accepted ADR carries an `id: ADR-NNNN` key (sample of ADR-0012 confirms; full audit owned by the planner before writing the Base). |\n+| Glossary Base | `docs/obsidian/bases/glossary.base` | Table over `docs/glossary/*.md` per ADR-0010. Columns: `term`, `aliases`, `status`, `last-updated`, `tags`. Default sort: `term` asc. |\n+| Project Followups Base | `docs/obsidian/bases/project-followups.base` | Table over `projects/*/followup-register.md`. Columns: `id`, `type`, `owner`, `status`, `due`. **Scope is explicit:** Project Manager Track only. Out of scope for phase 1: `roadmaps/<*>/decision-log.md`, `quality/<*>/improvement-plan.md`, `sales/<*>/revisions/`. Empty until Project Manager Track is in use. |\n+| Home Canvas | `docs/obsidian/canvas/home.canvas` | Landing hub. Cards link to README, AGENTS, constitution, MEMORY index, sink, traceability docs, ADR index, glossary index, each Base, each track doc. |\n+| Lifecycle Canvas | `docs/obsidian/canvas/lifecycle.canvas` | Stages 1–11 as labelled nodes wired with edges showing artifact flow. Side branches show optional tracks (Stock-taking, Discovery, Sales, Project, Roadmap, Portfolio, Quality, Scaffolding). |\n+| READMEs in `bases/` and `canvas/` | (none) | **Explicit non-deliverable.** Following the `docs/glossary/` precedent (per ADR-0010), the directory listing is the index. No `README.md` in `docs/obsidian/bases/` or `docs/obsidian/canvas/`. `npm run check:frontmatter` will not flag these directories because no README exists. |\n+| Gitignore additions | `.gitignore` | `.obsidian/` and `.trash/`. |\n+| Sink updates | `docs/sink.md` | (1) Layout-table addition for `docs/obsidian/` showing `README.md`, `bases/`, `canvas/`. (2) Ownership-table rows for the setup guide, the Bases assets, and the Canvas assets, with mutability notes. (3) New narrative sub-section \"Obsidian UI layer sub-tree\" mirroring the existing track sub-section style. |\n+| ADR-0013 | `docs/adr/0013-add-obsidian-as-ui-layer.md` | Records the decision. Status: proposed. Numbering after current ADR-0012. References ADR-0010 since glossary sharding shapes the `glossary.base` schema. |\n+| State guard script | `scripts/check-obsidian-assets.ts` | TypeScript script invoked via `tsx`. Verifies (1) no `.obsidian/` or `.trash/` paths are tracked in git; (2) every shipped `*.base` under `docs/obsidian/bases/` parses as YAML; (3) every shipped `*.canvas` under `docs/obsidian/canvas/` parses as JSON. **Distinct from the existing `scripts/check-obsidian.ts`** (which validates Obsidian-compatibility of repo markdown). The two scripts coexist; the new check focuses on vault-asset hygiene. |\n+| State guard test | `tests/scripts/obsidian-assets.test.ts` | Colocated with existing `tests/scripts/*.test.ts` and exercised by `npm run test:scripts` (driven by `scripts/test-scripts.ts`). Covers: (1) clean repo passes; (2) tracked `.obsidian/workspace.json` fails; (3) malformed `.base` (invalid YAML) fails; (4) malformed `.canvas` (invalid JSON) fails. |\n+| Verify-gate wiring | `package.json` + `scripts/lib/tasks.ts` | (1) Add `\"check:obsidian-assets\": \"tsx scripts/check-obsidian-assets.ts\"` to `package.json` scripts. (2) Add a corresponding entry to the `checkTasks` array in `scripts/lib/tasks.ts` (consumed by `scripts/verify.ts`) so `npm run verify` runs the new check. |\n+\n+## Data flow\n+\n+```\n+Author runs /spec:* | /adr:new | /glossary:new (terminal)\n+        │\n+        ▼\n+Markdown artifact created/updated under specs/, docs/, projects/, ...\n+        │\n+        ▼\n+Frontmatter (YAML) + body persisted; git tracks change\n+        │\n+        ▼\n+─────────────────────────────────────────────\n+Obsidian vault (= repo root, .obsidian/ ignored)\n+  ├─ Bases at docs/obsidian/bases/*.base read frontmatter live → table view\n+  │   (also support inline edit via property panel)\n+  ├─ Canvas at docs/obsidian/canvas/*.canvas reads file links → spatial view\n+  └─ Backlinks/graph reads [[wikilinks]] + plain links\n+        │\n+        ▼\n+Reader navigates, edits inline, or drops to terminal for stage transitions\n+```\n+\n+**Edit paths (v0.1 stance — full user control):**\n+- User has full edit authority in Obsidian — frontmatter, body, properties, state — via Bases UI, the property editor, or text editing.\n+- Slash commands remain the *recommended* path for stage transitions and new-artifact creation (frontmatter pre-fill, sink path correctness, downstream agent inputs preserved). The setup guide says so but does not enforce.\n+- If the user breaks workflow state via Obsidian, that is user error in v0.1. CI / git revert is the recovery path. Phase 2 plugin is where guardrails could come back.\n+\n+**Invariants:**\n+- Bases and Canvas are bidirectional editing surfaces — Bases especially, because the user can add new frontmatter keys through the property editor.\n+- New user-added frontmatter keys are tolerated by agents (the schema is already permissive). Such keys remain user-owned and are not consumed by workflow agents until promoted into the canonical schema via an ADR.\n+- `.obsidian/` per-user state stays local and never reaches git.\n+\n+## `.base` schema decision (resolved at design stage, not deferred)\n+\n+**Pinned:** Obsidian 1.7+ ships Bases as a core plugin (no Community Plugins install needed). Setup guide pins \"tested with Obsidian 1.7.x and Bases as enabled core plugin.\" Older Obsidian users are out of scope for v0.1 — the setup guide tells them to upgrade.\n+\n+**Per-Base schema sketch** (final YAML keys validated during plan stage against the Obsidian 1.7 release notes; the *shape* below is design-locked):\n+\n+```yaml\n+# specs.base\n+filters:\n+  - and:\n+      - file.path.startsWith(\"specs/\")\n+      - file.name == \"workflow-state.md\"\n+formulas:\n+  feature: file.frontmatter.feature\n+  area: file.frontmatter.area\n+  current_stage: file.frontmatter.current_stage\n+  status: file.frontmatter.status\n+  last_updated: file.frontmatter.last_updated\n+  last_agent: file.frontmatter.last_agent\n+views:\n+  - type: table\n+    columns: [feature, area, current_stage, status, last_updated, last_agent]\n+    sort: [{ column: last_updated, direction: desc }]\n+    filter: status == \"active\"\n+```\n+\n+```yaml\n+# adrs.base\n+filters:\n+  - and:\n+      - file.path.startsWith(\"docs/adr/\")\n+      - file.frontmatter.id startsWith \"ADR-\"\n+formulas:\n+  id: file.frontmatter.id\n+  title: file.frontmatter.title\n+  status: file.frontmatter.status\n+  date: file.frontmatter.date\n+  supersedes: file.frontmatter.supersedes\n+  superseded_by: file.frontmatter[\"superseded-by\"]\n+views:\n+  - type: table\n+    columns: [id, title, status, date, supersedes, superseded_by]\n+    sort: [{ column: id, direction: asc }]\n+```\n+\n+```yaml\n+# glossary.base — per ADR-0010 (one file per term)\n+filters:\n+  - file.path.startsWith(\"docs/glossary/\")\n+formulas:\n+  term: file.frontmatter.term\n+  aliases: file.frontmatter.aliases\n+  status: file.frontmatter.status\n+  last_updated: file.frontmatter[\"last-updated\"]\n+  tags: file.frontmatter.tags\n+views:\n+  - type: table\n+    columns: [term, aliases, status, last_updated, tags]\n+    sort: [{ column: term, direction: asc }]\n+```\n+\n+```yaml\n+# project-followups.base — Project Manager Track only\n+filters:\n+  - and:\n+      - file.path.startsWith(\"projects/\")\n+      - file.name == \"followup-register.md\"\n+formulas: {} # rows come from per-row frontmatter inside the register",
      "path": "docs/superpowers/specs/2026-04-29-obsidian-ui-layer-design.md",
      "commit_id": "01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff",
      "original_commit_id": "01b4e4827d017ddb36dbdebe7b0fa23a3a1b39ff",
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
      "body": "Addressed in 533f076. Confirmed Bases is file-granularity. Phase 1 now ships 3 Bases over file-per-entity artifacts only (specs, ADRs, glossary). New ADR-0014 (status: proposed) records the shard pattern for the 6 log-shaped registers (followup-register, health-register, weekly-log, decision-log, communication-log, improvement-plan), modelled on ADR-0010. Per-track shards + their Bases land in future per-track PRs.",
      "created_at": "2026-04-28T23:08:27Z",
      "updated_at": "2026-04-28T23:08:27Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157743411",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157743411"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/73#discussion_r3157743411"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/73"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157743411/reactions",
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
      "original_line": 235,
      "side": "RIGHT",
      "in_reply_to_id": 3157712079,
      "author_association": "OWNER",
      "original_position": 235,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
