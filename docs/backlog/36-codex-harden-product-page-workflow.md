---
number: 36
kind: pull-request
type: pull-request
type_locked: false
title: "[codex] Harden product page workflow"
aliases:
  - "[codex] Harden product page workflow"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/36
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:11:12Z
updated_at: 2026-04-28T19:45:41Z
closed_at: 2026-04-28T19:45:39Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:45:39Z
merge_commit_sha: 14f27d2d9f90bf393c68de8ae1154cfa25a89d68
base_ref: main
head_ref: feat/improve-product-page
review_count: 2
review_comments_count: 2
commit_count: 5
changed_files: 17
additions: 359
deletions: 9
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/36

## What does this PR do?

Improves the product page and the product-page workflow around it:

- Adds stronger page conversion: `Use this template` CTA, docs nav link, quickstart commands, and an artifact-chain example section.
- Adds accessibility and shareability polish: skip link, visible focus styles, favicon, Open Graph metadata, and Twitter card metadata.
- Adds `sites/README.md` to document the product page source contract.
- Adds `npm run check:product-page` and wires it into `npm run verify` to validate `sites/index.html`, local assets, the Pages workflow, and the PR upkeep checkbox.
- Adds a product-page checkbox to the PR template.
- Tightens the `product-page` skill, `product-page-designer` agent, `orchestrate` skill, and release quality gate so product page upkeep is easier to enforce.

This branch was merged with current `origin/main` before opening the PR.

## Type of change

- [x] New feature / skill / agent
- [x] Documentation or template improvement
- [x] Workflow / process change

## Checklist

- [x] `npm run verify` gate is green locally
- [x] Docs and steering files updated in this PR — no "I'll do it after"
- [x] Product page updated or explicitly marked unaffected (`sites/index.html`)
- [x] ADR filed if this is an irreversible architectural decision (`/adr:new "<title>"`) — not applicable
- [x] `workflow-state.md` updated if a stage changed — not applicable
- [x] Examples in `examples/` updated or noted as unaffected — unaffected

## Verification

- `npm run check:product-page`
- `git diff --check`
- `npm run verify`
- Confirmed required `sites/` files and Pages workflow path exist

## Known limitations

Browser screenshot verification was not run because no local Chrome/Edge executable is available in standard Windows install paths, and prior Playwright installation attempts in this environment were blocked by npm integrity protection.
