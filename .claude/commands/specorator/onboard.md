---
description: Create the guided 5-issue onboarding series in the active GitHub repo. Idempotent — skips if the series already exists.
argument-hint: "[--force]"
allowed-tools: [Bash, Read]
model: sonnet
---

# /specorator:onboard

Seed the active GitHub repository with a five-issue onboarding series that walks a new Specorator user through the core workflow using real practice.

## Inputs

- `$ARGUMENTS` — optional `--force` flag. When passed, closes any existing series issues and re-creates them.

## Procedure

Invoke the [`specorator-onboard`](../../skills/specorator-onboard/SKILL.md) skill.

Pass `$ARGUMENTS` through to the skill unchanged.

## What it creates

Five linked GitHub issues (tagged `good first issue`, `status:draft`, `P2`):

1. **Create your first issue** — write a well-formed issue with acceptance criteria.
2. **Triage: classify and prioritise** — apply labels, milestone, and scope decision.
3. **Break the issue down** — run `/issue:breakdown` and review draft PRs.
4. **Open a PR and enter the feedback loop** — push, review, respond, re-request.
5. **Accept and merge the PR** — confirm CI, merge, close the issue, verify traceability.

## Safety

- Skips creation if no GitHub remote is found.
- Skips creation if `gh` auth is missing.
- Idempotent by default — will not re-create if the series already exists.
- Use `--force` only to reset an existing series.
