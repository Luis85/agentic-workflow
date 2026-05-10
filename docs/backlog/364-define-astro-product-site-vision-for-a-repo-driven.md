---
number: 364
kind: issue
type: feature
type_locked: false
title: Define Astro product site vision for a repo-driven conversion website
aliases:
  - Define Astro product site vision for a repo-driven conversion website
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/364
author: null
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-08
updated_at: 2026-05-08
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: astro-product-site-vision
stage: requirements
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
  - kind/issue
  - type/feature
  - status/planned
---


# Define Astro product site vision for a repo-driven conversion website

> Issue for future product-site discovery/spec work. Linked to GitHub #364.

## Summary

Turn the Astro page from a compact product page into the repo-driven website for Specorator: a conversion-friendly product landing page plus maintained user manuals, tutorials, roadmap surfaces, and supporting product content sourced from repository artifacts wherever practical.

This issue captures the product vision and should feed a future spec before implementation. The goal is not just "more pages"; it is a coherent website that helps a new visitor understand the product, trust it, adopt it, and keep learning without leaving the repo-backed documentation system.

## Vision

The Astro site should become the public product surface for Specorator, with content that is versioned, reviewable, and generated from repo sources where that improves maintainability.

Target website shape:

- Product landing page that clearly explains the value proposition, target users, outcomes, and calls to action.
- User manuals that translate the repo's workflow documentation into navigable, task-oriented product docs.
- Tutorials for first-time adoption, including guided paths from installation through a first feature.
- Roadmap and feature-tracker views that make current direction, planned work, shipped work, and open risks understandable.
- Reference and trust content: ADR highlights, glossary, quality model, release notes, security/process posture, and contribution paths.
- Conversion-friendly flows that lead visitors toward the next useful action: try the template, read the first tutorial, inspect the workflow, open GitHub, or adopt it in a project.

## Product questions to resolve

- Who are the primary site audiences: solo builders, AI-agent workflow adopters, consulting/service teams, maintainers, or downstream project teams?
- What is the primary conversion action: clone/fork, install/use template, read tutorial, open GitHub, book/contact, or something else?
- Which content remains pure docs under `docs/`, and which content needs first-class Astro routes/components?
- What repository artifacts should be canonical for each site section?
- How should the site expose roadmap state without becoming a second planning system?
- What must remain usable offline or in forks with no GitHub API token?

## Candidate information architecture

- `/` - product landing page with positioning, proof, primary CTA, and entry points.
- `/manual/` - user manual for operating Specorator and its tracks.
- `/tutorials/` - guided learning paths and first-feature walkthroughs.
- `/roadmap/` - Now / Next / Later, shipped history, and linked issue/spec state.
- `/reference/` - ADRs, glossary, quality framework, command and workflow reference.
- `/releases/` - release notes, upgrade notes, and compatibility guidance.
- `/contribute/` - contribution path, governance, issue process, and PR workflow.

The exact route structure should be validated in discovery/design before implementation.

## Acceptance criteria

- [x] A product-site vision artifact exists and describes audiences, conversion goals, content model, and success metrics.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) sections "Audiences", "Conversion Goals", "Content Model", and "Success Metrics".
- [x] The desired Astro information architecture is specified with route-level purpose and source-of-truth mapping.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "Desired Information Architecture".
- [x] Landing-page requirements include positioning, CTA strategy, trust/proof signals, and responsive UX expectations.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "Landing Page Requirements".
- [x] Manual and tutorial requirements define how existing `docs/` content becomes a navigable user experience without duplicating source material unnecessarily.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "Manual And Tutorial Requirements".
- [x] Roadmap requirements define how `issues/`, `specs/*/workflow-state.md`, and any `roadmaps/` artifacts are represented without creating conflicting state.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "Roadmap Requirements".
- [x] Offline/fork behavior is specified for every dynamic or GitHub-enriched section.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) sections "Desired Information Architecture" and "SEO, Accessibility, Performance, And Maintainability".
- [x] SEO, accessibility, page performance, and maintainability constraints are documented before implementation.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "SEO, Accessibility, Performance, And Maintainability".
- [x] The work is split into implementation-sized follow-up issues or tasks before code changes begin.
  - Evidence: [`docs/specorator-product/site-vision.md`](../docs/specorator-product/site-vision.md) section "Follow-Up Work Breakdown".

## Links

- GitHub: https://github.com/Luis85/agentic-workflow/issues/364
- Builds on: https://github.com/Luis85/agentic-workflow/issues/335

## Changelog

| Date | Stage | Event |
|---|---|---|
| 2026-05-08 | idea | GitHub issue #364 created and mirrored locally for the Astro feature tracker. |
| 2026-05-08 | requirements | Product-site vision artifact added at `docs/specorator-product/site-vision.md`; acceptance evidence recorded. |
