---
number: 495
kind: issue
type: issue
type_locked: false
title: "Template install: nonexistent commands, missing docs, and branch-policy drift found during specorator-init"
aliases:
  - "Template install: nonexistent commands, missing docs, and branch-policy drift found during specorator-init"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/495
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-11T17:42:23Z
updated_at: 2026-05-12T21:44:25Z
closed_at: 2026-05-12T21:44:25Z
comments_count: 0
events_count: 0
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
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/495

## Context

Ran `/specorator:init` (v0.8.0) to bootstrap the Specorator workflow shell into an existing project. During a subsequent Codex review pass on the resulting PR, we found a set of recurring issues across templates and codex docs. This issue collects them so they can be fixed upstream before the next release.

---

## 1 — Commands referenced that do not exist

Several templates and codex docs reference npm scripts or CLI commands that are not defined in a typical consumer project's `package.json` and are not shipped by the plugin:

| File | Command | Problem |
|---|---|---|
| `.codex/workflows/pr-delivery.md` | `specorator check:fast`, `specorator check:content`, `specorator check:workflow` | No such plugin commands exist; `npm run verify` is the correct gate |
| `templates/project-review-plan-template.md` | `npm run sync:issues -- --dry-run --json` | Not a standard script; only exists in projects that implement issue mirroring |
| `templates/project-review-plan-template.md` | `npm run check:issues` | Same — project-specific, not universal |
| `templates/project-review-history-template.md` | `npm run sync:issues`, `npm run check:issues` | Same |
| `templates/test-plan-template.md` | `npm run check:traceability` | Not defined; should reference `specorator check:traceability` (plugin command) or be removed |
| `templates/test-report-template.md` | `npm run check:traceability` | Same |
| `templates/_shared/state-file-sections.md` | `check:specs` | Not defined anywhere — referenced as if it were an automated validator |

**Suggested fix:** Either ship these as real commands in the plugin/template, or change references to existing alternatives (`npm run verify`, `gh issue list`, etc.) and mark project-specific variants as `# define if using issue mirror`.

---

## 2 — Links to missing documents

Templates link to documents that are not created by `specorator init` and are not present in a fresh install:

| File | Missing target | Impact |
|---|---|---|
| `templates/discovery-frame-template.md` | `docs/discovery-track.md#5-method-library` | Dead link in every Discovery Frame artifact |
| `.codex/instructions.md` | `.claude/skills/improve-codebase-architecture/SKILL.md` | Required reading for architecture work; file not tracked locally (plugin-only) |
| `AGENTS.md` §0 read-first list | `.claude/memory/MEMORY.md` | Agent-local file listed as a required load-first input; breaks on fresh clones |

**Suggested fix:**
- `docs/discovery-track.md` should either be created by the initialiser or the template should reference the plugin conductor (`/discovery:frame`) instead.
- The architecture skill reference in `.codex/instructions.md` should be conditional ("if available via plugin").
- `MEMORY.md` in `AGENTS.md` §0 should be explicitly marked `*(agent-local, not in repo — load if present; skip if absent)*`.

---

## 3 — Integration branch ambiguity

Two places used generic or wrong defaults that conflict with a consumer repo's branching policy:

| File | Problem | Fix applied |
|---|---|---|
| `.codex/workflows/pr-delivery.md` line 8 | "identify integration branch (`main` for Shape A, `develop` for Shape B)" — consumer has to guess their shape | Replace "Shape A/B" with explicit instruction to read `AGENTS.md §4` or detect via `git symbolic-ref` |
| `templates/onboarding/04-open-a-pr-and-enter-the-feedback-loop.md` | `INTEGRATION=${INTEGRATION:-main}` — fallback to `main` instead of consumer's integration branch | Default should read from `AGENTS.md` or use `develop`; at minimum document that consumers must set this |

---

## 4 — Branch naming convention drift in onboarding

`templates/onboarding/04-open-a-pr-and-enter-the-feedback-loop.md` uses `feat/<scope>/<short-description>` as the example branch name. The policy documented in `AGENTS.md §4` requires `<type>/<short-kebab>` where type is `feature`, `fix`, `docs`, `chore`, or `refactor` (not `feat`). The three-segment pattern also conflicts with the two-segment policy.

**Suggested fix:** Update the onboarding example to match: `feature/<short-kebab>`, and note the valid prefix set.

---

## 5 — Stub doc presented as canonical source

`docs/specorator.md` is created by `specorator init` as a TODO scaffold stub. `AGENTS.md §0` and `§9` both list it as the authoritative "full Specorator workflow definition (Stages 1–11 + all tracks)." Agents following the read-first contract load an empty placeholder and may make inconsistent stage decisions.

**Suggested fix:** The §0 entry should already say `*(scaffold stub — not yet populated; defer to plugin CLAUDE.md §Specorator workflow)*`. The §9 reference table description should match. The initialiser could also write a richer stub with section headings so the file is at least structurally useful before it is filled in.

---

## Summary table

| Category | Count | Severity |
|---|---|---|
| Nonexistent commands | 7 | P2 |
| Missing document targets | 3 | P1–P2 |
| Branch/integration ambiguity | 2 | P2 |
| Branch naming drift | 1 | P2 |
| Stub presented as canonical | 1 | P1 |

All items above were resolved locally in PR [Luis85/specorator#275]([[275-ci-rules-require-status-checks-and-review-policy-on-main]]) as workarounds. This issue tracks fixing them upstream in the template so future `specorator init` runs produce clean output that passes automated review without manual patches.
