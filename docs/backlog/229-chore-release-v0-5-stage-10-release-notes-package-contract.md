---
number: 229
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): v0.5 Stage 10 release-notes + package-contract accepted"
aliases:
  - "chore(release): v0.5 Stage 10 release-notes + package-contract accepted"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/229
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T14:53:45Z
updated_at: 2026-05-02T14:57:46Z
closed_at: 2026-05-02T14:57:44Z
comments_count: 0
events_count: 7
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:57:44Z
merge_commit_sha: 03f4a4c4de88eee68eaa950a0eb28e571c7f7a8f
base_ref: main
head_ref: release/v0.5.0
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 162
deletions: 8
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/229

## Summary

Stage 10 (Release) prep for `specs/version-0-5-plan/`. Cuts `release/v0.5.0` off `main` per ADR-0020. Tag `v0.5.0` will be cut on `main` after this PR merges.

- **Add** `specs/version-0-5-plan/release-notes.md` (RELEASE-V05-001): scope, Added/Changed/Removed mirroring CHANGELOG `[v0.5.0]` entry, user-visible impact for adopters + maintainers, six known limitations (TEST-V05-006 deferred, GitHub Packages auth requirement, manual install path, first-publish risk, quality-metrics undercount, `gh release create` non-idempotency), seven verification steps, fully populated rollback plan (trigger criteria, mechanism, data implications, communication), observability hooks, communication plan. Satisfies REQ-V05-008, SPEC-V05-006.
- **Flip** `specs/version-0-5-plan/package-contract.md` frontmatter `status: draft` → `status: accepted`. All three open questions closed (OQ-V05-001 visibility, OQ-V05-002 files glob, OQ-V05-003 stub-form automation). Resolves R-V05-005 from REVIEW-V05-001.
- **Update** `specs/version-0-5-plan/workflow-state.md`: `last_agent: release-manager`, `artifacts.release-notes.md: complete`, `status: paused` (waiting on operator tag + dispatch). Adds Stage 10 hand-off note describing the remaining operator sequence.
- **Update** `tests/scripts/quality-metrics.test.ts` to expect `workflow.status === "paused"` per the test's own self-update rule.

REVIEW-V05-001 verdict was "Approved with conditions". Both Decider conditions resolved on 2026-05-02:
1. CLAR-V05-003 closed — first publish ships draft + prerelease then promoted to stable.
2. `RELEASE_CI_STATUS=green` + `RELEASE_VALIDATION_STATUS=green` repo vars set.

## Remaining sequence (post-merge)

1. Operator cuts `v0.5.0` tag on `main` (lightweight tag, `--target main`).
2. Operator runs dry-run dispatch: `gh workflow run release.yml --ref main -f version=0.5.0 -f dry_run=true …`
3. Operator runs first publish (CLAR-V05-003 step 1): draft + prerelease, no npm publish.
4. After draft inspection, operator runs CLAR-V05-003 step 2: stable + npm publish.
5. Stage 11 retro (`/spec:retro`) backfills TEST-V05-006 and captures PR [[202-feat-v05-t-v05-013-strip-and-stubify-automation]] loop-length learning.
6. Closeout PR — workflow-state → complete, README roadmap row v0.5 → Done, close issue [[90-v0-5-release-workflow-branching-strategy-github-releases]].

## Test plan

- [x] `npm run verify` green (18 gates, 16.9s)
- [x] 264 tests pass
- [ ] CI green on this PR

🤖 Generated with [Claude Code](https://claude.com/claude-code)
