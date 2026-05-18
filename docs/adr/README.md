---
title: "Architecture Decision Records (ADRs)"
folder: "docs/adr"
description: "Entry point for Architecture Decision Record policy and the ADR index."
entry_point: true
---
# Architecture Decision Records (ADRs)

Records of architecturally significant decisions. Format follows Michael Nygard's lightweight template (see [`templates/adr-template.md`](../../templates/adr-template.md)).

## Index

<!-- BEGIN GENERATED: adr-index -->
| # | Title | Status |
|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0002](0002-adopt-spec-driven-development.md) | Adopt spec-driven development as the workflow spine | Accepted |
| [0003](0003-adopt-ears-for-functional-requirements.md) | Adopt EARS notation for functional requirements | Accepted |
| [0004](0004-adopt-operational-agents-alongside-lifecycle-agents.md) | Adopt operational agents alongside lifecycle agents | Accepted |
| [0005](0005-add-discovery-track-before-stage-1.md) | Add a Discovery Track that precedes Stage 1 (Idea) | Accepted |
| [0006](0006-add-sales-cycle-track-before-discovery.md) | Add a Sales Cycle Track that precedes the Discovery Track and Stage 1 | Accepted |
| [0007](0007-add-stock-taking-track-for-legacy-projects.md) | Add a Stock-taking Track for projects that build on existing systems | Accepted |
| [0008](0008-add-project-manager-track.md) | Add an opt-in Project Manager Track based on P3.Express | Accepted |
| [0009](0009-add-portfolio-manager-role.md) | Add opt-in Portfolio Manager role and P5 Express portfolio track | Accepted |
| [0010](0010-shard-glossary-into-one-file-per-term.md) | Shard the glossary into one file per term under docs/glossary/ | Accepted |
| [0011](0011-add-project-scaffolding-track.md) | Add a Project Scaffolding Track for source-led template adoption | Accepted |
| [0012](0012-add-roadmap-management-track.md) | Add a Roadmap Management Track for product and project planning | Accepted |
| [0013](0013-add-obsidian-as-ui-layer.md) | Add Obsidian as an opt-in UI layer | Accepted |
| [0014](0014-shard-log-shaped-artifacts-for-bases.md) | Shard log-shaped artifacts for Bases | Proposed |
| [0015](0015-codify-codex-pr-review-loop.md) | Codify a bounded Codex review loop on every pull request | Accepted |
| [0016](0016-design-system-as-skill.md) | Adopt the specorator-design skill as the canonical brand source | Accepted |
| [0017](0017-adopt-inputs-folder-as-canonical-ingestion-zone.md) | Adopt `inputs/` as the canonical ingestion folder for new work packages | Accepted |
| [0018](0018-sites-consumes-tokens.md) | Flip sites/styles.css to consume design-system tokens | Superseded |
| [0019](0019-add-design-track.md) | Add a Design Track as an opt-in first-party workflow | Accepted |
| [0020](0020-v05-release-branch-strategy.md) | Adopt Shape A with release/vX.Y.Z branches for v0.5 releases | Superseded |
| [0021](0021-release-package-fresh-surface.md) | Ship the released template package as a fresh-surface starter | Accepted |
| [0022](0022-add-issue-breakdown-track.md) | Adopt issue-breakdown track for parallelising post-tasks issue work | Accepted |
| [0023](0023-adopt-zod-as-first-runtime-dependency.md) | Adopt zod as the first runtime dependency for script-layer validation | Accepted |
| [0024](0024-lock-specorator-agentic-workflow-naming-contract.md) | Lock the Specorator and agentic-workflow naming contract | Accepted |
| [0025](0025-adopt-doc-as-contract-review-protocol.md) | Adopt a doc-as-contract review protocol | Proposed |
| [0026](0026-freeze-v1-workflow-track-taxonomy.md) | Freeze the v1.0 workflow track taxonomy | Accepted |
| [0027](0027-adopt-shape-b-branching-model.md) | Adopt Shape B branching model (develop / main / demo) for the template | Accepted |
| [0028](0028-claude-baseline-as-canonical-source-for-adapters.md) | Treat the Claude baseline as the canonical source for multi-framework adapters | Accepted |
| [0029](0029-adapter-pipeline-additive-only.md) | Make the multi-framework adapter pipeline additive-only over canonical sources | Accepted |
| [0030](0030-add-repo-adoption-track.md) | Add Repo Adoption Track as v1.1 opt-in companion track | Withdrawn |
| [0031](0031-adopt-issues-folder-for-canonical-issue-tracking.md) | Adopt issues/ folder as the canonical local mirror of feature issue tracking | Superseded |
| [0032](0032-design-handoff-to-spec-design-bridge.md) | Bridge Design Track handoff into /spec:design Stage 4 | Accepted |
| [0033](0033-adopt-issue-first-interaction-model.md) | Adopt issue-first interaction model as recommended entry point for Standard-depth workflows | Accepted |
| [0034](0034-expose-specorator-scripts-as-cli-binary.md) | Expose specorator scripts as a CLI binary via bin entry in the existing package | Accepted |
| [0035](0035-add-issue-draft-track.md) | Add issue-draft track for early draft PR and living PRD from /spec:idea | Accepted |
| [0036](0036-adopt-plugin-manifest-standard.md) | Adopt plugin manifests as the Specorator capability contract | Accepted |
| [0037](0037-adopt-astro-for-product-page.md) | Adopt Astro 6 with glob-loader + snapshot hybrid content sourcing for the product page | Accepted |
| [0038](0038-adopt-tailwind-v4-with-vite-plugin.md) | Adopt Tailwind v4 with @tailwindcss/vite and bridge brand tokens via @theme inline | Accepted |
| [0039](0039-adopt-hybrid-feature-tracker-data-source.md) | Adopt hybrid feature-tracker data source — issues/ folder primary, GitHub-API snapshot fallback | Accepted |
| [0040](0040-migrate-npm-publication-to-npmjs-com.md) | Migrate npm publication from GitHub Packages to npmjs.com | Accepted |
| [0041](0041-defer-npmjs-trusted-publishing.md) | Defer npmjs.com Trusted Publishing — fall back to NPM_TOKEN | Superseded |
| [0042](0042-adopt-typed-artifact-reader-seam.md) | Adopt a typed-artifact reader seam for frontmatter parsing | Accepted |
| [0043](0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md) | Distribute Claude Code plugin bundle from an orphan dist branch via git-subdir | Accepted |
| [0044](0044-restore-npmjs-trusted-publishing.md) | Restore npmjs.com Trusted Publishing — re-enable OIDC + provenance | Accepted |
| [0045](0045-adopt-docs-backlog-canonical.md) | Adopt docs/backlog/ as the canonical issue and pull-request mirror | Accepted |
| [0046](0046-expand-orchestrator-tool-list-to-dispatch-authority.md) | Expand orchestrator tool list from Read/Grep to full dispatch authority | Accepted |
| [0047](0047-adopt-goal-loop-workflow-state-schema-extensions.md) | Extend workflow-state.md schema with goal-loop fields | Accepted |
| [0048](0048-introduce-scope-md-and-session-summary-md-as-goal-loop-artifacts.md) | Introduce scope.md and session-summary.md as canonical goal-loop artifacts | Accepted |
<!-- END GENERATED: adr-index -->

