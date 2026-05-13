# PR-C — Cross-tool adapters

> Implementer brief for the v0.6 cross-tool-adapters slice. Branch: `feat/v06-cross-tool-adapters`. Tracking issue: [#91](https://github.com/Luis85/agentic-workflow/issues/91). Milestone: v0.6.

## Tasks

| ID | Title | Owner role | Estimate |
|---|---|---|---|
| T-V06-005 | Design cross-tool adapter inventory | architect | M |
| T-V06-006 | Add first cross-tool adapters | dev | L |
| T-V06-007 | Add adapter drift checks or maintenance docs | dev | M |

Linear deps: T-V06-005 → T-V06-006 → T-V06-007.

## Goal

For Claude Code users the plugin (Layer 2) is the adapter. For non-Claude tools, add thin first-class adapter surfaces: Copilot (`.github/copilot-instructions.md`), Codex (confirm/extend existing `.codex/`), and one Cursor/editor-agent path (`.cursor/rules/` or guidance doc). All adapters point to `AGENTS.md` as source of truth.

## Spec references

- [requirements.md](./requirements.md) — REQ-V06-003, REQ-V06-004
- [design.md](./design.md) — *Cross-tool adapter model*
- [spec.md](./spec.md) — SPEC-V06-003
- [tasks.md](./tasks.md) — T-V06-005, T-V06-006, T-V06-007

## Requirements satisfied

- REQ-V06-003 — Add cross-tool adapter surfaces (must)
- REQ-V06-004 — Preserve `AGENTS.md` as source of truth (unwanted-behavior, must)
- NFR-V06-002 — Adapter ownership clear; drift checks where practical
- NFR-V06-004 — Markdown remains canonical artifact format
- SPEC-V06-003 — Cross-tool adapter inventory

## Test scenarios

| ID | Scenario | Expected |
|---|---|---|
| TEST-V06-003 | Copilot/Codex user looks for native setup files | Adapter path exists; points to canonical workflow rules |
| TEST-V06-004 | Adapter content compared with canonical instructions | Drift prevented by generation, validation, or documented ownership |

## CLAR resolution

**CLAR-V06-001** — Resolved: thin first-class set only — Claude Code (via plugin, Layer 2), Codex, Copilot, one Cursor/editor path. No separate Claude Code adapter files needed; the plugin is the adapter for Claude Code users.

## Adapter inventory (per design.md)

| Surface | Candidate path | Role |
|---|---|---|
| Claude Code plugin | `.claude/` bundled in plugin (Layer 2) | Primary harness — no separate adapter needed for Claude Code users |
| GitHub Copilot | `.github/copilot-instructions.md`, `.github/agents/`, `.github/skills/` | GitHub-native instructions |
| Codex | `.codex/`, `.agents/skills/`, plugin package | Codex delivery + reusable workflows |
| Cursor / Aider / generic | `.cursor/rules/`, `.aider.conf.yml`, `AGENTS.md` references | Thin pointers |
| All tools | `AGENTS.md`, `docs/workflow-overview.md`, `templates/` | Canonical shared contract |

## Implementation outline

### T-V06-005 (architect)

1. Map canonical source files (`AGENTS.md`, `templates/`) to each non-Claude adapter surface (Copilot, Codex, Cursor/editor).
2. Note: Claude Code adapter = plugin (Layer 2) — no `.claude/` mapping needed in the inventory.
3. Decide ownership policy per surface: hand-authored vs generated. ADR-0028 (Claude baseline = canonical source) and ADR-0029 (adapter pipeline additive-only) govern the generation approach.
4. Define drift policy: deterministic check vs documented maintenance.
5. Land inventory as `docs/adapters.md` (or `docs/adapter-inventory.md`).

### T-V06-006 (dev)

1. Add or update adapter files per the inventory — Copilot + Codex (confirm/extend) + one Cursor path:
   - `.github/copilot-instructions.md` — Copilot entry point pointing to `AGENTS.md`.
   - `.codex/` — confirm/extend existing hand-authored surface.
   - At least one Cursor/editor-agent path (e.g. `.cursor/rules/agents.mdc`).
2. Each adapter file states authority and points back to canonical sources.
3. No Claude baseline row needed — plugin covers Claude Code.

### T-V06-007 (dev)

1. Add a deterministic drift check (`scripts/check-adapter-drift.ts`) where generation is stable; OR
2. Add explicit maintenance docs in `docs/adapters.md` listing manual sync triggers.
3. Register the new check in `tools/automation-registry.yml` if added.

## Files of interest

- `AGENTS.md` — *Tool-specific notes* section
- `.github/copilot-instructions.md` (new)
- `.codex/instructions.md`, `.codex/README.md`
- `.cursor/rules/` (new)
- `.aider.conf.yml` (new, optional)
- `docs/adapters.md` (new)
- `scripts/check-adapter-drift.ts` (new, conditional)
- `tools/automation-registry.yml`

## Definition of Done

- [ ] T-V06-005 inventory doc landed
- [ ] T-V06-006 adapter surfaces for Copilot + Codex (confirm/extend) + one Cursor/editor-agent path
- [ ] All adapter files reference `AGENTS.md` as source of truth
- [ ] T-V06-007 drift check or maintenance doc landed
- [ ] `docs/adapters.md` notes Claude Code adapter = plugin install (Layer 2)
- [ ] Append entry to `specs/version-0-6-plan/implementation-log.md` per Stage 7 (file is pending — first task to land creates it)
- [ ] `npm run verify` green
- [ ] PR title matches `feat(v06): ...`

## Architecture decisions

- [ADR-0028](../../docs/adr/0028-claude-baseline-as-canonical-source-for-adapters.md) — Claude baseline is the canonical source; all adapters derive from it.
- [ADR-0029](../../docs/adr/0029-adapter-pipeline-additive-only.md) — Adapter pipeline is additive-only; no adapter may override or remove canonical content.

## Workflow refs

- [`AGENTS.md`](../../AGENTS.md)
- [`docs/specorator.md`](../../docs/specorator.md) — full lifecycle (Stage 7 = Implementation, current stage)
- [`.codex/README.md`](../../.codex/README.md)
- [`docs/verify-gate.md`](../../docs/verify-gate.md)
- [`tools/automation-registry.yml`](../../tools/automation-registry.yml)

## Coordination

- **`AGENTS.md` collision** — also touched by PR-A (#175 *Read these first*) and PR-E (#179 pointer entry). Per [`feedback_parallel_pr_conflicts.md`](../../.claude/memory/feedback_parallel_pr_conflicts.md): merge not rebase. Land PR-A first if practical so the *Read these first* shape stabilises.
- **`CLAUDE.md` collision** — also touched by PR-A (#175) and PR-E (#179).
- **`tools/automation-registry.yml` collision** — also touched by PR-B (#176), PR-D (#178), PR-E (#179).
- T-V06-012 (positioning) cites adapters after merge.
