---
number: 11
kind: pull-request
type: pull-request
type_locked: false
title: "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)"
aliases:
  - "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/11
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-27T19:32:22Z
updated_at: 2026-04-27T20:48:07Z
closed_at: 2026-04-27T19:39:36Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T19:39:36Z
merge_commit_sha: 03cf0eb050a678d81f5f60d0ec5a5f8007be0371
base_ref: main
head_ref: claude/cli-todo-design
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 3
additions: 1190
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)

Source: https://github.com/Luis85/agentic-workflow/pull/11

## Body

## Summary

Stage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.

---

### Part A — UX (ux-designer)

Six user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.

Command hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.

**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.

---

### Part B — UI (ui-designer)

18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).

---

### Part C — Architecture (architect)

**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.

**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.

**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).

**Key decisions:**
- Exit code: single `1` for all errors — resolves open question from Part A.
- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.
- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.
- ID scheme: sequential integers, never reused.
- XDG default + `TODO_FILE` override.
- Help handlers never touch the storage layer.

**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.

**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).

**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.

---

### ADR-CLI-0001

`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.

---

### Cross-cutting

Requirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.

---

### Style policy continued

No library names in the body (`adrg/xdg` → "a cross-platform XDG helper", `google/renameio` → "an atomic-rename helper"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.

---

## Test plan

- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.
- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).
- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).
- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.
- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.
- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).
- [ ] Quality gate: all 7 checkboxes ticked.
- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.
- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.


---
_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24922574999,
    "node_id": "HRDE_lADOSNUxQM8AAAABApZP188AAAAFzYBQlw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922574999",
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
    "created_at": "2026-04-27T20:48:07Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
      "id": 4338372567,
      "node_id": "PR_kwDOSNUxQM7WFzjP",
      "number": 11,
      "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
      "created_at": "2026-04-27T19:32:22Z",
      "updated_at": "2026-04-27T20:48:07Z",
      "closed_at": "2026-04-27T19:39:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
        "merged_at": "2026-04-27T19:39:36Z"
      },
      "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24920415570,
    "node_id": "CE_lADOSNUxQM8AAAABApZP188AAAAFzV9dUg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920415570",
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
    "created_at": "2026-04-27T19:39:36Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
      "id": 4338372567,
      "node_id": "PR_kwDOSNUxQM7WFzjP",
      "number": 11,
      "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
      "created_at": "2026-04-27T19:32:22Z",
      "updated_at": "2026-04-27T20:48:07Z",
      "closed_at": "2026-04-27T19:39:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
        "merged_at": "2026-04-27T19:39:36Z"
      },
      "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24920415528,
    "node_id": "ME_lADOSNUxQM8AAAABApZP188AAAAFzV9dKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920415528",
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
    "commit_id": "03cf0eb050a678d81f5f60d0ec5a5f8007be0371",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03cf0eb050a678d81f5f60d0ec5a5f8007be0371",
    "created_at": "2026-04-27T19:39:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
      "id": 4338372567,
      "node_id": "PR_kwDOSNUxQM7WFzjP",
      "number": 11,
      "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
      "created_at": "2026-04-27T19:32:22Z",
      "updated_at": "2026-04-27T20:48:07Z",
      "closed_at": "2026-04-27T19:39:36Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
        "merged_at": "2026-04-27T19:39:36Z"
      },
      "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
    "id": 3591846095,
    "node_id": "PR_kwDOSNUxQM7WFzjP",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
    "number": 11,
    "state": "closed",
    "locked": false,
    "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
    "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
    "created_at": "2026-04-27T19:32:22Z",
    "updated_at": "2026-04-27T20:48:07Z",
    "closed_at": "2026-04-27T19:39:36Z",
    "merged_at": "2026-04-27T19:39:36Z",
    "merge_commit_sha": "03cf0eb050a678d81f5f60d0ec5a5f8007be0371",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/774ad5bf11df6f88c71925c127a0d9283334522b",
    "head": {
      "label": "Luis85:claude/cli-todo-design",
      "ref": "claude/cli-todo-design",
      "sha": "774ad5bf11df6f88c71925c127a0d9283334522b",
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
      "sha": "8c412275e3e1fe06a8c7e03cdac05f69bb788b62",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/11"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/774ad5bf11df6f88c71925c127a0d9283334522b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 2,
    "changed_files": 3,
    "additions": 1190,
    "deletions": 6
  },
  "comments": [],
  "events": [
    {
      "id": 24922574999,
      "node_id": "HRDE_lADOSNUxQM8AAAABApZP188AAAAFzYBQlw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922574999",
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
      "created_at": "2026-04-27T20:48:07Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "id": 4338372567,
        "node_id": "PR_kwDOSNUxQM7WFzjP",
        "number": 11,
        "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
        "created_at": "2026-04-27T19:32:22Z",
        "updated_at": "2026-04-27T20:48:07Z",
        "closed_at": "2026-04-27T19:39:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
          "merged_at": "2026-04-27T19:39:36Z"
        },
        "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24920415570,
      "node_id": "CE_lADOSNUxQM8AAAABApZP188AAAAFzV9dUg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920415570",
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
      "created_at": "2026-04-27T19:39:36Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "id": 4338372567,
        "node_id": "PR_kwDOSNUxQM7WFzjP",
        "number": 11,
        "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
        "created_at": "2026-04-27T19:32:22Z",
        "updated_at": "2026-04-27T20:48:07Z",
        "closed_at": "2026-04-27T19:39:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
          "merged_at": "2026-04-27T19:39:36Z"
        },
        "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24920415528,
      "node_id": "ME_lADOSNUxQM8AAAABApZP188AAAAFzV9dKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24920415528",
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
      "commit_id": "03cf0eb050a678d81f5f60d0ec5a5f8007be0371",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/03cf0eb050a678d81f5f60d0ec5a5f8007be0371",
      "created_at": "2026-04-27T19:39:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
        "id": 4338372567,
        "node_id": "PR_kwDOSNUxQM7WFzjP",
        "number": 11,
        "title": "docs(examples): cli-todo stage 4 design.md (DESIGN-CLI-001)",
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
        "created_at": "2026-04-27T19:32:22Z",
        "updated_at": "2026-04-27T20:48:07Z",
        "closed_at": "2026-04-27T19:39:36Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/11",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/11",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/11.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/11.patch",
          "merged_at": "2026-04-27T19:39:36Z"
        },
        "body": "## Summary\n\nStage 4 of the worked example. Produces `design.md` (DESIGN-CLI-001) across three sequential agents — ux-designer → ui-designer → architect — plus one ADR.\n\n---\n\n### Part A — UX (ux-designer)\n\nSix user flows (Mermaid): happy-path add→list→done cycle, remove, help discovery, unknown-ID error, corrupt-data-store error (scoped to task-data subcommands only, not help — resolves the REQ-CLI-012 / REQ-CLI-006 interaction), and empty-add error.\n\nCommand hierarchy diagram showing argument/flag conventions. Exit-code contract (0 = success, non-zero = error). Full empty/error state prescriptions with illustrative output strings. Pipe-friendly accessibility notes: stdout/stderr routing, non-TTY detection for pipe-safety.\n\n**Non-goals added:** no ANSI colour, no TUI, no pagination, no `--json`, no interactive confirmation prompts before `rm`.\n\n---\n\n### Part B — UI (ui-designer)\n\n18 output-state inventory covering all 13 FRs. Format conventions: task-line layout for `list` and `list --all` (with `open`/`done` word indicators and aligned spacing), confirmation-line formats for `add`/`done`/`rm`. Full microcopy: 3 confirmation messages, 2 empty-list messages, 5 error messages, root + 4 subcommand help blocks. No ANSI codes (ND2).\n\n---\n\n### Part C — Architecture (architect)\n\n**System overview** Mermaid diagram + 9-component table: entry point, command dispatcher, `add`/`list`/`done`/`rm` handlers, help handler, storage layer (atomic-write + path resolver), task model.\n\n**Data model:** task entity (`id`, `text`, `done`, `created_at`) + store envelope (`tasks[]`, `next_id`, `format_version`). `next_id` persists the never-reuse invariant across file round-trips.\n\n**Data flows:** write path (read → mutate in memory → atomic temp+rename) and read path (read → filter → render).\n\n**Key decisions:**\n- Exit code: single `1` for all errors — resolves open question from Part A.\n- Atomic rename: temp file in target directory (same filesystem) + fsync + rename.\n- No lockfile in v1: last-writer-wins for update-update race; partial-write eliminated by rename.\n- ID scheme: sequential integers, never reused.\n- XDG default + `TODO_FILE` override.\n- Help handlers never touch the storage layer.\n\n**Alternatives considered (design-level):** lockfile rejected, multiple exit codes rejected, ID reuse rejected, in-place truncation rejected.\n\n**6 risks** with mitigations (4 from research + 2 new: cross-filesystem temp file, missing parent directory on first run).\n\n**Performance / security / observability:** read-all-then-write-all acceptable at 10k tasks; no network surface; observability = stderr only in v1.\n\n---\n\n### ADR-CLI-0001\n\n`examples/cli-todo/adr/0001-use-atomic-rename-without-lockfile.md` — documents the atomic rename + no-lockfile decision with three considered options, consequences (positive/negative/neutral), and compliance gates for spec, test, and review stages.\n\n---\n\n### Cross-cutting\n\nRequirements coverage table maps all 13 REQ-CLI-NNN to at least one Part A / B / C section. No open questions (exit-code question from Part A resolved in Part C). Quality gate: all 7 items ticked.\n\n---\n\n### Style policy continued\n\nNo library names in the body (`adrg/xdg` → \"a cross-platform XDG helper\", `google/renameio` → \"an atomic-rename helper\"). No Go-specific syntax. Pseudo-schema only. Consistent with research.md and requirements.md.\n\n---\n\n## Test plan\n\n- [ ] design.md frontmatter validates: id, stage, feature, status, owner, collaborators, inputs, adrs list, dates.\n- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR #9).\n- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).\n- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.\n- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.\n- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).\n- [ ] Quality gate: all 7 checkboxes ticked.\n- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.\n- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/11/timeline",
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