## ADR Dispositions

These ADRs are intentionally not in the `Accepted` set. Proposed ones remain proposed until their acceptance condition is met; withdrawn ones record why a decision did not land.

| ADR | Current disposition |
|---|---|
| [0014](0014-shard-log-shaped-artifacts-for-bases.md) | Deferred. No track has migrated a log-shaped register into one-file-per-entry shards yet; accept when the first per-track shard PR lands, or supersede if the Obsidian dashboard strategy changes. |
| [0025](0025-adopt-doc-as-contract-review-protocol.md) | Deferred. The reviewer agent and `/spec:review` workflow do not yet contain the required doc-as-contract evidence protocol; accept only with the prompt/workflow implementation. |
| [0030](0030-add-repo-adoption-track.md) | Withdrawn 2026-05-10. The four-phase clone → parity → enrich → push design was invalidated by the Claude Code plugin release of `@luis85/agentic-workflow` and the introduction of `/specorator:init`. ADR-0026 freeze remains `accepted`. See ADR-0030 §Withdrawal for full reasoning; plugin adoption work continues in #444 / #454. |

## Conventions

- Files are named `NNNN-imperative-title.md`. Numbers are zero-padded, monotonic, never reused.
- Long-lived implementation plans should use `ADR-NEXT` until execution, or re-check the next free number immediately before opening the PR that files the ADR. Do not reserve numeric slots in stale plans without verifying the index.
- Title is in the imperative mood: *"Use PostgreSQL"*, not *"PostgreSQL was chosen"*.
- Status is one of: `Proposed`, `Accepted`, `Deprecated`, `Superseded by ADR-NNNN`, `Withdrawn`.
- ADR **bodies** are immutable. To change a decision, supersede it; only the predecessor's `status` and `superseded-by` pointer fields may be updated.

## When to file an ADR

File one for any decision that:

- Constrains future implementation choices.
- Is hard to reverse (data shape, public API, vendor commitment, security boundary).
- Trades off in a way the team will forget the rationale for.

Don't file one for routine, easily-reversible choices.

## How

Run `/adr:new "<imperative title>"` (Claude Code) or copy [`templates/adr-template.md`](../../templates/adr-template.md) and add it to the index above.
