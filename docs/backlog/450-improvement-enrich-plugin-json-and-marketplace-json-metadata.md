---
number: 450
kind: issue
type: issue
type_locked: false
title: "improvement: enrich plugin.json and marketplace.json metadata"
aliases:
  - "improvement: enrich plugin.json and marketplace.json metadata"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/450
author: Luis85
labels:
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T23:00:10Z
updated_at: 2026-05-10T11:27:47Z
closed_at: null
comments_count: 0
events_count: 0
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
  - enhancement
  - good first issue
  - P2
  - track:specorator-improvement
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/450

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§2, §5, R7 + Quick Wins). The generated `plugin.json` is missing fields that enable IDE validation and improve marketplace discoverability. The `marketplace.json` plugin entry is missing a `category` field required for official marketplace display.

## Changes to `plugin.json` generation (`scripts/build-claude-plugin.ts`)

```json
{
  "$schema": "https://json.schemastore.org/claude-code-plugin-manifest.json",
  "homepage": "https://luis85.github.io/agentic-workflow",
  "keywords": ["specorator", "spec-driven", "agentic", "workflow", "claude-code"],
  ...existing fields...
}
```

## Changes to `marketplace.json`

Add `"category": "development"` to the Specorator plugin entry.

Valid category values: `development`, `productivity`, `security`, `database`, `deployment`, `design`, `monitoring`, `location`, `learning`.

## Optional: `userConfig`

Evaluate whether to expose `default_spec_depth` (or similar) as a user-configurable setting in `plugin.json`. Note: `sensitive: true` fields share a hard ~2 KB keychain limit with OAuth tokens.

## Definition of Done

- [ ] `plugin.json` generation includes `$schema`, `homepage`, `keywords`
- [ ] `marketplace.json` has `category: "development"` in the plugin entry
- [ ] `check:claude-plugin` validates `$schema` and `category` presence (or tracked in validator issue)
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §2, §5, R7, Quick Wins
- SchemaStore: https://json.schemastore.org/claude-code-plugin-manifest.json
- Marketplace spec: https://code.claude.com/docs/en/plugin-marketplaces
