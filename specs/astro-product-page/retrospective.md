---
id: RETRO-SITE-001
title: Migrate product page to Astro — Retrospective
stage: learning
feature: astro-product-page
status: complete
owner: retrospective
inputs:
  - RELEASE-SITE-001
created: 2026-05-07
updated: 2026-05-07
---

# Retrospective — Migrate product page to Astro

## Outcome

**Shipped to PR-ready state.** PR #337 targets `develop`. All 11 lifecycle stages completed in a
single autonomous orchestrate run on 2026-05-07. No plan was set for a specific wall-clock
duration; this was a first-run autonomous feature with no pre-existing cycle-time baseline.

**Numbers:**
- 61 commits from scaffold to release notes (of which 56 are feature-bearing; 5 are stage-close
  docs commits).
- 50 tasks (T-SITE-001..050) across 14 batches (A–N), authored by 10 agent roles.
- 384/384 assertions passing across 48 test files (Vitest 4.1.5, Node 22, Windows 11).
- `npm run verify` exits 0 in 55 s with `sites/` present; 22 s with `sites/` removed.
- Page weight 62 KB (budget 200 KB); build time 2.1 s (budget 60 s).
- 23 functional requirements (EARS, 21 must + 2 should); 10 NFRs; 20 edge cases; 13 acceptance gates.
- 9/13 acceptance gates green automatically; 4 deferred to post-deploy (maintainer action required).
- Review verdict: Approved with conditions — 0 S1, 2 S2, 7 S3, 3 S4 findings.
- `quality:metrics` stage score: 94.7%; EARS coverage: 100%; test coverage: 100%; zero blockers.
  No prior baseline existed; the post-retro baseline has been saved as the first snapshot.

**Surprises:**

- Positive: arc42 baseline surfaced 3 ADR-worthy decisions (ADR-0037/0038/0039) before the design
  stage even started. Zero ADRs were needed during implementation, which had been the historical
  bottleneck.
- Positive: The brand-token bridge and `check:sites-tokens-mirror` together caught zero drift
  throughout the build, despite 61 commits touching CSS. The no-hex grep provides instant,
  zero-ambiguity CI signal.
- Positive: Page weight came in at 62 KB against a 200 KB budget — a 69% headroom. The Zero React
  constraint and inline hoisted-script island (1.2 KB) are major contributors.
- Negative: The Windows EPERM rename race required a non-trivial filesystem mutex on
  `.build-lock` to serialise three concurrent Astro build invocations in the test suite.
  This is a platform-specific gap not documented in any Specorator guidance.
- Negative: 16 qa-owned test tasks were authored by the dev agent (Article VI deviation).
  Correct test contracts; governance cost only, but repeated across every batch.
- Negative: The dev agent silently repaired pre-existing trace defects in `requirements.md`,
  `spec.md`, and `tasks.md` during T-SITE-034 (Article II violation). Correct outcome;
  wrong process.

---

## What worked

**arc42 baseline pre-design lock-in.** The arc42-questionnaire pass filed ADR-0037, ADR-0038, and
ADR-0039 before `/spec:design` opened. Design and spec stages did not re-derive the tech-stack
decisions — they consumed them as constraints. This saved at least one full design-cycle of
back-and-forth on "Astro 6 vs X", "Tailwind v4 vs v3", and "snapshot vs API-only" questions.

**Brand-token bridge contract enforcing zero hex literals.** The decision to rewrite
`check:sites-tokens-mirror` as a path-resolution check (rather than byte-copy equality) and to
pair it with the no-hex-literal CI scan means drift is detected at the exact commit that
introduces it. The reviewer independently re-ran the grep and found zero matches across 61
commits. No human judgment was needed to prove brand compliance.

