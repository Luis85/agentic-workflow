---
number: 90
kind: issue
type: issue
type_locked: false
title: v0.5 — Release workflow, branching strategy, GitHub Releases and Packages
aliases:
  - v0.5 — Release workflow, branching strategy, GitHub Releases and Packages
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/90
author: Luis85
labels:
  - enhancement
  - roadmap
  - release
milestone: v0.5
assignees: []
created_at: 2026-04-30T17:18:35Z
updated_at: 2026-05-02T15:46:50Z
closed_at: 2026-05-02T15:46:50Z
comments_count: 2
events_count: 19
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
  - release
  - kind/issue
  - type/issue
  - status/cancelled
  - milestone/v0.5
---

Source: https://github.com/Luis85/agentic-workflow/issues/90

**v0.5 — Release workflow, branching strategy, GitHub Releases + Packages**

Stage: implementation. Tasks T-V05-001…012. The v0.5 release workflow is the mechanism that publishes v1.0 — eat-your-own-dog-food: v0.5.0 itself ships via the new workflow.

## Progress (2026-05-02)

- ✅ **PR [[162-feat-v05-release-dry-run-final-readiness-verification]] merged** (f4f45de, 2026-05-02 12:20 UTC) — T-V05-010 + T-V05-011 (Stage 8 testing artifacts: `specs/version-0-5-plan/test-plan.md` TESTPLAN-V05-001 + `test-report.md` TESTREPORT-V05-001 + implementation-log entry + workflow-state Stage 8 → complete). All 209 unit tests pass (26 release-readiness, 18 release-package-contract, 165 pre-existing). `npm run verify` green (18 gates). Layer 1 readiness correctly blocks on `RELEASE_READINESS_TAG_MISSING` + `RELEASE_READINESS_CHANGELOG_MISSING` (expected pre-release state); waiver suppresses Quality codes. `npm pack` candidate produced (864 kB, 814 files, SHA-256 `2b9a4d2c5a43acf05df7f3c8d2f7f12757d49bf081defaa302713e25d27e62a4`). Layer 2 (`check:release-package-contents`) correctly fails — **DEFECT-V05-001 raised (dev-owned, release blocker)**: 22 numbered ADR files + multiple built-up docs ship in candidate archive; SPEC-V05-010 assertions 1 and 3 violated; OQ-V05-003 automation gap. Codex review drained 7 rounds (rounds 1–6 pre-review: workflow-state freshness, test counts, doc IDs, mkdir steps, scenario labels, §5/§7 cross-refs; round 7: scenario 4.6 ID TEST-V05-005 → TEST-V05-007 + TEST-V05-012; round 7b: risk row §5 → §7). Verdict per task: T-V05-010 + T-V05-011 **CONDITIONALLY COMPLETE** — local deterministic path complete; remote `workflow_dispatch` dry-run + DEFECT-V05-001 resolution + CLAR-V05-003 closure remain operator-authorised follow-ups.

- ✅ **PR [[161-docs-v05-release-operator-guide-public-distribution-docs]] merged** (a261047, 2026-05-02 10:45 UTC) — T-V05-008 + T-V05-009 (`docs/release-operator-guide.md` + README + `docs/specorator.md` §3.10 + `sites/index.html` distribution updates). Drained 8 Codex rounds on PR [[161-docs-v05-release-operator-guide-public-distribution-docs]]. **Unblocked PR [[162-feat-v05-release-dry-run-final-readiness-verification]].**

## Progress (2026-05-04)

- ✅ **PR [[160-feat-v05-package-publish-path]] merged** — T-V05-007 (`package.json` v0.5 identity + `.github/workflows/release.yml` package publish path).
- ✅ **PR [[159-feat-v05-manual-github-release-workflow]] merged** — T-V05-006 (`.github/workflows/release.yml` + `tools/automation-registry.yml` `workflow:release` entry).
- ✅ **PR [[156-feat-v05-branch-strategy-adr-release-notes-config]] merged** — T-V05-001 (Shape A + `release/vX.Y.Z`, ADR-0020), T-V05-003 (`.github/release.yml`).
- ✅ **PR [[157-feat-v05-t-v05-002-package-contract-req-v05-012-fresh]] merged** — T-V05-002 (`specs/version-0-5-plan/package-contract.md`, `@luis85/agentic-workflow` on GitHub Packages npm registry). Also absorbed REQ-V05-012 / SPEC-V05-010 / ADR-0021 — fresh-surface starter. New task **T-V05-012** added.
- ✅ **PR [[173-feat-v05-t-v05-012-fresh-surface-packaging-check]] merged** — T-V05-012 (`scripts/check-release-package-contents.ts` + lib + tests).
- ✅ **PR [[158-feat-v05-release-readiness-check-tests]] merged** — T-V05-004 (`scripts/check-release-readiness.ts` + lib) + T-V05-005 (21+ tests, now 26).

