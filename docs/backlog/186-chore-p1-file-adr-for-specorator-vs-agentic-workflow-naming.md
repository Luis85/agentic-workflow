---
number: 186
kind: issue
type: issue
type_locked: false
title: "chore(P1): File ADR for Specorator vs agentic-workflow naming contract"
aliases:
  - "chore(P1): File ADR for Specorator vs agentic-workflow naming contract"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/186
author: Luis85
labels:
  - documentation
  - enhancement
  - P1
milestone: null
assignees: []
created_at: 2026-05-02T11:39:08Z
updated_at: 2026-05-02T13:57:17Z
closed_at: 2026-05-02T13:53:25Z
comments_count: 0
events_count: 4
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
  - documentation
  - enhancement
  - P1
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/186

**Severity:** P1 — brand contract unclear; pre-req for v1.0 freeze ([[92-v1-0-release-readiness-checklist]]).

## Resolution

Resolved by PR [[208-fix-public-resolve-public-surface-drift]] (merge commit `0f7da6a`) on 2026-05-02. The accepted decision is [ADR-0024 — Lock the Specorator and agentic-workflow naming contract](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0024-lock-specorator-agentic-workflow-naming-contract.md): Specorator is the product/workflow method; `agentic-workflow` remains the repository and package identity.

## Problem

The product is named **Specorator**. The repo is named **agentic-workflow**. The npm package is `@luis85/agentic-workflow`. Public surfaces are inconsistent:

- `README.md` title: "Specorator — Agentic Development Workflow"
- `package.json#name`: `@luis85/agentic-workflow`
- GitHub URL: `Luis85/agentic-workflow`
- `sites/index.html:42`: "the `agentic-workflow` repo"
- `docs/specorator-product/` exists (calling the product Specorator)
- `docs/steering/` exists (downstream-project steering templates)
- No ADR locks the dual-name contract.

## Why it matters

- Adopters search "Specorator" on npm/GitHub and find nothing.
- v1.0 is meant to be the **stable** release adopters depend on. Brand renaming after v1.0 is breaking.
- ADR-0011 (project-scaffolding) implies adopters install Specorator into their own projects — they need a single name to reference.

## Options weighed in the ADR

1. **Rename repo to `Specorator`**, repoint `package.json#name` to `@luis85/specorator`, add redirect in old repo. Highest disruption but cleanest brand.
2. **Lock dual-name contract**: Specorator = product, `agentic-workflow` = repo + package. Chosen in ADR-0024.
3. **Drop "Specorator"** — simplify to just "Agentic Workflow". Loses positioning work in `docs/specorator-product/`.

## Acceptance

- [x] File ADR (record-decision) capturing the chosen naming contract.
- [x] Update affected surfaces in one PR: README hero, `sites/index.html`, package metadata, `docs/specorator-product/`, glossary.
- [x] Decision logged in `memory/constitution.md` if it changes the project identity. Not required: ADR-0024 preserves the existing product/package split rather than changing constitutional principles.

## Pointers

- [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json)
- [`docs/specorator-product/README.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator-product/README.md)
- [`sites/index.html`](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Hard prerequisite for [[92-v1-0-release-readiness-checklist]] (v1.0 stability commitments).
