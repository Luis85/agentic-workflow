---
number: 17
kind: pull-request
type: pull-request
type_locked: false
title: "feat: add opt-in Project Manager Track based on P3.Express"
aliases:
  - "feat: add opt-in Project Manager Track based on P3.Express"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/17
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T20:34:00Z
updated_at: 2026-04-27T20:47:45Z
closed_at: 2026-04-27T20:46:50Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T20:46:50Z
merge_commit_sha: 3e6725aabc471427ba83acbd35d1897eed849246
base_ref: main
head_ref: claude/add-projects-manager-role-QVO3p
review_count: 1
review_comments_count: 3
commit_count: 5
changed_files: 23
additions: 1764
deletions: 3
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat: add opt-in Project Manager Track based on P3.Express

Source: https://github.com/Luis85/agentic-workflow/pull/17

## Body

$(cat <<'EOF'
## Summary

- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)
- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence
- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged

## What's included

### Core methodology
- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives
- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)

### Agent
- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`

### Slash commands (7)
- `/project:start` — scaffold `projects/<slug>/`
- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go
- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update
- `/project:change` — situational: log + 4-field impact assessment for change requests
- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)
- `/project:close` — Group F: project closure document; gates on human sign-off
- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)

### Conversational entry
- `.claude/skills/project-run/SKILL.md` — auto-triggers on "let's start a client project", "set up a service engagement", etc.

### P3.Express 4-document model (templates)
| Template | P3 Document | Purpose |
|---|---|---|
| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |
| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |
| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |
| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |
| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |
| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |
| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |

### Updated cross-cutting docs
- `CLAUDE.md` — added project-run conversational entry, updated agent class count
- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count
- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section
- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track

## Key design decisions

**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.

**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction ("is this a risk or an issue?") and keeps the weekly update to one file.

**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.

## Test plan

- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly
- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents
- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`
- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files
- [ ] Verify `/project:change` populates all 4 impact fields before escalating
- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)
- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input
- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`

https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT
EOF
)

---
_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24922564608,
    "node_id": "HRDE_lADOSNUxQM8AAAABApt4tM8AAAAFzYAoAA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922564608",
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
    "created_at": "2026-04-27T20:47:45Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
      "id": 4338710708,
      "node_id": "PR_kwDOSNUxQM7WG24L",
      "number": 17,
      "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
      "created_at": "2026-04-27T20:34:00Z",
      "updated_at": "2026-04-27T20:47:45Z",
      "closed_at": "2026-04-27T20:46:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
        "merged_at": "2026-04-27T20:46:50Z"
      },
      "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24922537069,
    "node_id": "CE_lADOSNUxQM8AAAABApt4tM8AAAAFzX-8bQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922537069",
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
    "created_at": "2026-04-27T20:46:50Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
      "id": 4338710708,
      "node_id": "PR_kwDOSNUxQM7WG24L",
      "number": 17,
      "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
      "created_at": "2026-04-27T20:34:00Z",
      "updated_at": "2026-04-27T20:47:45Z",
      "closed_at": "2026-04-27T20:46:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
        "merged_at": "2026-04-27T20:46:50Z"
      },
      "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24922537011,
    "node_id": "ME_lADOSNUxQM8AAAABApt4tM8AAAAFzX-8Mw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922537011",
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
    "commit_id": "3e6725aabc471427ba83acbd35d1897eed849246",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e6725aabc471427ba83acbd35d1897eed849246",
    "created_at": "2026-04-27T20:46:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
      "id": 4338710708,
      "node_id": "PR_kwDOSNUxQM7WG24L",
      "number": 17,
      "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
      "created_at": "2026-04-27T20:34:00Z",
      "updated_at": "2026-04-27T20:47:45Z",
      "closed_at": "2026-04-27T20:46:50Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
        "merged_at": "2026-04-27T20:46:50Z"
      },
      "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4184032258

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 46cdf587fbe1767e0100d275262923ad1db4aecf
- Submitted: 2026-04-27T20:38:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/17#pullrequestreview-4184032258


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `46cdf587fb`
    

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

### Review Comment 3150041426

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/project/change.md
- Line: 34
- Commit: d11666b8967674895b006790eab9bbf909d59d06
- Created: 2026-04-27T20:38:33Z
- Updated: 2026-04-27T20:38:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041426

```diff
@@ -0,0 +1,51 @@
+---
+description: Project Manager Track — Situational (Change Control). Logs a change request, assesses impact on scope/schedule/budget/risk, and escalates for human decision.
+allowed-tools: [Read, Edit, Write]
+model: sonnet
+---
+
+# /project:change
+
+Log and assess a change request (P3.Express D01 — situational). Read [`docs/project-track.md`](../../../docs/project-track.md) §6 before starting.
+
+## Inputs
+
+The user describes a change the client or stakeholder has requested. It may arrive as:
+- A Slack/email message forwarded into the conversation.
+- A verbal description ("the client wants to add X").
+- A newly discovered scope gap.
+
+## Procedure
+
+1. Collect the change details. If unclear, ask: what is being added, changed, or removed?
+2. Open `projects/<slug>/followup-register.md`. Append a new entry with:
+   - `type: change-request`
+   - `description`: what is being requested (plain language, one paragraph)
+   - `cause`: who raised it and why
+   - `consequence`: what happens if approved vs. rejected
+   - `impact`: rate H/M/L overall
+   - `response`: filled in steps 3–5
+   - `custodian`: TBD until assigned by sponsor
+   - `status: open`
+   - `dates.raised`: today
+
+3. Assess **scope delta**: what exactly is being added, changed, or removed from `project-description.md` or `deliverables-map.md`? Quote the relevant sections and state the proposed change.
+
+4. Assess **schedule impact**: how many additional days or sprint-weeks does this add to the critical path? If unknown, estimate the range (e.g., "2–5 sprint-days"). Update `deliverables-map.md` by adding a flagged "PENDING APPROVAL" entry.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Defer deliverables-map edits until change approval**

