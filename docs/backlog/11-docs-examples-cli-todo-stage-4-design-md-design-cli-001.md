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

Source: https://github.com/Luis85/agentic-workflow/pull/11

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
- [ ] Part A: all 6 flows present as Mermaid diagrams; corrupt-data-store flow explicitly exempts `--help` (consistency with REQ-CLI-012 fix from PR [[9-docs-examples-cli-todo-stage-3-requirements-md-prd-cli-001]]).
- [ ] Part B: all 18 output states in the inventory; microcopy strings are consistent with Part A flow diagrams (no new variants introduced).
- [ ] Part C: system overview Mermaid present; all 9 components in the table; write-path and read-path data flows described; key decisions table present; alternatives section references RESEARCH-CLI-001; risks table has 6 entries with mitigations.
- [ ] ADR-CLI-0001: follows `templates/adr-template.md` structure; status Accepted; references REQ-CLI-007, REQ-CLI-008, NFR-CLI-002, RESEARCH-CLI-001 Q4 / RISK-003.
- [ ] Cross-cutting coverage table: all 13 REQ-CLI-NNN present; each maps to ≥ 1 Part (A / B / C).
- [ ] Quality gate: all 7 checkboxes ticked.
- [ ] No library names (`adrg`, `cobra`, `renameio`, etc.) in design.md body.
- [ ] workflow-state.md: `current_stage: design`, `requirements.md: complete`, `design.md: in-progress`, architect hand-off note appended.


---
_Generated by [Claude Code](https://claude.ai/code/session_01Y96daaqB13FeA9WVidd938)_