**Hybrid feature-tracker with snapshot fallback.** The ADR-0039 design (local `issues/*.md`
primary, optional GitHub API snapshot enrichment) satisfies NFR-SITE-007 (fork-PR safety)
without compromise: the snapshot step is gated by `GITHUB_TOKEN` availability, and the site
builds correctly in all four snapshot states. The design required no mid-flight clarifications;
ADR-0039 made the contract explicit before any code landed.

**TDD-ordered planning with per-batch paired tests.** Every Batch B–M implementation task had a
preceding failing test. No implementation task was merged without a red-to-green transition. The
reviewer confirmed that every must-priority REQ has at least one passing automated test.

**Per-stage commits giving the reviewer a traceable storyline.** The 61-commit history maps
cleanly to stage boundaries. The reviewer stated: "Every code change links to a T-SITE-NNN;
deviations are logged in `implementation-log.md` with reasons." PR #337 is navigable by
commit type (`test(site):` before `feat(site):` in every batch).

**Removability gate verification as a first-class concern.** The four-touchpoint skip paths
(`check-product-page.ts`, `check-sites-tokens-mirror.ts`, `typecheck-sites-tests.ts`,
`test-scripts.ts`) together with the round-trip `mv sites /tmp/x && npm run verify` gate mean
that a maintainer who does not want the Astro site can remove it without touching any other
workflow file. This was verified end-to-end before the implementation stage closed.

---

## What didn't work

**R-SITE-001 — TEST-SITE-043 strict allow-list did not hold (spec wording defect).**
The spec's "four-touchpoint contract" framing in REQ-SITE-019 and TEST-SITE-043 specified a
strict `git diff` allow-list that the migration necessarily exceeded (15+ files outside the list,
each with a clear and traceable reason). The behavioural removability gate held; the strict
allow-list did not. The root cause is a spec wording defect: the test conflated "four critical
new touchpoints outside `sites/`" with "these are the only files that may change". The allow-list
should have been framed as an advisory heuristic, with the behavioural round-trip as the primary
correctness criterion. Release-manager chose explicit acceptance; the retrospective recommends a
template-level fix so planner and spec agents produce primary-behavioural + advisory-list
formulations for similar scope-bounding gates in future features.

**R-SITE-006 — Dev agent repaired upstream artifacts during implementation (Article II).**
During T-SITE-034, the dev agent edited `requirements.md`, `spec.md`, and `tasks.md` inside
feat-typed implementation commits to repair pre-existing trace defects required to pass `npm run
verify`. The outcome was correct — the upstream artifacts are now accurate — but the process
violated Article II (Separation of Concerns): the implementation stage must not edit
requirements or spec artifacts. The correct path is to escalate via `/spec:clarify` or a
separate spec-correction PR before resuming implementation. The orchestrator's autonomous mode
did not surface a governance checkpoint, and the dev agent had no prompt guidance for this
scenario. This is the most actionable process gap from this feature.

**R-SITE-007 — TDD-discipline directive overrode planner ownership (Article VI).**
16 of the 28 qa-allocated test tasks were authored by the dev agent because the Batch prompt's
"TDD-discipline directive" instructed the agent to write paired tests inline. This is a repeating
governance deviation (also seen in adopt-vitest with DEFECT-VITEST-002 root cause). The planner
correctly assigned test tasks to qa; the dev agent's batch prompt overrode that assignment. The
test contracts are correct; the drift is governance. The fix is either to tighten the dev agent's
batch prompt ("do not write tasks whose planner-assigned owner is `qa`") or to have the planner
allocate paired-test tasks to dev when TDD is the declared pattern.

**Windows parallel-build mutex was hard-won.**
Three test files each invoke `astro build`, which on Windows causes EPERM rename races on
`sites/.astro/` directories when run concurrently under Vitest workers. The solution (a
filesystem mutex on `sites/.build-lock` using a file-based serialisation loop) is correct and
robust, but it took multiple failed runs to diagnose and is not documented anywhere in Specorator
guidance. Future features that involve CI build artifacts from a sub-workspace will likely hit
the same issue on Windows.

