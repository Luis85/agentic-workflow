---
number: 98
kind: issue
type: issue
type_locked: false
title: "feat: Automation quality hardening for agents and humans"
aliases:
  - "feat: Automation quality hardening for agents and humans"
  - v0.7 — Automation quality hardening for agents and humans
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/98
author: Luis85
labels:
  - enhancement
  - area:ci
  - area:scripts
  - roadmap
  - P2
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-01T09:21:45Z
updated_at: 2026-05-09T12:10:28Z
closed_at: 2026-05-09T12:10:27Z
comments_count: 1
events_count: 8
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
  - enhancement
  - area:ci
  - area:scripts
  - roadmap
  - P2
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/98

**v0.7 — Automation quality hardening for agents and humans**

Specorator already has `npm run verify`, deterministic `check:*` scripts, quality metrics, CI workflows, operational agents, and agent-facing skills. v0.7 should make that automation easier to discover, validate, and consume autonomously without weakening human control.

## Goal

Provide a coherent automation contract for humans and agents so local checks, CI, scripts, skills, operational bots, and workflow validation stay aligned as the product grows.

## Status (2026-05-02 audit)

Significant scope already shipped pre-spec via PR [[104-feat-add-v0-7-automation-hardening-checks]] + PR [[113-feat-scripts-scaffold-automation-registry-discovery]] + tokens-budget chunk 10. Reframe issue as **audit + close gaps**, not green-field. Confirmed-on-`main`:

- ✅ `tools/automation-registry.yml` exists; `scripts/automation-registry-discover.ts` discovers entries.
- ✅ `scripts/check-automation-registry.ts` validates registry vs `package.json` / workflows / skills / operational bots.
- ✅ `scripts/check-agents.ts` exists.
- ✅ Verify tiers exposed in `package.json`: `verify:fast`, `verify:content`, `verify:workflow`, `verify:agents`, `verify:changed`, `verify:json`.
- ✅ `fix:*` auto-fix commands shipped for mechanical surfaces (script docs, registry inventory blocks).

## Planned outcomes (remaining)

- [x] Add a machine-readable automation registry for scripts, checks, fixers, workflows, skills, and operational agents.
- [x] Add deterministic validation that the registry matches `package.json`, `.github/workflows/`, `.claude/skills/`, and `agents/operational/`.
- [x] Add explicit verification tiers: fast, content, workflow, agents, changed-files, and JSON output.
- [x] Add `check:agents` coverage for agent prompts, skills, commands, operational bots, stale file references, stale commands, and instruction conflicts.
- [ ] Add workflow simulation fixtures for common lifecycle and traceability failure modes.
- [ ] Standardize JSON diagnostics for agent and CI consumption (audit existing diagnostic codes; one canonical schema).
- [ ] Expand safe auto-fix commands only for mechanical/generated surfaces.
- [ ] Update human and agent docs so the automation contract is discoverable from the same source.
- [ ] File `specs/version-0-7-plan/` — work landed direct without versioned spec folder; backfill or formally retire the v0.7 release-line tracker.

## Non-goals

- Do not replace critic-agent review with deterministic checks.
- Do not auto-generate requirements, decisions, task status, review verdicts, or risk ratings.
- Do not make every advisory check blocking until false positives are controlled.
- Do not change v1.0 stability commitments directly; v0.7 should feed readiness evidence into v1.0.

## Acceptance criteria

- [ ] A human can discover the correct local command for any supported automation surface.
- [ ] An agent can consume structured diagnostics and identify the failing check, file, stable code, and rerun command.
- [ ] CI and local verification use the same documented contract.
- [ ] Agent, skill, and operational bot artifacts are validated as product artifacts.
- [ ] Fixture tests prove the validators catch representative workflow drift.
- [ ] `npm run verify` is green after the new stable checks are integrated.
