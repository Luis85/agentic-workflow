---
number: 309
kind: pull-request
type: pull-request
type_locked: false
title: "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
aliases:
  - "feat(cli): extract specorator-cli — bin entry, repoRoot fix, integration guardrails"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/309
author: Luis85
labels:
  - roadmap:cli-init
milestone: null
assignees: []
created_at: 2026-05-05T17:35:29Z
updated_at: 2026-05-05T20:08:57Z
closed_at: 2026-05-05T20:08:54Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T20:08:54Z
merge_commit_sha: 63db949944038f772c43c15433747ecb0647457f
base_ref: main
head_ref: claude/extract-scripts-cli-HUXtG
review_count: 9
review_comments_count: 11
commit_count: 54
changed_files: 71
additions: 6370
deletions: 123
tags:
  - roadmap:cli-init
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/309

## Summary

- Full Specorator improvement loop (Stages 1–4 + ADR-0034 + implementation) for extracting the scripts library as a CLI binary
- Adds `specorator` bin entry to the existing package (ADR-0034 Option A)
- Fixes `repoRoot` discovery so scripts work when installed from npm
- Adds `check:cli-contract` guardrail wired into the verify gate to protect the integration surface

## What's in this PR

| Area | Files | Purpose |
|---|---|---|
| Spec artifacts | `specs/extract-scripts-cli/` (idea, research, requirements, design, workflow-state) | Stages 1–4 upstream artifacts |
| ADR | `docs/adr/0034-expose-specorator-scripts-as-cli-binary.md` | Accepts Option A; defers B/C |
| CLI bin | `scripts/cli.ts` | Thin dispatcher: resolves root, sets `SPECORATOR_ROOT`, spawns subcommands |
| Root discovery | `scripts/lib/repo.ts` | `findRepoRoot()` walk-up from `process.cwd()` + `SPECORATOR_ROOT` env var injection |
| Package | `package.json`, `package-lock.json` | `bin` entry, `tsx` moved to `dependencies` |
| TS6 fix | `scripts/global.d.ts`, `tsconfig.scripts.json` | `/// <reference types="node" />` loads `@types/node@25.x` via module resolver |
| Guardrail | `scripts/check-cli-contract.ts` | Validates bin, scripts exist, tsx in deps, SPECORATOR_ROOT injection |
| Tasks wiring | `scripts/lib/tasks.ts` | `check:cli-contract` in `checkTasks` + `fastCheckTasks` |
| Tests | `tests/scripts/cli.test.ts` | `findRepoRoot` unit tests + CLI dispatcher integration tests |
| Docs | `docs/scripts/` updates | Module stubs, `findRepoRoot` API doc, `repoRoot` var doc, checks table |

## Key decisions (ADR-0034)

1. **Distribution model: Option A** — single `bin` entry in `@luis85/agentic-workflow`; no new packages, no monorepo restructuring.
2. **Root discovery fix** — `repoRoot` changes from `import.meta.url`-based to walk-up + `SPECORATOR_ROOT` env var. Required for npm-installed usage.
3. **`tsx` → `dependencies`** — necessary for the shebang to work from an installed package.
4. **`npm run *` aliases preserved** — zero migration cost for existing adopters.
5. **Integration guardrail** — `check:cli-contract` protects the surface where 45 scripts, all agents/skills, and the runner dispatch chain depend on `repoRoot` and npm run targets.

## Test plan

- [ ] `npm run verify` green
- [ ] `npm run check:cli-contract` passes
- [ ] `npm run test:scripts` passes (includes `cli.test.ts`)
- [ ] Reviewer confirms ADR-0034 Option A rationale
- [ ] Reviewer confirms `check:cli-contract` covers the critical integration invariants

https://claude.ai/code/session_012NBNPa5rpRZ5zFT6pAKqx5
