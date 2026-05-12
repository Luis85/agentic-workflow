---
number: 183
kind: issue
type: issue
type_locked: false
title: "feat: Issue-breakdown track close-out"
aliases:
  - "feat: Issue-breakdown track close-out"
  - v0.6.1 — Issue-breakdown track close-out
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/183
author: Luis85
labels:
  - enhancement
  - roadmap
  - P2
  - track:specorator-improvement
  - roadmap:issue-breakdown
milestone: null
assignees: []
created_at: 2026-05-02T10:27:01Z
updated_at: 2026-05-10T11:28:20Z
closed_at: null
comments_count: 2
events_count: 33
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
  - roadmap:issue-breakdown
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/183

**Current scope update (2026-05-08): v0.6.2 issue-breakdown close-out**

This issue remains the issue-breakdown track close-out. It has been retargeted from the skipped `v0.5.2` patch slot to `v0.6.2`, after `v0.6.0` was used for the Astro product page/version bump release work. The detailed body below is still the working checklist and can be cleaned up in a later pass.

---
**v0.6.2 — Issue-breakdown track close-out (post-/spec:tasks workflow integration)**

> **Slid from v0.5.2 → v0.6.1** (2026-05-08). The `v0.5.2` patch slot is no longer the intended release vehicle, and `v0.6.0` is being used for the Astro product page/version bump release work. Issue-breakdown close-out now rides `v0.6.1` instead. The Phase 1/2 implementation remains unchanged; only the version target moved.

> Now v0.6.2 after 0.6.1 was used for Claude Plugin release

## TL;DR — pick-up state (2026-05-03)

Both implementation phases shipped. Remaining work is **dogfooding + release plumbing**, not coding.

| Phase | Status | PR | Merge SHA |
|---|---|---|---|
| Spec + plan | ✅ Merged | [[182-feat-issue-breakdown-phase-1-design-plan-spec-only-pr]] | 1234e74 |
| Phase 1 — conductor + agent + ADR + docs + templates | ✅ Merged | [[184-feat-issue-breakdown-phase-1-conductor-agent-adr-0022]] | a8c7b3e |
| Phase 2 — operational bot + workflow trigger | ✅ Merged | [[200-feat-issue-breakdown-phase-2-operational-bot-workflow]] | 5835800 |

## Next steps for whoever picks this up

Tackle in this order. Each step is independent of the others except where noted.

### 1. Dogfood `/issue:breakdown` against a real feature *(blocks v0.6.1 release)*

Pick any open feature with `tasks.md` complete (run `npm run check:specs` to list candidates) and run `/issue:breakdown <issue-number>` interactively. Expected outcome:

- N draft slice PRs against the integration branch.
- Parent issue body gains a sentinel-bracketed `## Work packages` block.
- Housekeeping `chore(issue-breakdown): record run for issue #<n>` PR opens with the audit-log + hand-off-note appends.
- `specs/<slug>/issue-breakdown-log.md` created (or appended).
- `specs/<slug>/workflow-state.md` `## Hand-off notes` section grows one dated line.

If anything refuses, capture the refusal output verbatim — that goes into `/spec:retro` as a finding.

**Bootstrap caveat does not apply here.** It only applied to decomposing *this very issue* ([[183-v0-6-1-issue-breakdown-track-close-out]]) before the conductor existed. Any other feature can be decomposed cleanly now.

### 2. Wire a Claude Code runner into the Phase 2 workflow placeholder *(optional for v0.6.1, required for the bot to actually fire)*

The shipped `.github/workflows/issue-breakdown-bot.yml` ends in a `Notify operator (placeholder ...)` step that posts a one-time comment instead of running the bot. To make the `breakdown-me` label actually decompose an issue:

