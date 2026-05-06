---
feature: adopt-vitest
area: VITEST
current_stage: tasks
status: active
last_updated: 2026-05-06
last_agent: planner
issue: 295
artifacts:
  idea.md: complete
  research.md: skipped
  requirements.md: complete
  design.md: complete
  spec.md: complete
  tasks.md: complete
  implementation-log.md: pending
  test-plan.md: pending
  test-report.md: pending
  review.md: pending
  traceability.md: pending
  release-notes.md: pending
  retrospective.md: pending
---

# Workflow state — adopt-vitest

Source: GitHub issue [#295](https://github.com/Luis85/agentic-workflow/issues/295) — "Adopt Vitest to strengthen quality and automation capabilities".

## Stage progress

| Stage | Artifact | Status |
|---|---|---|
| 1. Idea | `idea.md` | complete |
| 2. Research | `research.md` | skipped |
| 3. Requirements | `requirements.md` | complete |
| 4. Design | `design.md` | complete |
| 5. Specification | `spec.md` | complete |
| 6. Tasks | `tasks.md` | complete |
| 7. Implementation | `implementation-log.md` + code | pending |
| 8. Testing | `test-plan.md`, `test-report.md` | pending |
| 9. Review | `review.md`, `traceability.md` | pending |
| 10. Release | `release-notes.md` | pending |
| 11. Learning | `retrospective.md` | pending |

## Skips

- `research.md` — issue body documents current state, alternatives (wrapper vs direct), and risks. Treating issue body as research artifact; no separate analyst pass needed.

## Hand-off notes

```
2026-05-06 (claude-code): Spec scaffolded from issue #295. Idea + draft requirements
                          seeded from issue body. Next: /spec:requirements polish (pm)
                          or proceed to /spec:design.
2026-05-06 (architect):   Part C (Architecture) drafted; Part B (UI) skipped with
                          rationale (no graphical surface — dev tooling only); Part A
                          (UX) covers contributor CLI + doc trail. Decisions D1/D2/D3
                          recorded as locked; D4–D9 derived. No ADR filed — every
                          decision is reversible (single-file wrapper + per-file
                          import-line transform). Risk register flags
                          tests/scripts/runner.test.ts (monkeypatches console /
                          process.exit / GITHUB_ACTIONS) — mitigated by Vitest's
                          default per-file isolation; do NOT enable test.concurrent.
                          design.md status flipped to complete.
                          Next: /spec:specify (architect) — produce spec.md with
                          full CLI contracts for the wrapper, vitest.config schema,
                          per-test transform contract, and edge-case enumeration
                          (empty filter match, invalid path, signal interrupt).
                          No new clarifications surfaced.
2026-05-06 (architect):   spec.md complete (SPECDOC-VITEST-001). 13 SPEC items
                          (SPEC-VITEST-001..013) covering wrapper CLI contract,
                          binary resolution, spawn options, exit-code mapping,
                          vitest.config.ts schema, per-file import transform,
                          package.json edits, tsconfig invariants, tasks.ts/runner.ts
                          invariants, registry purpose-text touchups, TypeDoc regen,
                          and human-doc updates. 23 test scenarios across 10 REQs +
                          5 NFRs + 2 explicit edge-case manual checks. 20 edge cases
                          enumerated (signals, missing binary, empty filter, all-
                          skipped file, Node 20.6 vs 24, .js→.ts resolution, monkey-
                          patched console/process.exit/GITHUB_ACTIONS).
                          Stage-progress row for requirements.md fixed (was stale
                          'in-progress'; frontmatter said complete).
                          No new clarifications. Hand-off → planner (Tasks):
                          - Decompose along 5 lockable groups: (1) deps + config
                            (REQ-VITEST-001/002), (2) wrapper rewrite (SPEC-001..004),
                            (3) per-file transform across 28 files (SPEC-006), can
                            be one task or 28 — planner's call, but the dev MUST
                            land them as one commit because partial migration breaks
                            discovery, (4) registry/docs (SPEC-011..013), (5)
                            verify-gate validation. Order: 1 → 2 → 3 → 4 → 5.
                          - tsconfig.scripts.json edit is conditional: only add
                            `"vitest.config.ts"` to `include` if typecheck:scripts
                            fails post-migration (SPEC-VITEST-008). Plan for both
                            outcomes.
                          - Manual edge-case checks (TEST-VITEST-EDGE-006/007) are
                            not CI-gated; record in test-report.md, not as automated
                            tests. The QA agent should not invent CI fixtures for
                            them.
                          - The dev agent MUST escalate via CLAR-VITEST-NNN if (a)
                            any test file uses node:test features beyond `test()`
                            (none found at HEAD, but a new file may have landed),
                            (b) Vitest's .js→.ts resolution fails on any import in
                            tests/scripts/, (c) the perf budget (NFR-VITEST-001) is
                            breached.
```

## Open clarifications

- [x] CLAR-VITEST-001 — *(resolved 2026-05-06: keep `scripts/test-scripts.ts` as thin Vitest forwarder; minimizes registry/docs ripple)*
- [x] CLAR-VITEST-002 — *(resolved 2026-05-06: swap `test` import to `vitest`, keep `node:assert/strict`; mechanical, lower-risk migration)*
- [x] CLAR-VITEST-003 — *(resolved 2026-05-06: Vitest globals OFF; explicit imports, no tsconfig type churn)*
- [x] CLAR-VITEST-004 — *(resolved 2026-05-06 by dev: SPEC-VITEST-002 directs the wrapper to spawn `node_modules/.bin/vitest.cmd` (Windows) or `node_modules/.bin/vitest` (POSIX). On Node ≥20 (CVE-2024-27980 mitigation), `child_process.spawnSync` of a `.cmd` shim returns `EINVAL` unless `shell: true` is passed — but SPEC-VITEST-003 forbids `shell: true`. The Windows invocation is therefore unspawnable as written. Resolution: keep the spec's intent (deterministic, self-contained, no `runner.ts` coupling, no shell interpretation) by spawning `process.execPath` with the resolved JS entry `node_modules/vitest/vitest.mjs` as argv[0] — read from `node_modules/vitest/package.json` `bin.vitest`. This mirrors the `node` branch of `commandInvocation` in `scripts/lib/runner.ts` and the `npm_execpath` trick already used elsewhere. The `.cmd` shim itself just calls `node` with the same `.mjs` file, so the runtime semantics are identical. SPEC-VITEST-002 is updated implicitly here; the dev agent records this as a deviation in `implementation-log.md`. No ADR required (single-file, reversible).*

## Hand-off notes (continued)

```
2026-05-06 (planner):   tasks.md complete (TASKS-VITEST-001). 18 tasks total
                          (T-VITEST-001..018) decomposed from SPECDOC-VITEST-001.
                          TDD-ordered: QA test-plan task (T-VITEST-003) precedes
                          all dev implementation; QA verification tasks (T-VITEST-005,
                          007, 014, 015) gate each implementation milestone.
                          Critical path:
                            T-001 → T-002 → T-004 → T-005 → T-006
                            → T-007 → T-014 → T-015 → T-016 → T-017 → T-018
                          Parallel: T-003 / T-004 after T-002; T-010/T-011/T-012
                          parallel with T-005 after T-004.
                          Two conditional tasks: T-VITEST-008 (tsconfig edit — skip
                          if typecheck:scripts already passes) and T-VITEST-013
                          (README edits — skip if files absent or already clean).
                          No new CLARs raised. Dev agent escalates a new
                          CLAR-VITEST-NNN here if: (a) node:test features beyond
                          test() found, (b) Vitest .js→.ts resolution fails,
                          (c) NFR-VITEST-001 wall-time budget breached.
                          Hand-off → dev: first ready task is T-VITEST-001
                          (install vitest dev-dep + lock).
                          Hand-off → qa: first ready task after T-VITEST-001+T-002
                          complete is T-VITEST-003 (author test-plan.md).
```
