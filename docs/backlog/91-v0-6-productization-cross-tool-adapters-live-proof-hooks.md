---
number: 91
kind: issue
type: issue
type_locked: false
title: "feat: Productization, cross-tool adapters, live proof, hooks, and agentic security"
aliases:
  - "feat: Productization, cross-tool adapters, live proof, hooks, and agentic security"
  - v0.6 — Productization, cross-tool adapters, live proof, hooks, and agentic security
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/91
author: Luis85
labels:
  - enhancement
  - roadmap
  - P2
  - track:specorator-improvement
  - roadmap:productization-v06
milestone: null
assignees: []
created_at: 2026-04-30T17:18:50Z
updated_at: 2026-05-10T11:28:14Z
closed_at: null
comments_count: 6
events_count: 18
locked: false
feature_slug: null
stage: null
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
  - roadmap
  - P2
  - track:specorator-improvement
  - roadmap:productization-v06
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/91

**v0.6 — Productization, cross-tool adapters, live proof, hooks, and agentic security**

Stage: implementation. Tasks T-V06-001…014. v0.6 is the productization and trust release after v0.5 distribution: make Specorator easier to adopt from a release, prove the workflow with a verified golden path, support more agent surfaces explicitly, add agentic security review guidance without changing the mandatory lifecycle, and keep optional hook automation as a v0.7 follow-up.

Planning PR: [[97-docs-v06-plan-productization-and-trust-release]]

## Spec artifacts

- [idea.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/idea.md)
- [research.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/research.md)
- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/requirements.md)
- [design.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/design.md)
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/spec.md)
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/tasks.md)
- [workflow-state.md](https://github.com/Luis85/agentic-workflow/blob/main/specs/version-0-6-plan/workflow-state.md)

## Wave 1 draft PRs (parallel)

Each PR ships its own implementer brief at `specs/version-0-6-plan/pr-plan-<x>.md` on the branch. Independent file scopes — safe to assign different owners.

- [x] [[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]] — PR-A steering profile (T-V06-001 + T-V06-002) ✅ Merged (d5c5071, 2026-05-02). Verdict: shipped in v0.6.
- [ ] [[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]] — PR-B golden-path proof (T-V06-003 + T-V06-004) ✅ Verdict: ships in v0.6. CLAR-V06-003 resolved: maintainer-run evidence plus CI artifact/script validation first; full interactive CI automation deferred.
- [ ] [[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]] — PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007) ✅ Verdict: ships in v0.6 as the thin first-class set only. CLAR-V06-001 resolved: Claude Code baseline, Codex, Copilot, and one Cursor/Aider-style editor-agent guidance path; fuller native adapters/generation deferred beyond v0.6.
- [ ] [[178-feat-v06-pr-d-hook-packs-t-v06-008-t-v06-009]] — PR-D hook packs (T-V06-008 + T-V06-009) ⏭ Verdict: slips to v0.7. Keep as opt-in automation hardening; do not block v0.6 or v1.0 readiness on advisory hook examples.
- [ ] [[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]] — PR-E agentic security review path (T-V06-010) ✅ Verdict: ships in v0.6. CLAR-V06-002 resolved by ADR-0026: QA/reviewer extension, not a new track.
- [ ] [[180-feat-v06-pr-f-adoption-profiles-t-v06-011]] — PR-F adoption profiles (T-V06-011) ✅ Verdict: ships in v0.6 as lightweight persona routing to existing surfaces.
- [ ] [[181-chore-v06-pr-g-iso-9001-2026-watch-item-t-v06-013]] — PR-G ISO 9001:2026 watch item (T-V06-013) ✅ Verdict: ships in v0.6 as a watch item and follow-up trigger only; no premature ISO requirement change.

## Wave 2 PRs (sequential, post Wave 1 scope-cut merges)

- [ ] PR-H public positioning (T-V06-012) — depends on PR-A, PR-B, PR-C, PR-E, and PR-F merged; omit hook-pack claims until v0.7.
- [ ] PR-I release readiness (T-V06-014) — depends on PR-H + PR-G merged; records PR-D as a v0.7 follow-up, not a v0.6 blocker.

## Tasks

- [x] T-V06-001 — Decide steering profile location (architect) — [[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]] ✅
- [x] T-V06-002 — Fill Specorator product steering (pm) — [[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]] ✅
- [ ] T-V06-003 — Define golden-path demo contract (analyst) — [[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]]
- [ ] T-V06-004 — Execute and record golden-path evidence (qa) — [[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]]
- [ ] T-V06-005 — Design cross-tool adapter inventory (architect) — [[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]
- [ ] T-V06-006 — Add first cross-tool adapters (dev) — [[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]
- [ ] T-V06-007 — Add adapter drift checks or maintenance docs (dev) — [[177-feat-v06-pr-c-cross-tool-adapters-t-v06-005-t-v06-006-t-v06]]
- [ ] T-V06-008 — Design opt-in hook packs (architect) — slipped to v0.7 via [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]] / [[238-docs-v06-record-scope-cut-verdicts]]
- [ ] T-V06-009 — Implement advisory hook examples (dev) — slipped to v0.7 via [[195-chore-p2-v0-6-scope-cut-decision-protect-v1-0-timeline]] / [[238-docs-v06-record-scope-cut-verdicts]]
- [ ] T-V06-010 — Add agentic security review path (reviewer) — [[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]]
- [ ] T-V06-011 — Add adoption profiles (pm) — [[180-feat-v06-pr-f-adoption-profiles-t-v06-011]]
- [ ] T-V06-012 — Update evidence-first public positioning (release-manager) — Wave 2 PR-H
- [ ] T-V06-013 — Add ISO 9001:2026 follow-up (qa) — [[181-chore-v06-pr-g-iso-9001-2026-watch-item-t-v06-013]]
- [ ] T-V06-014 — Verify v0.6 release readiness (qa) — Wave 2 PR-I

## Resolved clarifications

- [x] CLAR-V06-001 — v0.6 does not implement the full cross-tool adapter set. Ship a thin first-class set: Claude Code baseline, Codex, Copilot, and one editor-agent path through Cursor/Aider-style guidance. Defer fuller native adapters or generation. Resolved in PR [[235-docs-resolve-clar-decision-slate]].
- [x] CLAR-V06-002 — Agentic security review is a QA/reviewer extension, not a new optional track; see ADR-0026. Resolved in PR [[235-docs-resolve-clar-decision-slate]].
- [x] CLAR-V06-003 — Golden-path proof starts with maintainer-run evidence plus CI validation of artifacts/scripts. Defer fully automated CI execution of the interactive demo until the path is stable. Resolved in PR [[235-docs-resolve-clar-decision-slate]].

## Done when

- [ ] All in-scope T-V06-* tasks complete
- [x] Open clarifications resolved or explicitly deferred
- [ ] `/spec:retro` filed
- [ ] `workflow-state.md` → `current_stage: retrospective`, `status: complete`
- [ ] README §Roadmap row v0.6 → "Done"
- [ ] v0.6.0 git tag + GitHub Release

Soft-blocks [[92-v1-0-release-readiness-checklist]] only if v0.6 implementation surfaces v1.0 blockers. Keeps [[96-v2-0-planning-obsidian-plugin-for-user-friendly-workflow]] as a later v2.0 plugin direction rather than pulling plugin implementation into v0.6. Tracks PR-D hook packs as v0.7 automation hardening rather than a v0.6 release blocker.
