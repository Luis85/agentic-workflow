---
number: 162
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v05): release dry run + final readiness verification"
aliases:
  - "feat(v05): release dry run + final readiness verification"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/162
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T17:50:34Z
updated_at: 2026-05-02T12:20:38Z
closed_at: 2026-05-02T12:20:36Z
comments_count: 10
events_count: 38
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T12:20:36Z
merge_commit_sha: f4f45de9e50dd42bfe2523d5709dcc3620eaabd8
base_ref: main
head_ref: feat/v05-dry-run-and-verification
review_count: 9
review_comments_count: 12
commit_count: 12
changed_files: 5
additions: 630
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/162

Part of [[90-v0-5-release-workflow-branching-strategy-github-releases]] — v0.5 release workflow. Closes T-V05-010, T-V05-011 (locally; remote dispatch pending operator).

## Summary

Stage 8 (Testing) artifacts for the v0.5 release plan. qa executed all deterministic local gates that mirror the release workflow pipeline; the remote `workflow_dispatch` dry-run is documented as a separate operator-authorised step (Article IX — Reversibility) and is not run from this PR.

## Files

- `specs/version-0-5-plan/test-plan.md` (new, `TESTPLAN-V05-001`) — coverage matrix mapping `TEST-V05-002/003/007/008/010/011/012` to REQ + SPEC with deterministic and operator-authorised commands.
- `specs/version-0-5-plan/test-report.md` (new, `TESTREPORT-V05-001`) — full deterministic results (18 verify gates green, 209/209 unit tests, Layer 1 readiness scenarios, `npm pack` candidate archive, Layer 2 fresh-surface check), skipped publish checks, operator-authorised follow-up bundle, remaining authorisation needs, NFR results, coverage gaps, verdict per task.
- `specs/version-0-5-plan/implementation-log.md` — appended dated qa entry.
- `specs/version-0-5-plan/workflow-state.md` — Stage 8 → `complete`; hand-off note for orchestrator + operator follow-up.

No production source changed.

## Local results

- `npm run verify` — 18 gates, `ok in 14.7s`.
- `npm run test:scripts` — 209/209 pass (includes 21 `release-readiness` + 12 `release-package-contract`).
- Layer 1 (`check:release-readiness`) correctly blocks on `RELEASE_READINESS_TAG_MISSING` + `RELEASE_READINESS_CHANGELOG_MISSING` — expected pre-release state. Quality-signal codes suppress under `RELEASE_QUALITY_WAIVER`.
- Layer 2 (`check:release-package-contents`) correctly fails: 22 numbered ADR files + multiple built-up docs ship in the candidate archive. **DEFECT-V05-001** raised (dev-owned) — the OQ-V05-003 manual fresh-surface strip step has not been executed against the dev tree. The check is working as designed; the failure surfaces a known automation gap.

## Operator-authorised follow-up

Remote dry-run dispatch (after PR [[162-feat-v05-release-dry-run-final-readiness-verification]] merges, `v0.5.0` tag at `main`, CHANGELOG promotion, `DEFECT-V05-001` resolved):

```bash
gh workflow run release.yml \
  --ref main \
  -f version=0.5.0 \
  -f dry_run=true \
  -f prerelease=false \
  -f draft=false \
  -f confirm="" \
  -f publish_package=false
```

See `specs/version-0-5-plan/test-report.md` §7 for the full prerequisite checklist.

## Verdict

- **T-V05-010** — CONDITIONALLY COMPLETE (local path complete; remote dispatch pending operator).
- **T-V05-011** — CONDITIONALLY COMPLETE (all local gates pass; pre-release state and `DEFECT-V05-001` are the only outstanding items, both expected at this stage).

## Test plan

- [x] `npm run verify` green
- [x] `npm run test:scripts` green (209/209)
- [x] Layer 1 readiness exercised (no signals / green signals / waiver)
- [x] `npm pack` candidate produced + Layer 2 check exercised
- [x] Operator guide §7.1 internal consistency confirmed
- [x] Skipped publish checks documented
- [x] Operator-authorised remote dispatch command bundle documented
- [ ] Remote `gh workflow run` dry-run (operator-authorised, post-merge)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