## 🔜 Next pickup — operator-authorised release path

All 12 v0.5 tasks now complete (Stage 1–8). Stage 9 (Review) and Stage 10 (Release) remain. Pickup order:

### 1. Resolve DEFECT-V05-001 (dev-owned, **release blocker**)

Layer 2 fresh-surface check fails on the candidate archive. Two options documented in `test-report.md` §5:

- **Option A (recommended):** Add `.npmignore` exclusion `docs/adr/[0-9][0-9][0-9][0-9]-*.md` to drop numbered ADRs from the published archive (satisfies SPEC-V05-010 assertion 1). Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md` (satisfies assertion 3). This closes OQ-V05-003 fully.
- **Option B:** Add explicit negation glob in `package.json#files`: `!docs/adr/[0-9][0-9][0-9][0-9]-*.md`. Same docs-stub conversion required.

Verification:

```bash
mkdir -p /tmp/qa-pack /tmp/qa-extract
npm pack --pack-destination /tmp/qa-pack
tar -xzf /tmp/qa-pack/luis85-agentic-workflow-0.5.0.tgz -C /tmp/qa-extract --strip-components=1
RELEASE_PACKAGE_ARCHIVE=/tmp/qa-extract npm run check:release-package-contents -- --json
```

Must exit 0.

### 2. Close CLAR-V05-003

Decide whether the first publish ships as draft/pre-release-only or stable straight away. Operator guide §4 + §5 cover both paths.

### 3. Stage 9 — Review

Run `/spec:review` against `specs/version-0-5-plan/` to refresh `traceability.md` + produce `review.md`. Currently `review.md: pending`, `traceability.md: pending` per workflow-state.md.

### 4. Stage 10 — Release (operator-authorised)

Once DEFECT-V05-001 resolved + CLAR-V05-003 closed + review green:

1. Cut `v0.5.0` tag on `main` per ADR-0020.
2. Promote `CHANGELOG.md` `[v0.5.0]` heading.
3. Set repo vars `RELEASE_CI_STATUS=green` + `RELEASE_VALIDATION_STATUS=green`.
4. Run remote dry-run dispatch (operator-authorised, Article IX):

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

5. After dry-run green: stable publish per `docs/release-operator-guide.md` §5 with `dry_run: false`, `confirm: 0.5.0`, `publish_package: true`.

### 5. Stage 11 — Retrospective

`/spec:retro` for `specs/version-0-5-plan/`. Mandatory per Article X.

### 6. Close out

- Update `workflow-state.md` → `current_stage: retrospective`, `status: complete`.
- README §Roadmap row v0.5 → "Done".
- Close this issue.

