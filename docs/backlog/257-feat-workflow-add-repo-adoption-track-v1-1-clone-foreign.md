---
number: 257
kind: issue
type: issue
type_locked: false
title: "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back"
aliases:
  - "feat(workflow): add Repo Adoption Track (v1.1) - clone foreign repo, install scaffold, PR back"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/257
author: Luis85
labels:
  - enhancement
  - roadmap
  - roadmap:standalone-positioning
milestone: null
assignees: []
created_at: 2026-05-03T11:49:22Z
updated_at: 2026-05-05T18:49:41Z
closed_at: 2026-05-03T16:40:00Z
comments_count: 4
events_count: 4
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
  - enhancement
  - roadmap
  - roadmap:standalone-positioning
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/257

## Summary

Add a new opt-in workflow track that automates the mechanical install of the agentic-workflow template into an existing foreign git repository, ending with a PR back to origin.

## Why

The template currently supports four adoption scenarios (Discovery, Stock-taking, Project Scaffolding, direct entry) but none address the common case: *team owns an existing git repo, wants to bring it under this template, end-to-end, without doing the install by hand*. Today this is manual file copy + hand-written steering + hope the verify gate passes.

## Scope

Four-phase pipeline gated at every boundary:

1. **Review** - clone foreign repo into ``adoptions/<slug>/repo/``, scan signals (lang, build tool, CI, docs)
2. **Parity** - diff against expected scaffold per preset manifest, report gaps + conflicts
3. **Enrich** - generate missing files into the working tree using preset (``template-only`` / ``steering-default`` (default) / ``steering+baseline``)
4. **Push** - branch, commit, ``git push`` + ``gh pr create`` upstream; ``git format-patch`` fallback if no write access

Three enforcement scripts: parity validator, idempotency check, manifest module. New ``repo-adopter`` agent (read-only writes), conductor skill ``adopt-cycle`` orchestrating gates.

## Locked decisions

See design spec, section 2 (Q1-Q10): parallel-track placement; ``adoptions/<slug>/`` folder; one-shot lifecycle + retained state for manual refresh; configurable preset; direct push primary, patch fallback; gate per phase; skip+report on conflicts; URL or local path as source.

## Constitution / taxonomy impact

- ADR-0026 froze v1.0 taxonomy at 12 tracks. This adds a 13th at v1.1 via amending **ADR-0027** (to be filed in a predecessor PR).
- Track lives parallel to Stock-taking and Project Scaffolding; does not modify them.

## Artifacts

- Design spec: ``docs/superpowers/specs/2026-05-03-repo-adoption-track-design.md`` *(currently superpowers-shape; migrating to ``specs/repo-adoption-track/`` under Specorator Improvement Track per #ISSUE-XXX)*
- Plan draft: ``docs/superpowers/plans/2026-05-03-repo-adoption-track.md`` *(Chunk 1 only; subsequent chunks deferred until workflow migration complete)*

## Acceptance

- ``specs/repo-adoption-track/`` holds idea/research/requirements/design/spec/tasks/traceability per Specorator
- ADR-0027 merged
- Conductor skill, agent, three scripts, and fixtures shipped
- ``npm run verify`` green
- One end-to-end manual adoption against a real repo passes the test plan in design spec section 8.6

## Tracks / labels

workflow, enhancement, v1.1, area:workflow-tracks, P2
