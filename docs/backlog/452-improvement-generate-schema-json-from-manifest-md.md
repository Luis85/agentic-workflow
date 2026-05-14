---
number: 452
kind: issue
type: issue
type_locked: false
title: "improvement: generate schema.json from manifest.md frontmatter"
aliases:
  - "improvement: generate schema.json from manifest.md frontmatter"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/452
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P1
  - track:specorator-improvement
  - roadmap:mcp-server
  - roadmap:automation-hardening
milestone: null
assignees: []
created_at: 2026-05-09T23:00:41Z
updated_at: 2026-05-09T23:03:02Z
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
  - area:scripts
  - P1
  - track:specorator-improvement
  - roadmap:mcp-server
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/452

## Context

Part of the plugin audit in [[444-research-claude-plugin-developer-best-practices-audit-gaps]] (§2, R2). The 12 `manifest.md` / `schema.json` pairs under `plugins/` are currently maintained manually — creating drift risk. The audit flags this as blocking for the MCP Server (issue [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]) because it consumes `schema.json` in production.

## Work

Add a build step that generates `plugins/*/schema.json` from the YAML frontmatter of each corresponding `manifest.md`.

High-level approach:
1. Extend `scripts/build-claude-plugin.ts` (or a new `scripts/generate-plugin-schemas.ts`) to:
   - Read YAML frontmatter from each `plugins/*/manifest.md`
   - Produce a JSON Schema-compatible `schema.json` in the same folder
2. Add `generate:schemas` npm script
3. Add `check:schemas` npm script that diffs generated vs. committed — fails CI if stale
4. Wire into `npm run verify`

## Constraints

- Committed `schema.json` files must match generated output (checked by `check:schemas` in CI)
- The MCP Server ([[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]) must not be released before this lands — it will consume `schema.json` directly

## Definition of Done

- [ ] `generate:schemas` produces `schema.json` for all 12 plugin manifest pairs
- [ ] `check:schemas` fails if any `schema.json` is stale vs. its `manifest.md`
- [ ] `npm run verify` includes `check:schemas`
- [ ] No manual `schema.json` edits required after this lands
- [ ] Verify gate green

## References

- Parent audit: [[444-research-claude-plugin-developer-best-practices-audit-gaps]] §2, R2
- ADR-0036: adopt plugin manifests as Specorator capability contract
- Blocked-by companion: MCP Server issue [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]
