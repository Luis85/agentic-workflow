---
number: 262
kind: pull-request
type: pull-request
type_locked: false
title: "feat(adapters): land planning artifacts for multi-framework adapters"
aliases:
  - "feat(adapters): land planning artifacts for multi-framework adapters"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/262
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T12:58:52Z
updated_at: 2026-05-03T13:44:43Z
closed_at: 2026-05-03T13:44:41Z
comments_count: 0
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T13:44:41Z
merge_commit_sha: 35c6f93cb25c93b94d2fc33c369e6d66a9693f04
base_ref: main
head_ref: feat/multi-framework-adapters
review_count: 5
review_comments_count: 6
commit_count: 5
changed_files: 10
additions: 4274
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/262

Closes [[260-feat-adapters-multi-framework-adapters-for-cursor-and-codex]].

## Summary

- Lands Stages 1–6 planning artifacts for the **Multi-Framework Adapters** feature.
- Adds a Node.js generation script and drift check spec that converts the canonical Claude baseline (`.claude/agents/`, `.claude/skills/`, `AGENTS.md`) into framework-adapter files for Cursor (`.cursor/rules/*.mdc`) and Codex (`.codex/agents/`, `.codex/skills/`, `INDEX.md`). Generated files are additive; no canonical Claude file is touched.
- Drift detection wires into `npm run verify` and is **CI-provider agnostic** (NG9): no `.github/workflows/`, `Jenkinsfile`, or `.circleci/` files are required or shipped.
- Two ADRs: ADR-0028 (Claude baseline canonical) and ADR-0029 (additive-only pipeline).

## Artifacts (`specs/multi-framework-adapters/`)

| Stage | File | ID |
|---|---|---|
| Idea | `idea.md` | IDEA-ADAPT-001 |
| Research | `research.md` | RESEARCH-ADAPT-001 |
| Requirements | `requirements.md` v2.2 | PRD-ADAPT-001 |
| Design | `design.md` | DESIGN-ADAPT-001 |
| Specification | `spec.md` | SPECDOC-ADAPT-001 |
| Tasks | `tasks.md` | TASKS-ADAPT-001 |

24 functional REQs, 7 NFRs, 9 non-goals, 23 edge cases, 40 test scenarios, 33 tasks across 10 phases (TDD-ordered).

## Out of scope (this PR)

Implementation tasks T-ADAPT-001..033 land in follow-up PRs per `tasks.md`. This PR ships planning artifacts + ADRs only.

## What was done end-to-end

The full Specorator lifecycle (Stages 1–6) ran via `/orchestrate`, with one `/spec:clarify` gate after Requirements and one `/spec:analyze` gate before Tasks. Outcomes:

- Clarify gate raised 29 items (3 blockers); all resolved in PRD v2.
- Analyze gate raised 7 items (3 blockers, 4 nice-to-resolve); all resolved across requirements/design/spec.
- During the verify pass, REQ IDs with letter suffixes (`REQ-ADAPT-001a/b/c` from the PM split convention) were renumbered to sequential 3-digit IDs to match the project's `traceabilityIdPattern`. 121 references updated across 5 files.

## Test plan

- [ ] CI verify gate (Linux) green.
- [ ] `check:traceability` ✓ (verified locally on Windows).
- [ ] `check:links` ✓ (verified locally on Windows).
- [ ] `check:adr-index` ✓ (ADR-0028 and ADR-0029 indexed).
- [ ] `check:frontmatter` ✓.
- [ ] `check:agents` ✓.
- [ ] `check:automation-registry` ✓.
- [ ] Reviewer confirms NG9 (CI-provider agnostic) holds.

## Notes for reviewer

- Local `test:scripts` is flaky on Windows (different unrelated tests fail per run with `STATUS_STACK_BUFFER_OVERRUN` / fork failures); CI on Linux is the real gate for that step.
- Implementation is gated to follow-up PRs; this PR is documentation + ADR only.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
