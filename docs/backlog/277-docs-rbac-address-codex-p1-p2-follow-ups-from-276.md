---
number: 277
kind: pull-request
type: pull-request
type_locked: false
title: "docs(rbac): address Codex P1 + P2 follow-ups from #276"
aliases:
  - "docs(rbac): address Codex P1 + P2 follow-ups from #276"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/277
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T18:37:16Z
updated_at: 2026-05-03T18:46:07Z
closed_at: 2026-05-03T18:46:05Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T18:46:05Z
merge_commit_sha: 25ccfd825f2945a7a05059be79c0aaf5b1352b50
base_ref: main
head_ref: docs/rbac-codex-followups
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 1
additions: 4
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/277

## Summary

Two findings from the second Codex pass on [[276-docs-rbac-add-rbac-reference-for-workflow-rights]] landed after merge. Captured here as a follow-up PR.

- **P1** — `packages: write` missing from `## GitHub repository` minimum-permissions table. `release.yml` publishes `@luis85/agentic-workflow` to GitHub Packages and explicitly requests `packages: write`; an adopter provisioning a fine-grained token from the table as written would fail at the npm publish step. The fix adds rows for the three other non-default scopes the shipped workflows request (`packages: write` for release, `pages: write` + `id-token: write` for Pages OIDC, `security-events: write` for zizmor SARIF) so the table is comprehensive instead of partial.
- **P2** — Lifecycle class row in `## Class overview` claimed only `dev`, `qa`, `release-manager` may run Bash. The per-agent table later in the same doc and the actual agent frontmatter grant Bash to `reviewer`, `sre`, and `retrospective` as well. The class row now enumerates all six Bash-capable lifecycle agents and notes `analyst`'s `WebSearch` / `WebFetch` capability so the quick-scan summary matches the per-agent detail.

No code changes; docs only. The deferred `scripts/check-rbac.ts` noted in `docs/rbac.md` §Future work would have caught the P2 drift automatically — both findings are evidence that the manual contract has gaps the script should close.

## Test plan

- [x] `npm run verify` green locally.
- [ ] CI: verify, gitleaks, typos, pr-title pass.
- [ ] Reviewer: confirm the four added rows match `.github/workflows/*.yml` `permissions:` blocks (`release.yml`, `pages.yml`, `zizmor.yml`).
- [ ] Reviewer: confirm the lifecycle class row matches `.claude/agents/{dev,qa,reviewer,sre,retrospective,release-manager}.md` `tools:` frontmatter.
