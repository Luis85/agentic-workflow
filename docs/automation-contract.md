---
title: Automation contract
folder: docs
description: Single entry point for the automation contract — what to run, when, and why, for humans and agents alike.
entry_point: false
---

# Automation contract

This page is the single entry point for Specorator's automation contract: the agreed set of commands, checks, workflows, skills, and scheduled agents that humans and coding agents should use, and the rules that govern them.

## What the contract covers

| Surface | What it is | Where to read more |
| --- | --- | --- |
| **Local verify gate** | `npm run verify` and its tiered sub-commands (`check:fast`, `check:content`, `check:workflow`, `verify:json`, `verify:changed`). Run before every push or PR. | [`docs/verify-gate.md`](verify-gate.md) |
| **CI workflows** | GitHub Actions that enforce PR-title convention, spell-check, dependency review, and archive sync. | [`docs/ci-automation.md`](ci-automation.md) |
| **Operational agents** | Scheduled routines that run against the live repo and produce issues or PRs (`review-bot`, `docs-review-bot`, `plan-recon-bot`, `dep-triage-bot`, `actions-bump-bot`, `issue-breakdown-bot`). | [`agents/operational/README.md`](../agents/operational/README.md) |
| **Automation registry** | Machine-readable YAML catalogue of every entry above. The authoritative source agents and CI tooling query. | [`tools/automation-registry.yml`](../tools/automation-registry.yml) |

## Machine-readable source of truth

`tools/automation-registry.yml` catalogues all 117 automation surfaces: scripts, checks, fixers, GitHub workflows, skills, and operational agents. It is the single, machine-readable source agents and CI should query rather than scraping `package.json` or workflow files.

```
tools/automation-registry.yml
  ├── kind: script          (24 entries) — npm run * commands
  ├── kind: check           (31 entries) — read-only validation commands
  ├── kind: fix             ( 5 entries) — safe mechanical repairs
  ├── kind: workflow        (15 entries) — GitHub Actions workflows
  ├── kind: skill           (36 entries) — .claude/skills/ conductors
  └── kind: operational-agent (6 entries) — agents/operational/ routines
```

Each entry records: `id`, `kind`, `command`, `path` (optional — some entries have only a `command`), `purpose`, `used_by`, `safe_to_run_locally`, `emits_json`, and `rerun_command`. An agent that receives a failing check code can look up the canonical `rerun_command` and `purpose` without reading multiple docs pages.

### Querying the registry

```bash
# Emit candidate entries for newly discovered surfaces
npm run automation:registry:discover

# Validate that the registry matches package.json, workflows, skills, and operational agents
npm run check:automation-registry

# Full JSON diagnostics with stable codes and rerun commands (agent-friendly)
npm run verify:json
```

### Keeping the registry current

When a new script, check, skill, or operational agent is added:

1. Run `npm run automation:registry:discover` — it emits a candidate YAML block.
2. Review and annotate the block (`purpose`, `used_by`, `safe_to_run_locally`).
3. Paste into `tools/automation-registry.yml` under the correct `kind` group.
4. Run `npm run check:automation-registry` — must pass before committing.

`npm run verify` includes `check:automation-registry`, so the registry stays in sync as part of the normal pre-PR gate.

## When to use what

| Situation | Command |
| --- | --- |
| Before pushing any commit | `npm run verify` |
| Iterating on a single changed file | `npm run verify:changed` |
| Agent consuming structured diagnostics | `npm run verify:json` |
| Quick pass during development (typecheck + tests + registry) | `npm run check:fast` |
| Markdown, frontmatter, and generated-doc checks only | `npm run check:content` |
| Workflow docs, spec state, traceability only | `npm run check:workflow` |
| Safe mechanical repair (metadata, generated blocks) | `npm run fix` |
| Broad local quality review (aggregates all gates) | `npm run self-check` |

## Human discoverability

- **`docs/verify-gate.md`** — explains the five stages of the verify gate and every tiered sub-command in detail.
- **`docs/ci-automation.md`** — explains the CI hygiene workflows and their local equivalents.
- **`agents/operational/README.md`** — explains each scheduled operational agent, its outputs, and the common authentication contract.

Do not duplicate the detail from those pages here. This page is the index — follow the links for depth.
