---
number: 263
kind: issue
type: issue
type_locked: false
title: "feat(tooling): integrate graphify CLI for committed repo knowledge graph"
aliases:
  - "feat(tooling): integrate graphify CLI for committed repo knowledge graph"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/263
author: Luis85
labels:
  - enhancement
  - area:scripts
  - roadmap:v4
milestone: null
assignees: []
created_at: 2026-05-03T12:59:17Z
updated_at: 2026-05-05T18:49:46Z
closed_at: 2026-05-03T19:52:18Z
comments_count: 0
events_count: 13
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
  - enhancement
  - area:scripts
  - roadmap:v4
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/263

## Summary

Integrate [graphify](https://github.com/safishamsi/graphify) (MIT) into agentic-workflow as a local developer tool that transforms the repo into an interactive, queryable knowledge graph. The repo commits the generated artifacts (`graph.html`, `graph.json`, `GRAPH_REPORT.md`) so any contributor can browse them without installing graphify; contributors who want to regenerate the graph install graphify globally and run an npm script.

## Why

The codebase and tool-belt are growing — stages, agents, skills, scripts, ADRs, and cross-linked docs are increasingly hard to navigate by `grep` alone. A committed knowledge graph gives:
- **Onboarding speed** — new contributors and adopters see structure at a glance.
- **Maintainer overview** — visualize cross-cutting changes before refactoring.
- **Read-only browsing** — anyone with the repo can open `graph/graph.html` in a browser; no install required.

This extends the existing `npm run *` tool-belt pattern (verify, doctor, check:*, fix:*) with discovery and structural insight.

## Scope

- **New file:** `scripts/graphify-run.ts` — thin Node/tsx wrapper. Cross-platform PATH check before exec; exits 1 with a documented message if `graphify` is missing.
- **package.json:** new `graph` (full deep build) + `graph:update` (incremental) scripts.
- **`graph/`** at repo root (not in `files` array, naturally excluded from npm publish): committed `graph.html`, `graph.json`, `GRAPH_REPORT.md`.
- **`.gitignore`:** exclude `graph/cache/` (per-machine SHA256 tracking).
- **Docs:** `docs/how-to/use-graphify.md` (install, run, browse, troubleshoot) + per-script doc under `docs/scripts/graphify-run/`.
- **Verify:** `npm pack --dry-run` confirms zero `graph/` entries; `check:links` + `check:frontmatter` cover the new doc.

## Locked decisions

Resolved in PRD-GRAPH-001 §Open questions:

- **Q1 — Config encoding:** No separate config file. Graphify CLI flags only, baked into the wrapper script. Wrapper is permitted (not a config file) for cross-platform error handling.
- **Q2 — Output directory:** `graph/` at repo root. Not in `package.json#files` → naturally excluded from the npm package; no `.npmignore` change needed.

Resolved in DESIGN-GRAPH-001 §Key decisions:

- Wrapper script over inline npm-script flags (cross-platform PATH check; consistent with all other repo scripts using `tsx scripts/*.ts`).
- No ADR required — all decisions are reversible.

Open at implementation (OQ-GRAPH-001): exact graphify `--output-dir` and `--exclude` flag names. Wrapper falls back to `cd graph/` invocation if needed; resolution recorded in `implementation-log.md`.

## Constitution / taxonomy impact

None. Adds a developer tool, not a new track or stage. ADR-0026 (v1.0 taxonomy freeze) unaffected.

## Artifacts

Branch: `feat/graphify-integration` (worktree at `.worktrees/graphify-integration/`, cut from `origin/main`).

Specorator artifacts under `specs/graphify-integration/` (Lean depth — Stages 1+2 stubbed):

- `idea.md` — Lean stub
- `research.md` — Lean stub
- `requirements.md` — PRD-GRAPH-001, 8 EARS REQs, 5 NFRs, success metrics, release criteria
- `design.md` — DESIGN-GRAPH-001, collapsed UX+UI+Arch (no UI surface)
- `spec.md` — SPECDOC-GRAPH-001, 7 SPEC items, 10 edge cases, 12 test scenarios
- `tasks.md` — TASKS-GRAPH-001, 11 tasks (5 dev, 4 qa, 1 human, 1 verify); TDD-ordered

Bootstrap commit: `2b7675f` (`docs(graphify): bootstrap Lean workflow Stages 1-5`).

`/spec:analyze` PASS with 5 minor findings — all resolved in the bootstrap commit.

## Acceptance

- [ ] All 11 T-GRAPH-* tasks complete; DoDs ticked.
- [ ] `npm run graph` and `npm run graph:update` execute cleanly on macOS, Linux, Windows.
- [ ] `npm pack --dry-run` confirms zero `graph/` entries.
- [ ] `graph/graph.html`, `graph/graph.json`, `graph/GRAPH_REPORT.md` committed; combined size ≤ 10 MB.
- [ ] `git status` shows nothing under `graph/cache/` after a graphify run.
- [ ] `docs/how-to/use-graphify.md` published; `check:links` + `check:frontmatter` pass.
- [ ] `npm run verify` green; no regressions.
- [ ] Retrospective filed (`/spec:retro`).

## Tasks (TDD-ordered)

- T-GRAPH-001 📐 Create `graph/` + `.gitkeep`
- T-GRAPH-002 📐 `.gitignore` rule for `graph/cache/`
- T-GRAPH-003 🧪 Unit tests for wrapper (TEST-GRAPH-001..006, 012)
- T-GRAPH-004 🔨 Implement `scripts/graphify-run.ts`
- T-GRAPH-005 🔨 Add `graph` + `graph:update` npm scripts
- T-GRAPH-006 📚 Write `docs/how-to/use-graphify.md`
- T-GRAPH-007 📚 Per-script doc `docs/scripts/graphify-run/`
- T-GRAPH-008 🧪 Integration test: `graph/` excluded from npm pack
- T-GRAPH-009 🧪 Verify `check:links` + `check:frontmatter` pass on new doc
- T-GRAPH-010 🚀 First graphify run; commit artifacts; size check (owner: human)
- T-GRAPH-011 🧪 Full `npm run verify`

## Out of scope

- Serving `graph.html` via GitHub Pages (NG1).
- CI graph regeneration on push (NG2).
- Graphify as an npm dependency (NG3).
- Wrapper API for `graphify query` / `explain` (NG4).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
