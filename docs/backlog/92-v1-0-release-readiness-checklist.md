---
number: 92
kind: issue
type: issue
type_locked: false
title: Release readiness checklist
aliases:
  - Release readiness checklist
  - v1.0 — Release readiness checklist
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/92
author: Luis85
labels:
  - roadmap
  - release
  - P2
  - roadmap:v1-stable
milestone: v1.0
assignees: []
created_at: 2026-04-30T17:19:22Z
updated_at: 2026-05-09T20:00:55Z
closed_at: null
comments_count: 0
events_count: 7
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
  - roadmap
  - release
  - P2
  - roadmap:v1-stable
  - kind/issue
  - type/issue
  - status/planned
  - milestone/v1.0
---

Source: https://github.com/Luis85/agentic-workflow/issues/92

**v1.0 — Release readiness checklist**

First stable release. Signals that workflow definition, agents, skills, slash commands, sink layout, and release process are stable for adopters to depend on.

## Hard prerequisites

- [x] [[88-v0-3-worked-end-to-end-examples-artifact-validation]] v0.3 closed
- [x] [[89-v0-4-ci-quality-gates-metrics-maturity-model]] v0.4 closed
- [x] [[90-v0-5-release-workflow-branching-strategy-github-releases]] v0.5 closed (release workflow ships via its own process; closed 2026-05-02)
- [ ] [[183-v0-6-1-issue-breakdown-track-close-out]] v0.6.2 closed (issue-breakdown track close-out — retargeted from v0.5.1 after v0.6.0/v0.6.1 consumed those slots)
- [ ] [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] v0.6 closed (productization, cross-tool adapters, live proof, hooks, agentic security)
- [x] [[98-v0-7-automation-quality-hardening-for-agents-and-humans]] v0.7 closed (automation quality hardening — closed 2026-05-09)
- [ ] [[106-v0-8-content-driven-product-page-generator]] v0.8 closed (content-driven product page generator)
- [ ] [[145-v0-8-1-product-box-feature]] v0.8.1 closed (product box) ⚠ ADR slot collision — see issue
- [ ] [[125-v0-9-stakeholder-sparring-partner-for-roadmap-communication]] v0.9 closed (stakeholder sparring partner)

## Stability commitments at v1.0

- [ ] [`memory/constitution.md`](https://github.com/Luis85/agentic-workflow/blob/main/memory/constitution.md): bump `Version: 0.1` → `Version: 1.0`; freeze article numbering (subsequent changes need ADR)
- [ ] [`docs/sink.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/sink.md): paths + ownership stable; moves between v1.0 and v2.0 require ADR
- [ ] [`.claude/agents/`](https://github.com/Luis85/agentic-workflow/tree/main/.claude/agents): tool lists, slash commands, stage assignments stable; renames require ADR
- [ ] Frontmatter schema stable across `workflow-state.md`, ADRs, glossary, project/portfolio/roadmap/quality artifacts; new required keys need ADR
- [ ] [`docs/ears-notation.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/ears-notation.md) + [`docs/traceability.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/traceability.md) stable

## Release mechanics

- [ ] [`package.json`](https://github.com/Luis85/agentic-workflow/blob/main/package.json) version `0.7.0` → `1.0.0`
- [ ] [`CHANGELOG.md`](https://github.com/Luis85/agentic-workflow/blob/main/CHANGELOG.md) curated with v1.0 section summarising v0.3 → v1.0 arc
- [ ] No `proposed` ADRs blocking v1.0 (3 ADRs remain `proposed` as of 2026-05-09 — each has a documented disposition in [docs/adr/README.md § Proposed ADR Dispositions](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/README.md)):
  - [ ] [ADR-0014](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0014-shard-log-shaped-artifacts-for-bases.md) — accept when first per-track shard PR lands, or supersede if Obsidian dashboard strategy changes
  - [ ] [ADR-0025](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0025-adopt-doc-as-contract-review-protocol.md) — accept only when reviewer agent + `/spec:review` implement the doc-as-contract evidence protocol
  - [ ] [ADR-0030](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0030-add-repo-adoption-track.md) — deferred; Repo Adoption Track specified but not implemented as first-party; accepting would supersede ADR-0026 and update the canonical track taxonomy
- [ ] `npm run verify` green on `main` at the v1.0 candidate commit
- [ ] Release dry-run via the v0.5 manual workflow against `v1.0.0-rc.1`
- [x] `scripts/check-release-readiness.ts` exists (v0.5 deliverable, PR [[158-feat-v05-release-readiness-check-tests]]); needs to pass on v1.0 candidate commit
- [ ] GitHub Release for `v1.0.0` published (not draft) with curated notes
- [ ] (If decided in T-V05-002) GitHub Package for `v1.0.0` published

## Documentation polish

- [ ] [`README.md`](https://github.com/Luis85/agentic-workflow/blob/main/README.md) §Roadmap shows all versions v0.5 → v1.0 with accurate status (currently shows v0.5, v0.5.1, v0.5.2, v0.6.0, v0.6 — missing v0.7, v0.8, v0.8.1, v0.9, v1.0, and v2.0 rows)
- [x] README version badge reflects current package version (badge now shows v0.7.0, matching `package.json`)
- [ ] [`docs/specorator.md`](https://github.com/Luis85/agentic-workflow/blob/main/docs/specorator.md) reflects final v1.0 stage / track shape
- [ ] [`docs/glossary/`](https://github.com/Luis85/agentic-workflow/tree/main/docs/glossary) covers every term used in README + `specorator.md`
- [ ] All [`templates/*-template.md`](https://github.com/Luis85/agentic-workflow/tree/main/templates) reflect v1.0 frontmatter schema
- [ ] [`sites/src/pages/index.astro`](https://github.com/Luis85/agentic-workflow/blob/main/sites/src/pages/index.astro) (Astro 6 product page) reflects v1.0 messaging
- [ ] Public distribution docs (v0.5 deliverable) describe how to install / vendor v1.0

## Out of scope (deferred to v1.x or v2.0)

- Custom Obsidian plugin (phase 2 of ADR-0013)
- Track shards not already implemented under ADR-0014
- Repo Adoption Track as first-party track (ADR-0030; deferred to v1.1)
- New tracks beyond those defined at v1.0 freeze (12 tracks frozen in ADR-0026)

## Done when

- [ ] All boxes above ticked
- [ ] `v1.0.0` git tag + published GitHub Release exist
- [ ] README §Roadmap shows v1.0 → "Done" with link to GitHub Release
- [ ] v1.0 retrospective filed
