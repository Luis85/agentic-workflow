---
number: 349
kind: issue
type: issue
type_locked: false
title: "v0.6.2 — docs(product): record runtime and plugin packaging boundaries"
aliases:
  - "v0.6.2 — docs(product): record runtime and plugin packaging boundaries"
  - "docs(product): record runtime and plugin packaging boundaries"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/349
author: Luis85
labels:
  - P2
  - area:docs
milestone: null
assignees: []
created_at: 2026-05-07T20:45:50Z
updated_at: 2026-05-08T18:09:46Z
closed_at: 2026-05-08T18:09:46Z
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

Source: https://github.com/Luis85/agentic-workflow/issues/349

## Source

Split from [[293-project-review-2026-05-repository-health-risks-and]] / PRV-PROP-014.

## Problem

`specorator-runtime` and plugin ecosystem language needs explicit packaging boundaries before marketing promises harden. The runtime and plugins should enhance the Markdown workflow, not replace it.

## Scope

- Define which jobs belong to the core Markdown workflow, runtime automation, Claude plugin, and future adapters/plugins.
- Align with the MCP/server and plugin-architecture planning issues without duplicating their implementation scope.
- State what is not required for adoption today.

## Acceptance Criteria

- [ ] A roadmap, product, or architecture artifact records runtime/plugin boundaries.
- [ ] The boundary doc links to [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]] and [[317-feat-define-plugin-architecture-slicing-grouping-and]] where implementation planning lives.
- [ ] Public copy avoids implying unfinished runtime/plugin components are mandatory.

Parent: [[293-project-review-2026-05-repository-health-risks-and]]. Related: [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]], [[317-feat-define-plugin-architecture-slicing-grouping-and]].
