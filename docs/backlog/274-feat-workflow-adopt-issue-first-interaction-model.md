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

Source: https://github.com/Luis85/agentic-workflow/issues/274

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

- A user can open a `spec-feature.yml` issue, label it `status:ready-for-spec`, run `/spec:start 123`, and end up with `specs/<slug>/`, a worktree under `.worktrees/<slug>/`, and a draft PR linked to issue [[123-feat-skills-add-repeatable-token-budget-review-skill]] — without any further manual setup.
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
