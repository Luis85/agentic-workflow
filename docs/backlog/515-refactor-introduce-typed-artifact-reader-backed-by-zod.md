---
number: 515
kind: pull-request
type: pull-request
type_locked: false
title: "refactor: introduce typed artifact reader backed by Zod schemas"
aliases:
  - "refactor: introduce typed artifact reader backed by Zod schemas"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/515
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T13:15:05Z
updated_at: 2026-05-14T16:27:20Z
closed_at: 2026-05-14T16:27:16Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T16:27:16Z
merge_commit_sha: b54f074cccb010df2e130d2a2d8275491b05d6db
base_ref: develop
head_ref: refactor/issue-377-artifact-reader
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/515

## Summary

- Introduces `scripts/lib/artifact-reader.ts` with `readArtifact<T>` and `readArtifactOrNull<T>` — the typed seam mandated by ADR-0042
- Migrates 12 `extractFrontmatter` / `parseSimpleYaml` call-sites to the new API with co-located Zod schemas
- Marks `extractFrontmatter` and `parseSimpleYaml` as `@internal` in `repo.ts`; `check-claude-plugin.ts` carries a documented exception (`// @internal: parsing raw text snippet — readArtifact does not apply`)
- Adds 8 unit tests in `tests/scripts/artifact-reader.test.ts` covering the happy path, ZodError on invalid data, and null/throw behaviour for missing files
- Installs `zod@^4` as a runtime dependency (ADR-0023 approved Zod as runtime validator)

## Consumers migrated

| File | Schema | Notes |
|---|---|---|
| `scripts/lib/adr.ts` | `AdrFrontmatterSchema` | file-based |
| `scripts/check-token-budget.ts` | `SkillFrontmatterSchema` | `description: z.unknown()` (block-scalar) |
| `scripts/check-backlog.ts` | `BacklogRawSchema` (passthrough) | passes raw to full YAML parser |
| `scripts/sync-backlog.ts` | `BacklogRawSchema` (passthrough) | same |
| `scripts/lib/release-package-contract.ts` | `DocStubFrontmatterSchema` | file-based |
| `scripts/lib/release-stubify.ts` | `StubifyFrontmatterSchema` | text-based; `schema.parse()` only |
| `scripts/lib/obsidian.ts` | `ObsidianFrontmatterSchema` (passthrough) | raw content validated separately |
| `scripts/lib/roadmaps.ts` | `RoadmapStateFrontmatterSchema` + evidence schemas | file-based |
| `scripts/lib/traceability.ts` | `TraceabilityStateFrontmatterSchema` + artifact schema | text-based |
| `scripts/lib/spec-state.ts` | `WorkflowStateFrontmatterSchema` | text-based |
| `scripts/lib/agent-artifacts.ts` | `AgentFrontmatterSchema`, `SkillFrontmatterSchema` | file-based |
| `scripts/lib/quality-metrics.ts` | `WorkflowStateFrontmatterSchema` | file-based |
| `scripts/check-frontmatter.ts` | `AnyFrontmatterSchema` (passthrough) | dynamic key checking |

## Test plan

- [x] `npm run verify` green (537/537 tests, lint, typecheck, all checks)
- [x] Unit tests: `readArtifact` valid, `readArtifact` ZodError, `readArtifact` missing file, `readArtifactOrNull` null on missing, `readArtifactOrNull` returns data, `readArtifactOrNull` throws on invalid, no frontmatter + required field, no frontmatter + all optional
- [x] Branch pushed from worktree `.worktrees/issue-377-artifact-reader`

## References

- Closes part of [[377-arch-deepening-opportunities-in-scripts-and-sites]]
- Implements ADR-0042 (typed artifact reader seam)
- ADR-0023 (Zod as runtime validator)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
