---
id: IDEA-V07-001
title: Version 0.7 automation quality hardening
stage: idea
feature: version-0-7-plan
status: shipped
owner: analyst
created: 2026-05-01
updated: 2026-05-09
---

# Idea — Version 0.7 automation quality hardening

## Problem

Specorator v0.6 shipped scripts, verify tiers, and quality checks, but the automation contract was fragmented: no machine-readable registry, no validation that the registry matched `package.json` / workflows / skills / operational bots, and no structured diagnostics for agent consumption.

## Target users

- Maintainers who need a single discoverable source for all automation surfaces.
- Agents consuming structured diagnostics to identify failing checks, stable error codes, and rerun commands.
- CI and local development should use the same documented contract.

## Desired outcome

v0.7 should provide a coherent automation contract: a machine-readable registry, deterministic validation of that registry, explicit verify tiers, `check:agents` coverage, and safe auto-fix commands for mechanical surfaces.

## Constraints

- Do not replace critic-agent review with deterministic checks.
- Do not auto-generate requirements, decisions, task status, review verdicts, or risk ratings.
- Do not make every advisory check blocking until false positives are controlled.
- Do not change v1.0 stability commitments directly; feed readiness evidence into v1.0.

## What shipped (retroactive)

Work landed direct via PR #104 and PR #113 without a spec folder:

- `tools/automation-registry.yml` — machine-readable registry.
- `scripts/automation-registry-discover.ts` — discovers entries.
- `scripts/check-automation-registry.ts` — validates registry vs `package.json`, workflows, skills, and operational bots.
- `scripts/check-agents.ts` — agent artifact validation.
- Verify tiers in `package.json`: `verify:fast`, `verify:content`, `verify:workflow`, `verify:agents`, `verify:changed`, `verify:json`.
- `fix:*` auto-fix commands for mechanical surfaces.

## Remaining scope (deferred to v0.8+)

- Workflow simulation fixtures for lifecycle and traceability failure modes.
- Standardised JSON diagnostics (one canonical schema).
- Expanded safe auto-fix commands.
- Updated human and agent docs for automation contract discoverability.

## Note

This spec folder is a retroactive stub created by issue #407. The implementation preceded the spec workflow; `workflow-state.md` reflects shipped status.
