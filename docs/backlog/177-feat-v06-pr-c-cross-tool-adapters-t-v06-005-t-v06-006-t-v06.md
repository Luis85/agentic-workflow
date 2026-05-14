---
number: 177
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v06): cross-tool adapters"
aliases:
  - "feat(v06): cross-tool adapters"
  - "feat: cross-tool adapters"
  - "feat(v06): PR-C cross-tool adapters (T-V06-005 + T-V06-006 + T-V06-007)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/177
author: Luis85
labels:
  - roadmap:cross-tool-adapters
milestone: null
assignees: []
created_at: 2026-05-02T09:36:45Z
updated_at: 2026-05-13T22:16:53Z
closed_at: 2026-05-13T22:16:50Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-13T22:16:50Z
merge_commit_sha: a5cc2a6ed1ed2d35f10347b8d16c6bd864ce5aca
base_ref: develop
head_ref: feat/v06-cross-tool-adapters
review_count: 0
review_comments_count: 0
commit_count: 6
changed_files: 1
additions: 120
deletions: 0
tags:
  - roadmap:cross-tool-adapters
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/177

## Status — READY FOR PICKUP (one fix-first)

- **Slice:** PR-C cross-tool adapters (v0.6)
- **Tracking issue:** [[91-v0-6-productization-cross-tool-adapters-live-proof-hooks]] · **Milestone:** v0.6
- **Tasks:** T-V06-005 (architect), T-V06-006 (dev), T-V06-007 (dev) — linear deps
- **Plan file:** [`specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/feat/v06-cross-tool-adapters/specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md)
- **Scope-cut verdict (workflow-state.md):** Ships in v0.6 — thin first-class set only: Claude Code baseline (= plugin Layer 2), Codex, Copilot, one Cursor/Aider-style editor-agent guidance path. Fuller native adapters / generation deferred.
- **CLARs:** CLAR-V06-001 resolved on 2026-05-02.

## ⚠ First action on pickup — fix Verify failure

Latest Verify is **FAILED** because the plan links a non-existent ADR file:

```
specs/version-0-6-plan/pr-plan-c-cross-tool-adapters.md:104
links to missing file ../../docs/adr/0028-claude-baseline-as-canonical-source.md
```

The actual ADR is [`0028-claude-baseline-as-canonical-source-for-adapters.md`](https://github.com/Luis85/agentic-workflow/blob/develop/docs/adr/0028-claude-baseline-as-canonical-source-for-adapters.md). Step zero: fix that one filename in the plan, run `npm run check:links`, push. Verify will go green.

## Scope

Non-Claude tools get thin first-class adapter surfaces; Claude Code users use the plugin (Layer 2). All adapters point to `AGENTS.md` as source of truth.

## Tasks

| Task | Owner | Description |
|---|---|---|
| T-V06-005 | architect | Map canonical sources → adapter surfaces (non-Claude); ownership + drift policy per ADR-0028/0029 |
| T-V06-006 | dev | Add/extend adapter paths for Copilot, Codex (confirm/extend), one Cursor/editor-agent path |
| T-V06-007 | dev | Add deterministic drift check OR maintenance docs |

## Adapter inventory (per design.md)

| Surface | Path | Role |
|---|---|---|
| Claude Code plugin | `.claude/` bundled in plugin (Layer 2) | Primary harness — no separate adapter |
| GitHub Copilot | `.github/copilot-instructions.md` | GitHub-native instructions |
| Codex | `.codex/instructions.md`, `.codex/README.md` | Codex delivery |
| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |
| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical contract |

## Implementation outline (pickup order)

1. **Fix-first** — repair `0028-claude-baseline-as-canonical-source.md` → `0028-claude-baseline-as-canonical-source-for-adapters.md` in the plan file; `npm run check:links` green.
2. **T-V06-005 — Inventory doc** (`docs/adapters.md`). Map canonical source files (`AGENTS.md`, `templates/`) → each non-Claude adapter surface. State authority per surface. Note: Claude Code adapter = plugin (Layer 2), no `.claude/` mapping row. Apply ADR-0028 + ADR-0029.
3. **T-V06-006 — Adapter surfaces.**
   - `.github/copilot-instructions.md` — Copilot entry, points to `AGENTS.md`.
   - `.codex/` — confirm/extend existing surface.
   - One Cursor/editor-agent path (e.g. `.cursor/rules/agents.mdc`).
4. **T-V06-007 — Drift control.** Either deterministic `scripts/check-adapter-drift.ts` registered in `tools/automation-registry.yml`, OR explicit maintenance doc with manual sync triggers in `docs/adapters.md`.
5. **Stage 7 logging** — append to `specs/version-0-6-plan/implementation-log.md`.

## Files of interest

- `AGENTS.md` — *Tool-specific notes*
- `.github/copilot-instructions.md` (new)
- `.codex/instructions.md`, `.codex/README.md`
- `.cursor/rules/` (new); `.aider.conf.yml` (optional)
- `docs/adapters.md` (new)
- `scripts/check-adapter-drift.ts` (new, conditional)
- `tools/automation-registry.yml`

## Spec references

- [requirements.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/requirements.md) — REQ-V06-003, REQ-V06-004
- [design.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/design.md) — *Cross-tool adapter model*
- [spec.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/spec.md) — SPEC-V06-003
- [tasks.md](https://github.com/Luis85/agentic-workflow/blob/develop/specs/version-0-6-plan/tasks.md) — T-V06-005, T-V06-006, T-V06-007

## Architecture decisions

- [ADR-0028](https://github.com/Luis85/agentic-workflow/blob/develop/docs/adr/0028-claude-baseline-as-canonical-source-for-adapters.md) — Claude baseline = canonical source.
- [ADR-0029](https://github.com/Luis85/agentic-workflow/blob/develop/docs/adr/0029-adapter-pipeline-additive-only.md) — Adapter pipeline additive-only.

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |
| TEST-V06-004 | Adapter content vs canonical | Drift prevented by generation, validation, or documented ownership |

## Definition of Done

- [ ] Plan-file link to ADR-0028 fixed; `npm run check:links` green
- [ ] T-V06-005 inventory doc landed (`docs/adapters.md`)
- [ ] T-V06-006 adapter surfaces for Copilot + Codex (confirm/extend) + one Cursor/editor-agent path
- [ ] All adapter files reference `AGENTS.md` as source of truth
- [ ] T-V06-007 drift check OR maintenance doc landed
- [ ] `docs/adapters.md` notes Claude Code adapter = plugin (Layer 2)
- [ ] Stage 7 entry in `implementation-log.md`
- [ ] `npm run verify` green
- [ ] PR title `feat(v06): ...`

## Coordination

- **`AGENTS.md` collision** with PR-A ([[175-feat-v06-pr-a-steering-profile-t-v06-001-t-v06-002]], merged) and PR-E ([[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]]). Memory rule: merge not rebase.
- **`CLAUDE.md` collision** with PR-A, PR-E.
- **`tools/automation-registry.yml` collision** with PR-B ([[176-feat-v06-pr-b-golden-path-proof-t-v06-003-t-v06-004]]), PR-D ([[178-feat-v06-pr-d-hook-packs-t-v06-008-t-v06-009]]), PR-E ([[179-feat-v06-pr-e-agentic-security-review-path-t-v06-010]]).
- T-V06-012 (positioning) cites adapters after merge.

## Workflow refs

- [AGENTS.md](https://github.com/Luis85/agentic-workflow/blob/develop/AGENTS.md)
- [docs/specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md)
- [.codex/README.md](https://github.com/Luis85/agentic-workflow/blob/develop/.codex/README.md)
- [docs/verify-gate.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/verify-gate.md)
- [tools/automation-registry.yml](https://github.com/Luis85/agentic-workflow/blob/develop/tools/automation-registry.yml)
