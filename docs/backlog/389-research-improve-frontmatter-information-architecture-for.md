---
number: 389
kind: issue
type: issue
type_locked: false
title: "Research: improve frontmatter information architecture for the knowledge graph"
aliases:
  - "Research: improve frontmatter information architecture for the knowledge graph"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/389
author: Luis85
labels:
  - enhancement
  - P3
  - status:draft
  - research
  - exploration
milestone: null
assignees: []
created_at: 2026-05-08T17:42:02Z
updated_at: 2026-05-09T16:51:04Z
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
  - P3
  - status:draft
  - research
  - exploration
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/389

## Summary

Deep research pass on whether the repository's Markdown frontmatter is shaped well for a knowledge-graph workflow. The short version: the repo has strong local metadata foundations, but the information architecture is still optimized for individual validators and Obsidian compatibility rather than graph-quality extraction, entity typing, and cross-surface relationship discovery.

This issue proposes a tooling-first improvement track: define a canonical frontmatter ontology, add metadata inventory/quality scripts, connect graph freshness to the existing verify model, and add graph-aware checks that measure whether frontmatter actually improves navigation.

## Evidence from this repository

Commands run on 2026-05-08 from `develop`:

```bash
node --input-type=module <frontmatter inventory script>
npm run check:frontmatter -- --json
npm run check:obsidian -- --json
npm run check:traceability -- --json
npm run check:specs -- --json
```

Inventory results:

- Markdown corpus: 1,213 files.
- Files with top-of-file YAML frontmatter: 899.
- Files without frontmatter: 314.
- Primary frontmatter shapes detected:
  - `other-frontmatter`: 481
  - lifecycle artifacts: 205
  - navigation pages: 136
  - ADRs: 41
  - workflow states: 24
  - glossary-like entries: 12
- Graph-relevant metadata fields exist broadly: `title` 807, `status` 343, `id` 288, `owner` 241, `feature` 234, `inputs` 226, `updated` 218, `stage` 211, `folder` 145, `entry_point` 136.
- Current committed graph report says: 4,301 nodes, 4,784 edges, 343 communities, 2,692 weakly-connected nodes, and identifies `extractFrontmatter()` / `parseSimpleYaml()` as core graph hubs.
- `graph/graph.json` currently carries node fields like `label`, `file_type`, `source_file`, `source_location`, `id`, `community`, `norm_label`, but not the document frontmatter fields themselves as first-class graph attributes.
- `.graphifyignore` intentionally excludes high-volume generated/archive/spec/example surfaces and includes only `specs/graphify-integration/` from `specs/`, so the committed graph is a focused contributor map, not a full repository metadata map.

Validator results:

- `check:obsidian`: pass.
- `check:traceability`: pass.
- `check:specs`: pass.
- `check:frontmatter`: failed only because an untracked `.claude/worktrees/docs+product-brief/` checkout is being scanned. This suggests the script ignores `.worktrees/` but not `.claude/worktrees/`, so local worktree hygiene can create noisy false positives.

## External research notes

- Obsidian Properties stores metadata as YAML at the top of Markdown files, requires unique property names, and treats properties as small, atomic human/machine-readable values. It does not support nested properties in the Properties UI; nested maps require source mode. Source: https://obsidian.md/help/properties
- YAML 1.2's information model is built from mappings, sequences, and scalars, and it has richer features such as directives, tags, anchors, and aliases. For repo frontmatter, this argues for a documented supported subset and automated parsing with a real YAML parser where graph semantics matter. Source: https://yaml.org/spec/1.2.0/
- Schema.org's guidance is relevant by analogy: machine-readable content gets useful when items have explicit types, properties, unambiguous dates, enumerations, and canonical references, and markup should be tested. Source: https://schema.org/docs/gs.html

## Findings

### 1. The repo has multiple valid metadata dialects but no canonical frontmatter ontology

Today `id/stage/feature/status/owner/inputs`, `title/folder/description/entry_point`, ADR metadata, issue archive metadata, plugin manifests, and workflow-state maps all coexist. Each is reasonable locally, but graph extraction has no single way to answer: "what kind of entity is this file?", "what does it depend on?", "what supersedes it?", "what capability/track/domain owns it?", or "which metadata keys should become graph edges?"

Impact: the graph can identify text and code structure, but it underuses already-authored frontmatter as a semantic contract.

### 2. Relationship fields are uneven

Lifecycle artifacts use `inputs`; ADRs use `supersedes` / `superseded-by`; plugin manifests have capability lists and paths; issue mirrors use GitHub metadata. These relationships are not normalized into a common graph relation vocabulary.

