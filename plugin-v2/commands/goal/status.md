---
description: Print the current state of a goal — phase, iteration, last actions, last review verdict, open acceptance criteria. Read-only.
argument-hint: [goal-slug]
allowed-tools: [Read, Grep, AskUserQuestion]
model: haiku
---

# /goal:status

Report the current state of a goal. **Read-only** — no artifact is written or modified.

## Inputs

- `$1` — goal slug (optional). When omitted:
  - If exactly one goal under `goals/` has `status: active`, use it.
  - If zero or more than one is active, list all goals (slug, status, current phase, iteration) and ask the user to pick — or report all of them in a compact table when the user asks for a portfolio view.

## Procedure

1. Resolve the goal slug from `$1` or by inspecting `goals/`.
2. Read `goals/<slug>/goal-state.md`. Extract:
   - `status`, `mode`, `cadence` (if recurring), `goal_signed_off`.
   - `current_phase`, `iteration`, `updated_at`.
   - The most recent `## History` row (phase, outcome, artifact link).
3. Locate the most recent artifacts:
   - Last observation index under `goals/<slug>/observations/` — newest by filename timestamp (filenames are `<iso-timestamp>--<src-id>.md` or `<iso-timestamp>--_index.md` / `--_merged.md`).
   - Current `goals/<slug>/orientation.md` (if any).
   - Last decision block in `goals/<slug>/decisions.md` (and its `status` — proposed / approved / done / failed / rejected / deferred).
   - Last action file under `goals/<slug>/actions/iter-<n>/` — **newest by frontmatter `ended_at` (preferred) or file mtime**; action logs are named by action id (`a-1.md`, `a-2.md`), not timestamp, so filename ordering is unreliable for "most recent action". `ended_at` is the schema field defined in `templates/action-log-template.md`.
   - Last review under `goals/<slug>/reviews/` and its recommended outcome — newest by filename timestamp (`<iso-timestamp>.md`).
4. Compute the **open acceptance criteria**: from `goal-state.md`'s declared criteria, filter to those not marked `met` in the most recent review (criteria the loop is still working on).
5. **Read `health.md` if present.** Read `goals/<slug>/health.md`. Extract its `## Snapshot` line (status, last phase, last updated, stalled-since, iteration) and its `## Trend` paragraph. Surface these at the **top** of the status report — before the structured per-phase details — so an SRE or operator gets the rolling observability summary first. If `health.md` is absent (goal was created before this template shipped, or no phase transition has run yet), note that explicitly with a one-line "no `health.md` present yet (will be written on the next phase transition)" and skip the snapshot block.
6. Print a compact, human-readable report:
   - Print a 1-line headline first, then the structured report. Headline format: *"`<slug>` @ iter `<n>`, phase `<X>`, `<K>`/`<N>` criteria green, gate pending: `<none | act-gate for decision-set <id>>`, last activity `<H>` ago."* The 1-line headline answers "where am I?" before the structured report fills in the rest.
   - Health — `health.md` `## Snapshot` block (status, last phase, last updated, stalled-since, iteration) followed by the `## Trend` paragraph. Skip with a one-line note if `health.md` is absent.
   - Phase — `current_phase`, `iteration`, count of approved action IDs in the latest decision set's `## Human Approval` section (if any).
   - Last activity — timestamps and paths for the most recent observation, orientation, decision block, action, and review.
   - Last verdict — the `loop-reviewer`'s recommended outcome and per-criterion verdicts (one line each).
   - Open acceptance criteria — bullet list of criteria not yet `met`.
   - Suggested next command — derived from `current_phase` (e.g. `observe` → `/goal:observe`, `act` → `/goal:act`, `review` → `/goal:review`, terminal status → no action needed).

## Don't

- Don't write or modify any file. `/goal:status` is read-only — that is its contract.
- Don't dispatch any phase agent or skill. Status reads artifacts directly.
- Don't infer beyond what the artifacts say. If a field is missing, report it as missing rather than guessing.
