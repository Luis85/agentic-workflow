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
comments_count: 1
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

# feat(v05): T-V05-013 strip-and-stubify automation

Source: https://github.com/Luis85/agentic-workflow/pull/202

## Body

## Summary

- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.
- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.
- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.

## Why the build-time-transform path

Issue #90 §1 named the resolution as "Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says "the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another." The build-time transform is the only path that preserves both surfaces.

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

This PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.

Refs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012

## Comments

### Comment 4363892895

- Author: Luis85
- Created: 2026-05-02T13:33:12Z
- Updated: 2026-05-02T13:33:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#issuecomment-4363892895

**Loop cap reached** (`feedback_pr_review_loop.md` soft cap = 3 rounds; this is round 4).

Summary of all four rounds:

| Round | Commit | Codex finding | Fix |
|---|---|---|---|
| R1 | `e336bd5` | P1 — destructive `--out` clean | `assertSafeOutDir` guard in new `scripts/lib/release-staging-safety.ts` |
| R1 | `e336bd5` | P2 — `.npmignore` precedence false defense | New `scripts/release-prepack-guard.mjs` wired as `prepack`; `.npmignore` rewrite |
| R2 | `b13a57e` | P1 — chicken-and-egg: prepack blocks build CLI | `--ignore-scripts` on inner `npm pack --dry-run --json` |
| R3 | `208a200` | P1 — operator runbook §7.1 broken by guard | Rewrote §7.1 + §9 quick-reference to use `build:release-archive` + staged-tree pack |

Each finding was a real bug, addressed end-to-end (code + tests + docs + spec artifacts). Test count: 209 baseline → 259 (50 new). Verify gate green at every push. End-to-end manually validated: build CLI → `npm pack ./.release-staging` → Layer 2 check exits 0 with zero diagnostics; bare `npm pack` from repo root fails closed via guard.

Continuing past the soft cap because all remaining loop iterations would be incremental tightening of the same surface; the underlying problem (DEFECT-V05-001 / OQ-V05-003) is resolved on the technical surface. Re-requesting Codex review on `4b4d009`. If round-4 surfaces another P1, escalating to human reviewer per the loop discipline.

## Issue Events

```json
[
  {
    "id": 25095569364,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF18__1A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25095569364",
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
    "commit_id": "96ff77a3ae912a75757fa5332b064b8f0685d535",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/96ff77a3ae912a75757fa5332b064b8f0685d535",
    "created_at": "2026-05-02T15:46:50Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094547095,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGjTzs8AAAAF18Bmlw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094547095",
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
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T14:03:55Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094546860,
    "node_id": "CE_lADOSNUxQM8AAAABBGjTzs8AAAAF18BlrA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094546860",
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
    "created_at": "2026-05-02T14:03:53Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094546836,
    "node_id": "ME_lADOSNUxQM8AAAABBGjTzs8AAAAF18BllA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094546836",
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
    "event": "merged",
    "commit_id": "302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9",
    "created_at": "2026-05-02T14:03:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094477599,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF179XHw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094477599",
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
    "commit_id": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
    "created_at": "2026-05-02T13:55:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094342349,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF171GzQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342349",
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
    "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a9adc3a318fee5f8a42d616f256b1e506091290e",
    "created_at": "2026-05-02T13:43:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094246530,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17vQgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094246530",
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
    "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4b4d009b517ed63a56ed31956a9703862076d070",
    "created_at": "2026-05-02T13:32:52Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094168161,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17qeYQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094168161",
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
    "commit_id": "208a2007ed151001d7e579a9e96133f02635c542",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/208a2007ed151001d7e579a9e96133f02635c542",
    "created_at": "2026-05-02T13:23:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25094114360,
    "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17nMOA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094114360",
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
    "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b13a57e90696b225f627eeefb34d6fed8ddd7d59",
    "created_at": "2026-05-02T13:17:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093947062,
    "node_id": "RFRE_lADOSNUxQM8AAAABBGjTzs8AAAAF17c-tg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093947062",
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
    "event": "ready_for_review",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T13:02:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
      "id": 4368946126,
      "node_id": "PR_kwDOSNUxQM7XpBVN",
      "number": 202,
      "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 1,
      "created_at": "2026-05-02T12:57:36Z",
      "updated_at": "2026-05-02T14:03:55Z",
      "closed_at": "2026-05-02T14:03:53Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
        "merged_at": "2026-05-02T14:03:53Z"
      },
      "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4214986135

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92
- Submitted: 2026-05-02T13:06:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214986135


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `e336bd5fe4`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214997640

- Author: Luis85
- State: COMMENTED
- Commit: b13a57e90696b225f627eeefb34d6fed8ddd7d59
- Submitted: 2026-05-02T13:18:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997640

_No body._

### Review 4214997738

- Author: Luis85
- State: COMMENTED
- Commit: b13a57e90696b225f627eeefb34d6fed8ddd7d59
- Submitted: 2026-05-02T13:18:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997738

_No body._

### Review 4214999679

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b13a57e90696b225f627eeefb34d6fed8ddd7d59
- Submitted: 2026-05-02T13:20:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214999679


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b13a57e906`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215001820

- Author: Luis85
- State: COMMENTED
- Commit: 208a2007ed151001d7e579a9e96133f02635c542
- Submitted: 2026-05-02T13:24:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215001820

_No body._

### Review 4215011023

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 208a2007ed151001d7e579a9e96133f02635c542
- Submitted: 2026-05-02T13:30:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215011023


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `208a2007ed`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215016055

- Author: Luis85
- State: COMMENTED
- Commit: 4b4d009b517ed63a56ed31956a9703862076d070
- Submitted: 2026-05-02T13:33:00Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215016055

_No body._