Impact: graph edges depend on Markdown extraction and code AST rather than stable metadata edges like `derived_from`, `owned_by`, `part_of_feature`, `implements_capability`, `supersedes`, `mirrors_issue`, or `tracks_pr`.

### 3. The committed graph is useful but not yet frontmatter-aware enough

The graph report highlights `extractFrontmatter()` and `parseSimpleYaml()` as core hubs, but graph nodes do not expose frontmatter fields as attributes. Also, `.graphifyignore` excludes many lifecycle artifacts by design. That is fine for a contributor map, but it means frontmatter IA quality cannot be assessed from the committed graph alone.

Impact: there is no deterministic answer to "is our metadata helping graph navigation?" beyond manual review.

### 4. Existing checks are syntactic and contract-specific, not IA-quality checks

Current checks verify selected contracts: README frontmatter, ADR frontmatter, workflow state keys, daily reviews, Obsidian compatibility, spec state, and traceability. They do not report schema inventory, key drift, relationship coverage, entity type coverage, or graph export readiness.

Impact: a new metadata pattern can be introduced without any warning that it fragments graph semantics.

### 5. Tooling has a scanner-scope footgun

`check:frontmatter` scanned `.claude/worktrees/docs+product-brief/` and produced many false `FM_README_FOLDER` errors. The shared `walkFiles()` ignores `.worktrees` but not `.claude/worktrees`.

Impact: local agent worktrees can make unrelated checks noisy and reduce trust in frontmatter verification.

### 6. YAML parser strategy is split

Repo checks use a small custom `parseSimpleYaml()` subset, while `yaml` is already available as a dependency. The simple parser is understandable for narrow checks, but graph-quality analysis needs full YAML parsing diagnostics and should detect invalid-but-currently-ignored frontmatter shapes. The inventory pass found examples that the full YAML parser rejects, including placeholder-heavy template frontmatter and an unquoted `@luis85/agentic-workflow` alias.

Impact: some files may be accepted by repo-specific checks but fail richer graph/indexing tools.

## Recommendation

Create a dedicated metadata/knowledge-graph information architecture track. Do not start by rewriting frontmatter everywhere. First add inventory and reports, then ratchet enforcement by surface.

## Proposed solution

### Phase 1: Inventory and report, no behavior changes

Add a new script:

```json
"metadata:inventory": "tsx scripts/metadata-inventory.ts"
```

Outputs:

- `--json` machine-readable report.
- Human summary grouped by surface: `docs`, `specs`, `templates`, `plugins`, `quality`, `roadmaps`, `issues`, `adr`, `glossary`, generated archives.
- Counts for key usage, unknown keys, missing graph-useful keys, relationship fields, enum values, YAML parse failures, and Obsidian tier.

Suggested library module:

- `scripts/lib/metadata/collectMarkdownMetadata.ts`
- `scripts/lib/metadata/classifyMetadataSurface.ts`
- `scripts/lib/metadata/metadataDiagnostics.ts`

### Phase 2: Define a frontmatter ontology document

Add `docs/frontmatter-ontology.md` or `docs/metadata-ontology.md` documenting:

- canonical entity kinds: `workflow-artifact`, `workflow-state`, `adr`, `glossary-term`, `navigation-page`, `issue`, `pull-request`, `plugin-manifest`, `roadmap-state`, `quality-artifact`, `template`, `operational-bot`.
- canonical relationship fields and graph relations:
  - `inputs` -> `derived_from`
  - `feature` -> `part_of_feature`
  - `owner` -> `owned_by_role`
  - `stage` -> `belongs_to_stage`
  - `supersedes` / `superseded-by` -> `supersedes`
  - `tracking_issue` / `url` / `github_url` -> `mirrors_external_record`
  - plugin `capabilities`, `agents`, `skills`, `commands` -> `exposes_capability` / `implemented_by`
- accepted enums and casing rules for `status`, `stage`, `owner`, and `record_type`.
- Obsidian compatibility tier per entity kind: Properties-UI-safe vs source-compatible.

### Phase 3: Add graph-aware checks

Add a new check script:

```json
"check:metadata-ia": "tsx scripts/check-metadata-ia.ts"
```

Initial diagnostics should be warnings or report-only unless a schema is already stable.

Checks to include:

- `META_ENTITY_KIND_MISSING`: graph-relevant files cannot be classified.
- `META_RELATIONSHIP_FIELD_UNKNOWN`: field looks relational but is not mapped to graph semantics.
- `META_STATUS_ENUM_DRIFT`: casing or unknown status values such as `Accepted` vs `accepted`.
- `META_STAGE_ENUM_DRIFT`: numeric or unknown stage values where lifecycle stages are expected.
- `META_OWNER_ENUM_DRIFT`: owner values not in the known agent/role catalog.
- `META_YAML_PARSE_ERROR`: full YAML parser cannot parse frontmatter.
- `META_GRAPH_KEY_COVERAGE_LOW`: entity kind lacks enough fields for graph export.
- `META_OBSIDIAN_TIER_MISMATCH`: Properties-UI-safe surface uses nested maps or unsupported property shapes.