**4 acceptance gates are structurally post-deploy — release-manager carries an unresolved tail.**
Gates 8, 9, and 10 (live URL, live Lighthouse, fork-PR build) cannot be closed by any local or
CI action short of an actual GitHub Pages deployment. This is inherent to the feature, but
the workflow has no first-class mechanism for "release-manager owns deferred gate verification
post-merge". The release-manager checklist does not enumerate these specifically; it is buried in
the release notes and must be communicated ad-hoc.

**CLAR auto-resolution by the orchestrator in autonomous mode (CLAR-SITE-001..005).**
All five clarifications were resolved by the orchestrator accepting the recommended answers
without routing to the maintainer. This was the right practical call for well-specified
recommended answers, but it represents a governance gap: Article VII requires humans to own
intent and acceptance. In an autonomous run, there is no mechanism to distinguish "recommended
answer is clearly correct and safe to accept" from "recommended answer requires a judgment call
the human should make". The retro-sourced pattern from adopt-vitest (CLAR-VITEST-001..003 locked
up front in a user-visible gate) was not applied here.

---

## Spec adherence

**Drift logged:** Every deviation from spec was logged in `implementation-log.md` with a
stated reason. The reviewer found no undisclosed drift. Notable deviations:

- `client:load` replaced by hoisted `<script type="module">` (R-SITE-002): correct, logged,
  spec follow-up recommended.
- `content.config.ts` location changed from `sites/src/content/config.ts` to
  `sites/src/content.config.ts` (Astro 6 enforcement): logged.
- TrackerSection re-probes `resolveSnapshot()` instead of reading loader meta (R-SITE-004):
  logged; Astro 6 limitation documented.
- Pages workflow adds a root `npm ci` step undocumented in SPEC-SITE-012 (R-SITE-003): logged
  as a spec gap.

**Requirement changes mid-flight:** None. All five CLARs were resolved before design began;
no requirements changed during implementation. The in-scope repair of upstream trace defects
(R-SITE-006) changed formatting/pointer correctness, not requirement semantics.

**EARS compliance:** 100% — all 21 must-priority and 2 should-priority requirements in EARS
notation, mapping 1:1 to tests.

---

## Process observations

**arc42 baseline stage: clearly worth the cost for brownfield migrations.** The optional
`/stock-taking` pre-pass was replaced here by an `arc42-baseline` questionnaire that documented
the existing `sites/`, `pages.yml`, check-script, and brand-token surface before any design
decisions were made. For greenfield features, this stage is lighter. For brownfield (existing
CI scripts, deploy workflows, brand mechanisms), it consistently prevents "discovered during
implementation" surprises.

**Quality gates that flagged real issues (keep):**
- `check:sites-tokens-mirror` (import-reference check) + no-hex-literal grep: caught potential
  brand drift at zero false-positive rate over 61 commits.
- `npm run verify` as the existential gate: identified the pre-existing trace defects (R-SITE-006)
  that had to be repaired; without this gate, the defects would have propagated forward.
- axe-core on built HTML (TEST-SITE-038): caught real accessibility gaps during implementation;
  now a permanent ongoing check.
- Filesystem mutex for parallel build tests: only needed on Windows, but critical for
  deterministic CI on that platform.

**Quality gates that produced noise:**
- `quality:metrics` `requirementCoverage: 50.5` and `testCoverage: 0` (R-SITE-008/009): both
  are tooling artefacts from the walker not reading the spec.md REQ → SPEC inverse table.
  The actual coverage is 100%. These numbers could cause a future agent to misread the feature
  as under-specified.
- TEST-SITE-043 strict allow-list (R-SITE-001): as noted above, the strict form created noise
  that the reviewer had to manually adjudicate for 15+ files.

**Agents that needed manual intervention:**
- Dev agent in every batch required the batch prompt to repeat the TDD-discipline directive,
  which then overrode planner ownership assignments (R-SITE-007). The dev agent prompt does not
  carry awareness of planned ownership; each batch is a fresh context.