### Review 4215023291

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4b4d009b517ed63a56ed31956a9703862076d070
- Submitted: 2026-05-02T13:37:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215023291


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4b4d009b51`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215034424

- Author: Luis85
- State: COMMENTED
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Submitted: 2026-05-02T13:43:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215034424

_No body._

### Review 4215052763

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Submitted: 2026-05-02T13:51:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215052763


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `a9adc3a318`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4215063270

- Author: Luis85
- State: COMMENTED
- Commit: 4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821
- Submitted: 2026-05-02T13:56:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215063270

_No body._

## Review Comments

### Review Comment 3176658370

- Author: chatgpt-codex-connector[bot]
- Path: scripts/build-release-archive.ts
- Line: 107
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Created: 2026-05-02T13:06:15Z
- Updated: 2026-05-02T13:06:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658370

```diff
@@ -0,0 +1,145 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  const stdout = execSync("npm pack --dry-run --json", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {
+  fs.rmSync(parsed.outDir, { recursive: true, force: true });
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block destructive clean when `--out` targets repo paths**

The default `cleanFirst` path will recursively delete whatever `--out` resolves to, and there is no guard against `--out .`, `--out ..`, or another sensitive path. In those cases this can erase the repository (or worse) before packaging starts, which is a high-impact footgun for a single mistyped CLI invocation.

Useful? React with 👍 / 👎.

### Review Comment 3176658374

- Author: chatgpt-codex-connector[bot]
- Path: .npmignore
- Line: 23
- Commit: e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92
- Created: 2026-05-02T13:06:15Z
- Updated: 2026-05-02T13:06:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658374

```diff
@@ -0,0 +1,31 @@
+# Defence-in-depth exclusions for `npm pack` and `npm publish` from the repo
+# root. The canonical release pipeline runs `npm run build:release-archive`
+# first to stage a transformed copy of the repository under `.release-staging/`
+# (T-V05-013, ADR-0021, SPEC-V05-010), then packs from that staging dir — so
+# this file is the secondary safety net for an operator who packs the repo
+# directly without staging.
+#
+# `package.json#files` is the primary include allowlist. Anything not listed
+# there is already excluded by npm. The patterns below cover paths that COULD
+# end up in a packed archive if the `files` field were broadened by accident
+# or if a maintainer ran `npm pack` outside the release pipeline.
+#
+# When changing this file, also update:
+# - `package.json#files` (the canonical include list).
+# - `scripts/lib/release-archive-builder.ts` (build-time filter that produces
+#   the staged tree).
+# - `docs/release-package-contents.md` (the contract documentation).
+# - `tools/automation-registry.yml` (the automation inventory).
+
+# Numbered ADRs ship in the codebase only — the consumer's first ADR is
+# their own ADR-0001, not a continuation of ours (ADR-0021 §Decision.2,
+# SPEC-V05-010 assertion 1).
+docs/adr/[0-9][0-9][0-9][0-9]-*.md
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Don’t rely on `.npmignore` to filter files in `files` allowlist**

This exclusion does not actually protect `npm pack` from shipping numbered ADRs when run at repo root, because `package.json#files` already includes `docs/` and npm does not let top-level `.npmignore` remove files that are explicitly included by the `files` field. As a result, the advertised defense-in-depth path still publishes ADR files if someone bypasses the staging script.

Useful? React with 👍 / 👎.

### Review Comment 3176670366

- Author: Luis85
- Path: scripts/build-release-archive.ts
- Line: 107
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Created: 2026-05-02T13:18:04Z
- Updated: 2026-05-02T13:18:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670366

```diff
@@ -0,0 +1,145 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  const stdout = execSync("npm pack --dry-run --json", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {
+  fs.rmSync(parsed.outDir, { recursive: true, force: true });
```

Addressed in commit `b13a57e`. New `scripts/lib/release-staging-safety.ts` exports `assertSafeOutDir(outDir, repoRoot)` called before `fs.rmSync` at `scripts/build-release-archive.ts:113`. Rejects (in order): filesystem root, user home, repo root, repo parent, any ancestor of the repo root, an existing path that is not a directory, an existing directory containing a `.git` entry, and any non-empty existing directory that lacks the `.release-staging-marker` file. Empty directories, non-existent paths, and previously-staged dirs (marker present) all pass. 13 new unit tests cover every branch (`tests/scripts/release-staging-safety.test.ts`).

### Review Comment 3176670488

- Author: Luis85
- Path: .npmignore
- Line: 23
- Commit: e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92
- Created: 2026-05-02T13:18:11Z
- Updated: 2026-05-02T13:18:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670488

```diff
@@ -0,0 +1,31 @@
+# Defence-in-depth exclusions for `npm pack` and `npm publish` from the repo
+# root. The canonical release pipeline runs `npm run build:release-archive`
+# first to stage a transformed copy of the repository under `.release-staging/`
+# (T-V05-013, ADR-0021, SPEC-V05-010), then packs from that staging dir — so
+# this file is the secondary safety net for an operator who packs the repo
+# directly without staging.
+#
+# `package.json#files` is the primary include allowlist. Anything not listed
+# there is already excluded by npm. The patterns below cover paths that COULD
+# end up in a packed archive if the `files` field were broadened by accident
+# or if a maintainer ran `npm pack` outside the release pipeline.
+#
+# When changing this file, also update:
+# - `package.json#files` (the canonical include list).
+# - `scripts/lib/release-archive-builder.ts` (build-time filter that produces
+#   the staged tree).
+# - `docs/release-package-contents.md` (the contract documentation).
+# - `tools/automation-registry.yml` (the automation inventory).
+
+# Numbered ADRs ship in the codebase only — the consumer's first ADR is
+# their own ADR-0001, not a continuation of ours (ADR-0021 §Decision.2,
+# SPEC-V05-010 assertion 1).
+docs/adr/[0-9][0-9][0-9][0-9]-*.md
```

Right — `package.json#files` precedence over top-level `.npmignore` makes the round-1 ADR exclusion a false defence. Addressed in commit `b13a57e`: dropped the `docs/adr/[0-9][0-9][0-9][0-9]-*.md` line and rewrote the header to call out the precedence rule. The actual defence is now `scripts/release-prepack-guard.mjs` (plain ESM so `npm pack ./.release-staging` runs it under bare `node` — the staged tree has no `node_modules` so `tsx` is unavailable), wired as `package.json#scripts.prepack`. The guard reads `package.json` at cwd; if `name !== "@luis85/agentic-workflow"` it exits 0 (no-op for downstream forks), else it requires the `.release-staging-marker` file at cwd. The marker is written by `build:release-archive` at the staged root, so `npm pack ./.release-staging` (which runs prepack from the staged dir's cwd) passes, but bare `npm pack` from the repo root fails closed before any tarball is produced. Marker is not in `package.json#files` so it does not ship in the tarball. 5 new spawn-based unit tests cover the guard logic (`tests/scripts/release-prepack-guard.test.ts`).

### Review Comment 3176673345

- Author: chatgpt-codex-connector[bot]
- Path: scripts/build-release-archive.ts
- Line: 82
- Commit: b13a57e90696b225f627eeefb34d6fed8ddd7d59
- Created: 2026-05-02T13:20:56Z
- Updated: 2026-05-02T13:20:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176673345

```diff
@@ -0,0 +1,157 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  const stdout = execSync("npm pack --dry-run --json", {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Avoid triggering prepack when listing pack files**

`enumerateFilesViaNpmPack()` invokes `npm pack --dry-run --json` from the repo root, but this commit also wires a root `prepack` guard in `package.json`; `npm pack --help` shows pack supports lifecycle scripts (and `--ignore-scripts`), and in practice this call now runs `scripts/release-prepack-guard.mjs` and exits 1 before any file list is returned. That makes `npm run build:release-archive` fail consistently, which also breaks release workflow step 5 (`.github/workflows/release.yml`) because it depends on this script succeeding.

Useful? React with 👍 / 👎.

### Review Comment 3176676441

- Author: Luis85
- Path: scripts/build-release-archive.ts
- Line: 82
- Commit: b13a57e90696b225f627eeefb34d6fed8ddd7d59
- Created: 2026-05-02T13:24:07Z
- Updated: 2026-05-02T13:24:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176676441

```diff
@@ -0,0 +1,157 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  const stdout = execSync("npm pack --dry-run --json", {
```

Real bug — round-2 introduced a chicken-and-egg dependency. Fixed in commit `208a200` by passing `--ignore-scripts` to the inner `npm pack --dry-run --json` enumeration call only. Bare `npm pack` from the repo root (no flag) still fails closed via the guard, so the round-2 defense is preserved. Verified locally end-to-end: (1) `npm run build:release-archive` produces an 826-file staged tree, (2) `npm pack ./.release-staging` (marker present in staged dir's cwd) succeeds, (3) Layer 2 `check:release-package-contents` against the extracted candidate exits 0 with zero diagnostics, (4) bare `npm pack` from repo root errors with the guard's helpful message pointing at `npm run build:release-archive && npm pack ./.release-staging`. Inline comment in `enumerateFilesViaNpmPack` records WHY `--ignore-scripts` is required so a future refactor cannot silently drop it.

### Review Comment 3176683832

- Author: chatgpt-codex-connector[bot]
- Path: package.json
- Line: 79
- Commit: 4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821
- Created: 2026-05-02T13:30:10Z
- Updated: 2026-05-02T13:30:10Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176683832

```diff
@@ -75,6 +75,8 @@
     "check:token-budget": "tsx scripts/check-token-budget.ts",
     "check:release-package-contents": "tsx scripts/check-release-package-contents.ts",
     "check:release-readiness": "tsx scripts/check-release-readiness.ts",
+    "build:release-archive": "tsx scripts/build-release-archive.ts",
+    "prepack": "node scripts/release-prepack-guard.mjs",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve repo-root pack/publish path for recovery runbook**

Adding a global `prepack` hook here makes every repo-root `npm pack`/`npm publish` fail unless `.release-staging-marker` exists, which breaks the documented manual recovery workflow in `docs/release-operator-guide.md` §7.1 (it still runs `npm pack --silent` and `npm publish` from a tag checkout). In the failure scenario that section is meant to handle (workflow publish/asset recovery), operators now hit this guard and cannot execute the runbook as written, so release recovery can be blocked.

Useful? React with 👍 / 👎.

### Review Comment 3176687384

- Author: Luis85
- Path: package.json
- Line: 79
- Commit: 4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821
- Created: 2026-05-02T13:33:00Z
- Updated: 2026-05-02T13:33:00Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176687384

```diff
@@ -75,6 +75,8 @@
     "check:token-budget": "tsx scripts/check-token-budget.ts",
     "check:release-package-contents": "tsx scripts/check-release-package-contents.ts",
     "check:release-readiness": "tsx scripts/check-release-readiness.ts",
+    "build:release-archive": "tsx scripts/build-release-archive.ts",
+    "prepack": "node scripts/release-prepack-guard.mjs",
```

Right — round-2 prepack guard would have blocked the §7.1 recovery runbook. Fixed in commit `4b4d009`. Rewrote §7.1 + §9 quick-reference: `npm ci` → `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `TARBALL=$(npm pack --silent ./.release-staging)` → `npm publish "${TARBALL}"`. Byte-equivalent to workflow step 5 + step 10. Inline comments in both blocks call out *why* bare `npm pack` from the repo root is blocked. Note: the runbook was already misleading even before the round-2 guard — bare `npm pack` would have shipped the 22 numbered ADRs in violation of ADR-0021 / SPEC-V05-010. The guard exposes that pre-existing inconsistency rather than introducing one.

### Review Comment 3176692588

- Author: chatgpt-codex-connector[bot]
- Path: scripts/build-release-archive.ts
- Line: 116
- Commit: 4b4d009b517ed63a56ed31956a9703862076d070
- Created: 2026-05-02T13:37:43Z
- Updated: 2026-05-02T13:37:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176692588

```diff
@@ -0,0 +1,165 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  //
+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`
+  // mode) runs the `prepack` lifecycle script, and this repo wires
+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally
+  // fails when invoked from the repo root (no `.release-staging-marker`).
+  // Without `--ignore-scripts` this enumeration would always exit 1 — the
+  // marker only exists *after* a successful build, but the build needs the
+  // file list to produce it (Codex P1 round-2 on PR #202).
+  const stdout = execSync("npm pack --dry-run --json --ignore-scripts", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+try {
+  assertSafeOutDir(parsed.outDir, repoRoot);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Honor --no-clean before enforcing clean-safety guard**

`build-release-archive` calls `assertSafeOutDir()` unconditionally, so `--no-clean` still fails on any existing non-empty directory without `.release-staging-marker`. This makes the advertised non-destructive mode unusable for legitimate reruns to an existing output directory, and the thrown message is self-contradictory because it recommends passing `--no-clean` even when that flag is already present. Gate the marker/non-empty rejection behind `cleanFirst` so the safety check only blocks actual recursive deletes.

Useful? React with 👍 / 👎.

### Review Comment 3176701584

- Author: Luis85
- Path: scripts/build-release-archive.ts
- Line: 116
- Commit: 4b4d009b517ed63a56ed31956a9703862076d070
- Created: 2026-05-02T13:43:58Z
- Updated: 2026-05-02T13:43:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176701584

```diff
@@ -0,0 +1,165 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  //
+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`
+  // mode) runs the `prepack` lifecycle script, and this repo wires
+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally
+  // fails when invoked from the repo root (no `.release-staging-marker`).
+  // Without `--ignore-scripts` this enumeration would always exit 1 — the
+  // marker only exists *after* a successful build, but the build needs the
+  // file list to produce it (Codex P1 round-2 on PR #202).
+  const stdout = execSync("npm pack --dry-run --json --ignore-scripts", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+try {
+  assertSafeOutDir(parsed.outDir, repoRoot);
```

Real semantic bug introduced by round-2 + round-4 — addressed in commit `a9adc3a`. `assertSafeOutDir` now takes `AssertSafeOutDirOptions.destructive` (default `true`). When `destructive: false` (the `--no-clean` path), only the absolute-path guards run (filesystem root, repo root, repo parent, user home, ancestors of repo root, non-directory paths). The `.git`-entry and non-empty-without-marker rejections skip because `--no-clean` is explicitly preserving the existing tree — exactly what the flag advertises. CLI passes `destructive: parsed.cleanFirst`. 4 new tests cover the non-destructive branch: passes a non-empty unmarked dir, passes a `.git`-containing dir, still rejects protected paths, still rejects a non-directory file. Test count: 263. Verify green. Also merged `origin/main` in this push (10 PRs landed since round-1) — `workflow-state.md` + `package-contract.md` conflicts resolved per `feedback_parallel_pr_conflicts.md` (merge not rebase). Round-5 is past the soft cap, but the round-4 P2 was a real semantic bug introduced by my own earlier rounds — necessary, not ping-pong.

### Review Comment 3176714627

- Author: chatgpt-codex-connector[bot]
- Path: scripts/build-release-archive.ts
- Line: 127
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Created: 2026-05-02T13:51:33Z
- Updated: 2026-05-02T13:51:33Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176714627

```diff
@@ -0,0 +1,169 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  //
+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`
+  // mode) runs the `prepack` lifecycle script, and this repo wires
+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally
+  // fails when invoked from the repo root (no `.release-staging-marker`).
+  // Without `--ignore-scripts` this enumeration would always exit 1 — the
+  // marker only exists *after* a successful build, but the build needs the
+  // file list to produce it (Codex P1 round-2 on PR #202).
+  const stdout = execSync("npm pack --dry-run --json --ignore-scripts", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+try {
+  // The `.git`-entry and non-empty-without-marker rejections only fire on
+  // the destructive (`cleanFirst`) path; absolute-path guards run on both
+  // paths. `--no-clean` then preserves whatever already lives in the dir
+  // (Codex P2 round-4 on PR #202).
+  assertSafeOutDir(parsed.outDir, repoRoot, { destructive: parsed.cleanFirst });
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {
+  fs.rmSync(parsed.outDir, { recursive: true, force: true });
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Prune stale files when `--no-clean` is used**

Skipping `fs.rmSync` in the `--no-clean` path leaves whatever was already in `outDir`, but the subsequent pack step still includes those leftovers because `package.json#files` whitelists whole directories like `docs/`. In practice this can silently re-ship removed content (e.g., an old `docs/adr/0001-*.md`) even though the current source tree no longer contains it, so reruns to an existing staging directory can produce an invalid release archive.

Useful? React with 👍 / 👎.

### Review Comment 3176720721

- Author: Luis85
- Path: scripts/build-release-archive.ts
- Line: 127
- Commit: a9adc3a318fee5f8a42d616f256b1e506091290e
- Created: 2026-05-02T13:56:06Z
- Updated: 2026-05-02T13:56:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176720721

```diff
@@ -0,0 +1,169 @@
+import fs from "node:fs";
+import path from "node:path";
+import { execSync } from "node:child_process";
+import { buildReleaseArchive } from "./lib/release-archive-builder.js";
+import { repoRoot, toPosix } from "./lib/repo.js";
+import { wantsJson } from "./lib/diagnostics.js";
+import { assertSafeOutDir, writeStagingMarker } from "./lib/release-staging-safety.js";
+
+/**
+ * CLI for the build-time release-archive transform (T-V05-013).
+ *
+ * Stages a transformed copy of the repository into a runner-local directory
+ * ready for `npm pack`. The transform satisfies the fresh-surface contract
+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping
+ * `docs/**\/*.md` page is replaced with the stub form from
+ * `release-stubify.ts`, every other file mirrors the codebase form.
+ *
+ * Usage:
+ *
+ * ```bash
+ * # default — stage under .release-staging in the repo root
+ * npm run build:release-archive
+ *
+ * # explicit output directory
+ * npm run build:release-archive -- --out /tmp/release-staging
+ *
+ * # JSON output for CI / agent consumption
+ * npm run build:release-archive -- --json
+ * ```
+ *
+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`
+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The
+ * single source of truth for "what ships" remains `package.json#files` —
+ * this script is only the transform layer.
+ */
+
+type ParsedArgs = {
+  outDir: string;
+  cleanFirst: boolean;
+};
+
+function parseArgs(argv: readonly string[]): ParsedArgs {
+  const defaults: ParsedArgs = {
+    outDir: path.join(repoRoot, ".release-staging"),
+    cleanFirst: true,
+  };
+
+  for (let i = 0; i < argv.length; i += 1) {
+    const arg = argv[i];
+    if (arg === "--out") {
+      const value = argv[i + 1];
+      if (value === undefined || value === "" || value.startsWith("--")) {
+        throw new Error("`--out` requires a non-empty directory path");
+      }
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      i += 1;
+      continue;
+    }
+    if (arg.startsWith("--out=")) {
+      const value = arg.slice("--out=".length);
+      if (value === "") throw new Error("`--out=` requires a non-empty directory path");
+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);
+      continue;
+    }
+    if (arg === "--no-clean") {
+      defaults.cleanFirst = false;
+      continue;
+    }
+    if (arg === "--json") continue; // recognised by wantsJson()
+  }
+
+  return defaults;
+}
+
+type NpmPackEntry = { path?: string };
+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;
+
+function enumerateFilesViaNpmPack(): string[] {
+  // Static literal command, no user input — safe to run via the platform shell
+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from
+  // execFileSync.
+  //
+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`
+  // mode) runs the `prepack` lifecycle script, and this repo wires
+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally
+  // fails when invoked from the repo root (no `.release-staging-marker`).
+  // Without `--ignore-scripts` this enumeration would always exit 1 — the
+  // marker only exists *after* a successful build, but the build needs the
+  // file list to produce it (Codex P1 round-2 on PR #202).
+  const stdout = execSync("npm pack --dry-run --json --ignore-scripts", {
+    cwd: repoRoot,
+    encoding: "utf8",
+    stdio: ["ignore", "pipe", "inherit"],
+  });
+  const parsed = JSON.parse(stdout) as NpmPackOutput;
+  if (!Array.isArray(parsed) || parsed.length === 0) {
+    throw new Error("`npm pack --dry-run --json` returned no packages");
+  }
+  const files = parsed[0].files ?? [];
+  return files
+    .map((entry) => entry.path)
+    .filter((p): p is string => typeof p === "string" && p.length > 0)
+    .map((p) => toPosix(p));
+}
+
+const heading = "build:release-archive";
+let parsed: ParsedArgs;
+try {
+  parsed = parseArgs(process.argv.slice(2));
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+try {
+  // The `.git`-entry and non-empty-without-marker rejections only fire on
+  // the destructive (`cleanFirst`) path; absolute-path guards run on both
+  // paths. `--no-clean` then preserves whatever already lives in the dir
+  // (Codex P2 round-4 on PR #202).
+  assertSafeOutDir(parsed.outDir, repoRoot, { destructive: parsed.cleanFirst });
+} catch (err) {
+  console.error(`${heading}: ${(err as Error).message}`);
+  process.exit(1);
+}
+
+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {
+  fs.rmSync(parsed.outDir, { recursive: true, force: true });
```

Right — `--no-clean` is fundamentally unsafe for this build because `package.json#files` whitelists whole directories. A deleted file left in the staging tree from a prior run silently ships in the next pack. There is no safe non-destructive semantic for a deterministic mirror of the file allowlist. **Fixed in commit `4cd0df3` by dropping `--no-clean` entirely.** CLI always cleans `outDir` before staging. `cleanFirst` field removed from `ParsedArgs`. `AssertSafeOutDirOptions.destructive` reverted from the lib (round-5 added it; the only caller no longer exists). The 4 round-5 tests for the non-destructive branch are removed. The round-4 P2 fix (round-5 commit) was the wrong layer — should have been "remove the flag" not "fix the marker check". Round-6 lands the right fix; the round-5 churn is documented in the implementation log for future reference. Test count 261 (4 removed, 2 inherited from `origin/main` merge); verify green.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
    "id": 3617854797,
    "node_id": "PR_kwDOSNUxQM7XpBVN",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
    "number": 202,
    "state": "closed",
    "locked": false,
    "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
    "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
    "created_at": "2026-05-02T12:57:36Z",
    "updated_at": "2026-05-02T14:03:55Z",
    "closed_at": "2026-05-02T14:03:53Z",
    "merged_at": "2026-05-02T14:03:53Z",
    "merge_commit_sha": "302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
    "head": {
      "label": "Luis85:fix/v05-defect-001-fresh-surface",
      "ref": "fix/v05-defect-001-fresh-surface",
      "sha": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "912657ebfa8cc86d8af2cc94b094cc2e25117c53",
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
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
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
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/202"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 7,
    "changed_files": 40,
    "additions": 2119,
    "deletions": 22
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363892895",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#issuecomment-4363892895",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
      "id": 4363892895,
      "node_id": "IC_kwDOSNUxQM8AAAABBBu4nw",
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
      "created_at": "2026-05-02T13:33:12Z",
      "updated_at": "2026-05-02T13:33:12Z",
      "body": "**Loop cap reached** (`feedback_pr_review_loop.md` soft cap = 3 rounds; this is round 4).\n\nSummary of all four rounds:\n\n| Round | Commit | Codex finding | Fix |\n|---|---|---|---|\n| R1 | `e336bd5` | P1 — destructive `--out` clean | `assertSafeOutDir` guard in new `scripts/lib/release-staging-safety.ts` |\n| R1 | `e336bd5` | P2 — `.npmignore` precedence false defense | New `scripts/release-prepack-guard.mjs` wired as `prepack`; `.npmignore` rewrite |\n| R2 | `b13a57e` | P1 — chicken-and-egg: prepack blocks build CLI | `--ignore-scripts` on inner `npm pack --dry-run --json` |\n| R3 | `208a200` | P1 — operator runbook §7.1 broken by guard | Rewrote §7.1 + §9 quick-reference to use `build:release-archive` + staged-tree pack |\n\nEach finding was a real bug, addressed end-to-end (code + tests + docs + spec artifacts). Test count: 209 baseline → 259 (50 new). Verify gate green at every push. End-to-end manually validated: build CLI → `npm pack ./.release-staging` → Layer 2 check exits 0 with zero diagnostics; bare `npm pack` from repo root fails closed via guard.\n\nContinuing past the soft cap because all remaining loop iterations would be incremental tightening of the same surface; the underlying problem (DEFECT-V05-001 / OQ-V05-003) is resolved on the technical surface. Re-requesting Codex review on `4b4d009`. If round-4 surfaces another P1, escalating to human reviewer per the loop discipline.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363892895/reactions",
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
      "id": 25095569364,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF18__1A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25095569364",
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
      "commit_id": "96ff77a3ae912a75757fa5332b064b8f0685d535",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/96ff77a3ae912a75757fa5332b064b8f0685d535",
      "created_at": "2026-05-02T15:46:50Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094547095,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGjTzs8AAAAF18Bmlw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094547095",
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
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T14:03:55Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094546860,
      "node_id": "CE_lADOSNUxQM8AAAABBGjTzs8AAAAF18BlrA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094546860",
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
      "created_at": "2026-05-02T14:03:53Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094546836,
      "node_id": "ME_lADOSNUxQM8AAAABBGjTzs8AAAAF18BllA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094546836",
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
      "event": "merged",
      "commit_id": "302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/302c4a6b0ff4b00c8896ee67bf22a6fd8df4e3a9",
      "created_at": "2026-05-02T14:03:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094477599,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF179XHw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094477599",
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
      "commit_id": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
      "created_at": "2026-05-02T13:55:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094342349,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF171GzQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094342349",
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
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a9adc3a318fee5f8a42d616f256b1e506091290e",
      "created_at": "2026-05-02T13:43:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094246530,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17vQgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094246530",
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
      "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4b4d009b517ed63a56ed31956a9703862076d070",
      "created_at": "2026-05-02T13:32:52Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094168161,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17qeYQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094168161",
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
      "commit_id": "208a2007ed151001d7e579a9e96133f02635c542",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/208a2007ed151001d7e579a9e96133f02635c542",
      "created_at": "2026-05-02T13:23:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25094114360,
      "node_id": "REFE_lADOSNUxQM8AAAABBGjTzs8AAAAF17nMOA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25094114360",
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
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/b13a57e90696b225f627eeefb34d6fed8ddd7d59",
      "created_at": "2026-05-02T13:17:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093947062,
      "node_id": "RFRE_lADOSNUxQM8AAAABBGjTzs8AAAAF17c-tg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093947062",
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
      "event": "ready_for_review",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T13:02:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
        "id": 4368946126,
        "node_id": "PR_kwDOSNUxQM7XpBVN",
        "number": 202,
        "title": "feat(v05): T-V05-013 strip-and-stubify automation",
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
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 1,
        "created_at": "2026-05-02T12:57:36Z",
        "updated_at": "2026-05-02T14:03:55Z",
        "closed_at": "2026-05-02T14:03:53Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/202",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/202.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/202.patch",
          "merged_at": "2026-05-02T14:03:53Z"
        },
        "body": "## Summary\n\n- **Resolves DEFECT-V05-001** from issue #90 §1 — the v0.5 release-blocker raised by PR #162's Stage 8 testing pass (22 numbered ADRs + multiple built-up docs shipping in the candidate archive). After this PR the candidate archive passes Layer 2 fresh-surface readiness with zero diagnostics.\n- **Closes OQ-V05-003 fully.** The strip-and-stubify packaging step is now automated; maintainers no longer strip manually using `docs/release-package-contents.md` as a checklist.\n- **Adds T-V05-013** as the new dev-owned task to `specs/version-0-5-plan/tasks.md`.\n\n## Why the build-time-transform path\n\nIssue #90 §1 named the resolution as \"Convert all shipping `docs/` pages to stub form per `templates/release-package-stub.md`\". Reading that as a direct rewrite of codebase docs is internally inconsistent: `docs/release-package-contents.md` line 40 says \"the codebase form remains as authored — maintainers reading the codebase see one shape, consumers receive another.\" The build-time transform is the only path that preserves both surfaces.\n\n`design.md` §\"Build-time transform pattern (T-V05-013)\" records the architecture and the rationale for the staged-tree shape over a `prepack` lifecycle hook (which would either need a paired `postpack` revert or commit stub form into the codebase).\n\n## What changed\n\n**New scripts**\n- `scripts/lib/release-stubify.ts` — pure single-doc transform. Synthesises frontmatter from path, preserves `# ` and `## ` headings, replaces bodies with `<!-- TODO:` markers, drops `### ` and deeper, ignores fenced code blocks for heading detection, normalises CRLF. Stable exports `STUB_FRONTMATTER_KEYS` and `STUB_TODO_MARKER` mirror the constants the Layer 2 check enforces, so any drift between transform output and assertion 3 fails tests.\n- `scripts/lib/release-archive-builder.ts` — orchestrator over the canonical `package.json#files` allowlist. Classifier returns `skip` for numbered ADRs, `copy` for the stub template itself (it _is_ the reference shape), `stubify` for every other `docs/**/*.md`, and `copy` for everything else. Idempotent across re-runs; rejects paths that escape the repo root.\n- `scripts/build-release-archive.ts` — CLI. Enumerates the file allowlist via `npm pack --dry-run --json` from the repo root (single source of truth: `package.json#files`), then dispatches each path to `buildReleaseArchive`. `--out <dir>`, `--no-clean`, `--json` flags.\n\n**Workflow wiring**\n- `.github/workflows/release.yml` step 5 now runs `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `npm pack ./.release-staging`. The tarball reflects the released form; Layer 2 readiness in step 6 asserts the contract against the extracted candidate.\n- Step 10 publishes the byte-identical staged tarball via `npm publish \"${TARBALL}\"` so the GitHub Packages version equals the GitHub Release asset attached in step 11. Publishing from the codebase form via bare `npm publish` would have bypassed the transform entirely.\n\n**Defence-in-depth**\n- `.npmignore` excludes `docs/adr/[0-9][0-9][0-9][0-9]-*.md`, `.worktrees/`, and `.release-staging/` so a maintainer running `npm pack` directly from the repo root (bypassing the build script) does not accidentally publish a built-up archive.\n- `.gitignore` excludes `.release-staging/` and the runner-only `npm-shrinkwrap.json`.\n\n**Spec artifacts**\n- `specs/version-0-5-plan/tasks.md` — T-V05-013 added.\n- `specs/version-0-5-plan/design.md` — new \"Build-time transform pattern\" subsection + two affected-surface rows.\n- `specs/version-0-5-plan/implementation-log.md` — T-V05-013 entry.\n- `specs/version-0-5-plan/test-report.md` §5 — DEFECT-V05-001 marked resolved on the technical surface.\n- `specs/version-0-5-plan/package-contract.md` §9 — OQ-V05-003 closed; change-log entry.\n- `specs/version-0-5-plan/workflow-state.md` — hand-off note.\n- `tools/automation-registry.yml` — `build:release-archive` entry added.\n- `docs/scripts/` — typedoc shells regenerated.\n\n## Test plan\n\n- [x] 19 unit tests on `scripts/lib/release-stubify.ts` (frontmatter shape, title derivation paths, folder derivation, description fallback, `entry_point` preservation, section heading preservation, code-block heading guard, CRLF, missing-section edge case, etc.).\n- [x] 13 unit tests on `scripts/lib/release-archive-builder.ts` (classifier per shape; mirror non-docs as-is; stubify docs; skip numbered ADRs; end-to-end build → Layer 2 check passes; intermediate dir creation; idempotency; written/skipped report; escape-path rejection).\n- [x] `npm run verify` green across all 18 gates (241 tests pass = 209 baseline + 32 new).\n- [x] End-to-end: `npm run build:release-archive` produces a 826-file staging dir with 22 numbered ADRs filtered. `npm pack ./.release-staging` produces a tarball whose extracted contents pass Layer 2 with zero diagnostics.\n- [ ] CI: actionlint + zizmor on the workflow change.\n- [ ] CI: full verify + link checks.\n\n## Out of scope (still needed before v0.5.0 ships)\n\n- **CLAR-V05-003** — whether the first publish should be draft / pre-release only. Owner: human decision.\n- **Operator-authorised remote `gh workflow run release.yml` dispatch.** Article IX requires explicit human authorisation.\n- **Stage 9 `/spec:review`** and **Stage 11 `/spec:retro`** for `specs/version-0-5-plan/`.\n\nThis PR clears the technical blocker. The remaining pickup items in issue #90 are decisions or operator-authorised actions, not dev work.\n\nRefs: #90, T-V05-013, DEFECT-V05-001, OQ-V05-003, SPEC-V05-010, ADR-0021, REQ-V05-005, REQ-V05-012",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/202/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4214986135,
      "node_id": "PRR_kwDOSNUxQM77O5WX",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `e336bd5fe4`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214986135",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214986135"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:06:15Z",
      "commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92"
    },
    {
      "id": 4214997640,
      "node_id": "PRR_kwDOSNUxQM77O8KI",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997640",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997640"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:18:04Z",
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59"
    },
    {
      "id": 4214997738,
      "node_id": "PRR_kwDOSNUxQM77O8Lq",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997738",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214997738"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:18:11Z",
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59"
    },
    {
      "id": 4214999679,
      "node_id": "PRR_kwDOSNUxQM77O8p_",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b13a57e906`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214999679",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4214999679"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:20:56Z",
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59"
    },
    {
      "id": 4215001820,
      "node_id": "PRR_kwDOSNUxQM77O9Lc",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215001820",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215001820"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:24:07Z",
      "commit_id": "208a2007ed151001d7e579a9e96133f02635c542"
    },
    {
      "id": 4215011023,
      "node_id": "PRR_kwDOSNUxQM77O_bP",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `208a2007ed`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215011023",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215011023"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:30:09Z",
      "commit_id": "208a2007ed151001d7e579a9e96133f02635c542"
    },
    {
      "id": 4215016055,
      "node_id": "PRR_kwDOSNUxQM77PAp3",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215016055",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215016055"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:33:00Z",
      "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070"
    },
    {
      "id": 4215023291,
      "node_id": "PRR_kwDOSNUxQM77PCa7",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4b4d009b51`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215023291",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215023291"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:37:43Z",
      "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070"
    },
    {
      "id": 4215034424,
      "node_id": "PRR_kwDOSNUxQM77PFI4",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215034424",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215034424"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:43:58Z",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e"
    },
    {
      "id": 4215052763,
      "node_id": "PRR_kwDOSNUxQM77PJnb",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `a9adc3a318`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215052763",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215052763"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:51:33Z",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e"
    },
    {
      "id": 4215063270,
      "node_id": "PRR_kwDOSNUxQM77PMLm",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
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
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215063270",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#pullrequestreview-4215063270"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "submitted_at": "2026-05-02T13:56:06Z",
      "commit_id": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658370",
      "pull_request_review_id": 4214986135,
      "id": 3176658370,
      "node_id": "PRRC_kwDOSNUxQM69V_XC",
      "diff_hunk": "@@ -0,0 +1,145 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  const stdout = execSync(\"npm pack --dry-run --json\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {\n+  fs.rmSync(parsed.outDir, { recursive: true, force: true });",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "original_commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Block destructive clean when `--out` targets repo paths**\n\nThe default `cleanFirst` path will recursively delete whatever `--out` resolves to, and there is no guard against `--out .`, `--out ..`, or another sensitive path. In those cases this can erase the repository (or worse) before packaging starts, which is a high-impact footgun for a single mistyped CLI invocation.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:06:15Z",
      "updated_at": "2026-05-02T13:06:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658370",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658370"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658370"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658370/reactions",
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
      "start_line": null,
      "original_start_line": 106,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 107,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 107,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658374",
      "pull_request_review_id": 4214986135,
      "id": 3176658374,
      "node_id": "PRRC_kwDOSNUxQM69V_XG",
      "diff_hunk": "@@ -0,0 +1,31 @@\n+# Defence-in-depth exclusions for `npm pack` and `npm publish` from the repo\n+# root. The canonical release pipeline runs `npm run build:release-archive`\n+# first to stage a transformed copy of the repository under `.release-staging/`\n+# (T-V05-013, ADR-0021, SPEC-V05-010), then packs from that staging dir — so\n+# this file is the secondary safety net for an operator who packs the repo\n+# directly without staging.\n+#\n+# `package.json#files` is the primary include allowlist. Anything not listed\n+# there is already excluded by npm. The patterns below cover paths that COULD\n+# end up in a packed archive if the `files` field were broadened by accident\n+# or if a maintainer ran `npm pack` outside the release pipeline.\n+#\n+# When changing this file, also update:\n+# - `package.json#files` (the canonical include list).\n+# - `scripts/lib/release-archive-builder.ts` (build-time filter that produces\n+#   the staged tree).\n+# - `docs/release-package-contents.md` (the contract documentation).\n+# - `tools/automation-registry.yml` (the automation inventory).\n+\n+# Numbered ADRs ship in the codebase only — the consumer's first ADR is\n+# their own ADR-0001, not a continuation of ours (ADR-0021 §Decision.2,\n+# SPEC-V05-010 assertion 1).\n+docs/adr/[0-9][0-9][0-9][0-9]-*.md",
      "path": ".npmignore",
      "commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
      "original_commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Don’t rely on `.npmignore` to filter files in `files` allowlist**\n\nThis exclusion does not actually protect `npm pack` from shipping numbered ADRs when run at repo root, because `package.json#files` already includes `docs/` and npm does not let top-level `.npmignore` remove files that are explicitly included by the `files` field. As a result, the advertised defense-in-depth path still publishes ADR files if someone bypasses the staging script.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:06:15Z",
      "updated_at": "2026-05-02T13:06:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658374",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658374"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176658374"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176658374/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 23,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670366",
      "pull_request_review_id": 4214997640,
      "id": 3176670366,
      "node_id": "PRRC_kwDOSNUxQM69WCSe",
      "diff_hunk": "@@ -0,0 +1,145 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  const stdout = execSync(\"npm pack --dry-run --json\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {\n+  fs.rmSync(parsed.outDir, { recursive: true, force: true });",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "original_commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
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
      "body": "Addressed in commit `b13a57e`. New `scripts/lib/release-staging-safety.ts` exports `assertSafeOutDir(outDir, repoRoot)` called before `fs.rmSync` at `scripts/build-release-archive.ts:113`. Rejects (in order): filesystem root, user home, repo root, repo parent, any ancestor of the repo root, an existing path that is not a directory, an existing directory containing a `.git` entry, and any non-empty existing directory that lacks the `.release-staging-marker` file. Empty directories, non-existent paths, and previously-staged dirs (marker present) all pass. 13 new unit tests cover every branch (`tests/scripts/release-staging-safety.test.ts`).",
      "created_at": "2026-05-02T13:18:04Z",
      "updated_at": "2026-05-02T13:18:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670366",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670366"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670366"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670366/reactions",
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
      "start_line": null,
      "original_start_line": 106,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 107,
      "side": "RIGHT",
      "in_reply_to_id": 3176658370,
      "author_association": "OWNER",
      "original_position": 107,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670488",
      "pull_request_review_id": 4214997738,
      "id": 3176670488,
      "node_id": "PRRC_kwDOSNUxQM69WCUY",
      "diff_hunk": "@@ -0,0 +1,31 @@\n+# Defence-in-depth exclusions for `npm pack` and `npm publish` from the repo\n+# root. The canonical release pipeline runs `npm run build:release-archive`\n+# first to stage a transformed copy of the repository under `.release-staging/`\n+# (T-V05-013, ADR-0021, SPEC-V05-010), then packs from that staging dir — so\n+# this file is the secondary safety net for an operator who packs the repo\n+# directly without staging.\n+#\n+# `package.json#files` is the primary include allowlist. Anything not listed\n+# there is already excluded by npm. The patterns below cover paths that COULD\n+# end up in a packed archive if the `files` field were broadened by accident\n+# or if a maintainer ran `npm pack` outside the release pipeline.\n+#\n+# When changing this file, also update:\n+# - `package.json#files` (the canonical include list).\n+# - `scripts/lib/release-archive-builder.ts` (build-time filter that produces\n+#   the staged tree).\n+# - `docs/release-package-contents.md` (the contract documentation).\n+# - `tools/automation-registry.yml` (the automation inventory).\n+\n+# Numbered ADRs ship in the codebase only — the consumer's first ADR is\n+# their own ADR-0001, not a continuation of ours (ADR-0021 §Decision.2,\n+# SPEC-V05-010 assertion 1).\n+docs/adr/[0-9][0-9][0-9][0-9]-*.md",
      "path": ".npmignore",
      "commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
      "original_commit_id": "e336bd5fe4e8ebfe2a63aa38dc612ce07d89ff92",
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
      "body": "Right — `package.json#files` precedence over top-level `.npmignore` makes the round-1 ADR exclusion a false defence. Addressed in commit `b13a57e`: dropped the `docs/adr/[0-9][0-9][0-9][0-9]-*.md` line and rewrote the header to call out the precedence rule. The actual defence is now `scripts/release-prepack-guard.mjs` (plain ESM so `npm pack ./.release-staging` runs it under bare `node` — the staged tree has no `node_modules` so `tsx` is unavailable), wired as `package.json#scripts.prepack`. The guard reads `package.json` at cwd; if `name !== \"@luis85/agentic-workflow\"` it exits 0 (no-op for downstream forks), else it requires the `.release-staging-marker` file at cwd. The marker is written by `build:release-archive` at the staged root, so `npm pack ./.release-staging` (which runs prepack from the staged dir's cwd) passes, but bare `npm pack` from the repo root fails closed before any tarball is produced. Marker is not in `package.json#files` so it does not ship in the tarball. 5 new spawn-based unit tests cover the guard logic (`tests/scripts/release-prepack-guard.test.ts`).",
      "created_at": "2026-05-02T13:18:11Z",
      "updated_at": "2026-05-02T13:18:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670488",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670488"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176670488"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176670488/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 23,
      "side": "RIGHT",
      "in_reply_to_id": 3176658374,
      "author_association": "OWNER",
      "original_position": 23,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176673345",
      "pull_request_review_id": 4214999679,
      "id": 3176673345,
      "node_id": "PRRC_kwDOSNUxQM69WDBB",
      "diff_hunk": "@@ -0,0 +1,157 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  const stdout = execSync(\"npm pack --dry-run --json\", {",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
      "original_commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Avoid triggering prepack when listing pack files**\n\n`enumerateFilesViaNpmPack()` invokes `npm pack --dry-run --json` from the repo root, but this commit also wires a root `prepack` guard in `package.json`; `npm pack --help` shows pack supports lifecycle scripts (and `--ignore-scripts`), and in practice this call now runs `scripts/release-prepack-guard.mjs` and exits 1 before any file list is returned. That makes `npm run build:release-archive` fail consistently, which also breaks release workflow step 5 (`.github/workflows/release.yml`) because it depends on this script succeeding.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:20:56Z",
      "updated_at": "2026-05-02T13:20:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176673345",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176673345"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176673345"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176673345/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 82,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 82,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176676441",
      "pull_request_review_id": 4215001820,
      "id": 3176676441,
      "node_id": "PRRC_kwDOSNUxQM69WDxZ",
      "diff_hunk": "@@ -0,0 +1,157 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  const stdout = execSync(\"npm pack --dry-run --json\", {",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
      "original_commit_id": "b13a57e90696b225f627eeefb34d6fed8ddd7d59",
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
      "body": "Real bug — round-2 introduced a chicken-and-egg dependency. Fixed in commit `208a200` by passing `--ignore-scripts` to the inner `npm pack --dry-run --json` enumeration call only. Bare `npm pack` from the repo root (no flag) still fails closed via the guard, so the round-2 defense is preserved. Verified locally end-to-end: (1) `npm run build:release-archive` produces an 826-file staged tree, (2) `npm pack ./.release-staging` (marker present in staged dir's cwd) succeeds, (3) Layer 2 `check:release-package-contents` against the extracted candidate exits 0 with zero diagnostics, (4) bare `npm pack` from repo root errors with the guard's helpful message pointing at `npm run build:release-archive && npm pack ./.release-staging`. Inline comment in `enumerateFilesViaNpmPack` records WHY `--ignore-scripts` is required so a future refactor cannot silently drop it.",
      "created_at": "2026-05-02T13:24:07Z",
      "updated_at": "2026-05-02T13:24:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176676441",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176676441"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176676441"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176676441/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 82,
      "side": "RIGHT",
      "in_reply_to_id": 3176673345,
      "author_association": "OWNER",
      "original_position": 82,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176683832",
      "pull_request_review_id": 4215011023,
      "id": 3176683832,
      "node_id": "PRRC_kwDOSNUxQM69WFk4",
      "diff_hunk": "@@ -75,6 +75,8 @@\n     \"check:token-budget\": \"tsx scripts/check-token-budget.ts\",\n     \"check:release-package-contents\": \"tsx scripts/check-release-package-contents.ts\",\n     \"check:release-readiness\": \"tsx scripts/check-release-readiness.ts\",\n+    \"build:release-archive\": \"tsx scripts/build-release-archive.ts\",\n+    \"prepack\": \"node scripts/release-prepack-guard.mjs\",",
      "path": "package.json",
      "commit_id": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
      "original_commit_id": "208a2007ed151001d7e579a9e96133f02635c542",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Preserve repo-root pack/publish path for recovery runbook**\n\nAdding a global `prepack` hook here makes every repo-root `npm pack`/`npm publish` fail unless `.release-staging-marker` exists, which breaks the documented manual recovery workflow in `docs/release-operator-guide.md` §7.1 (it still runs `npm pack --silent` and `npm publish` from a tag checkout). In the failure scenario that section is meant to handle (workflow publish/asset recovery), operators now hit this guard and cannot execute the runbook as written, so release recovery can be blocked.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:30:10Z",
      "updated_at": "2026-05-02T13:30:10Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176683832",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176683832"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176683832"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176683832/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 79,
      "original_line": 79,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 5,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176687384",
      "pull_request_review_id": 4215016055,
      "id": 3176687384,
      "node_id": "PRRC_kwDOSNUxQM69WGcY",
      "diff_hunk": "@@ -75,6 +75,8 @@\n     \"check:token-budget\": \"tsx scripts/check-token-budget.ts\",\n     \"check:release-package-contents\": \"tsx scripts/check-release-package-contents.ts\",\n     \"check:release-readiness\": \"tsx scripts/check-release-readiness.ts\",\n+    \"build:release-archive\": \"tsx scripts/build-release-archive.ts\",\n+    \"prepack\": \"node scripts/release-prepack-guard.mjs\",",
      "path": "package.json",
      "commit_id": "4cd0df3c888ea92c78b0cda2cf3b6cde5cbb0821",
      "original_commit_id": "208a2007ed151001d7e579a9e96133f02635c542",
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
      "body": "Right — round-2 prepack guard would have blocked the §7.1 recovery runbook. Fixed in commit `4b4d009`. Rewrote §7.1 + §9 quick-reference: `npm ci` → `cp package-lock.json npm-shrinkwrap.json` → `npm run build:release-archive -- --out .release-staging` → `TARBALL=$(npm pack --silent ./.release-staging)` → `npm publish \"${TARBALL}\"`. Byte-equivalent to workflow step 5 + step 10. Inline comments in both blocks call out *why* bare `npm pack` from the repo root is blocked. Note: the runbook was already misleading even before the round-2 guard — bare `npm pack` would have shipped the 22 numbered ADRs in violation of ADR-0021 / SPEC-V05-010. The guard exposes that pre-existing inconsistency rather than introducing one.",
      "created_at": "2026-05-02T13:33:00Z",
      "updated_at": "2026-05-02T13:33:00Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176687384",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176687384"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176687384"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176687384/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": 79,
      "original_line": 79,
      "side": "RIGHT",
      "in_reply_to_id": 3176683832,
      "author_association": "OWNER",
      "original_position": 5,
      "position": 5,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176692588",
      "pull_request_review_id": 4215023291,
      "id": 3176692588,
      "node_id": "PRRC_kwDOSNUxQM69WHts",
      "diff_hunk": "@@ -0,0 +1,165 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  //\n+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`\n+  // mode) runs the `prepack` lifecycle script, and this repo wires\n+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally\n+  // fails when invoked from the repo root (no `.release-staging-marker`).\n+  // Without `--ignore-scripts` this enumeration would always exit 1 — the\n+  // marker only exists *after* a successful build, but the build needs the\n+  // file list to produce it (Codex P1 round-2 on PR #202).\n+  const stdout = execSync(\"npm pack --dry-run --json --ignore-scripts\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+try {\n+  assertSafeOutDir(parsed.outDir, repoRoot);",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
      "original_commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Honor --no-clean before enforcing clean-safety guard**\n\n`build-release-archive` calls `assertSafeOutDir()` unconditionally, so `--no-clean` still fails on any existing non-empty directory without `.release-staging-marker`. This makes the advertised non-destructive mode unusable for legitimate reruns to an existing output directory, and the thrown message is self-contradictory because it recommends passing `--no-clean` even when that flag is already present. Gate the marker/non-empty rejection behind `cleanFirst` so the safety check only blocks actual recursive deletes.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:37:43Z",
      "updated_at": "2026-05-02T13:37:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176692588",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176692588"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176692588"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176692588/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 116,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 116,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176701584",
      "pull_request_review_id": 4215034424,
      "id": 3176701584,
      "node_id": "PRRC_kwDOSNUxQM69WJ6Q",
      "diff_hunk": "@@ -0,0 +1,165 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  //\n+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`\n+  // mode) runs the `prepack` lifecycle script, and this repo wires\n+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally\n+  // fails when invoked from the repo root (no `.release-staging-marker`).\n+  // Without `--ignore-scripts` this enumeration would always exit 1 — the\n+  // marker only exists *after* a successful build, but the build needs the\n+  // file list to produce it (Codex P1 round-2 on PR #202).\n+  const stdout = execSync(\"npm pack --dry-run --json --ignore-scripts\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+try {\n+  assertSafeOutDir(parsed.outDir, repoRoot);",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
      "original_commit_id": "4b4d009b517ed63a56ed31956a9703862076d070",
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
      "body": "Real semantic bug introduced by round-2 + round-4 — addressed in commit `a9adc3a`. `assertSafeOutDir` now takes `AssertSafeOutDirOptions.destructive` (default `true`). When `destructive: false` (the `--no-clean` path), only the absolute-path guards run (filesystem root, repo root, repo parent, user home, ancestors of repo root, non-directory paths). The `.git`-entry and non-empty-without-marker rejections skip because `--no-clean` is explicitly preserving the existing tree — exactly what the flag advertises. CLI passes `destructive: parsed.cleanFirst`. 4 new tests cover the non-destructive branch: passes a non-empty unmarked dir, passes a `.git`-containing dir, still rejects protected paths, still rejects a non-directory file. Test count: 263. Verify green. Also merged `origin/main` in this push (10 PRs landed since round-1) — `workflow-state.md` + `package-contract.md` conflicts resolved per `feedback_parallel_pr_conflicts.md` (merge not rebase). Round-5 is past the soft cap, but the round-4 P2 was a real semantic bug introduced by my own earlier rounds — necessary, not ping-pong.",
      "created_at": "2026-05-02T13:43:58Z",
      "updated_at": "2026-05-02T13:43:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176701584",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176701584"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176701584"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176701584/reactions",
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
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 116,
      "side": "RIGHT",
      "in_reply_to_id": 3176692588,
      "author_association": "OWNER",
      "original_position": 116,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176714627",
      "pull_request_review_id": 4215052763,
      "id": 3176714627,
      "node_id": "PRRC_kwDOSNUxQM69WNGD",
      "diff_hunk": "@@ -0,0 +1,169 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  //\n+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`\n+  // mode) runs the `prepack` lifecycle script, and this repo wires\n+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally\n+  // fails when invoked from the repo root (no `.release-staging-marker`).\n+  // Without `--ignore-scripts` this enumeration would always exit 1 — the\n+  // marker only exists *after* a successful build, but the build needs the\n+  // file list to produce it (Codex P1 round-2 on PR #202).\n+  const stdout = execSync(\"npm pack --dry-run --json --ignore-scripts\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+try {\n+  // The `.git`-entry and non-empty-without-marker rejections only fire on\n+  // the destructive (`cleanFirst`) path; absolute-path guards run on both\n+  // paths. `--no-clean` then preserves whatever already lives in the dir\n+  // (Codex P2 round-4 on PR #202).\n+  assertSafeOutDir(parsed.outDir, repoRoot, { destructive: parsed.cleanFirst });\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {\n+  fs.rmSync(parsed.outDir, { recursive: true, force: true });",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "original_commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Prune stale files when `--no-clean` is used**\n\nSkipping `fs.rmSync` in the `--no-clean` path leaves whatever was already in `outDir`, but the subsequent pack step still includes those leftovers because `package.json#files` whitelists whole directories like `docs/`. In practice this can silently re-ship removed content (e.g., an old `docs/adr/0001-*.md`) even though the current source tree no longer contains it, so reruns to an existing staging directory can produce an invalid release archive.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T13:51:33Z",
      "updated_at": "2026-05-02T13:51:33Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176714627",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176714627"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176714627"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176714627/reactions",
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
      "start_line": null,
      "original_start_line": 126,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 127,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 127,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176720721",
      "pull_request_review_id": 4215063270,
      "id": 3176720721,
      "node_id": "PRRC_kwDOSNUxQM69WOlR",
      "diff_hunk": "@@ -0,0 +1,169 @@\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import { execSync } from \"node:child_process\";\n+import { buildReleaseArchive } from \"./lib/release-archive-builder.js\";\n+import { repoRoot, toPosix } from \"./lib/repo.js\";\n+import { wantsJson } from \"./lib/diagnostics.js\";\n+import { assertSafeOutDir, writeStagingMarker } from \"./lib/release-staging-safety.js\";\n+\n+/**\n+ * CLI for the build-time release-archive transform (T-V05-013).\n+ *\n+ * Stages a transformed copy of the repository into a runner-local directory\n+ * ready for `npm pack`. The transform satisfies the fresh-surface contract\n+ * (ADR-0021 / SPEC-V05-010): numbered ADRs are filtered, every shipping\n+ * `docs/**\\/*.md` page is replaced with the stub form from\n+ * `release-stubify.ts`, every other file mirrors the codebase form.\n+ *\n+ * Usage:\n+ *\n+ * ```bash\n+ * # default — stage under .release-staging in the repo root\n+ * npm run build:release-archive\n+ *\n+ * # explicit output directory\n+ * npm run build:release-archive -- --out /tmp/release-staging\n+ *\n+ * # JSON output for CI / agent consumption\n+ * npm run build:release-archive -- --json\n+ * ```\n+ *\n+ * The CLI computes the file allowlist by running `npm pack --dry-run --json`\n+ * from `repoRoot`, then dispatches each path to `buildReleaseArchive`. The\n+ * single source of truth for \"what ships\" remains `package.json#files` —\n+ * this script is only the transform layer.\n+ */\n+\n+type ParsedArgs = {\n+  outDir: string;\n+  cleanFirst: boolean;\n+};\n+\n+function parseArgs(argv: readonly string[]): ParsedArgs {\n+  const defaults: ParsedArgs = {\n+    outDir: path.join(repoRoot, \".release-staging\"),\n+    cleanFirst: true,\n+  };\n+\n+  for (let i = 0; i < argv.length; i += 1) {\n+    const arg = argv[i];\n+    if (arg === \"--out\") {\n+      const value = argv[i + 1];\n+      if (value === undefined || value === \"\" || value.startsWith(\"--\")) {\n+        throw new Error(\"`--out` requires a non-empty directory path\");\n+      }\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      i += 1;\n+      continue;\n+    }\n+    if (arg.startsWith(\"--out=\")) {\n+      const value = arg.slice(\"--out=\".length);\n+      if (value === \"\") throw new Error(\"`--out=` requires a non-empty directory path\");\n+      defaults.outDir = path.isAbsolute(value) ? value : path.resolve(repoRoot, value);\n+      continue;\n+    }\n+    if (arg === \"--no-clean\") {\n+      defaults.cleanFirst = false;\n+      continue;\n+    }\n+    if (arg === \"--json\") continue; // recognised by wantsJson()\n+  }\n+\n+  return defaults;\n+}\n+\n+type NpmPackEntry = { path?: string };\n+type NpmPackOutput = Array<{ files?: NpmPackEntry[] }>;\n+\n+function enumerateFilesViaNpmPack(): string[] {\n+  // Static literal command, no user input — safe to run via the platform shell\n+  // so the npm `.cmd` shim resolves on Windows without an EINVAL spawn from\n+  // execFileSync.\n+  //\n+  // `--ignore-scripts` is REQUIRED here: `npm pack` (even in `--dry-run`\n+  // mode) runs the `prepack` lifecycle script, and this repo wires\n+  // `prepack` to `scripts/release-prepack-guard.mjs` which intentionally\n+  // fails when invoked from the repo root (no `.release-staging-marker`).\n+  // Without `--ignore-scripts` this enumeration would always exit 1 — the\n+  // marker only exists *after* a successful build, but the build needs the\n+  // file list to produce it (Codex P1 round-2 on PR #202).\n+  const stdout = execSync(\"npm pack --dry-run --json --ignore-scripts\", {\n+    cwd: repoRoot,\n+    encoding: \"utf8\",\n+    stdio: [\"ignore\", \"pipe\", \"inherit\"],\n+  });\n+  const parsed = JSON.parse(stdout) as NpmPackOutput;\n+  if (!Array.isArray(parsed) || parsed.length === 0) {\n+    throw new Error(\"`npm pack --dry-run --json` returned no packages\");\n+  }\n+  const files = parsed[0].files ?? [];\n+  return files\n+    .map((entry) => entry.path)\n+    .filter((p): p is string => typeof p === \"string\" && p.length > 0)\n+    .map((p) => toPosix(p));\n+}\n+\n+const heading = \"build:release-archive\";\n+let parsed: ParsedArgs;\n+try {\n+  parsed = parseArgs(process.argv.slice(2));\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+try {\n+  // The `.git`-entry and non-empty-without-marker rejections only fire on\n+  // the destructive (`cleanFirst`) path; absolute-path guards run on both\n+  // paths. `--no-clean` then preserves whatever already lives in the dir\n+  // (Codex P2 round-4 on PR #202).\n+  assertSafeOutDir(parsed.outDir, repoRoot, { destructive: parsed.cleanFirst });\n+} catch (err) {\n+  console.error(`${heading}: ${(err as Error).message}`);\n+  process.exit(1);\n+}\n+\n+if (parsed.cleanFirst && fs.existsSync(parsed.outDir)) {\n+  fs.rmSync(parsed.outDir, { recursive: true, force: true });",
      "path": "scripts/build-release-archive.ts",
      "commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
      "original_commit_id": "a9adc3a318fee5f8a42d616f256b1e506091290e",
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
      "body": "Right — `--no-clean` is fundamentally unsafe for this build because `package.json#files` whitelists whole directories. A deleted file left in the staging tree from a prior run silently ships in the next pack. There is no safe non-destructive semantic for a deterministic mirror of the file allowlist. **Fixed in commit `4cd0df3` by dropping `--no-clean` entirely.** CLI always cleans `outDir` before staging. `cleanFirst` field removed from `ParsedArgs`. `AssertSafeOutDirOptions.destructive` reverted from the lib (round-5 added it; the only caller no longer exists). The 4 round-5 tests for the non-destructive branch are removed. The round-4 P2 fix (round-5 commit) was the wrong layer — should have been \"remove the flag\" not \"fix the marker check\". Round-6 lands the right fix; the round-5 churn is documented in the implementation log for future reference. Test count 261 (4 removed, 2 inherited from `origin/main` merge); verify green.",
      "created_at": "2026-05-02T13:56:06Z",
      "updated_at": "2026-05-02T13:56:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176720721",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176720721"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/202#discussion_r3176720721"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/202"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176720721/reactions",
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
      "start_line": null,
      "original_start_line": 126,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 127,
      "side": "RIGHT",
      "in_reply_to_id": 3176714627,
      "author_association": "OWNER",
      "original_position": 127,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
