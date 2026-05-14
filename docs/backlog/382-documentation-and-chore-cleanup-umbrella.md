---
number: 382
kind: issue
type: issue
type_locked: false
title: Documentation and chore cleanup umbrella
aliases:
  - Documentation and chore cleanup umbrella
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/382
author: Luis85
labels:
  - roadmap
  - P2
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-08T16:37:45Z
updated_at: 2026-05-09T12:09:54Z
closed_at: 2026-05-09T12:09:54Z
comments_count: 1
events_count: 0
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
  - roadmap
  - P2
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/382

## Purpose

Umbrella for the open documentation and chore cleanup issues that should ride together as the v0.6.2 cleanup line.

## Scope

- [ ] [[342-docs-security-add-agentic-control-plane-threat-model]] - docs(security): agentic control-plane threat model
- [ ] [[343-test-automation-add-operational-bot-dry-run-and-drift-checks]] - test/chore(automation): operational bot dry-run and drift checks
- [ ] [[344-docs-project-review-add-issue-mirror-sync-evidence-checks]] - docs(project-review): issue mirror sync evidence checks
- [ ] [[345-docs-release-record-release-provenance-posture]] - docs(release): release provenance posture
- [ ] [[346-docs-release-record-sbom-posture]] - docs(release): SBOM posture
- [ ] [[347-docs-product-define-specorator-product-ladder]] - docs(product): Specorator product ladder
- [ ] [[348-docs-product-add-specorator-proof-shaped-promotion-assets]] - docs(product): proof-shaped promotion assets
- [ ] [[349-docs-product-record-runtime-and-plugin-packaging-boundaries]] - docs(product): runtime and plugin packaging boundaries
- [ ] [[353-test-adr-warn-on-stale-proposed-adrs]] - test/chore(adr): stale proposed ADR warning

## Done when

- [ ] Each child issue is either closed or explicitly deferred.
- [ ] Any docs-only changes remain separate from feature/code implementation work unless the child issue requires a focused check.
- [ ] Verification evidence is recorded on the implementing PRs.