1. Replace the placeholder step with `anthropics/claude-code-action` (or the team's preferred Claude Code runner) pointing at `agents/operational/issue-breakdown-bot/PROMPT.md` and the issue payload from `${GITHUB_EVENT_PATH}`.
2. Add the `ANTHROPIC_API_KEY` repo secret.
3. Apply `breakdown-me` to a test issue and confirm slice PRs open + label is removed on success.

See `agents/operational/issue-breakdown-bot/README.md` § "Setup checklist" for the full list (label creation, dry-run, trusted-bot allowlist option, etc.).

This step is opt-in for the template; not all adopters need the bot. The placeholder lets the workflow ship as a real, lintable contract today (passes `actionlint`, `zizmor`, `pr-title`).

### 3. `/spec:retro` for v0.6.1 *(blocks v0.6.1 release)*

Mandatory by `memory/constitution.md` Article X. Capture:

- Phase 1 Codex review loop — 7 post-open fixes (rounds 1–8). Surface which were design defects vs implementation defects.
- The `tasks.md` parser drift between the canonical template and the legacy shape; whether the liberal-parser fallback is the right long-term answer or a deferred refinement (see Phase 3 — `tasks.json` side-car).
- Bootstrap caveat: required pasting slice tags into Phase 1 PRs by hand. Document or eliminate next time.
- Conductor pattern deviation: this track skips the canonical `inputs/` intake gate. ADR-0022 documents the exception; surface whether it should be lifted to a general "post-stage tracks may skip intake" rule.

### 4. README §Roadmap row v0.6.1 → "Done" *(blocks v0.6.1 release)*

`README.md` carries the roadmap table. Flip the v0.6.1 row when steps 1 + 3 are green.

### 5. v0.6.1 tag + GitHub Release *(release plumbing)*

Use the v0.5 release workflow (`.github/workflows/release.yml`):

```bash
gh workflow run release.yml -f version=0.6.1 -f dry_run=true
```

Confirm the dry-run output, then re-run with `dry_run=false`. The workflow handles `npm pack`, fresh-surface readiness, `gh release create`, `npm publish` to GitHub Packages, and tarball upload (per ADR-0021 / SPEC-V05-010).

## Spec artifacts

- [docs/superpowers/specs/2026-05-02-issue-breakdown-design.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/specs/2026-05-02-issue-breakdown-design.md) — design spec (3 review rounds, approved).
- [docs/superpowers/plans/2026-05-02-issue-breakdown.md](https://github.com/Luis85/agentic-workflow/blob/main/docs/superpowers/plans/2026-05-02-issue-breakdown.md) — Phase 1 implementation plan (2 review rounds, approved).
- ADR-0022 — `docs/adr/0022-add-issue-breakdown-track.md`.
- Methodology — `docs/issue-breakdown-track.md`.

## Shipped surface

- `.claude/skills/issue-breakdown/SKILL.md` — interactive conductor.
- `.claude/agents/issue-breakdown.md` — specialist subagent.
- `.claude/commands/issue/breakdown.md` — `/issue:breakdown <n>` slash command.
- `agents/operational/issue-breakdown-bot/PROMPT.md` — headless variant.
- `agents/operational/issue-breakdown-bot/README.md` — operator setup notes.
- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filter `breakdown-me`, per-issue concurrency, model-invocation placeholder.
- `templates/issue-breakdown-pr-body-template.md` + `templates/issue-breakdown-issue-section.md` — render targets.
- `docs/sink.md` — registers `specs/<slug>/issue-breakdown-log.md` as append-only.
- Cross-references in `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/workflow-overview.md`, `.claude/commands/README.md`, `.claude/skills/README.md`, `tools/automation-registry.yml`.

## Phase 1 review fixes (folded into PR [[184-feat-issue-breakdown-phase-1-conductor-agent-adr-0022]])

1. Integration-branch detection (`main` / `develop`) instead of hard-coded `main`.
2. AGENTS.md row corrected from "Read-only on `specs/`" to accurate writes summary.
3. Multi-emoji parser regex (accept `🔨🪓` headings).
4. `/issue:breakdown` slash command `allowed-tools` includes `Agent`.
5. PR-body / issue-section templates: strip frontmatter before write.
6. Parser relaxed to accept legacy `tasks.md` shape (no emoji, hyphen separator, missing optional anchors → synthesised defaults).
7. Step 10.5: housekeeping branch + non-draft chore PR for audit-log + hand-off appends, so the working tree stays clean for re-runs.

## Phase 3 backlog (no PR yet)

- GitHub Project board sync (auto-add slice PRs to a project board).
- CODEOWNERS-aware default reviewers per slice.
- Structured `tasks.json` side-car emitted by `tracer-bullet` to retire the regex parser (currently keeps the conductor coupled to the heading layout of `templates/tasks-template.md`).

## Notes / gotchas

- **Conductor pattern deviation.** `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate — input is the GitHub issue + an already-completed `tasks.md`, not a new work package. Documented in the methodology doc and ADR-0022.
- **Empty-commit per slice.** GitHub requires `head ≠ base` for `gh pr create --draft`. Each slice branch carries one empty `chore(<area>): scaffold T-<AREA>-NNN slice` commit; CI implications enumerated in the spec.
- **Idempotency.** Re-runs key off the `<!-- issue-breakdown-slice: issue-<n>-<NN> -->` HTML comment in PR bodies and the `<!-- BEGIN issue-breakdown:<slug> --> ... <!-- END issue-breakdown:<slug> -->` block in the parent issue body. Slice PRs are last-write-wins; concurrent runs queue per the workflow's per-issue `concurrency.group` with `cancel-in-progress: false`.
- **Liberal parser.** Accepts both the canonical `templates/tasks-template.md` shape and the legacy pre-template shape (no emoji, hyphen separator, missing optional anchors). Hard-fails only if no `### T-<AREA>-NNN …` heading exists or a task is missing `**Description:**`. Optional anchors synthesise defaults.
- **Phase 2 file boundary.** The bot prompt does not import any Phase 1 file. Drift between the interactive conductor and the bot is caught by sharing the design spec, not source.

## Done when

- [x] PR [[182-feat-issue-breakdown-phase-1-design-plan-spec-only-pr]] (spec + plan) merged.
- [x] Phase 1 PR [[184-feat-issue-breakdown-phase-1-conductor-agent-adr-0022]] merged.
- [x] Phase 2 PR [[200-feat-issue-breakdown-phase-2-operational-bot-workflow]] merged.
- [ ] `/issue:breakdown <n>` runs end-to-end against a real downstream feature without manual intervention. *(Step 1 above.)*
- [ ] Phase 2 label-triggered run observed working. *(Step 2 above; opt-in for the template.)*
- [ ] `/spec:retro` filed for v0.6.1. *(Step 3 above.)*
- [ ] README §Roadmap row v0.6.1 → "Done". *(Step 4 above.)*
- [ ] v0.6.1 git tag + GitHub Release published via the v0.5 release workflow. *(Step 5 above.)*

Depends on [[90-v0-5-release-workflow-branching-strategy-github-releases]] (v0.5 release workflow must ship first so this release uses the established release workflow).
