---
number: 208
kind: pull-request
type: pull-request
type_locked: false
title: "fix(public): resolve public surface drift"
aliases:
  - "fix(public): resolve public surface drift"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/208
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T13:45:42Z
updated_at: 2026-05-02T13:53:26Z
closed_at: 2026-05-02T13:53:24Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T13:53:24Z
merge_commit_sha: 0f7da6aed8cab7c3c13398c1500fb26ee8f5a262
base_ref: main
head_ref: fix/public-surface-drift
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 22
additions: 663
deletions: 20
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/208

## Summary

- Locks the Specorator / `agentic-workflow` naming contract in ADR-0024, glossary entries, README, product steering, and site copy.
- Syncs adopter-facing version surfaces to `package.json` v0.5.0, adds curated v0.3.0-v0.5.0 changelog sections, and expands README roadmap rows through v2.0 with canonical issue links.
- Corrects the public product page to the current 33-agent roster and 32-skill inventory, including `brand-reviewer`, `design-lead`, and `issue-breakdown`.
- Adds `check:public-surfaces` with tests and automation-registry/script-doc wiring so version, changelog, and roster drift fail deterministically.

Closes [[185-bug-p1-public-surface-version-drift-readme-sites-changelog]].
Closes [[186-chore-p1-file-adr-for-specorator-vs-agentic-workflow-naming]].
Closes [[193-bug-p2-sites-index-html-agent-count-skill-count-drift-from]].

## Verification

- `npm ci`
- `npm run typecheck:scripts`
- `npm run test:scripts`
- `npm run check:public-surfaces`
- `npm run check:adr-index`
- `npm run check:automation-registry`
- `npm run check:content`
- `npm run check:product-page`
- `npm run check:links`
- `npm run verify:changed`
- `npm run verify`

## Known limitations

- This PR intentionally does not address the separate README IA rewrite in [[197-docs-p3-5-minute-onboarding-rewrite-persona-keyed]] or retro carry-forward filing in [[198-chore-p3-file-v0-3-v0-4-retro-carry-forward-actions-as-gh]].
- ADR-0023 remains intentionally unfiled for the product-box workstream; this naming ADR uses ADR-0024 to avoid that reserved plan slot.
