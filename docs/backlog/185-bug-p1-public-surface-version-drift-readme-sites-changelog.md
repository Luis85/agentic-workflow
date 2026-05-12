---
number: 185
kind: issue
type: bug
type_locked: false
title: "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0"
aliases:
  - "bug(P1): Public-surface version drift — README/sites/CHANGELOG/specorator.md show v0.2 while package.json is 0.5.0"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/185
author: Luis85
labels:
  - bug
  - documentation
  - P1
milestone: null
assignees: []
created_at: 2026-05-02T11:39:07Z
updated_at: 2026-05-02T13:56:55Z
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
  - bug
  - documentation
  - P1
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/185

**Severity:** P1 — adopter-facing public surfaces contradict shipped state.

## Resolution

Resolved by PR [[208-fix-public-resolve-public-surface-drift]] (merge commit `0f7da6a`) on 2026-05-02.

## Symptom

Six public surfaces show different versions, all stale relative to `package.json` (`0.5.0` since PR [[160-feat-v05-package-publish-path]], 2026-05-02):

| Surface | Current claim | Reality |
|---|---|---|
| `README.md:3` (badge) | `v0.2` | `0.5.0` |
| `README.md:9` (status line) | `v0.2 — Foundation + Skills layer` | v0.5 — release infrastructure shipped |
| `README.md:461-471` (§Roadmap) | v0.3 / v0.4 done, v0.5 Planned | v0.5 release infra shipped + [[161-docs-v05-release-operator-guide-public-distribution-docs]] (operator guide) merged 2026-05-02 |
| `docs/specorator.md:3` | `Version: 0.2` | n/a — should reflect lifecycle version |
| `CHANGELOG.md` | last entry: v0.2 | missing v0.3, v0.4, v0.5 sections |
| `sites/index.html` (hero) | mixed; some v0.5 distribution claims | partly correct — needs sync |

## Why it matters

A new adopter landing on the README sees "v0.2 Foundation" and assumes the project is early-stage and unstable. Internally we've shipped four versions further (v0.3, v0.4, v0.5 release line). Public-facing trust gap — and a v1.0 freeze blocker ([[92-v1-0-release-readiness-checklist]] documentation polish requires this be coherent).

## Acceptance

- [x] `README.md` version badge bumped to current `package.json` version (or wired to read from it via a generated block).
- [x] `README.md:9` status line reflects current lifecycle stage.
- [x] §Roadmap table includes rows for v0.3 / v0.4 / v0.5 / v0.5.1 / v0.6 / v0.7 / v0.8 / v0.8.1 / v0.9 / v1.0 / v2.0 — link to the canonical issue per row, status from a single source.
- [x] `docs/specorator.md` version pointer updated or made dynamic.
- [x] `CHANGELOG.md` curated v0.3 / v0.4 / v0.5 sections (re-use release-notes-template).
- [x] `sites/index.html` review pass — hero copy + nav reflect v0.5 reality.
- [x] Add a `check:public-surfaces` advisory check (cheap regex) so this drift can't recur silently.

## Pointers

- [README.md](https://github.com/Luis85/agentic-workflow/blob/main/README.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md)
- [CHANGELOG.md](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md)
- [sites/index.html](https://github.com/Luis85/agentic-workflow/blob/main/sites/index.html)

Pre-req for [[92-v1-0-release-readiness-checklist]] (v1.0 docs polish).
