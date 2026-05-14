---
number: 364
kind: issue
type: issue
type_locked: false
title: Define Astro product site vision for a repo-driven conversion website
aliases:
  - Define Astro product site vision for a repo-driven conversion website
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/364
author: Luis85
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-08T10:19:25Z
updated_at: 2026-05-08T15:45:28Z
closed_at: 2026-05-08T15:45:28Z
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
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/364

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

## Product Questions To Resolve

- Who are the primary site audiences: solo builders, AI-agent workflow adopters, consulting/service teams, maintainers, or downstream project teams?
- What is the primary conversion action: clone/fork, install/use template, read tutorial, open GitHub, book/contact, or something else?
- Which content remains pure docs under `docs/`, and which content needs first-class Astro routes/components?
- What repository artifacts should be canonical for each site section?
- How should the site expose roadmap state without becoming a second planning system?
- What must remain usable offline or in forks with no GitHub API token?

## Candidate Information Architecture

- `/` — product landing page with positioning, proof, primary CTA, and entry points.
- `/manual/` — user manual for operating Specorator and its tracks.
- `/tutorials/` — guided learning paths and first-feature walkthroughs.
- `/roadmap/` — Now / Next / Later, shipped history, and linked issue/spec state.
- `/reference/` — ADRs, glossary, quality framework, command and workflow reference.
- `/releases/` — release notes, upgrade notes, and compatibility guidance.
- `/contribute/` — contribution path, governance, issue process, and PR workflow.

The exact route structure should be validated in discovery/design before implementation.

## Acceptance Criteria

- [ ] A product-site vision artifact exists and describes audiences, conversion goals, content model, and success metrics.
- [ ] The desired Astro information architecture is specified with route-level purpose and source-of-truth mapping.
- [ ] Landing-page requirements include positioning, CTA strategy, trust/proof signals, and responsive UX expectations.
- [ ] Manual and tutorial requirements define how existing `docs/` content becomes a navigable user experience without duplicating source material unnecessarily.
- [ ] Roadmap requirements define how `issues/`, `specs/*/workflow-state.md`, and any `roadmaps/` artifacts are represented without creating conflicting state.
- [ ] Offline/fork behavior is specified for every dynamic or GitHub-enriched section.
- [ ] SEO, accessibility, page performance, and maintainability constraints are documented before implementation.
- [ ] The work is split into implementation-sized follow-up issues or tasks before code changes begin.

## Notes

This builds on the current Astro product page work from [[335-migrate-product-page-to-astro-automated-repo-driven-content]], which established the technical foundation: Astro workspace, repo-driven landing/tour/tracker/info hub sections, GitHub Pages deployment, and hybrid local/GitHub content sourcing. This issue is the next product direction layer: making that surface a complete, user-friendly, conversion-friendly product website.