Step 4 instructs updating `deliverables-map.md` before a sponsor decision, but the quality bar later says to never edit `project-description.md` or `deliverables-map.md` before approval; this contradiction can cause rejected or deferred requests to still alter the baseline scope/schedule artifacts, weakening the change-control gate the command is meant to enforce.

Useful? React with 👍 / 👎.

### Review Comment 3150041433

- Author: chatgpt-codex-connector[bot]
- Path: docs/adr/0007-add-project-manager-track.md
- Line: 72
- Commit: d11666b8967674895b006790eab9bbf909d59d06
- Created: 2026-04-27T20:38:33Z
- Updated: 2026-04-27T20:38:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041433

```diff
@@ -0,0 +1,151 @@
+---
+id: ADR-0006
+title: Add an opt-in Project Manager Track based on P3.Express
+status: accepted
+date: 2026-04-27
+deciders: [repo-owner]
+consulted: []
+informed: []
+supersedes: []
+superseded-by: []
+tags: [process, agents, project-management, p3express, service-provider]
+---
+
+# ADR-0006 — Add an opt-in Project Manager Track based on P3.Express
+
+## Status
+
+Accepted
+
+## Context
+
+The Spec Kit (Stages 1–11) and the Discovery Track (ADR-0005) together address the full software development lifecycle — from blank-page ideation through feature delivery. Both tracks are scoped to **product** concerns: what to build, how to build it, and whether it was built correctly.
+
+Teams using this template in a **service-provider context** — i.e., building software for clients rather than for an internal product — have a set of concerns that neither track addresses:
+
+- **Scope management**: what did we agree to deliver, and has that changed?
+- **Stakeholder communication**: who needs to know what, how often, and in which format?
+- **Schedule and budget tracking**: are we on track against the engagement contract?
+- **Risk and issue management**: what could go wrong, and what is already going wrong?
+- **Change control**: when the client asks for something new, how is that logged, assessed, and approved before work begins?
+- **Project closure**: how is the engagement formally completed, and what lessons are captured?
+
+These concerns are **cross-feature and cross-sprint**. A single client engagement may include multiple discoveries, multiple feature deliveries, and potentially multiple release cycles. The `orchestrator` and `workflow-state.md` operate at the feature level; there is no artifact or agent responsible for the *project* level.
+
+### Why P3.Express
+
+P3.Express (https://p3.express/) is a lightweight, process-oriented project management framework by Nader K. Rad and Frank Turley, released under Creative Commons. It organises project processes into three categories:
+
+| Category | When it runs | Examples |
+|---|---|---|
+| **Transitional** | At project start, stage gates, closure | Initiation, Planning, Closure |
+| **Periodic** | On a cadence (daily, weekly, monthly) | Status review, log updates |
+| **Situational** | When triggered | Issue handling, change control, risk response |
+
+P3.Express was chosen over heavier standards (PRINCE2, PMI PMBOK) because:
+
+1. **Scale fit** — a single-agent PM that shadows one human is P3.Express-sized, not PMBOK-sized.
+2. **Artifact minimalism** — the framework's outputs (charter, plan, risk register, issue log, change log, status report, closure) map cleanly to Markdown files and the existing repo sink layout.
+3. **Process cadence** — the weekly review cycle maps well to sprint-style development; the daily log works as an append-only file.
+4. **Open licence** — the framework is publicly documented and citable without a paywall.
+
+### Why a new track (not an extension of Stage 3 or the orchestrator)
+
+The existing `pm` agent (Stage 3) produces a requirements document. It does not manage schedules, stakeholders, budgets, or change control — and it should not. Article II (Separation of Concerns) forbids cross-stage shortcuts.
+
+The `orchestrator` routes within a single feature lifecycle. It has no concept of a project that spans multiple features or multiple teams over months.
+
+A dedicated **Project Manager Track** follows the established precedent (ADR-0004 for operational agents, ADR-0005 for the discovery track) of adding sibling tracks rather than expanding the scope of an existing stage or agent.
+
+## Decision
+
+We adopt a **Project Manager Track** as an opt-in sibling to the 11-stage lifecycle and the Discovery Track:
+
+- The track lives at the repo root under **`projects/<project-slug>/`**, parallel to `specs/`, `discovery/`, and `agents/operational/`.
+- A project corresponds to a **client engagement** or **delivery programme** — it is the container for one or more feature deliveries (`specs/<slug>/`), one or more discovery sprints (`discovery/<slug>/`), and the cross-cutting PM artefacts.
+- The track has one agent: **`project-manager`** — scoped to project-level governance, stakeholder management, risk/issue/change tracking, and periodic reporting. It does not do feature implementation, architecture, or testing.
+- The track's lifecycle maps directly to P3.Express:
+
+  | Phase | P3.Express mapping | Entry command | Output artifacts |
+  |---|---|---|---|
+  | **Initiation** | Transitional — Project Start | `/project:initiate` | `project-charter.md`, `stakeholder-register.md` |
+  | **Planning** | Transitional — Project Planning | `/project:plan` | `project-plan.md`, `risk-register.md` |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align ADR-0006 with implemented project command set**

The ADR’s lifecycle table documents `/project:plan` plus artifacts like `project-plan.md`, `risk-register.md`, `change-log.md`, and `issue-log.md`, but these commands/files are not implemented anywhere else in the repo (repo-wide `rg` only finds them in this ADR), so the accepted decision record currently points readers to non-existent workflow paths and conflicts with the actual followup-register-based track.

Useful? React with 👍 / 👎.

### Review Comment 3150041440

- Author: chatgpt-codex-connector[bot]
- Path: templates/deliverables-map-template.md
- Line: 32
- Commit: 46cdf587fbe1767e0100d275262923ad1db4aecf
- Created: 2026-04-27T20:38:33Z
- Updated: 2026-04-27T20:38:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041440

```diff
@@ -0,0 +1,79 @@
+---
+project: <project-slug>
+version: 1.0
+baselined: YYYY-MM-DD    # date plan was approved (A08)
+last-updated: YYYY-MM-DD
+---
+
+# Deliverables Map — <Project Name>
+
+> P3.Express Document 2 — created in Group A (Initiation, A05), refined each weekly cycle.
+> Structure: hierarchical list of **deliverables as nouns** (products, not tasks).
+> Rolling wave: only the current sprint's items need full breakdown; future items remain high-level.
+
+## Milestones
+
+| ID | Milestone | Target date | Forecast date | Status |
+|---|---|---|---|---|
+| M1 | [e.g., Alpha delivery — authentication] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |
+| M2 | [e.g., Beta delivery — full feature set] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |
+| M3 | [e.g., Go-live] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |
+
+## Deliverables hierarchy
+
+> Format: top-level deliverables → sub-deliverables → (optional) components.
+> Each deliverable links to its `specs/<slug>/` folder once created.
+
+### 1. [Top-level deliverable name]
+
+**Description:** [What this is — one paragraph]
+**Acceptance criteria:** [How we know it's done]
+**Milestone:** M1
+**Spec folder:** [specs/feature-slug/workflow-state.md](../specs/feature-slug/workflow-state.md) — TBD
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix project template links to specs/discovery roots**

Files generated from this template live in `projects/<slug>/`, so links to root-level `specs/` and `discovery/` need to go up two directories (`../../...`); the current `../specs/...` path is off by one and renders as a broken link, which breaks navigation/traceability from PM artifacts to feature state (the same pattern also appears in other new project templates).

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
    "id": 3592121867,
    "node_id": "PR_kwDOSNUxQM7WG24L",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
    "number": 17,
    "state": "closed",
    "locked": false,
    "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
    "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
    "created_at": "2026-04-27T20:34:00Z",
    "updated_at": "2026-04-27T20:47:45Z",
    "closed_at": "2026-04-27T20:46:50Z",
    "merged_at": "2026-04-27T20:46:50Z",
    "merge_commit_sha": "3e6725aabc471427ba83acbd35d1897eed849246",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/29d35e154eb143a22ec8247297b5d6588186a759",
    "head": {
      "label": "Luis85:claude/add-projects-manager-role-QVO3p",
      "ref": "claude/add-projects-manager-role-QVO3p",
      "sha": "29d35e154eb143a22ec8247297b5d6588186a759",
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
      "sha": "1e2db3bb25bbfbdc72ac645d6cab2949d72c11de",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/17"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/29d35e154eb143a22ec8247297b5d6588186a759"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 23,
    "additions": 1764,
    "deletions": 3
  },
  "comments": [],
  "events": [
    {
      "id": 24922564608,
      "node_id": "HRDE_lADOSNUxQM8AAAABApt4tM8AAAAFzYAoAA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922564608",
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
      "created_at": "2026-04-27T20:47:45Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "id": 4338710708,
        "node_id": "PR_kwDOSNUxQM7WG24L",
        "number": 17,
        "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
        "created_at": "2026-04-27T20:34:00Z",
        "updated_at": "2026-04-27T20:47:45Z",
        "closed_at": "2026-04-27T20:46:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
          "merged_at": "2026-04-27T20:46:50Z"
        },
        "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24922537069,
      "node_id": "CE_lADOSNUxQM8AAAABApt4tM8AAAAFzX-8bQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922537069",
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
      "created_at": "2026-04-27T20:46:50Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "id": 4338710708,
        "node_id": "PR_kwDOSNUxQM7WG24L",
        "number": 17,
        "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
        "created_at": "2026-04-27T20:34:00Z",
        "updated_at": "2026-04-27T20:47:45Z",
        "closed_at": "2026-04-27T20:46:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
          "merged_at": "2026-04-27T20:46:50Z"
        },
        "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24922537011,
      "node_id": "ME_lADOSNUxQM8AAAABApt4tM8AAAAFzX-8Mw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922537011",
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
      "commit_id": "3e6725aabc471427ba83acbd35d1897eed849246",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3e6725aabc471427ba83acbd35d1897eed849246",
      "created_at": "2026-04-27T20:46:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
        "id": 4338710708,
        "node_id": "PR_kwDOSNUxQM7WG24L",
        "number": 17,
        "title": "feat: add opt-in Project Manager Track based on P3.Express",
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
        "created_at": "2026-04-27T20:34:00Z",
        "updated_at": "2026-04-27T20:47:45Z",
        "closed_at": "2026-04-27T20:46:50Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/17",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/17.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/17.patch",
          "merged_at": "2026-04-27T20:46:50Z"
        },
        "body": "$(cat <<'EOF'\n## Summary\n\n- Adds an **opt-in Project Manager Track** for service-provider teams delivering software to clients (ADR-0006)\n- Based on **micro.P3.Express** (https://p3.express/) — the lightest-weight standards-aligned PM framework, covering 4 documents, 7 activity groups, and a weekly cadence\n- Fully isolated: teams with no client engagement continue using `specs/` + `discovery/` unchanged\n\n## What's included\n\n### Core methodology\n- `docs/adr/0006-add-project-manager-track.md` — decision record with rationale and alternatives\n- `docs/project-track.md` — full P3.Express methodology: 4 documents, 7 activity groups (A initiation, C/D weekly, E period-end, F closure, G post-project), methods (stakeholder matrix, RAG traffic lights, 4-field change assessment)\n\n### Agent\n- `.claude/agents/project-manager.md` — single PM agent with `Read/Edit/Write/WebSearch/WebFetch` tools; owns `projects/<slug>/` artifacts; links to but never edits `specs/` or `discovery/`\n\n### Slash commands (7)\n- `/project:start` — scaffold `projects/<slug>/`\n- `/project:initiate` — Group A: project-description + deliverables-map + followup-register; gates on human go/no-go\n- `/project:weekly` — Groups C+D: weekly review, RAG status, follow-up register update\n- `/project:change` — situational: log + 4-field impact assessment for change requests\n- `/project:report` — on-demand client-facing status report (RAG format, replaces prior)\n- `/project:close` — Group F: project closure document; gates on human sign-off\n- `/project:post` — Group G: post-project benefit evaluation (runs months after closure)\n\n### Conversational entry\n- `.claude/skills/project-run/SKILL.md` — auto-triggers on \"let's start a client project\", \"set up a service engagement\", etc.\n\n### P3.Express 4-document model (templates)\n| Template | P3 Document | Purpose |\n|---|---|---|\n| `project-description-template.md` | Doc 1 | Scope, objectives, stakeholders, budget |\n| `deliverables-map-template.md` | Doc 2 | WBS, milestones, feature links (rolling wave) |\n| `followup-register-template.md` | Doc 3 | **Single register** for risks + issues + changes + lessons |\n| `health-register-template.md` | Doc 4 | Satisfaction scores, peer reviews, governance |\n| `project-state-template.md` | — | State machine: phase, go/no-go history, blocking items |\n| `weekly-log-template.md` | — | Append-only C/D/E weekly entries |\n| `project-closure-template.md` | — | Group F: handover, satisfaction, lessons, archive |\n\n### Updated cross-cutting docs\n- `CLAUDE.md` — added project-run conversational entry, updated agent class count\n- `AGENTS.md` — added project-manager to agent class table, updated skill conductor count\n- `docs/sink.md` — added `projects/` tree to layout, ownership table, and sub-tree section\n- `.claude/memory/MEMORY.md` — added workflow rule for when to run the PM track\n\n## Key design decisions\n\n**Why P3.Express?** It's the only open (CC-licensed), process-oriented, minimal framework with exactly 4 documents and a weekly cadence that pairs naturally with sprint-based development. Full PRINCE2/PMBOK would require 10× the agent scope.\n\n**Why a single Follow-Up Register?** P3.Express's key insight: risks, issues, changes, and lessons are all uncertain items and should share one register. This eliminates routing friction (\"is this a risk or an issue?\") and keeps the weekly update to one file.\n\n**Why opt-in?** Teams building internal products don't need change control, status reports, or project closure. The track adds zero friction to the existing spec/discovery workflow for those teams.\n\n## Test plan\n\n- [ ] Verify `/project:start` scaffolds `projects/<slug>/project-state.md` correctly\n- [ ] Verify `/project:initiate` reads a client brief and produces the 3 founding documents\n- [ ] Verify go/no-go gate blocks advancement without human approval in `project-state.md`\n- [ ] Verify `/project:weekly` reads linked `specs/<slug>/workflow-state.md` files\n- [ ] Verify `/project:change` populates all 4 impact fields before escalating\n- [ ] Verify `/project:report` derives RAG from live artifact reads (not invented)\n- [ ] Verify `/project:close` does not set `closure_status: accepted` without human input\n- [ ] Verify `project-manager` agent cannot write to `specs/` or `discovery/`\n\nhttps://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT\nEOF\n)\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01X6cA9gJf9ycPCkessW71xT)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/17/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4184032258,
      "node_id": "PRR_kwDOSNUxQM75Y0QC",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `46cdf587fb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17#pullrequestreview-4184032258",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/17#pullrequestreview-4184032258"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17"
        }
      },
      "submitted_at": "2026-04-27T20:38:33Z",
      "commit_id": "46cdf587fbe1767e0100d275262923ad1db4aecf"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041426",
      "pull_request_review_id": 4184032258,
      "id": 3150041426,
      "node_id": "PRRC_kwDOSNUxQM67wdFS",
      "diff_hunk": "@@ -0,0 +1,51 @@\n+---\n+description: Project Manager Track — Situational (Change Control). Logs a change request, assesses impact on scope/schedule/budget/risk, and escalates for human decision.\n+allowed-tools: [Read, Edit, Write]\n+model: sonnet\n+---\n+\n+# /project:change\n+\n+Log and assess a change request (P3.Express D01 — situational). Read [`docs/project-track.md`](../../../docs/project-track.md) §6 before starting.\n+\n+## Inputs\n+\n+The user describes a change the client or stakeholder has requested. It may arrive as:\n+- A Slack/email message forwarded into the conversation.\n+- A verbal description (\"the client wants to add X\").\n+- A newly discovered scope gap.\n+\n+## Procedure\n+\n+1. Collect the change details. If unclear, ask: what is being added, changed, or removed?\n+2. Open `projects/<slug>/followup-register.md`. Append a new entry with:\n+   - `type: change-request`\n+   - `description`: what is being requested (plain language, one paragraph)\n+   - `cause`: who raised it and why\n+   - `consequence`: what happens if approved vs. rejected\n+   - `impact`: rate H/M/L overall\n+   - `response`: filled in steps 3–5\n+   - `custodian`: TBD until assigned by sponsor\n+   - `status: open`\n+   - `dates.raised`: today\n+\n+3. Assess **scope delta**: what exactly is being added, changed, or removed from `project-description.md` or `deliverables-map.md`? Quote the relevant sections and state the proposed change.\n+\n+4. Assess **schedule impact**: how many additional days or sprint-weeks does this add to the critical path? If unknown, estimate the range (e.g., \"2–5 sprint-days\"). Update `deliverables-map.md` by adding a flagged \"PENDING APPROVAL\" entry.",
      "path": ".claude/commands/project/change.md",
      "commit_id": "d11666b8967674895b006790eab9bbf909d59d06",
      "original_commit_id": "46cdf587fbe1767e0100d275262923ad1db4aecf",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Defer deliverables-map edits until change approval**\n\nStep 4 instructs updating `deliverables-map.md` before a sponsor decision, but the quality bar later says to never edit `project-description.md` or `deliverables-map.md` before approval; this contradiction can cause rejected or deferred requests to still alter the baseline scope/schedule artifacts, weakening the change-control gate the command is meant to enforce.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T20:38:33Z",
      "updated_at": "2026-04-27T20:38:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041426",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041426"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041426"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041426/reactions",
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
      "original_line": 34,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 34,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041433",
      "pull_request_review_id": 4184032258,
      "id": 3150041433,
      "node_id": "PRRC_kwDOSNUxQM67wdFZ",
      "diff_hunk": "@@ -0,0 +1,151 @@\n+---\n+id: ADR-0006\n+title: Add an opt-in Project Manager Track based on P3.Express\n+status: accepted\n+date: 2026-04-27\n+deciders: [repo-owner]\n+consulted: []\n+informed: []\n+supersedes: []\n+superseded-by: []\n+tags: [process, agents, project-management, p3express, service-provider]\n+---\n+\n+# ADR-0006 — Add an opt-in Project Manager Track based on P3.Express\n+\n+## Status\n+\n+Accepted\n+\n+## Context\n+\n+The Spec Kit (Stages 1–11) and the Discovery Track (ADR-0005) together address the full software development lifecycle — from blank-page ideation through feature delivery. Both tracks are scoped to **product** concerns: what to build, how to build it, and whether it was built correctly.\n+\n+Teams using this template in a **service-provider context** — i.e., building software for clients rather than for an internal product — have a set of concerns that neither track addresses:\n+\n+- **Scope management**: what did we agree to deliver, and has that changed?\n+- **Stakeholder communication**: who needs to know what, how often, and in which format?\n+- **Schedule and budget tracking**: are we on track against the engagement contract?\n+- **Risk and issue management**: what could go wrong, and what is already going wrong?\n+- **Change control**: when the client asks for something new, how is that logged, assessed, and approved before work begins?\n+- **Project closure**: how is the engagement formally completed, and what lessons are captured?\n+\n+These concerns are **cross-feature and cross-sprint**. A single client engagement may include multiple discoveries, multiple feature deliveries, and potentially multiple release cycles. The `orchestrator` and `workflow-state.md` operate at the feature level; there is no artifact or agent responsible for the *project* level.\n+\n+### Why P3.Express\n+\n+P3.Express (https://p3.express/) is a lightweight, process-oriented project management framework by Nader K. Rad and Frank Turley, released under Creative Commons. It organises project processes into three categories:\n+\n+| Category | When it runs | Examples |\n+|---|---|---|\n+| **Transitional** | At project start, stage gates, closure | Initiation, Planning, Closure |\n+| **Periodic** | On a cadence (daily, weekly, monthly) | Status review, log updates |\n+| **Situational** | When triggered | Issue handling, change control, risk response |\n+\n+P3.Express was chosen over heavier standards (PRINCE2, PMI PMBOK) because:\n+\n+1. **Scale fit** — a single-agent PM that shadows one human is P3.Express-sized, not PMBOK-sized.\n+2. **Artifact minimalism** — the framework's outputs (charter, plan, risk register, issue log, change log, status report, closure) map cleanly to Markdown files and the existing repo sink layout.\n+3. **Process cadence** — the weekly review cycle maps well to sprint-style development; the daily log works as an append-only file.\n+4. **Open licence** — the framework is publicly documented and citable without a paywall.\n+\n+### Why a new track (not an extension of Stage 3 or the orchestrator)\n+\n+The existing `pm` agent (Stage 3) produces a requirements document. It does not manage schedules, stakeholders, budgets, or change control — and it should not. Article II (Separation of Concerns) forbids cross-stage shortcuts.\n+\n+The `orchestrator` routes within a single feature lifecycle. It has no concept of a project that spans multiple features or multiple teams over months.\n+\n+A dedicated **Project Manager Track** follows the established precedent (ADR-0004 for operational agents, ADR-0005 for the discovery track) of adding sibling tracks rather than expanding the scope of an existing stage or agent.\n+\n+## Decision\n+\n+We adopt a **Project Manager Track** as an opt-in sibling to the 11-stage lifecycle and the Discovery Track:\n+\n+- The track lives at the repo root under **`projects/<project-slug>/`**, parallel to `specs/`, `discovery/`, and `agents/operational/`.\n+- A project corresponds to a **client engagement** or **delivery programme** — it is the container for one or more feature deliveries (`specs/<slug>/`), one or more discovery sprints (`discovery/<slug>/`), and the cross-cutting PM artefacts.\n+- The track has one agent: **`project-manager`** — scoped to project-level governance, stakeholder management, risk/issue/change tracking, and periodic reporting. It does not do feature implementation, architecture, or testing.\n+- The track's lifecycle maps directly to P3.Express:\n+\n+  | Phase | P3.Express mapping | Entry command | Output artifacts |\n+  |---|---|---|---|\n+  | **Initiation** | Transitional — Project Start | `/project:initiate` | `project-charter.md`, `stakeholder-register.md` |\n+  | **Planning** | Transitional — Project Planning | `/project:plan` | `project-plan.md`, `risk-register.md` |",
      "path": "docs/adr/0007-add-project-manager-track.md",
      "commit_id": "d11666b8967674895b006790eab9bbf909d59d06",
      "original_commit_id": "46cdf587fbe1767e0100d275262923ad1db4aecf",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align ADR-0006 with implemented project command set**\n\nThe ADR’s lifecycle table documents `/project:plan` plus artifacts like `project-plan.md`, `risk-register.md`, `change-log.md`, and `issue-log.md`, but these commands/files are not implemented anywhere else in the repo (repo-wide `rg` only finds them in this ADR), so the accepted decision record currently points readers to non-existent workflow paths and conflicts with the actual followup-register-based track.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T20:38:33Z",
      "updated_at": "2026-04-27T20:38:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041433",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041433"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041433"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041433/reactions",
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
      "original_line": 72,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 72,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041440",
      "pull_request_review_id": 4184032258,
      "id": 3150041440,
      "node_id": "PRRC_kwDOSNUxQM67wdFg",
      "diff_hunk": "@@ -0,0 +1,79 @@\n+---\n+project: <project-slug>\n+version: 1.0\n+baselined: YYYY-MM-DD    # date plan was approved (A08)\n+last-updated: YYYY-MM-DD\n+---\n+\n+# Deliverables Map — <Project Name>\n+\n+> P3.Express Document 2 — created in Group A (Initiation, A05), refined each weekly cycle.\n+> Structure: hierarchical list of **deliverables as nouns** (products, not tasks).\n+> Rolling wave: only the current sprint's items need full breakdown; future items remain high-level.\n+\n+## Milestones\n+\n+| ID | Milestone | Target date | Forecast date | Status |\n+|---|---|---|---|---|\n+| M1 | [e.g., Alpha delivery — authentication] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |\n+| M2 | [e.g., Beta delivery — full feature set] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |\n+| M3 | [e.g., Go-live] | YYYY-MM-DD | YYYY-MM-DD | 🟢 / 🟡 / 🔴 |\n+\n+## Deliverables hierarchy\n+\n+> Format: top-level deliverables → sub-deliverables → (optional) components.\n+> Each deliverable links to its `specs/<slug>/` folder once created.\n+\n+### 1. [Top-level deliverable name]\n+\n+**Description:** [What this is — one paragraph]\n+**Acceptance criteria:** [How we know it's done]\n+**Milestone:** M1\n+**Spec folder:** [specs/feature-slug/workflow-state.md](../specs/feature-slug/workflow-state.md) — TBD",
      "path": "templates/deliverables-map-template.md",
      "commit_id": "46cdf587fbe1767e0100d275262923ad1db4aecf",
      "original_commit_id": "46cdf587fbe1767e0100d275262923ad1db4aecf",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Fix project template links to specs/discovery roots**\n\nFiles generated from this template live in `projects/<slug>/`, so links to root-level `specs/` and `discovery/` need to go up two directories (`../../...`); the current `../specs/...` path is off by one and renders as a broken link, which breaks navigation/traceability from PM artifacts to feature state (the same pattern also appears in other new project templates).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T20:38:33Z",
      "updated_at": "2026-04-27T20:38:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041440",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041440"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/17#discussion_r3150041440"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/17"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3150041440/reactions",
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
      "original_line": 32,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 32,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
