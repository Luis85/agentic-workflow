---
name: acceptance-criteria-helper
description: Walk a user through writing or sharpening a falsifiable acceptance criterion for a Goal Loop goal. Applies a structured rubric (observer-checkable, binary or measurable, bounded, single-clause, evidence-source named), proposes rewrites, and produces an amend-ready criterion block. Use when set-goal flags a criterion as not falsifiable, when the loop-reviewer surfaces an unmeasurable criterion, or when the user says "help me write acceptance criteria", "make this criterion falsifiable", "tighten this acceptance".
argument-hint: [goal-slug or candidate criterion text]
---

# Acceptance Criteria Helper

Sharpen one or more acceptance criteria until each is **falsifiable** — an outside observer can verify met / unmet without consulting the author. Apply a five-item rubric, propose rewrites, and produce a criterion block ready to paste into `/goal:amend <slug>` (or `/goal:start <slug>` in amend mode). This skill is the dedicated affordance behind the clarity gate `set-goal` already enforces; it is invocable directly when the user wants help on a single criterion outside the full intake.

This skill does not write `goal-state.md`. Changes to a live goal route through `set-goal` so the goal gate re-signs on amend.

## Read first

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) — gating, escalation, and scope-discipline rules.
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — the `## Acceptance Criteria` section contract and the clarity gate rule.
- [`../../docs/goal-orientation.md`](../../docs/goal-orientation.md) §"What 'falsifiable' means here", §"EARS — a structured pattern for falsifiable criteria", and §"Goal Quality Checklist".
- [`../../templates/acceptance-criteria-template.md`](../../templates/acceptance-criteria-template.md) — the five EARS patterns (Ubiquitous, Event-driven, State-driven, Optional feature, Unwanted behaviour) this skill surfaces as multi-choice options on each rewrite.
- The active `goals/<slug>/goal-state.md` (if a slug is given) — read it before proposing rewrites so existing criteria stay in scope.

## What you do, step by step

1. **Resolve scope.** Inspect `$ARGUMENTS`:
   - If it matches an existing `goals/<slug>/`, target that goal.
   - If it is free text and not a slug, treat it as a candidate criterion to sharpen.
   - If it is empty, ask via a single `AskUserQuestion`: `Sharpen one criterion of an existing goal` / `Draft a new criterion from scratch` / `Sweep all criteria of a goal`. On the first or third, ask for the slug; on the second, ask for the candidate text.
2. **Run the falsifiability rubric, one criterion at a time, one round per criterion.** Each round batches its questions into a single `AskUserQuestion` (≤ 4 questions per round). The five rubric items:
   - **Observer-checkable** — can an outside party verify met / unmet without consulting the author?
   - **Binary or measurable** — yes/no, or threshold + unit + verification source?
   - **Single-clause** — no hidden ANDs (an "X AND Y" criterion is really two; split it).
   - **Bounded** — when does verification run — every iteration / once at close / on demand?
   - **Evidence-source named** — which declared observe source produces the signal? (Cross-reference `## Observe Sources` in `goal-state.md` when targeting an existing goal.)
3. **For each failing rubric item, offer 2-3 reframed candidates** as multi-choice options in the same `AskUserQuestion`, plus a free-text "Other". Show the original criterion verbatim and one-line why it failed (e.g., "no threshold", "no observer-visible signal", "two clauses — split required").
4. **Anchor the rewrite on an EARS pattern.** Before proposing the final rewrite for a failing criterion, load [`../../templates/acceptance-criteria-template.md`](../../templates/acceptance-criteria-template.md). Present the five EARS patterns from the template as multi-choice options in a single `AskUserQuestion`: `Ubiquitous (always true)` / `Event-driven` / `State-driven` / `Optional feature` / `Unwanted behaviour` / `None of these — write free-form (falsifiability still required)`. On the user's pick, show the canonical shape of the chosen pattern (e.g., `When <trigger>, the <system> shall <response>.`) and propose a rewrite that fills the named slots. If the user picks the free-form option, record the deviation reason in the rendered block per the template's "When EARS does not fit" guidance, and still require the rewrite to pass the five-item rubric.
5. **Loop until the criterion passes all five rubric items**, or the user explicitly opts out. If the user opts out, record the opt-out reason in the rendered block so the goal gate sees it before signing.
6. **Render the passing criterion in the canonical shape** for `## Acceptance Criteria` in `goal-state.md`:

   ```
   <n>. <criterion in one sentence — EARS-shaped where applicable>
        verified by: <observe-source-id> at <when>
   ```

   Where `<n>` is the criterion's number in the goal's existing list (or `1` for a fresh draft), `<observe-source-id>` is one declared row from `## Observe Sources`, and `<when>` is `every iteration` / `at close` / `on demand`. The criterion sentence itself should follow the EARS shape chosen in step 4 (or carry the free-form deviation reason recorded there).
7. **If targeting an existing goal:** emit an **amend block** the user can paste into `/goal:amend <slug>`. Format:

   ```
   Section to amend: Acceptance Criteria
   Action: replace criterion #<n>  |  add criterion  |  split criterion #<n> into <n> and <n+1>
   New text:
   <rendered block from step 6>
   Rationale: <one line — which rubric items the original failed; EARS pattern chosen>
   ```

   Do **not** edit `goal-state.md` directly. Tell the user the amend block goes through `/goal:amend <slug>` (or `/goal:start <slug>` in amend mode), which re-runs the goal gate.
8. **If drafting standalone** (no slug): print the rendered block plus a one-line note that the user can paste it into their next `/goal:start` Round B answer.

## Outputs

Console only:

- The rendered criterion block(s) in canonical shape.
- For existing goals, an amend block the user pastes into `/goal:amend <slug>`.

No file writes. This skill never edits `goal-state.md` — that is `set-goal`'s contract per [`../_shared/goal-state.md`](../_shared/goal-state.md).

## Boundaries

Generic conductor constraints: [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md) §"Constraints common to all Goal Loop conductors". Specifics for this skill:

- **Never** edit `goals/<slug>/goal-state.md` directly. Always route changes through `set-goal` via `/goal:amend` or `/goal:start`.
- **Never** accept a criterion that fails the rubric. Loop on it until it passes, or record an explicit user opt-out in the rendered block.
- **Never** invent an observe source. If the user names a verification source not in `## Observe Sources`, surface that as a separate amendment (Observe Sources) before sharpening proceeds.
- **Never** silently merge two clauses into one. If a candidate has a hidden AND, split it into two criteria and render both.
- **Never** dispatch a phase agent. This skill is intake-shaped — it produces text for the user to confirm and route.

## References

- [`../_shared/loop-pattern.md`](../_shared/loop-pattern.md).
- [`../_shared/goal-state.md`](../_shared/goal-state.md) — `## Acceptance Criteria` contract.
- [`../../docs/goal-orientation.md`](../../docs/goal-orientation.md) — falsifiability examples and the Goal Quality Checklist.
- [`../set-goal/SKILL.md`](../set-goal/SKILL.md) — the only writer of `## Acceptance Criteria`.
- [`../../memory/constitution.md`](../../memory/constitution.md) §Article I (Goal Primacy), §Article IX (Escalate, Don't Invent).