Wire it into `npm run check:content` once warnings are understood, then into `npm run verify` as a hard gate only for selected surfaces.

### Phase 4: Add a metadata-to-graph export

Add:

```json
"metadata:graph": "tsx scripts/metadata-graph.ts"
```

Produce `graph/metadata-graph.json` or a sidecar `graph/frontmatter-edges.json` with deterministic nodes and edges extracted only from frontmatter. This complements graphify's AST/Markdown extraction and provides a stable graph baseline even when semantic extraction is not run.

Suggested node shape:

```json
{
  "id": "SPECDOC-GRAPH-001",
  "label": "Graphify Knowledge Graph Integration - Specification",
  "entity_kind": "workflow-artifact",
  "source_file": "specs/graphify-integration/spec.md",
  "stage": "specification",
  "feature": "graphify-integration",
  "status": "draft",
  "owner": "architect"
}
```

Suggested edge shape:

```json
{
  "source": "SPECDOC-GRAPH-001",
  "target": "PRD-GRAPH-001",
  "relation": "derived_from",
  "confidence": "EXTRACTED",
  "source_field": "inputs"
}
```

### Phase 5: Fix scanner scope and parser consistency

- Update `walkFiles()` ignored dirs or predicate logic to skip `.claude/worktrees/` by default, matching the repo's autonomous worktree practice.
- Keep `parseSimpleYaml()` for narrow legacy checks if desired, but use the `yaml` package for metadata inventory, IA checks, and graph export.
- Add tests that create nested temporary worktrees and prove frontmatter checks do not scan them.

### Phase 6: Add a graph freshness and quality script

Add:

```json
"check:graph": "tsx scripts/check-graph.ts"
```

Checks:

- `graph/GRAPH_REPORT.md` built commit matches current HEAD or explicitly reports stale state.
- `graph/graph.json` parses.
- node/edge counts are non-zero.
- high-level graph quality metrics are reported: isolated node count, weakly-connected node count, top relation types, metadata-edge count if Phase 4 lands.

This should probably remain a warning or targeted check, because the repo already chose not to run graphify in CI on every commit.

## Acceptance criteria

- A metadata inventory command exists and reports key/entity/relationship coverage across Markdown files.
- A frontmatter ontology doc defines canonical entity kinds, relationship fields, enums, and Obsidian compatibility tiers.
- A graph-aware metadata check exists and can run in JSON mode for CI annotations.
- The frontmatter scanner no longer reports false positives from `.claude/worktrees/`.
- A deterministic metadata-to-graph export exists or the issue explicitly records why graphify should remain the only graph producer.
- Existing checks still pass: `check:frontmatter`, `check:obsidian`, `check:traceability`, `check:specs`.

## Suggested implementation order

1. Fix scanner scope for `.claude/worktrees/` false positives.
2. Add `metadata:inventory` as report-only.
3. Draft `docs/metadata-ontology.md` from inventory results.
4. Add `check:metadata-ia --json` with warning diagnostics.
5. Add `metadata:graph` sidecar export.
6. Add `check:graph` freshness/quality reporting.
7. Decide which diagnostics become hard gates in `check:content` / `verify`.

## Open questions

- Should lifecycle artifacts add an explicit `entity_kind`, or should entity kind stay derived from path + field shape?
- Should `graph/` remain a focused contributor map while `metadata:graph` covers full lifecycle metadata, or should `.graphifyignore` be adjusted for a richer committed graph?
- Should metadata ontology changes require ADR coverage once the schema becomes a public template contract?
- Should the issue/archive frontmatter schema be folded into the same ontology or kept as a generated archive-specific dialect?

## Related files

- `docs/obsidian-metadata.md`
- `docs/how-to/use-graphify.md`
- `graph/GRAPH_REPORT.md`
- `.graphifyignore`
- `scripts/check-frontmatter.ts`
- `scripts/check-obsidian.ts`
- `scripts/graphify-run.ts`
- `scripts/lib/repo.ts`
- `scripts/lib/frontmatter.ts`
- `scripts/lib/workflow-schema.ts`
- `docs/traceability.md`
- `docs/adr/0013-add-obsidian-as-ui-layer.md`
- `docs/adr/0036-adopt-plugin-manifest-standard.md`
- `specs/graphify-integration/*`
