---
number: 202
kind: pull-request
type: pull-request
type_locked: false
title: "feat(v05): T-V05-013 strip-and-stubify automation"
aliases:
  - "feat(v05): T-V05-013 strip-and-stubify automation"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/202
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T12:57:36Z
updated_at: 2026-05-02T14:03:55Z
closed_at: 2026-05-02T14:03:53Z
comments_count: 0
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T14:03:53Z
merge_commit_sha: 302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9
base_ref: main
head_ref: fix/v05-defect-001-fresh-surface
review_count: 11
review_comments_count: 12
commit_count: 7
changed_files: 40
additions: 2119
deletions: 22
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/202

## Summary

- **Resolves DEFECT-V05-001** from issue [[90-v0-5-release-workflow-branching-strategy-github-releases]] §1 — the v0.5 release-blocker raised by PR [[162-feat-v05-release-dry-run-final-readiness-verification]]'s Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.
- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.
- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.

## Why the build-time-transform path

Issue [[90-v0-5-release-workflow-branching-strategy-github-releases]] §1 named the resolution as "Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says "the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another." The build-time transform is the only path that preserves both surfaces.

`design.md` §"Build-time transform pattern (T-V05-013)" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).

## What changed

**New scripts**
- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.
- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.
- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.

**Workflow wiring**
- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.
- Step 10 publishes the byte-identical staged tarball via `npm publish "${TARBALL}"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.

**Defence-in-depth**
- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.
- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.

**Spec artifacts**
- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.
- `specs/version-0-5-plan/design.md` — new "Build-time transform pattern" subsection + two affected-surface rows.
- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.
- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.
- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.
- `specs/version-0-5-plan/workflow-state.md` — hand-off note.
- `tools/automation-registry.yml` — `build:release-archive` entry added.
- `docs/scripts/` — typedoc shells regenerated.

## Test plan

- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).
- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).
- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).
- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.
- [ ] CI: actionlint + zizmor on the workflow change.
- [ ] CI: full verify + link checks.

## Out of scope (still needed before v0.5.0 ships)

- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.
- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.
- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.

This PR clears the technical blocker. The remaining pickup items in issue [[90-v0-5-release-workflow-branching-strategy-github-releases]] are decisions or operator-authorised actions, not dev work.

Refs: [[90-v0-5-release-workflow-branching-strategy-github-releases]], T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012
