---
number: 274
kind: issue
type: issue
type_locked: false
title: "feat(workflow): adopt issue-first interaction model"
aliases:
  - "feat(workflow): adopt issue-first interaction model"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/274
author: Luis85
labels:
  - enhancement
  - track:specorator-improvement
  - depth:standard
  - status:ready-for-spec
  - roadmap:issue-draft-track
milestone: null
assignees: []
created_at: 2026-05-03T18:02:05Z
updated_at: 2026-05-05T18:49:44Z
closed_at: 2026-05-03T20:51:20Z
comments_count: 0
events_count: 9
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
  - track:specorator-improvement
  - depth:standard
  - status:ready-for-spec
  - roadmap:issue-draft-track
  - kind/issue
  - type/issue
  - status/cancelled
---

# feat(workflow): adopt issue-first interaction model

Source: https://github.com/Luis85/agentic-workflow/issues/274

## Body

## Problem or gap

The current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.

In recent runs we learned that the natural human flow is:

1. Open a GitHub issue describing the problem and ideas.
2. Iterate on the issue (comments, edits, label changes).
3. Once the issue is "ready", a draft PR + worktree + spec workflow are spun up.
4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.

We need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.

## Proposed solution

Add an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.

### Scope

**Issue templates** (`.github/ISSUE_TEMPLATE/`)
- Replace thin Markdown templates with YAML form templates:
  - `spec-feature.yml`
  - `spec-bug.yml`
  - `spec-spike.yml`
- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.
- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.
- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.
- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.

