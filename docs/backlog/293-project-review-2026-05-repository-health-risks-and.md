---
number: 293
kind: issue
type: issue
type_locked: false
title: "Project review 2026-05: repository health, risks, and improvement backlog"
aliases:
  - "Project review 2026-05: repository health, risks, and improvement backlog"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/293
author: Luis85
labels:
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
milestone: null
assignees: []
created_at: 2026-05-03T22:48:31Z
updated_at: 2026-05-07T20:46:04Z
closed_at: 2026-05-07T20:46:04Z
comments_count: 2
events_count: 5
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
  - area:scripts
  - P2
  - area:docs
  - roadmap:quality-debt-cleanup
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/293

## Project review

Scope: repository-wide review of `agentic-workflow` / Specorator as of 2026-05-04, covering governance, workflow state, git/GitHub history, CI/security posture, docs, release process, agentic controls, product positioning, and external benchmarks.

The durable review artifact shipped in PR [[294-docs-quality-add-2026-05-project-review]]. This umbrella issue is resolved by splitting the remaining improvement backlog into focused follow-up issues and mapping already-addressed items to their existing owners.

## Resolution index

- Durable project review artifact: PR [[294-docs-quality-add-2026-05-project-review]] (merged).
- Verify pass-after-fail investigation: [[338-test-quality-investigate-verify-pass-after-fail-stability]].
- WIP/blocker burn-down and clean quality baseline: [[292-block-feature-work-until-quality-tooling-is-debt-free]].
- Repository settings evidence / `check-rbac` checklist: [[339-docs-security-add-repository-settings-evidence-checklist]].
- Release provenance posture: [[345-docs-release-record-release-provenance-posture]].
- Shape B release flow clarification: PR [[291-feat-branch-adopt-shape-b-branching-model-develop-main-demo]] (merged 2026-05-04).
- Proposed ADR status sweep: [[340-docs-governance-sweep-proposed-adr-statuses]].
- `parseSimpleYaml` / parser boundary hardening: [[209-v0-7-1-zod-runtime-validation-for-script-layer-parsers]].
- First-time adopter documentation walkthrough: [[341-docs-onboarding-run-first-time-adopter-walkthrough]].
- Agentic control-plane threat model: [[342-docs-security-add-agentic-control-plane-threat-model]].
- Operational bot dry-run and drift checks: [[343-test-automation-add-operational-bot-dry-run-and-drift-checks]].
- Issue mirror sync/drift evidence for project reviews: [[344-docs-project-review-add-issue-mirror-sync-evidence-checks]].
- SBOM posture: [[346-docs-release-record-sbom-posture]].
- Specorator product ladder: [[347-docs-product-define-specorator-product-ladder]].
- Proof-shaped promotion assets: [[348-docs-product-add-specorator-proof-shaped-promotion-assets]].
- Runtime and plugin packaging boundaries: [[349-docs-product-record-runtime-and-plugin-packaging-boundaries]], with related implementation planning in [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]] and [[317-feat-define-plugin-architecture-slicing-grouping-and]].

## Verification

No repository files were changed for this resolution step. GitHub issue management performed:

- Confirmed PR [[294-docs-quality-add-2026-05-project-review]] is merged.
- Confirmed [[291-feat-branch-adopt-shape-b-branching-model-develop-main-demo]] already resolved the Shape B release-flow item.
- Reused existing issues where the review backlog already had an owner.
- Created child issues [[338-test-quality-investigate-verify-pass-after-fail-stability]]-[[349-docs-product-record-runtime-and-plugin-packaging-boundaries]] for the remaining actionable proposals.

Closed as completed on 2026-05-07.
