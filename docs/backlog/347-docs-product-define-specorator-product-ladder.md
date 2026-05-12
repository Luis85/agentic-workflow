---
number: 347
kind: issue
type: issue
type_locked: false
title: "docs(product): define Specorator product ladder"
aliases:
  - "docs(product): define Specorator product ladder"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/347
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-07T20:45:48Z
updated_at: 2026-05-09T19:52:12Z
closed_at: 2026-05-09T19:52:12Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: planned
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
  - P2
  - area:docs
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/347

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-012.

## Problem

Public copy should make the adoption model obvious: the workflow is the product, harness support is the channel, and runtime/plugin extensions are optional accelerators.

## Scope

- Define the product ladder across workflow core, harness adapters, runtime, and plugins.
- Apply the language consistently to README, product page, and product steering where appropriate.
- Make clear that users can adopt the Markdown workflow before any runtime/plugin ecosystem is complete.

## Acceptance Criteria

- [ ] The product ladder is stated in a durable product or docs artifact.
- [ ] README and product-page language do not imply Claude-only or runtime-required adoption.
- [ ] Personas or CTAs map to the appropriate ladder layer.

Parent: [[293-project-review-2026-05-repository-health-risks-and]]. Related: [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]], [[317-feat-define-plugin-architecture-slicing-grouping-and]].
