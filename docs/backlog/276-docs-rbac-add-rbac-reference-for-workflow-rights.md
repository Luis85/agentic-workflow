---
number: 276
kind: pull-request
type: pull-request
type_locked: false
title: "docs(rbac): add RBAC reference for workflow rights"
aliases:
  - "docs(rbac): add RBAC reference for workflow rights"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/276
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:17:19Z
updated_at: 2026-05-03T18:33:54Z
closed_at: 2026-05-03T18:33:52Z
comments_count: 2
events_count: 9
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:33:52Z
merge_commit_sha: 7046dc13de58fa42c4c9f78d4bbf06429c09f972
base_ref: main
head_ref: docs/rbac
review_count: 2
review_comments_count: 3
commit_count: 2
changed_files: 5
additions: 339
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/276

## Summary

Adds `docs/rbac.md` — a single reference for the rights the Specorator workflow needs across local git, GitHub (repo, Actions, Pages, Packages, Issues, PRs), branch protection, the Claude Code harness (`.claude/settings.json`), `gh` CLI, the npm registry (GitHub Packages), and operational bots.

The doc is split into:

- **Part 1 — External rights** — minimum scopes adopters provision per surface, with "what fails if unset" notes pulled from the actual `permissions:` blocks in `.github/workflows/*.yml`, `package.json#publishConfig`, and the `.claude/settings.json` baseline.
- **Part 2 — Internal RBAC matrix** — class table over the v1 track taxonomy ([ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md)) plus a per-agent table sourced from each `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows. Skill-driven cross-cutting writes (record-decision, product-page, quality-assurance, …) listed separately so reviewers can spot scope creep.
- **Part 3 — Threat model** — scope-too-broad / scope-too-narrow / drift, each mapped to existing enforcement (deny rules, branch protection, fail-closed bot env contract, actionlint, zizmor).
- **Part 4 — Maintenance** — the trigger files whose change must ride a `docs/rbac.md` update in the same PR; the loosening-a-deny-rule process tied to the constitution amendment process.

Cross-links from `docs/branching.md`, `docs/verify-gate.md`, and `docs/security-ci.md` so a reader hitting any of those entry points can find the full rights picture; `docs/sink.md` gets the ownership row so future drift triggers a documented update.

A `scripts/check-rbac.ts` that diffs declared agents and workflow permissions against this doc is deliberately deferred — the brainstorm chose the manual-contract baseline. Revisit if drift becomes a recurring finding (file under `/specorator:update`).

No code changes, no settings.json changes, no ADR — pure documentation PR.

## Test plan

- [x] `npm run verify` green locally (281 tests pass; link-anchor check passed after fixing `#maintenance` → `#part-4--maintenance`).
- [ ] CI green: verify, actionlint, zizmor, gitleaks, dependency-review, typos, pr-title.
- [ ] Reviewer sanity check: per-agent rows match `.claude/agents/<name>.md` `tools:` frontmatter and `docs/sink.md` ownership rows.
- [ ] Reviewer sanity check: workflow `permissions:` table in §GitHub Actions matches the actual YAML files.