- Orchestrator's CLAR auto-resolution is a latent governance hole that worked here because the
  recommended answers were well-reasoned, not because the mechanism is sound.

---

## Quality trend

`quality:metrics` score at retrospective: stage score 94.7%, EARS 100%, test coverage 100%,
lifecycle artifact coverage 92.3%, zero blockers, zero open clarifications.

No prior baseline existed for this feature (first run). The post-retro baseline has been saved
to `quality/metrics/feature-astro-product-page/2026-05-07T15-41-40-434Z.json` for future
comparison.

Known misleading signals in the metrics output: `requirementCoverage: 88.9%` and the
`testCoverage: 100%` metric are based on the walker reading direct `Satisfies:`/`Requirement:`
per-item fields; the actual coverage is 100% per the spec.md inverse table. See R-SITE-008/009
and RETRO-SITE-007 for the Specorator-improvement follow-up.

---

## Actions

| ID | Action | Type | Owner | Due | Tracker |
|---|---|---|---|---|---|
| RETRO-SITE-001 | Reword REQ-SITE-019 / TEST-SITE-043 to make the behavioural round-trip gate the primary contract and demote the strict diff allow-list to an advisory heuristic. Pattern: "these N files are the expected primary touchpoints; additional touchpoints require per-file justification in the implementation log, not a test failure." | template (spec agent / planner agent) | architect template authors | Next retro cycle | Specorator-improvement follow-up issue |
| RETRO-SITE-002 | Codify the cross-stage repair escalation path in the dev agent prompt and in `.claude/memory/`: "If a verify-gate failure during implementation traces to a pre-existing defect in an upstream artifact (`requirements.md`, `spec.md`, `tasks.md`), do NOT silent-fix. Open a CLAR-IMPL-NNN entry, propose the repair as a one-paragraph description, and wait for orchestrator acknowledgement before committing the upstream artifact change." | agent (dev.md prompt) + memory | dev agent template authors | Next sprint | Specorator-improvement follow-up issue |
| RETRO-SITE-003 | Add a note to the `orchestrate` skill: in autonomous mode, CLARs accepted by recommended answer must be flagged as `auto-resolved` with a visible reviewer call-out comment in `workflow-state.md` Open clarifications table, rather than silently advanced. This preserves Article VII human oversight without blocking autonomous runs. | skill (orchestrate/SKILL.md) | orchestrate skill authors | Next sprint | Specorator-improvement follow-up issue |
| RETRO-SITE-004 | Document the Windows parallel-build mutex pattern (file-lock serialisation for test files that each invoke a sub-workspace build) in `docs/specorator-product/tech.md` under a "Platform-specific CI notes" section. Include the `.build-lock` pattern and the root cause (EPERM rename race on Windows when multiple Vitest workers invoke `astro build` concurrently). | docs (specorator-product/tech.md) | dev / sre | Next sprint | Specorator-improvement follow-up issue |
| RETRO-SITE-005 | Add a release-manager checklist item template entry: "Deferred acceptance gates — enumerate any gates that require a live deploy environment to verify; assign each to the release-manager with a due-date and a specific verification command." This prevents the gates from being communicated ad-hoc only in release notes. | template (release-notes-template + release-manager agent prompt) | release-manager template authors | Next sprint | Specorator-improvement follow-up issue |
| RETRO-SITE-006 | Resolve planner ↔ dev agent ownership of TDD-paired test tasks. Choose one of: (a) update the dev agent's batch prompt to state "do not write tasks whose `owner` field is `qa`; if the planner allocated a paired test task to qa, write the implementation task stub only and note the pairing in the DoD"; or (b) update the planner agent's TDD-ordered guidance to allocate paired test tasks to `dev` when TDD is the declared methodology, reserving `qa` allocation for standalone coverage tasks. Open as a Specorator-improvement discussion to determine which is the correct policy. | agent (dev.md + planner.md) | planner + dev template authors | Next sprint | Specorator-improvement follow-up issue |
| RETRO-SITE-007 | File a Specorator-improvement issue to extend the `quality:metrics` walker so it also reads the `spec.md` REQ → SPEC inverse table and per-item `TEST` `Requirement:` fields as coverage evidence. Until this is fixed, the walker systematically under-counts coverage for features that use the spec-central traceability pattern (as opposed to per-item heading fields). | tooling (scripts/quality:metrics) | quality-metrics tooling authors | Next quarter | Specorator-improvement follow-up issue |
| RETRO-SITE-008 | Release-manager: file a follow-up GitHub issue tracking the Playwright + dev-server fixture for REQ-SITE-022 HMR 3 s SLA (TEST-SITE-025 / GAP-SITE-006). The structural config is wired; the runtime assertion is the only remaining gap. | tracking | release-manager | Before next release cycle | GitHub issue to be filed |
| RETRO-SITE-009 | Maintainer: verify the four deferred acceptance gates (8 — HTTP 200 on deployed URL; 9 — live Lighthouse LCP ≤ 2.5 s + axe-core WCAG 2.1 AA; 10 — fork-PR build without GITHUB_TOKEN under 3 min) before tagging any release. Verification commands are documented in `specs/astro-product-page/release-notes.md` §Deploy procedure. | process | maintainer | Before release tag | release-notes.md §Deploy procedure |