**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)
- Canonical labels (idempotent `gh label create --force`):
  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`
  - `depth:standard`, `depth:lean`, `depth:spike`
  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`
  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`
- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).

**Slash command overload** (`/spec:start`)
- `<issue-number>` form: read issue body + labels via `gh issue view`, then:
  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.
  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.
  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.
  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.
  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).
  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.
  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.
  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.
- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.

**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)
- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.
- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.
- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.

**Sentinel block contract** (R6, R7, R16)
- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.
- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.
- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.
- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.

**Status label lifecycle** (R17)
- Helper script (above) syncs from `workflow-state.status`:
  - `active` → `status:in-progress`
  - `paused` → `status:paused`
  - `blocked` → `status:blocked`
  - `done` → `status:done`
- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user "ready" trigger).

**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)
- Single-slice (default): placeholder PR carries the work end-to-end.
- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.
- Reviewer sees per-slice diffs in isolation + final integration diff.

**Issue ↔ workflow lifecycle decoupling** (R19)
- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.
- Closing the issue does not block stage dispatch. Helper logs "mirror sync skipped" and proceeds.
- `/spec:retro` always runs (constitution Article X).

**Workflow-state schema** (`templates/workflow-state-template.md`)
- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.

**Documentation**
- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.
- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.

**Memory rule**
- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.

**ADR**
- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:
  - Ready signal = `status:ready-for-spec` label.
  - Trigger action = `/spec:start <issue-number>`.
  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.
  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.
  - `track:discovery` integration deferred to a follow-up.

### Out of scope

- Changes to the 11 stages, stage agents, or the artifacts they produce.
- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.
- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.
- Discovery track integration (R3 — follow-up issue).

## Alternatives considered

1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.
2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.
3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.
4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.

## Resolved decisions (grill — 2026-05-03)

| ID | Decision | Rationale |
|----|----------|-----------|
| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |
| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |
| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |
| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |
| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |
| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |
| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |
| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |
| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |
| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |
| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |
| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |
| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |
| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |
| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |
| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |
| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |
| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |
| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |
| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |

## Does this touch the constitution? (`memory/constitution.md`)

- [ ] Yes — an ADR will be needed before implementation
- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.

## Acceptance criteria (sketch — formalised in Stage 3)

- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.
- The 11-stage workflow runs unchanged from `/spec:idea` onward.
- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.
- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.
- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.
- `/spec:start <n>` against a malformed issue body fails with a helpful error.
- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.
- Closing the issue does not block stage dispatch.
- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.

## Dogfood plan

Land via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25189851277,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF3W6gjQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189851277",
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
    "created_at": "2026-05-05T18:49:44Z",
    "label": {
      "name": "roadmap:issue-draft-track",
      "color": "22d3ee"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25112447165,
    "node_id": "CE_lADOSNUxQM8AAAABBJ_klc8AAAAF2NGIvQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112447165",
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
    "created_at": "2026-05-03T20:51:21Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111905405,
    "node_id": "REFE_lADOSNUxQM8AAAABBJ_klc8AAAAF2MlEfQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111905405",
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
    "commit_id": "a6062121c93273d445301ea85b8331bcc42e78e8",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a6062121c93273d445301ea85b8331bcc42e78e8",
    "created_at": "2026-05-03T20:04:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111061163,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2Lxiqw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111061163",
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
    "created_at": "2026-05-03T18:43:55Z",
    "label": {
      "name": "status:ready-for-spec",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25111061141,
    "node_id": "UNLE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LxilQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111061141",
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
    "event": "unlabeled",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-03T18:43:55Z",
    "label": {
      "name": "status:draft",
      "color": "C5DEF5"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110629271,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLlw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629271",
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
    "created_at": "2026-05-03T18:02:07Z",
    "label": {
      "name": "status:draft",
      "color": "C5DEF5"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110629250,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLgg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629250",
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
    "created_at": "2026-05-03T18:02:07Z",
    "label": {
      "name": "depth:standard",
      "color": "1D76DB"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110629229,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLbQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629229",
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
    "created_at": "2026-05-03T18:02:07Z",
    "label": {
      "name": "track:specorator-improvement",
      "color": "0E8A16"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
      "performed_via_github_app": null,
      "state_reason": "completed",
      "pinned_comment": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110629210,
    "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLWg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629210",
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
    "created_at": "2026-05-03T18:02:06Z",
    "label": {
      "name": "enhancement",
      "color": "a2eeef"
    },
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
      "id": 4372554901,
      "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
      "number": 274,
      "title": "feat(workflow): adopt issue-first interaction model",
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
          "id": 10853948731,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
          "name": "track:specorator-improvement",
          "color": "0E8A16",
          "default": false,
          "description": "Improvement to the Specorator template itself"
        },
        {
          "id": 10853948774,
          "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
          "name": "depth:standard",
          "color": "1D76DB",
          "default": false,
          "description": "Standard depth — all 11 lifecycle stages"
        },
        {
          "id": 10854188353,
          "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
          "name": "status:ready-for-spec",
          "color": "0E8A16",
          "default": false,
          "description": "Issue iteration complete; ready for /spec:start <n>"
        },
        {
          "id": 10872207631,
          "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
          "name": "roadmap:issue-draft-track",
          "color": "22d3ee",
          "default": false,
          "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
        }
      ],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 0,
      "created_at": "2026-05-03T18:02:05Z",
      "updated_at": "2026-05-05T18:49:44Z",
      "closed_at": "2026-05-03T20:51:20Z",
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
      "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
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
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
    "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
    "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
    "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
    "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
    "id": 4372554901,
    "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
    "number": 274,
    "title": "feat(workflow): adopt issue-first interaction model",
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
        "id": 10853948731,
        "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
        "name": "track:specorator-improvement",
        "color": "0E8A16",
        "default": false,
        "description": "Improvement to the Specorator template itself"
      },
      {
        "id": 10853948774,
        "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
        "name": "depth:standard",
        "color": "1D76DB",
        "default": false,
        "description": "Standard depth — all 11 lifecycle stages"
      },
      {
        "id": 10854188353,
        "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
        "name": "status:ready-for-spec",
        "color": "0E8A16",
        "default": false,
        "description": "Issue iteration complete; ready for /spec:start <n>"
      },
      {
        "id": 10872207631,
        "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee",
        "default": false,
        "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
      }
    ],
    "state": "closed",
    "locked": false,
    "assignees": [],
    "milestone": null,
    "comments": 0,
    "created_at": "2026-05-03T18:02:05Z",
    "updated_at": "2026-05-05T18:49:44Z",
    "closed_at": "2026-05-03T20:51:20Z",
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
    "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
    "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
    "performed_via_github_app": null,
    "state_reason": "completed",
    "pinned_comment": null
  },
  "comments": [],
  "events": [
    {
      "id": 25189851277,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF3W6gjQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25189851277",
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
      "created_at": "2026-05-05T18:49:44Z",
      "label": {
        "name": "roadmap:issue-draft-track",
        "color": "22d3ee"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25112447165,
      "node_id": "CE_lADOSNUxQM8AAAABBJ_klc8AAAAF2NGIvQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25112447165",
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
      "created_at": "2026-05-03T20:51:21Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111905405,
      "node_id": "REFE_lADOSNUxQM8AAAABBJ_klc8AAAAF2MlEfQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111905405",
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
      "commit_id": "a6062121c93273d445301ea85b8331bcc42e78e8",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a6062121c93273d445301ea85b8331bcc42e78e8",
      "created_at": "2026-05-03T20:04:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111061163,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2Lxiqw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111061163",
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
      "created_at": "2026-05-03T18:43:55Z",
      "label": {
        "name": "status:ready-for-spec",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25111061141,
      "node_id": "UNLE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LxilQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25111061141",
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
      "event": "unlabeled",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-03T18:43:55Z",
      "label": {
        "name": "status:draft",
        "color": "C5DEF5"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110629271,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLlw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629271",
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
      "created_at": "2026-05-03T18:02:07Z",
      "label": {
        "name": "status:draft",
        "color": "C5DEF5"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110629250,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLgg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629250",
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
      "created_at": "2026-05-03T18:02:07Z",
      "label": {
        "name": "depth:standard",
        "color": "1D76DB"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110629229,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLbQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629229",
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
      "created_at": "2026-05-03T18:02:07Z",
      "label": {
        "name": "track:specorator-improvement",
        "color": "0E8A16"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
        "performed_via_github_app": null,
        "state_reason": "completed",
        "pinned_comment": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110629210,
      "node_id": "LE_lADOSNUxQM8AAAABBJ_klc8AAAAF2LXLWg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110629210",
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
      "created_at": "2026-05-03T18:02:06Z",
      "label": {
        "name": "enhancement",
        "color": "a2eeef"
      },
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/issues/274",
        "id": 4372554901,
        "node_id": "I_kwDOSNUxQM8AAAABBJ_klQ",
        "number": 274,
        "title": "feat(workflow): adopt issue-first interaction model",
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
            "id": 10853948731,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdOw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/track:specorator-improvement",
            "name": "track:specorator-improvement",
            "color": "0E8A16",
            "default": false,
            "description": "Improvement to the Specorator template itself"
          },
          {
            "id": 10853948774,
            "node_id": "LA_kwDOSNUxQM8AAAAChvIdZg",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/depth:standard",
            "name": "depth:standard",
            "color": "1D76DB",
            "default": false,
            "description": "Standard depth — all 11 lifecycle stages"
          },
          {
            "id": 10854188353,
            "node_id": "LA_kwDOSNUxQM8AAAAChvXFQQ",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/status:ready-for-spec",
            "name": "status:ready-for-spec",
            "color": "0E8A16",
            "default": false,
            "description": "Issue iteration complete; ready for /spec:start <n>"
          },
          {
            "id": 10872207631,
            "node_id": "LA_kwDOSNUxQM8AAAACiAi5Dw",
            "url": "https://api.github.com/repos/Luis85/agentic-workflow/labels/roadmap:issue-draft-track",
            "name": "roadmap:issue-draft-track",
            "color": "22d3ee",
            "default": false,
            "description": "Issue-draft track — early draft PR plus living PRD updated each spec stage"
          }
        ],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 0,
        "created_at": "2026-05-03T18:02:05Z",
        "updated_at": "2026-05-05T18:49:44Z",
        "closed_at": "2026-05-03T20:51:20Z",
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
        "body": "## Problem or gap\n\nThe current Specorator entry point is a slash command (`/spec:start <slug>` or `/orchestrate`). The user's intent, scope, and iterative refinement live only in the chat transcript — there is no durable, GitHub-native artifact that captures *why* a feature was started, what was debated before kickoff, or what the user-supplied guard-rails are.\n\nIn recent runs we learned that the natural human flow is:\n\n1. Open a GitHub issue describing the problem and ideas.\n2. Iterate on the issue (comments, edits, label changes).\n3. Once the issue is \"ready\", a draft PR + worktree + spec workflow are spun up.\n4. The existing 11-stage workflow runs unchanged; the issue stays as the persistent user-facing input store and dashboard.\n\nWe need to codify this as the **default interaction model** without changing the workflow itself, while preserving a low-ceremony escape hatch for small fixes.\n\n## Proposed solution\n\nAdd an **issue-first interaction layer** in front of the existing workflow. Workflow stages, agents, and artifacts are unchanged.\n\n### Scope\n\n**Issue templates** (`.github/ISSUE_TEMPLATE/`)\n- Replace thin Markdown templates with YAML form templates:\n  - `spec-feature.yml`\n  - `spec-bug.yml`\n  - `spec-spike.yml`\n- Each form seeds labels: `track:<name>`, `depth:<standard|lean|spike>`, `status:draft`.\n- Form fields = sections the downstream agent (`analyst` for `idea.md`, `pm` for `requirements.md`) consumes as input. Per-field lists designed in Stage 5 (Specification). Principle (R11): user fills once, agent does not re-interview.\n- `feature_request.md` and `bug_report.md` deleted immediately (R10) — no deprecation period.\n- **Out of v1**: `spec-discovery.yml` and `track:discovery` deferred to a follow-up issue (R3). Discovery sprints continue via `/discovery:start` outside the issue layer.\n\n**Label set** (`.github/labels.yml` + `scripts/bootstrap-labels.sh`)\n- Canonical labels (idempotent `gh label create --force`):\n  - `track:feature`, `track:bug`, `track:spike`, `track:specorator-improvement`\n  - `depth:standard`, `depth:lean`, `depth:spike`\n  - `status:draft`, `status:ready-for-spec`, `status:in-progress`, `status:paused`, `status:blocked`, `status:done`\n  - `gate:clarify-after-requirements`, `gate:clarify-after-design`, `gate:analyze-after-tasks`\n- **Bootstrap timing** (R12): `.github/workflows/sync-labels.yml` invokes `scripts/bootstrap-labels.sh` on push to `main` that touches `.github/labels.yml`. Same script runnable locally by template adopters on first install (documented in README).\n\n**Slash command overload** (`/spec:start`)\n- `<issue-number>` form: read issue body + labels via `gh issue view`, then:\n  - **Slug derivation** (R1): conductor proposes (strip Conventional Commit prefix from title + slugify rest); user override via `AskUserQuestion`.\n  - **Area code** (R2): inherit current `/spec:start` rule (first slug-word, first 3 chars uppercase); user override via same prompt.\n  - **Depth** (R4): read `depth:*` label as authoritative — no prompt; missing label → default `standard`; wrong label → user fixes label and re-runs.\n  - **Malformed body** (R15): if expected form sections absent, hard-fail with helpful error pointing at the form template URL. API/manual creators must match form output.\n  - **Slug collision** (R18): if `specs/<slug>/workflow-state.md` exists with matching `issue: <n>` → silent resume. Mismatch/absent → `AskUserQuestion` (rename/abort).\n  - Scaffold `specs/<slug>/`, set `issue: <n>` in `workflow-state.md` frontmatter, create worktree under `.worktrees/<slug>/` (R13), open placeholder draft PR with empty commit and `Closes #<n>`.\n  - **Branch name** (R20): `<commit-type>/<slug>` mapped from track label (`track:feature`/`track:specorator-improvement` → `feat/`; `track:bug` → `fix/`; `track:spike` → `spike/`). Mapping table lives in `docs/issue-first-interaction.md`.\n  - **PR base branch** (R14): resolved via `git symbolic-ref refs/remotes/origin/HEAD` — same pattern as `/issue:breakdown`.\n- `<slug>` form: unchanged. Escape hatch for small fixes; does not create worktree or PR.\n\n**Conductor update** (`.claude/skills/orchestrate/SKILL.md`)\n- If `$ARGUMENTS` is numeric → **issue mode**: trust labels for depth + gates; never re-prompt on these.\n- If `$ARGUMENTS` is a slug or empty → **slug mode**: current behavior.\n- For Standard-depth fresh starts in slug mode without a brief, **soft nudge** (R9) to open an issue first. Lean/Spike silent.\n\n**Sentinel block contract** (R6, R7, R16)\n- Block in issue body: `<!-- BEGIN spec-state:<slug> -->` / `<!-- END spec-state:<slug> -->`.\n- Content: thin — current stage, last gate, link to `specs/<slug>/workflow-state.md`. Spec files remain source-of-truth; issue body = mirror.\n- Update mechanism: shared helper `scripts/sync-issue-mirror.sh <slug>` invoked as the last step of every `/spec:*` command. No-ops gracefully if `issue:` field absent or issue closed.\n- `gate:*` labels read from current label state at the moment the target stage runs. Past stages immutable; future stages honor the latest label state.\n\n**Status label lifecycle** (R17)\n- Helper script (above) syncs from `workflow-state.status`:\n  - `active` → `status:in-progress`\n  - `paused` → `status:paused`\n  - `blocked` → `status:blocked`\n  - `done` → `status:done`\n- Only `status:draft` → `status:ready-for-spec` stays manual (this flip is the user \"ready\" trigger).\n\n**Placeholder PR ↔ `/issue:breakdown` interaction** (R8)\n- Single-slice (default): placeholder PR carries the work end-to-end.\n- Multi-slice: `/issue:breakdown` converts the placeholder into an **integration PR**. Slice PRs base on the placeholder branch (stacked PRs) and merge into it; placeholder merges into the resolved base branch.\n- Reviewer sees per-slice diffs in isolation + final integration diff.\n\n**Issue ↔ workflow lifecycle decoupling** (R19)\n- Issue lifecycle = user concern; workflow lifecycle = `workflow-state.md` concern.\n- Closing the issue does not block stage dispatch. Helper logs \"mirror sync skipped\" and proceeds.\n- `/spec:retro` always runs (constitution Article X).\n\n**Workflow-state schema** (`templates/workflow-state-template.md`)\n- Add optional `issue: <n>` field to frontmatter. Nullable; absent for issue-less small fixes.\n\n**Documentation**\n- New: `docs/issue-first-interaction.md` — when to open an issue vs. skip, ready-signal contract, sentinel block format, status label lifecycle, branch-naming mapping table, dogfood example.\n- Update: `CLAUDE.md`, `AGENTS.md`, `docs/specorator.md`, `.claude/skills/README.md` — point at the new entry surface.\n\n**Memory rule**\n- New `.claude/memory/feedback_issue_first.md`; one-line bullet in `.claude/memory/MEMORY.md`.\n\n**ADR**\n- `docs/adr/00NN-adopt-issue-first-interaction-model.md`. Locks:\n  - Ready signal = `status:ready-for-spec` label.\n  - Trigger action = `/spec:start <issue-number>`.\n  - Issue-first is **recommended for `depth:standard`** only; `lean`, `spike`, and untemplated small fixes may use slug mode.\n  - Sentinel block in issue body is **the** dashboard; spec files remain source-of-truth.\n  - `track:discovery` integration deferred to a follow-up.\n\n### Out of scope\n\n- Changes to the 11 stages, stage agents, or the artifacts they produce.\n- Changes to `/issue:breakdown` other than the placeholder→integration conversion described above.\n- A polling daemon or webhook to watch label changes; the user runs `/spec:start <n>` once the issue is ready.\n- Discovery track integration (R3 — follow-up issue).\n\n## Alternatives considered\n\n1. **Issue body as canonical input, replacing `specs/`** — rejected. Spec files must stay version-controlled and reviewable; the issue is a mirror, not the source.\n2. **Webhook on `status:ready-for-spec` to auto-fire `/spec:start`** — rejected for v1. Keep the trigger in user hands. Reconsider as an opt-in operational bot later.\n3. **Single mega-template instead of three issue templates** — rejected. Form templates seed labels deterministically; one template would push the depth/track decision into free text.\n4. **Empty placeholder PR with no `Closes #<n>`** — rejected. The auto-close link from minute one is the whole point of the issue↔PR pairing.\n\n## Resolved decisions (grill — 2026-05-03)\n\n| ID | Decision | Rationale |\n|----|----------|-----------|\n| R1 | Slug = propose strip-prefix + slugify; user override | Deterministic + ergonomic; long slugs are real friction |\n| R2 | Area = inherit existing rule + propose-and-override | Symmetric with slug; one mental model |\n| R3 | Defer `track:discovery` + `spec-discovery.yml` to follow-up | Smaller v1 surface; discovery has its own sprint state |\n| R4 | Depth label authoritative; no prompt | Issue is canonical input; re-prompt = ceremony |\n| R5 | Gate labels pure opt-in; no inverse labels | One rule for all label-driven inputs |\n| R6 | Sentinel block thin (current stage + last gate + link) | Forces spec files as source-of-truth |\n| R7 | `scripts/sync-issue-mirror.sh` invoked by every `/spec:*` | Single mechanism; conductor and manual modes both consistent |\n| R8 | Placeholder PR converts to integration PR on `/issue:breakdown` | Stacked-PR pattern; preserves 1-issue-1-PR default |\n| R9 | Nudge issue-first only on Standard depth slug-mode fresh starts | Highest payoff cases only; avoid friction elsewhere |\n| R10 | Delete legacy `.md` templates immediately | No user lock-in; existing issues unaffected |\n| R11 | Form fields = downstream-artifact-section structure | Issue is canonical input; agents should not re-interview |\n| R12 | Bootstrap CI workflow + reusable script for adopters | Single source-of-truth for label set |\n| R13 | Worktree created by `/spec:start <n>` only | Issue mode = full ceremony; slug mode unchanged |\n| R14 | PR base = `git symbolic-ref refs/remotes/origin/HEAD` | Reuses `/issue:breakdown` pattern |\n| R15 | Hard-fail on malformed body with helpful error | All new issues are structured; edge cases craft body to match |\n| R16 | Gate labels checked at stage-run time | Past immutable; future honors latest label state |\n| R17 | Status labels synced from `workflow-state.status`; add `status:paused` | Workflow-state = source; helper mirrors |\n| R18 | Slug collision: silent resume on `issue:` match; prompt on mismatch | Smart resume covers re-runs after pause/crash |\n| R19 | Issue lifecycle decoupled from workflow lifecycle | `/spec:retro` always runs (Article X) |\n| R20 | Branch naming = `<commit-type>/<slug>` from track-label mapping | Matches existing repo pattern + PR title CI check |\n\n## Does this touch the constitution? (`memory/constitution.md`)\n\n- [ ] Yes — an ADR will be needed before implementation\n- [x] No — but an ADR is still needed because this is an architecturally load-bearing entry-point change. ADR drafted in Stage 4.\n\n## Acceptance criteria (sketch — formalised in Stage 3)\n\n- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue #123 — without any further manual setup.\n- The 11-stage workflow runs unchanged from `/spec:idea` onward.\n- An issue body sentinel block reflects the current stage after every `/spec:*` invocation.\n- `status:*` labels track `workflow-state.status` automatically; only `status:draft` → `status:ready-for-spec` is manual.\n- `/spec:start <slug>` (no number) still works for trivial fixes and produces no worktree, no PR, no issue mirror.\n- `/spec:start <n>` against a malformed issue body fails with a helpful error.\n- `/spec:start <n>` against an existing matching `specs/<slug>/` silently resumes; against a mismatching slug, prompts.\n- Closing the issue does not block stage dispatch.\n- `docs/issue-first-interaction.md` exists and is linked from `CLAUDE.md`, `AGENTS.md`, and `docs/specorator.md`.\n\n## Dogfood plan\n\nLand via `/specorator:update` → routes to `/specorator:add-workflow` with `/specorator:add-tooling` riders (labels script, issue templates, CI workflow). Standard depth. `/spec:clarify` after Requirements. ADR before Design.\n",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/274/timeline",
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
