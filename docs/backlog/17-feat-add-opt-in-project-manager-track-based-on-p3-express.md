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

Source: https://github.com/Luis85/agentic-workflow/pull/17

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
