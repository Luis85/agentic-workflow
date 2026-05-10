---
number: 335
kind: issue
type: feature
type_locked: false
title: Migrate product page to Astro — automated, repo-driven content hub on GitHub Pages
aliases:
  - Migrate product page to Astro — automated, repo-driven content hub on GitHub Pages
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/335
author: null
labels:
  - enhancement
milestone: null
assignees: []
created_at: 2026-05-07
updated_at: 2026-05-07
closed_at: null
comments_count: 0
events_count: 0
locked: false
feature_slug: astro-product-page
stage: learning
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


# Migrate product page to Astro — automated, repo-driven content hub on GitHub Pages

> Issue for `specs/astro-product-page/`. Linked to GitHub #335.

## Summary

Replace hand-maintained `sites/index.html` with an Astro-based static site that pulls content from existing repo artifacts (issues, ADRs, specs, docs, changelogs). Hosted on GitHub Pages. Workflow template itself unchanged; `sites/` is a self-contained Astro workspace removable without breaking anything else.

## Acceptance criteria

See full criteria in GitHub issue #335. Will be lifted into EARS form in `specs/astro-product-page/requirements.md` at Stage 3.

- [ ] Astro project under `sites/` builds and deploys via existing Pages workflow
- [ ] Four sections render from real repo content: landing, product tour, feature tracker, info hub
- [ ] Brand tokens from `.claude/skills/specorator-design/` are the single source of truth
- [ ] `npm run verify` passes from repo root
- [ ] ADR filed for Astro framework adoption + content-sourcing strategy
- [ ] Removing `sites/` leaves rest of repo functional

## Links

- Spec folder: `specs/astro-product-page/`
- Workflow state: `specs/astro-product-page/workflow-state.md`
- GitHub: https://github.com/Luis85/agentic-workflow/issues/335

## Changelog

| Date | Stage | Event |
|---|---|---|
| 2026-05-07 | idea | Spec scaffolded by `/spec:start` (orchestrator); links to existing GH issue #335 |
| 2026-05-07 | design | Stage 4 complete — Part A (UX), Part B (UI), Part C (architecture) all drafted and accepted. 3 ADRs filed (ADR-0037/0038/0039) at arc42 baseline; no new ADRs at design stage (12 §C.5 decisions are inline-reversible). Cross-cutting requirements coverage closes all 23 REQs and 10 NFRs. Stage advanced to specification. |
| 2026-05-07 | specification | Stage 5 complete — `spec.md` accepted. 12 SPEC-SITE-NNN interface contracts (4 content collections + Zod schemas, 3 CLI scripts, 1 resolver function, 1 snapshot file shape, 1 Astro config, 1 token bridge, 1 pages.yml). 20 edge cases. 45 TEST-SITE-NNN scenarios. 13 acceptance gates. Zero unmapped REQs/NFRs. No new clarifications. Stage advanced to tasks. |
| 2026-05-07 | implementation | Stage 6 complete — `tasks.md` accepted. 50 tasks T-SITE-001..050 across 14 batches, TDD-ordered. Three risk-flagged tasks: T-SITE-017 (brand-token bridge), T-SITE-028 (snapshot.ts), T-SITE-030 (check-product-page rewrite). ~39 half-days estimated. All 45 TEST-SITE and 33 REQ/NFR IDs covered. Stage advanced to implementation; first task is T-SITE-001. |
| 2026-05-07 | testing | Stage 7 (Implementation) complete — Batches A through M done. T-SITE-001..041 closed (T-SITE-042..050 are the qa / sre / human gates owned by downstream stages). All three risk-flagged tasks implemented per spec: snapshot.ts never fails CI (5 stable log lines + atomic write); check-product-page.ts rewritten with sites-absent skip path (REQ-SITE-020 reversibility lever); brand-token bridge holds with `check:sites-tokens-mirror` as drift detector. `npm run verify` exits 0 from repo root (existential gate from REQ-SITE-010); `npm run sites:build` exits 0 in 2.4 s. Removability gate-7 verified: `mv sites /tmp/x && npm run verify` exits 0; restore round-trips clean. Four-touchpoint contract (REQ-SITE-019) holds per `git diff --name-only origin/develop` allow-list scan. Stage advanced to testing; first task is T-SITE-042 (page-weight perf test) plus the T-SITE-038 / T-SITE-040 deferred hardening fixtures and the human-gate post-deploy measurements. |
| 2026-05-07 | review | Stage 8 (Testing) complete — test-plan.md and test-report.md authored. 384/384 tests pass (48 files). Verdict: GREEN. Two new qa test files added: sites-dup-id-and-invalid-stage.test.ts (T-SITE-038 hardening) and sites-page-weight.test.ts (T-SITE-042/T-SITE-043). Acceptance gates 1..7 and 11..13 pass (9/13); gates 8, 9, 10 deferred pending live deployment. Page weight 62 KB (budget 200 KB); 0 axe violations; 0 S1/S2 defects. Stage advanced to review. |
| 2026-05-07 | release | Stage 9 (Review) complete — review.md (verdict: APPROVED WITH CONDITIONS) and traceability.md (RTM-SITE-001) authored. 0 S1 / 2 S2 / 7 S3 / 3 S4 findings. 0 unmapped requirements (23/23 functional + 10/10 NFRs + 20/20 edge cases). Brand review PASS. Independently verified: zero hex literals in sites/src; snapshot.ts five-state envelope; removability skip-paths in 4 scripts; pages.yml permissions / upload path. Four release-time prerequisites for release-manager: gate 8 (HTTP 200 on deployed URL), gate 9 (live Lighthouse + axe), gate 10 (fork-PR build under 3 min), and R-SITE-001 disposition (diff scope exceeds TEST-SITE-043 strict allow-list — pick spec update, ADR addendum, or explicit accept). Stage advanced to release. |
| 2026-05-07 | learning | Stage 10 (Release) complete — release-notes.md (RELEASE-SITE-001) authored; CHANGELOG.md updated with [Unreleased] entry. Quality metrics: stage score 94.5%, EARS 100%, test coverage 100%, zero blockers. Readiness: 10 GREEN, 4 YELLOW deferred post-deploy gates (8/9-live/10), R-SITE-001 explicit accept, 1 AMBER pre-tag check. Deploy procedure documented in release-notes.md. R-SITE-001 accepted; R-SITE-006 captured for retrospective. Publish authorisation pending — maintainer must authorise before any deploy/tag/publish action. Stage advanced to learning (retrospective). |
| 2026-05-07 | done | Stage 11 (Learning/Retrospective) complete — retrospective.md (RETRO-SITE-001) authored. 9 actions filed (RETRO-SITE-001..009). 6 kit amendments proposed. Quality baseline saved (94.7% stage score, first snapshot). Feature shipped; PR #337 pending maintainer merge authorisation. 4 deferred acceptance gates (8, 9-live, 10) require a Pages deployment before release is fully closed. |
