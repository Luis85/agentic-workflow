---
number: 294
kind: pull-request
type: pull-request
type_locked: false
title: "docs(quality): add 2026-05 project review"
aliases:
  - "docs(quality): add 2026-05 project review"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/294
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T22:49:22Z
updated_at: 2026-05-03T23:50:21Z
closed_at: 2026-05-03T23:50:19Z
comments_count: 0
events_count: 8
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T23:50:19Z
merge_commit_sha: b19a9baaa06b3b622c6c420e5c10879208d9f8b1
base_ref: develop
head_ref: docs/project-review-2026-05
review_count: 2
review_comments_count: 2
commit_count: 7
changed_files: 7
additions: 767
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/294

## Summary

- Adds a repository-wide project review under `quality/project-review-2026-05/`.
- Captures the review plan, git/GitHub history review, findings, improvement proposals, state, web research baseline, and domain-specific deepening passes.
- Links the review to tracking issue [[293-project-review-2026-05-repository-health-risks-and]].

## Deepened review passes

The review now includes multiple passes across:

- Governance, WIP, and decision flow.
- CI security and supply chain.
- Release packaging, provenance, and SBOM posture.
- Quality tooling and parser boundaries.
- Documentation, adoption, and product surface.
- Agent/RBAC and operational boundaries.
- Agentic control-plane, operational bot drift, issue mirror integrity, and release consumer evidence.
- Product positioning, marketing, harness-neutral adoption, and runtime/plugin ecosystem growth.

## Findings covered

- WIP and clarification load across active specs.
- Verify reliability risk from a pass-after-fail pattern observed during review and current open PR evidence.
- GitHub ruleset/settings evidence gaps that are not fully represented by committed YAML.
- Release provenance/SLSA follow-up, split between GitHub artifact attestation, npm trusted-publishing strategy, and SBOM posture.
- Shape B release-flow clarification and proposed ADR status sweep.
- Parser boundary debt around `parseSimpleYaml` and adopter-doc walkthrough needs.
- Agentic control-plane threat modeling for local tool permissions, command execution, PR/issue mutation, memory/state files, and operational bot prompts.
- Operational bot dry-run/drift testing and project-review issue mirror checks.
- Product ladder clarification: Markdown workflow core, harness adapters, `specorator-runtime`, and purpose-built plugin ecosystem.
- Promotion proof assets around a traceable feature demo and cross-harness handoff.

## Verification

- `npm ci`
- `npm run test:scripts`
- `npm run verify:changed`
- `npm run verify:json`

## Linked issue

Refs [[293-project-review-2026-05-repository-health-risks-and]]

## Known limitations

- Broad review, not exhaustive static analysis of every artifact.
- Some GitHub settings still need maintainer confirmation outside committed files.
- The initial `npm run verify:json` failure is documented as a reliability signal, not fixed in this docs-only PR.
- Runtime/plugin recommendations are positioning and packaging guidance; they do not implement `specorator-runtime` or a plugin.
