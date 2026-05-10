---
number: 89
kind: issue
type: issue
type_locked: false
title: v0.4 — CI quality gates, metrics, maturity model
aliases:
  - v0.4 — CI quality gates, metrics, maturity model
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/89
author: Luis85
labels:
  - enhancement
  - roadmap
  - roadmap:automation-hardening
milestone: v0.4
assignees: []
created_at: 2026-04-30T17:18:26Z
updated_at: 2026-05-05T18:50:04Z
closed_at: 2026-05-01T21:50:48Z
comments_count: 3
events_count: 7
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
  - roadmap:automation-hardening
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.4
---

# v0.4 — CI quality gates, metrics, maturity model

Source: https://github.com/Luis85/agentic-workflow/issues/89

## Body

**v0.4 — CI quality gates, metrics, maturity model**

Stage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.

## Spec artifacts

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)
- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)
- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*
- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*
- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*
- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*

## Tasks

- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)
- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)
- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)
- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)
- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)
- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)
- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)
- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)
- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)
- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)
- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)
- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)
- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)

## Recently merged

- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)
- #138 — `feat/v04-ci-gate-contract` (T-V04-002)
- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)
- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)
- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)
- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)
- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)
- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` "may slice" labelling)
- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)
- #165 / #166 — T-V04-006 tests
- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)
- #169 — `feat/v04-t011-release-readiness` (T-V04-011)
- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)
- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)

## Open

- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).

*#164 was an accidental duplicate of #163 closed without merging.*

## Clarifications

- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.
- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.

## Inherited v0.3 retrospective actions

- [x] **Add `test` alias to `package.json`** (#153 merged).
- [x] **Meta-feature §Skips template guidance** (#154 merged).
- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).
- [ ] **Decide deferred CLAR-V03-002 advisory check** — "every `REQ-*`/`NFR-*` has at least one covering `TEST-*`". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.
- [x] **`tasks.md` "may slice" labelling guidance** (#155 merged).

## v0.4 retrospective actions (filed in RETRO-V04-001)

| Owner | Action | Due |
|---|---|---|
| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |
| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |
| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |
| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |
| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |

## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)

- `npm ci` exit 0
- `npm test` exit 0 (165/165 pass)
- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)
- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**
- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**
- `npm run doctor` exit 0

## Done when

- [x] All T-V04-* tasks substantively complete
- [x] Remaining inherited retro actions complete or explicitly deferred
- [x] `/spec:retro` filed (#171 merged)
- [x] Release-tag PR open (#172)
- [ ] #172 merged with green CI
- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)

Blocks #92. Depends on #88 (closed 2026-05-01).

## Comments

### Comment 4361683576

- Author: Luis85
- Created: 2026-05-01T21:16:07Z
- Updated: 2026-05-01T21:16:07Z
- URL: https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361683576

**Stage 11 (Learning) retrospective filed.** PR #171 — `specs/version-0-4-plan/retrospective.md` (RETRO-V04-001). All 12 T-V04-* tasks substantively complete; release-readiness verdict **go**; quality baseline captured (repo 91.5%, v0.4 feature 97.1%, maturity Level 3, 0 blockers, 0 open clarifications).

Issue body refreshed to reflect closeout state. Two open items remain before this issue closes: (1) #171 merge, (2) release-tag PR with T-V04-009 final close + v0.4.0 tag.

v0.4 retrospective surfaced 5 actions assigned to analyst / dev / release-manager / architect / human — see §v0.4 retrospective actions in the issue body. Three of these propose ADRs that the human will sequence as separate PRs.

### Comment 4361720172

- Author: Luis85
- Created: 2026-05-01T21:25:43Z
- Updated: 2026-05-01T21:25:43Z
- URL: https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361720172

**Release-tag PR open: #172.** T-V04-009 final close + Stage 10 advance to `current_stage: learning` / `status: done`. Once #172 merges with green CI, `v0.4.0` tag is cut from the merge commit (confirmation gate per Article IX before tag push).

PR scope:
- README §Roadmap row v0.4 → "Done" with `release-notes.md` link.
- `docs/specorator.md` — no v0.4 refs found, no edits needed.
- `release-notes.md` — frontmatter `status: complete`, banner reframed to shipped, §Changes expanded to the final PR list (#137, #138, #148, #149, #152, #166, #168, #169, #170, #171), §Readiness conditions flipped to closed.
- `workflow-state.md` — Stage 10 row complete; review.md / traceability.md → skipped (v0.3 precedent: meta-feature, per-task review on PRs, trace chain enforced by check:traceability).
- `tests/scripts/quality-metrics.test.ts:46` fixture refresh — switched from version-0-4-plan to version-0-5-plan to keep the "active workflow scored by current stage" assertion semantically correct after v0.4 advances to done.

Quality baseline (re-confirmed on the branch): `verify: ok` in 17.1s, 165/165 tests, repo 91.5%, v0.4 done state.

This issue closes when the v0.4.0 tag is pushed.

### Comment 4361816373

- Author: Luis85
- Created: 2026-05-01T21:52:52Z
- Updated: 2026-05-01T21:52:52Z
- URL: https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361816373

**v0.4.0 shipped.** Tag pushed: `v0.4.0` at `a587fc2` (annotated tag SHA `ee6985c`).

All 12 T-V04-* tasks + T-V04-retro merged. Stage 10 closed via #172. v0.4 final state: `current_stage: learning`, `status: done`, all artifacts `complete` or `skipped` per the meta-feature precedent.

Quality baseline at release: repo 91.5%, v0.4 feature 97.1%, maturity Level 3 (Traceable), 0 active blockers, 0 open clarifications. `npm run verify` green; 165/165 tests pass.

Open downstream: 5 retro actions tabled in [RETRO-V04-001](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) (analyst / dev / architect due 2026-06-15 to 2026-07-01; reviewer-agent doc-as-contract amendment ADR — human, due 2026-06-01). v0.5 implementation can begin (T-V05-001 architect: branch strategy decision); v0.5 release-readiness contract is live at `specs/version-0-5-plan/v04-handoff.md`.

Inherited v0.3 retro actions: 4 closed, 1 deferred (CLAR-V03-002 forward-coverage check; v0.5 cycle re-evaluation per `docs/pr-ci-gate.md` §Deferred).

## Issue Events

```json
[
  {
    "id": 25189860855,
    "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF3W7F9w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189860855",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-05T18:50:04Z",
    "label": {
      "name": "roadmap:automation-hardening",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25083820466,
    "node_id": "CE_lADOSNUxQM8AAAABA-ASz88AAAAF1xy5sg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083820466",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-01T21:50:48Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25078609824,
    "node_id": "REFE_lADOSNUxQM8AAAABA-ASz88AAAAF1s03oA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25078609824",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "d1f8e1ceead19d440738dc1bfd6e9b1c936882ac",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d1f8e1ceead19d440738dc1bfd6e9b1c936882ac",
    "created_at": "2026-05-01T18:16:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25078424241,
    "node_id": "REFE_lADOSNUxQM8AAAABA-ASz88AAAAF1spisQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25078424241",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "a5cc68d28f2dab5d0b672fb46939df3d681a8912",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a5cc68d28f2dab5d0b672fb46939df3d681a8912",
    "created_at": "2026-05-01T18:08:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044564666,
    "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW6ug",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044564666",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-30T17:18:29Z",
    "label": {
      "name": "roadmap",
      "color": "5319e7"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044564588,
    "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW6bA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044564588",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "labeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-30T17:18:28Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25044563602,
    "node_id": "MIE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW2kg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044563602",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "milestoned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-30T17:18:26Z",
    "milestone": {
      "title": "v0.4"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
      "id": 4359983823,
      "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
      "number": 89,
      "title": "v0.4 — CI quality gates, metrics, maturity model",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [
        {
          "id": 10796282344,
          "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
          "name": "enhancement",
          "color": "a2eeef",
          "default": true,
          "description": "New feature or request"
        },
        {
          "id": 10832181916,
          "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
          "name": "roadmap",
          "color": "5319e7",
          "default": false,
          "description": "Roadmap epic / version-tracking issue"
        },
        {
          "id": 10872207947,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
          "name": "roadmap:automation-hardening",
          "color": "22d3ee",
          "default": false,
          "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
        "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
        "id": 15747805,
        "node_id": "MI_kwDOSNUxQM4A8Erd",
        "number": 2,
        "title": "v0.4",
        "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
        "creator": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "open_issues": 0,
        "closed_issues": 1,
        "state": "open",
        "created_at": "2026-04-30T17:17:54Z",
        "updated_at": "2026-05-01T21:50:48Z",
        "due_on": null,
        "closed_at": null
      },
      "comments": 3,
      "created_at": "2026-04-30T17:18:26Z",
      "updated_at": "2026-05-05T18:50:04Z",
      "closed_at": "2026-05-01T21:50:48Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "sub_issues_summary": {
        "total": 0,
        "completed": 0,
        "percent_completed": 0
      },
      "issue_dependencies_summary": {
        "blocked_by": 0,
        "total_blocked_by": 0,
        "blocking": 0,
        "total_blocking": 0
      },
      "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  }
]
```

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "issue",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
    "id": 4359983823,
    "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
    "number": 89,
    "title": "v0.4 — CI quality gates, metrics, maturity model",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "labels": [
      {
        "id": 10796282344,
        "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
        "name": "enhancement",
        "color": "a2eeef",
        "default": true,
        "description": "New feature or request"
      },
      {
        "id": 10832181916,
        "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
        "name": "roadmap",
        "color": "5319e7",
        "default": false,
        "description": "Roadmap epic / version-tracking issue"
      },
      {
        "id": 10872207947,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
        "name": "roadmap:automation-hardening",
        "color": "22d3ee",
        "default": false,
        "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
      "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
      "id": 15747805,
      "node_id": "MI_kwDOSNUxQM4A8Erd",
      "number": 2,
      "title": "v0.4",
      "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
      "creator": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "open_issues": 0,
      "closed_issues": 1,
      "state": "open",
      "created_at": "2026-04-30T17:17:54Z",
      "updated_at": "2026-05-01T21:50:48Z",
      "due_on": null,
      "closed_at": null
    },
    "comments": 3,
    "created_at": "2026-04-30T17:18:26Z",
    "updated_at": "2026-05-05T18:50:04Z",
    "closed_at": "2026-05-01T21:50:48Z",
    "assignee": null,
    "author_association": "OWNER",
    "active_lock_reason": null,
    "sub_issues_summary": {
      "total": 0,
      "completed": 0,
      "percent_completed": 0
    },
    "issue_dependencies_summary": {
      "blocked_by": 0,
      "total_blocked_by": 0,
      "blocking": 0,
      "total_blocking": 0
    },
    "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
    "closed_by": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "reactions": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
      "total_count": 0,
      "+1": 0,
      "-1": 0,
      "laugh": 0,
      "hooray": 0,
      "confused": 0,
      "heart": 0,
      "rocket": 0,
      "eyes": 0
    },
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361683576",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361683576",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "id": 4361683576,
      "node_id": "IC_kwDOSNUxQM8AAAABA_oCeA",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T21:16:07Z",
      "updated_at": "2026-05-01T21:16:07Z",
      "body": "**Stage 11 (Learning) retrospective filed.** PR #171 — `specs/version-0-4-plan/retrospective.md` (RETRO-V04-001). All 12 T-V04-* tasks substantively complete; release-readiness verdict **go**; quality baseline captured (repo 91.5%, v0.4 feature 97.1%, maturity Level 3, 0 blockers, 0 open clarifications).\n\nIssue body refreshed to reflect closeout state. Two open items remain before this issue closes: (1) #171 merge, (2) release-tag PR with T-V04-009 final close + v0.4.0 tag.\n\nv0.4 retrospective surfaced 5 actions assigned to analyst / dev / release-manager / architect / human — see §v0.4 retrospective actions in the issue body. Three of these propose ADRs that the human will sequence as separate PRs.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361683576/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361720172",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361720172",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "id": 4361720172,
      "node_id": "IC_kwDOSNUxQM8AAAABA_qRbA",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T21:25:43Z",
      "updated_at": "2026-05-01T21:25:43Z",
      "body": "**Release-tag PR open: #172.** T-V04-009 final close + Stage 10 advance to `current_stage: learning` / `status: done`. Once #172 merges with green CI, `v0.4.0` tag is cut from the merge commit (confirmation gate per Article IX before tag push).\n\nPR scope:\n- README §Roadmap row v0.4 → \"Done\" with `release-notes.md` link.\n- `docs/specorator.md` — no v0.4 refs found, no edits needed.\n- `release-notes.md` — frontmatter `status: complete`, banner reframed to shipped, §Changes expanded to the final PR list (#137, #138, #148, #149, #152, #166, #168, #169, #170, #171), §Readiness conditions flipped to closed.\n- `workflow-state.md` — Stage 10 row complete; review.md / traceability.md → skipped (v0.3 precedent: meta-feature, per-task review on PRs, trace chain enforced by check:traceability).\n- `tests/scripts/quality-metrics.test.ts:46` fixture refresh — switched from version-0-4-plan to version-0-5-plan to keep the \"active workflow scored by current stage\" assertion semantically correct after v0.4 advances to done.\n\nQuality baseline (re-confirmed on the branch): `verify: ok` in 17.1s, 165/165 tests, repo 91.5%, v0.4 done state.\n\nThis issue closes when the v0.4.0 tag is pushed.",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361720172/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361816373",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/89#issuecomment-4361816373",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
      "id": 4361816373,
      "node_id": "IC_kwDOSNUxQM8AAAABA_wJNQ",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T21:52:52Z",
      "updated_at": "2026-05-01T21:52:52Z",
      "body": "**v0.4.0 shipped.** Tag pushed: `v0.4.0` at `a587fc2` (annotated tag SHA `ee6985c`).\n\nAll 12 T-V04-* tasks + T-V04-retro merged. Stage 10 closed via #172. v0.4 final state: `current_stage: learning`, `status: done`, all artifacts `complete` or `skipped` per the meta-feature precedent.\n\nQuality baseline at release: repo 91.5%, v0.4 feature 97.1%, maturity Level 3 (Traceable), 0 active blockers, 0 open clarifications. `npm run verify` green; 165/165 tests pass.\n\nOpen downstream: 5 retro actions tabled in [RETRO-V04-001](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) (analyst / dev / architect due 2026-06-15 to 2026-07-01; reviewer-agent doc-as-contract amendment ADR — human, due 2026-06-01). v0.5 implementation can begin (T-V05-001 architect: branch strategy decision); v0.5 release-readiness contract is live at `specs/version-0-5-plan/v04-handoff.md`.\n\nInherited v0.3 retro actions: 4 closed, 1 deferred (CLAR-V03-002 forward-coverage check; v0.5 cycle re-evaluation per `docs/pr-ci-gate.md` §Deferred).",
      "author_association": "OWNER",
      "pin": null,
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4361816373/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    }
  ],
  "events": [
    {
      "id": 25189860855,
      "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF3W7F9w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189860855",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-05T18:50:04Z",
      "label": {
        "name": "roadmap:automation-hardening",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25083820466,
      "node_id": "CE_lADOSNUxQM8AAAABA-ASz88AAAAF1xy5sg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25083820466",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-01T21:50:48Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25078609824,
      "node_id": "REFE_lADOSNUxQM8AAAABA-ASz88AAAAF1s03oA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25078609824",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "d1f8e1ceead19d440738dc1bfd6e9b1c936882ac",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d1f8e1ceead19d440738dc1bfd6e9b1c936882ac",
      "created_at": "2026-05-01T18:16:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25078424241,
      "node_id": "REFE_lADOSNUxQM8AAAABA-ASz88AAAAF1spisQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25078424241",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "a5cc68d28f2dab5d0b672fb46939df3d681a8912",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a5cc68d28f2dab5d0b672fb46939df3d681a8912",
      "created_at": "2026-05-01T18:08:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044564666,
      "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW6ug",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044564666",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-30T17:18:29Z",
      "label": {
        "name": "roadmap",
        "color": "5319e7"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044564588,
      "node_id": "LE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW6bA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044564588",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "labeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-30T17:18:28Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25044563602,
      "node_id": "MIE_lADOSNUxQM8AAAABA-ASz88AAAAF1MW2kg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25044563602",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "milestoned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-30T17:18:26Z",
      "milestone": {
        "title": "v0.4"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/89",
        "id": 4359983823,
        "node_id": "I_kwDOSNUxQM8AAAABA-ASzw",
        "number": 89,
        "title": "v0.4 — CI quality gates, metrics, maturity model",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [
          {
            "id": 10796282344,
            "node_id": "LA_kwDOSNUxQM8AAAACg4Ix6A",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/enhancement",
            "name": "enhancement",
            "color": "a2eeef",
            "default": true,
            "description": "New feature or request"
          },
          {
            "id": 10832181916,
            "node_id": "LA_kwDOSNUxQM8AAAAChaX6nA",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap",
            "name": "roadmap",
            "color": "5319e7",
            "default": false,
            "description": "Roadmap epic / version-tracking issue"
          },
          {
            "id": 10872207947,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi6Sw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:automation-hardening",
            "name": "roadmap:automation-hardening",
            "color": "22d3ee",
            "default": false,
            "description": "v0.7 automation contract — registry, verify tiers, agent checks, Zod runtime validation"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2",
          "html_url": "https://github.com/Luis85/agentic-workflow/milestone/2",
          "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones/2/labels",
          "id": 15747805,
          "node_id": "MI_kwDOSNUxQM4A8Erd",
          "number": 2,
          "title": "v0.4",
          "description": "Roadmap milestone for v0.4 — see README §Roadmap and specs/version-0-4-plan/",
          "creator": {
            "login": "Luis85",
            "id": 3923861,
            "node_id": "MDQ6VXNlcjM5MjM4NjE=",
            "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
            "gravatar_id": "",
            "url": "https://api.github.com/users/Luis85",
            "html_url": "https://github.com/Luis85",
            "followers_url": "https://api.github.com/users/Luis85/followers",
            "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
            "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
            "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
            "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
            "organizations_url": "https://api.github.com/users/Luis85/orgs",
            "repos_url": "https://api.github.com/users/Luis85/repos",
            "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
            "received_events_url": "https://api.github.com/users/Luis85/received_events",
            "type": "User",
            "user_view_type": "public",
            "site_admin": false
          },
          "open_issues": 0,
          "closed_issues": 1,
          "state": "open",
          "created_at": "2026-04-30T17:17:54Z",
          "updated_at": "2026-05-01T21:50:48Z",
          "due_on": null,
          "closed_at": null
        },
        "comments": 3,
        "created_at": "2026-04-30T17:18:26Z",
        "updated_at": "2026-05-05T18:50:04Z",
        "closed_at": "2026-05-01T21:50:48Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "sub_issues_summary": {
          "total": 0,
          "completed": 0,
          "percent_completed": 0
        },
        "issue_dependencies_summary": {
          "blocked_by": 0,
          "total_blocked_by": 0,
          "blocking": 0,
          "total_blocking": 0
        },
        "body": "**v0.4 — CI quality gates, metrics, maturity model**\n\nStage: **release-tag PR open (#172)**. All 12 T-V04-* tasks plus T-V04-retro merged. T-V04-009 final close + Stage 10 advance is on the wire in #172. Issue closes when the `v0.4.0` git tag is pushed.\n\n## Spec artifacts\n\n- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/idea.md)\n- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/research.md)\n- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/requirements.md)\n- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/design.md)\n- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/spec.md)\n- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/tasks.md)\n- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/implementation-log.md)\n- [release-notes.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/release-notes.md) *(status flips to `complete` when #172 merges)*\n- [retrospective.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/retrospective.md) *(RETRO-V04-001; merged in #171)*\n- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-4-plan/workflow-state.md) *(advances to `current_stage: learning, status: done` when #172 merges)*\n- [v04-handoff.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/v04-handoff.md) *(machine-readable consumption contract for v0.5 release-readiness; written in T-V04-012)*\n\n## Tasks\n\n- [x] **T-V04-001** — Confirm v0.3 validation baseline (#137; 6 of 7 baseline checks classified `required`, 1 `deferred`; CLAR-V04-001 resolved)\n- [x] **T-V04-002** — Define CI gate contract (#138; `docs/pr-ci-gate.md` shipped; CLAR-V04-002 resolved — scheduled health reporting deferred to v0.5+)\n- [x] **T-V04-003** — Implement PR CI quality gate (#148; existing `.github/workflows/verify.yml` confirmed against §Workflow file contract; SPEC-V04-001 resolved)\n- [x] **T-V04-004** — Extend CI readiness checks (#149; `scripts/lib/doctor.ts` `workflowReadinessChecks` with YAML-parser-backed push-covers-main + verify-job-scoped SHA-pin; SPEC-V04-002 resolved)\n- [x] **T-V04-005** — Add workflow metrics report (#152; stage-aware scoring + `--save` / `--compare` trend snapshots + `/quality:status` + agent prompt hooks)\n- [x] **T-V04-006** — Test CI readiness and metrics behavior (#166; 5 metrics + 2 doctor-readiness tests; 158 → 165 passing)\n- [x] **T-V04-007** — Document metrics interpretation (#152; `docs/quality-metrics.md` shipped + cross-links)\n- [x] **T-V04-008** — Add maturity model documentation (#152; five-level evidence-backed maturity in `npm run quality:metrics` + JSON output + docs)\n- [x] **T-V04-009** — Update public release documentation (#163 starter draft + #168 substantive editing + #172 final close: README §Roadmap, `release-notes.md` §Changes cross-check, frontmatter `status: complete`)\n- [x] **T-V04-010** — Review product page positioning (#168; `sites/index.html` v0.4 positioning — §Quality gates card updated, new §Workflow metrics & maturity card)\n- [x] **T-V04-011** — Verify v0.4 release readiness (#169; verdict **go**; verification suite green end-to-end; three release-time conditions documented)\n- [x] **T-V04-012** — Record v0.5 release-quality handoff (#170; `specs/version-0-5-plan/v04-handoff.md` consumption contract for v0.5 release-readiness; four rounds of Codex review on source-drift)\n- [x] **T-V04-retro** — Stage 11 (Learning) retrospective (#171; `specs/version-0-4-plan/retrospective.md` filed; outcome, what worked, what didn't, spec adherence, process observations, actions, amendments, lessons)\n\n## Recently merged\n\n- #137 — `feat/v04-ci-gate-baseline` (T-V04-001)\n- #138 — `feat/v04-ci-gate-contract` (T-V04-002)\n- #148 — `feat/v04-impl-pr-ci-gate` (T-V04-003)\n- #149 — `feat/v04-impl-doctor-verify-yml` (T-V04-004)\n- #152 — `claude/resolve-issue-88-SNGeD` (T-V04-005 / T-V04-007 / T-V04-008 closeouts)\n- #153 — `feat/retro-test-alias` (inherited retro: `npm test` alias)\n- #154 — `feat/retro-skips-meta-feature-template` (inherited retro: §Skips meta-feature template)\n- #155 — `feat/retro-tasks-may-slice` (inherited retro: `tasks.md` \"may slice\" labelling)\n- #163 — `feat/v04-t009-release-notes` (T-V04-009 starter draft)\n- #165 / #166 — T-V04-006 tests\n- #168 — `feat/v04-t010-product-page` (T-V04-010 + T-V04-009 substantive)\n- #169 — `feat/v04-t011-release-readiness` (T-V04-011)\n- #170 — `feat/v04-t012-v05-handoff` (T-V04-012)\n- #171 — `feat/v04-retro` (T-V04-retro Stage 11 retrospective)\n\n## Open\n\n- #172 — `feat/v04-release-tag` (T-V04-009 final close + Stage 10 advance + test-fixture refresh). Awaiting Codex review and merge. `v0.4.0` tag cut after merge with green CI (Article IX confirmation gate before push).\n\n*#164 was an accidental duplicate of #163 closed without merging.*\n\n## Clarifications\n\n- [x] **CLAR-V04-001** — 6 of 7 v0.3 baseline checks `required` for PR CI; 1 `deferred`. See `implementation-log.md` §Task T-V04-001.\n- [x] **CLAR-V04-002** — Scheduled read-only health reporting deferred to v0.5+. See `docs/pr-ci-gate.md` §Out of scope.\n\n## Inherited v0.3 retrospective actions\n\n- [x] **Add `test` alias to `package.json`** (#153 merged).\n- [x] **Meta-feature §Skips template guidance** (#154 merged).\n- [x] **Promote v0.3 hard-fail validators to required CI** — substantively landed via #137 / #138 / #148 / #149. PR CI now runs full `npm run verify` per `docs/pr-ci-gate.md`; doctor enforces verify.yml contract markers. Formally closes when `v0.4.0` tag is pushed (after #172 merges).\n- [ ] **Decide deferred CLAR-V03-002 advisory check** — \"every `REQ-*`/`NFR-*` has at least one covering `TEST-*`\". Carried into v0.4 §Known limitations and re-deferred to v0.5 cycle (test-plan format lock decision; analyst owns). Re-evaluation trigger documented in `docs/pr-ci-gate.md` §Deferred and `release-notes.md` §Validation baseline for v0.5.\n- [x] **`tasks.md` \"may slice\" labelling guidance** (#155 merged).\n\n## v0.4 retrospective actions (filed in RETRO-V04-001)\n\n| Owner | Action | Due |\n|---|---|---|\n| analyst | §Notes-on-meta-features template + implementation-log heading-pattern guidance + cross-version handoff-doc convention doc | 2026-06-15 |\n| dev | `scripts/quality-metrics.ts` `--feature` silent-fallback warning when invoked through `npm run` without the `--` separator | 2026-06-15 |\n| release-manager | T-V04-009 final close + worktree-prune checklist | **In flight via #172** |\n| architect | Stage 10 sub-state ADR — distinguish release-readiness complete from release complete in workflow schema | 2026-07-01 |\n| human | Reviewer agent doc-as-contract amendment ADR — T-V04-012 accumulated four Codex review rounds for source-drift on a doc-only contract | 2026-06-01 |\n\n## Quality baseline (T-V04-011 verification, 2026-05-01; re-confirmed on #172 branch)\n\n- `npm ci` exit 0\n- `npm test` exit 0 (165/165 pass)\n- `npm run verify` exit 0 (`verify: ok` in 17.1s on #172 branch)\n- `npm run quality:metrics` exit 0 — repo score **91.5%**, maturity **Level 3 (Traceable)**, **0 active blockers**\n- `npm run quality:metrics -- --feature=version-0-4-plan` exit 0 — v0.4 stage score **97.1%**, **0 open clarifications**\n- `npm run doctor` exit 0\n\n## Done when\n\n- [x] All T-V04-* tasks substantively complete\n- [x] Remaining inherited retro actions complete or explicitly deferred\n- [x] `/spec:retro` filed (#171 merged)\n- [x] Release-tag PR open (#172)\n- [ ] #172 merged with green CI\n- [ ] `v0.4.0` git tag pushed (Article IX confirmation gate)\n\nBlocks #92. Depends on #88 (closed 2026-05-01).\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/reactions",
          "total_count": 0,
          "+1": 0,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/89/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    }
  ]
}
```

</details>