## Spec artifacts

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/requirements.md)
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/design.md)
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/spec.md)
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/tasks.md)
- [package-contract.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/package-contract.md)
- [implementation-log.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/implementation-log.md)
- [test-plan.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/test-plan.md)
- [test-report.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/test-report.md)
- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-5-plan/workflow-state.md)
- [ADR-0020 — release branch strategy](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0020-v05-release-branch-strategy.md)
- [ADR-0021 — fresh-surface release package](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0021-release-package-fresh-surface.md)
- [docs/release-operator-guide.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/release-operator-guide.md)
- [docs/release-package-contents.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/release-package-contents.md)
- [templates/release-package-stub.md](https://github.com/Luis85/agentic-workflow/blob/main/templates/release-package-stub.md)

## Draft PRs

| # | Draft PR | Tasks | Status |
|---|----------|-------|--------|
| 1 | [[156-feat-v05-branch-strategy-adr-release-notes-config]] feat(v05): branch strategy ADR + release notes config | T-V05-001, T-V05-003 | ✅ Merged |
| 2 | [[157-feat-v05-t-v05-002-package-contract-req-v05-012-fresh]] feat(v05): define package contract + REQ-V05-012 fresh-surface | T-V05-002, REQ-V05-012, T-V05-012 *(registered)* | ✅ Merged |
| 3 | [[158-feat-v05-release-readiness-check-tests]] feat(v05): release readiness check + tests | T-V05-004, T-V05-005 | ✅ Merged |
| 4 | [[159-feat-v05-manual-github-release-workflow]] feat(v05): manual GitHub Release workflow | T-V05-006 | ✅ Merged |
| 5 | [[160-feat-v05-package-publish-path]] feat(v05): package publish path | T-V05-007 | ✅ Merged |
| 6 | [[161-docs-v05-release-operator-guide-public-distribution-docs]] docs(v05): release operator guide + distribution docs | T-V05-008, T-V05-009 | ✅ Merged |
| 7 | [[162-feat-v05-release-dry-run-final-readiness-verification]] feat(v05): release dry run + final verification | T-V05-010, T-V05-011 | ✅ Merged (f4f45de, 2026-05-02 12:20 UTC) |
| 8 | [[173-feat-v05-t-v05-012-fresh-surface-packaging-check]] feat(v05): T-V05-012 fresh-surface packaging check | T-V05-012 | ✅ Merged |

## Tasks

- [x] T-V05-001 — Decide release branch strategy (architect) → [[156-feat-v05-branch-strategy-adr-release-notes-config]] ✅
- [x] T-V05-002 — Define package contract (pm) → [[157-feat-v05-t-v05-002-package-contract-req-v05-012-fresh]] ✅
- [x] T-V05-003 — Add `.github/release.yml` (dev) → [[156-feat-v05-branch-strategy-adr-release-notes-config]] ✅
- [x] T-V05-004 — Add release readiness check (dev) → [[158-feat-v05-release-readiness-check-tests]] ✅
- [x] T-V05-005 — Test release readiness behavior (qa) → [[158-feat-v05-release-readiness-check-tests]] ✅
- [x] T-V05-006 — Add manual GitHub Release workflow (dev) → [[159-feat-v05-manual-github-release-workflow]] ✅
- [x] T-V05-007 — Add package publish path (dev) → [[160-feat-v05-package-publish-path]] ✅
- [x] T-V05-008 — Add release operator guide (release-manager) → [[161-docs-v05-release-operator-guide-public-distribution-docs]] ✅
- [x] T-V05-009 — Update public distribution docs → [[161-docs-v05-release-operator-guide-public-distribution-docs]] ✅
- [x] T-V05-010 — Run release dry run (qa) → [[162-feat-v05-release-dry-run-final-readiness-verification]] ✅ *(local deterministic path; remote dispatch operator-authorised, see Next pickup §4)*
- [x] T-V05-011 — Verify v0.5 release readiness (qa) → [[162-feat-v05-release-dry-run-final-readiness-verification]] ✅ *(all local gates green; DEFECT-V05-001 + CLAR-V05-003 remain — see Next pickup §1, §2)*
- [x] T-V05-012 — Implement fresh-surface packaging step (dev) → [[173-feat-v05-t-v05-012-fresh-surface-packaging-check]] ✅

## Resolved clarifications

- [x] CLAR-V05-001 — Shape A with `release/vX.Y.Z` (ADR-0020).
- [x] CLAR-V05-002 — `@luis85/agentic-workflow` on GitHub Packages npm registry, public, contents per `package-contract.md`.

## Open clarifications

- [ ] CLAR-V05-003 — Confirm whether the first publish should be draft/pre-release only before a stable GitHub Release and package are published. **Blocks Stage 10.**

## Open questions logged in package-contract.md

- OQ-V05-001 — Repository visibility (public/private) confirmation before first publish.
- OQ-V05-002 — Final `package.json#files` glob list. **Closed** by PR [[160-feat-v05-package-publish-path]].
- OQ-V05-003 — Manual stub-form packaging step. **Partially closed** — T-V05-012 (PR [[173-feat-v05-t-v05-012-fresh-surface-packaging-check]]) implemented the check; strip-and-stubify packaging step remains manual. **DEFECT-V05-001** (PR [[162-feat-v05-release-dry-run-final-readiness-verification]] test-report.md §5) is the concrete instance of this gap on the actual `package.json#files` list. Resolution = Next pickup §1.

## Defects

- **DEFECT-V05-001** (test-report.md §5, severity High, **release blocker**) — Fresh-surface contract not met: 22 numbered ADR files + multiple built-up docs ship in candidate archive. Owner: dev. Resolution path: Next pickup §1.

## Done when

- [ ] DEFECT-V05-001 resolved
- [ ] CLAR-V05-003 closed
- [x] All T-V05-* tasks complete
- [ ] `/spec:review` filed (`review.md` + refreshed `traceability.md`)
- [ ] `/spec:retro` filed
- [ ] `workflow-state.md` → `current_stage: retrospective`, `status: complete`
- [ ] README §Roadmap row v0.5 → "Done"
- [ ] v0.5.0 git tag + GitHub Release published *via the new workflow*

Blocks [[92-v1-0-release-readiness-checklist]]. Depends on [[89-v0-4-ci-quality-gates-metrics-maturity-model]]. Hard prerequisite for [[92-v1-0-release-readiness-checklist]].
