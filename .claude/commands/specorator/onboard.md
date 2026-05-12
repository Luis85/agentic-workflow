---
description: Create the guided 5-step onboarding series. Always writes local markdown files in docs/onboarding/; optionally creates GitHub issues when gh auth and a remote are available. Idempotent — skips if series already exists.
argument-hint: "[--force]"
allowed-tools: [Bash, Read]
model: sonnet
---

# /specorator:onboard

Seed the repository with a five-step onboarding series that walks a new Specorator user through the core workflow using real practice.

## Inputs

- `$ARGUMENTS` — optional `--force` flag. When passed, removes existing local files and re-creates them (and closes existing GitHub issues if available).

## Procedure

Invoke the [`specorator-onboard`](../../skills/specorator-onboard/SKILL.md) skill.

Pass `$ARGUMENTS` through to the skill unchanged.

## What it creates

Five local Markdown files with frontmatter in `docs/onboarding/`:

1. **Create your first issue** — write a well-formed issue with acceptance criteria.
2. **Triage: classify and prioritise** — apply labels, milestone, and scope decision.
3. **Break the issue down** — run `/issue:breakdown` and review draft PRs.
4. **Open a PR and enter the feedback loop** — push, review, respond, re-request.
5. **Accept and merge the PR** — confirm CI, merge, close the issue, verify traceability.

If a GitHub remote and `gh` auth are available, matching GitHub issues are also created and linked from the local file frontmatter.

## Safety

- Local files are always created — GitHub availability is not required.
- Idempotent by default — will not re-create if `docs/onboarding/01-*.md` already exists.
- Use `--force` only to reset an existing series.