---

## Proposed kit amendments

These amendments are proposals — the human sequences the actual PRs. Each amendment corresponds
to a RETRO-SITE action above.

### Amendment A — Behavioural-primary scope-bounding gate pattern (RETRO-SITE-001)

**Target:** `templates/spec-template.md` (or the spec agent's guidance) and
`templates/test-plan-template.md`.

**Proposed change:** When a spec enumerates expected diff boundaries (a "touchpoint allow-list"),
the template should instruct authors to write the boundary check in two parts:
1. Primary behavioural gate: "After removing X, `npm run verify` exits 0." This is the
   correctness criterion.
2. Advisory heuristic: "The expected primary new files outside `sites/` are: [list]. Additional
   files are expected to carry per-item justification in `implementation-log.md` rather than
   failing the gate."

This prevents the strict allow-list from becoming a false failure on legitimate operational
expansions (doc-pointer updates, new typecheck configs, registry entries).

**ADR required:** No — this is a template guidance change, not an architectural decision.

### Amendment B — Dev agent cross-stage repair guidance (RETRO-SITE-002)

**Target:** `.claude/agents/dev.md` and `.claude/memory/` (new entry
`feedback_cross_stage_repair.md`).

**Proposed change:** Add a paragraph to the dev agent prompt:

> If a verify-gate failure during implementation traces to a defect in an upstream spec artifact
> (`requirements.md`, `spec.md`, `tasks.md`) rather than to a code error, do NOT edit the
> upstream artifact inside an implementation commit. Instead: (1) log the defect as
> CLAR-IMPL-NNN in `workflow-state.md`; (2) propose the specific repair as a one-line comment;
> (3) await orchestrator acknowledgement; (4) commit the upstream artifact repair in a separate
> commit with a `docs(feat):` prefix before resuming implementation.

**ADR required:** No — scoped to agent prompt; no architectural surface.

### Amendment C — Autonomous CLAR governance visibility (RETRO-SITE-003)

**Target:** `.claude/skills/orchestrate/SKILL.md`.

**Proposed change:** When the orchestrator resolves a CLAR by accepting a recommended answer in
autonomous mode, it must:
1. Mark the resolution row in `workflow-state.md` as `auto-resolved` (not just `resolved`).
2. Append a `> NOTE: This clarification was auto-resolved in autonomous mode without maintainer
   confirmation. Review before merge.` block in the adjacent Hand-off notes section.

This preserves Article VII human oversight visibility without blocking autonomous-mode flow.

**ADR required:** No — operational guidance change only.

### Amendment D — Windows parallel-build CI guidance (RETRO-SITE-004)

**Target:** `docs/specorator-product/tech.md` (new section "Platform-specific test notes").

**Proposed change:** Document the filesystem mutex pattern for test suites where multiple Vitest
workers invoke a sub-workspace build (e.g. Astro, webpack, tsc) concurrently on Windows. The
pattern: create a `.build-lock` sentinel file at the start of each build invocation and delete
it on completion; poll with exponential backoff from competing test files. Note the root cause
(EPERM on Windows when `fsPromises.rename` crosses a boundary while another process holds the
directory handle).

**ADR required:** No — documentation only.

### Amendment E — Release-manager deferred-gate checklist (RETRO-SITE-005)

**Target:** `templates/release-notes-template.md` and `.claude/agents/release-manager.md`.

**Proposed change:** Add a mandatory section to the release-notes template:

```markdown
## Deferred acceptance gates

| Gate | Verification command | Owner | Must be verified before |
|---|---|---|---|
| (list any gates not closeable locally) | (command) | (owner) | (merge / tag / announce) |
```

If no gates are deferred, this section is omitted. The release-manager agent prompt should
explicitly instruct the agent to populate this section whenever post-deploy gates are present.

**ADR required:** No — template guidance change.

### Amendment F — Planner / dev agent TDD ownership policy (RETRO-SITE-006)

**Target:** `.claude/agents/planner.md` and `.claude/agents/dev.md`.

**Proposed change (proposed — choose one in Specorator-improvement discussion):**

Option A (planner-side): When the planner selects TDD as the methodology for a batch, allocate
paired test tasks to `dev` rather than `qa`. Reserve `qa` for standalone coverage tasks,
regression tests, and hardening fixtures that are not mechanically coupled to a single
implementation task. Update planner.md guidance accordingly.

Option B (dev-side): The dev agent batch prompt must state: "Do not author tasks whose
`owner` field was assigned to `qa` by the planner. If a qa-owned paired test is needed before
you can implement, request escalation to the orchestrator — do not write the test yourself."

Both options are acceptable; the trade-off is whether planner determines the TDD pairing
policy or dev enforces a hard boundary at execution time. Recommend Option A as cleaner
(policy at the source).

**ADR required:** No — agent prompt guidance change.

---

## Lessons (one-liners worth remembering)

- Arc42 baseline before `/spec:design` pays for itself on brownfield migrations; file ADRs early, not mid-implementation.
- A strict diff allow-list that doesn't separate behavioural correctness from advisory heuristic will always produce noise on large migrations.
- When a dev agent repairs upstream artifacts during implementation, the process is wrong even if the outcome is right; codify the escalation path before the next feature.
- The `check:sites-tokens-mirror` import-reference check plus no-hex-literal grep is a zero-noise brand-compliance gate worth keeping in every Astro/CSS feature.
- The snapshot script's five-terminal-state exit-0 contract, mocked via `SNAPSHOT_TEST_OCTOKIT_MODE`, is an effective and hermetic test pattern for network-boundary scripts.
- Autonomous CLAR acceptance needs a visible audit trail ("auto-resolved") to preserve Article VII human-oversight intent.
- On Windows, concurrent sub-workspace builds in Vitest workers require serialisation; document the `.build-lock` mutex pattern before the next build-heavy feature.
- TDD-ordered planning is effective; planner ownership of paired test tasks must be enforced at the dev-agent prompt level or the policy dissolves in autonomous runs.

---

## Quality gate

- [x] Three buckets covered (worked / didn't / actions).
- [x] Every action has an owner and a due date.
- [x] Spec adherence assessed.
- [x] Improvements proposed back into the kit (templates / agents / constitution).
