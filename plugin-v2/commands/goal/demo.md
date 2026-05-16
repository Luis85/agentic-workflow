---
description: One-command first-touch — scaffolds the hello-loop goal and runs one complete iteration end-to-end. The fastest way to see the plugin work. No prompts; no acceptance-criteria interview; ideal for "does this even work in my project?".
argument-hint: (none)
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
model: haiku
---

# /goal:demo

Zero-input first-touch. Scaffolds `goals/hello-loop/` from [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md), drives one complete Observe → Orient → Decide → Act → Review iteration, and reports what landed. Equivalent to `/goal:welcome hello` but without the choice gate or per-phase narration — the loop runs end-to-end on a pre-signed seed.

Use this when you want to confirm the plugin works in your project before investing in a real goal. For the guided walkthrough with explanations between phases, use [`/goal:welcome`](welcome.md) instead.

## Inputs

- `$1` *(optional)* — alternate demo slug. Defaults to `hello-loop`. When `$1` is anything other than `hello-loop`, the seed is **rewritten in place** so the scaffolded `goal-state.md` is internally consistent with the new slug: every `slug:` mention, every `goals/hello-loop/...` path, every acceptance-criterion that names artifacts under `hello-loop/`, every observe-source target, and every constraint reference is rewritten to point at `goals/<$1>/`. The acceptance bar stays the demo bar (one observation file, one action log, one review with `outcome: close-met`) but it is checked against the renamed folder, not against `hello-loop/`. Without this rewrite, `goal-state.md` would advertise `goals/<$1>/` in its parent path while its body and acceptance criteria still cited `goals/hello-loop/`, producing mismatched evidence paths and failing the demo's own checks for any non-default slug.

## Procedure

1. **Detect prior scaffold.** If `goals/<slug>/` already exists, **read its `goal-state.md` frontmatter first** to determine `status`. Branch on the read:
   - **`status: done | cancelled`** (the prior demo already closed) — the `goal-loop` flow refuses to resume terminal goals (it routes to revive/inspect handling), so the "Skip and run iteration" path would dead-end. Surface via `AskUserQuestion`: `Re-scaffold — archive the closed goal and start fresh` (Recommended for this case; same archive flow as below) / `Inspect the closed goal — exit, recommend /goal:status <slug>` / `Cancel`. Do **not** offer "Skip" here; it cannot succeed on a terminal goal.
   - **`status: active | paused | blocked | draft`** (the prior scaffold is reusable) — surface via `AskUserQuestion`: `Skip — goal already scaffolded; just run an iteration` (Recommended) — proceed to Step 4 against the existing folder. / `Re-scaffold — archive existing and start fresh` / `Cancel`.
   - **No `goal-state.md` in the folder, or unreadable** — treat as state drift; recommend `Re-scaffold` only and surface the drift to the user; do not silently overwrite.

   The `Re-scaffold` action (in any branch): move the existing folder to a **sibling** archive path `goals/_archive/<slug>-<iso-timestamp>/` (Bash, `mkdir -p goals/_archive && mv goals/<slug> goals/_archive/<slug>-<iso-timestamp>`). `goals/_archive/` is a separate directory from the goal's own `archive/` subfolder — `mv` would fail if asked to move a directory into its own descendant. The `_archive` prefix matches the `_session/` convention used elsewhere for non-goal directories under `goals/`. Then continue from Step 2.
2. **Scaffold from the seed.** `mkdir -p goals/<slug>/observations goals/<slug>/actions goals/<slug>/reviews goals/<slug>/archive` (Bash). Then `Write` `goals/<slug>/goal-state.md` by copying [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md), then stripping every key that is **not** in the canonical `goal-state.md` schema ([`../../skills/_shared/goal-state.md`](../../skills/_shared/goal-state.md) §"YAML frontmatter"). State readers reject undeclared keys; preserving example metadata produces malformed live state. The required edits:
   - **Strip example-only frontmatter keys:** `title`, `description`, `aliases`, `example`, plus any other key not in the schema's required-or-optional list. The schema accepts: `slug`, `intent`, `constraints`, `acceptance_criteria`, `mode`, `cadence`, `observe_sources`, `act_gate`, `status`, `current_phase`, `iteration`, `created_at`, `updated_at`, `tags`, plus the optional set `goal_signed_off`, `last_review`, `escalation_contact`, `parallel_observe`, `parallel_act`, `demo_seed`. Anything else is dropped.
   - **Strip the EXAMPLE body notice block** (`> [!warning] Example only — do not consume` or the prose-blockquote variant).
   - **Flip `status: active`** (was `draft`).
   - **Flip `goal_signed_off: true`** (was `false`). The demo is pre-signed by virtue of being a verified seed — no goal-gate interview.
   - **Set `demo_seed: true`** in frontmatter. This is the auditable marker that distinguishes a demo-signed goal from a human-signed one. `/goal:amend` refuses to clear it silently — promoting a demo-signed goal to a real one requires a recorded amendment under `memory/amendments/`.
   - **Refresh `created_at` and `updated_at`** to the current ISO-8601 timestamp (the seed's timestamps are example-only).
   - **Update `tags:`** to drop any tag value still referring to `example` (the canonical `goal-loop/artifact/goal-state`, `goal-loop/status/active`, `goal-loop/phase/scope` namespace stays — the orchestrator regenerates the status/phase entries on every transition; the initial values just need to match the demo-flipped `status: active` and seed-default `current_phase: scope`).
   - **Append the canonical `## Health` body section** if absent from the seed: `Iteration count: 0 of <max_iterations>`, `Consecutive rejects: 0 of <max_consecutive_rejects>`, `Failed acts (lifetime): 0 of <max_failed_acts>`, `Hard-stop status: healthy`. Per [`../../templates/goal-state-template.md`](../../templates/goal-state-template.md) §"## Health"; the orchestrator refreshes it on every phase transition but the first transition's preflight expects the block to exist.
3. **Record the demo origin in `## History`.** Dispatch `goal-orchestrator` to append a row before any phase runs: `| 0 | scope | <iso-timestamp> | <iso-timestamp> | amend | memory/amendments/_demo-seed-origin.md |`. The `outcome: amend` is the canonical four-value enum value; the `artifact` column points at a marker file under `memory/amendments/` whose body records that this row is a `/goal:demo` pre-signed origin rather than a human goal-gate clearance. If `memory/amendments/_demo-seed-origin.md` does not exist, write it once: a one-paragraph note explaining that any `## History` row pointing here represents a demo-signed goal whose `goal_signed_off: true` was set by `/goal:demo`, not by a human approver. Article III §1 (human goal-gate) is not bypassed silently — the audit trail names the bypass for what it is.
4. **Print the "what you just got" summary** — three lines: slug, intent (from the seed's `intent` field), acceptance criteria (count + first criterion verbatim).
5. **Dispatch the [`goal-loop`](../../skills/goal-loop/SKILL.md) skill** against `<slug>` to drive **one** iteration end-to-end. The skill sequences `observe` → `orient` → `decide` → (act gate; the seed's `act_gate: always` policy still applies even for the trivial demo set) → `act` → `review-loop`. Required decision-metadata fields (`rationale`, `confidence`, `reversible`) are verified by the `decide` skill before the act gate opens.
6. **Print the closing summary** — one line for the review outcome and one recommendation: `/goal:trace <slug>` to walk the reasoning trail produced by this run.

## Don't

- **Don't ask the user to fill in a goal.** That is `/goal:welcome tour` (concept walkthrough) or `/goal:start` (full intake). `/goal:demo` is a zero-input first-touch and the seed is the contract.
- **Don't run multiple iterations.** One iteration only, matching [`/goal:run`](run.md)'s one-iteration contract. If the review returns `continue`, surface the outcome verbatim and stop — the user re-invokes the loop on their own terms.
- **Don't write to [`../../examples/hello-loop/`](../../examples/hello-loop/).** That folder is the canonical seed; the scaffolded copy lands in `goals/<slug>/` only.
- **Don't bypass the act gate** even though the goal is pre-signed. The seed declares `act_gate: always` for the same reason the welcome flow does — the point is to exercise every non-negotiable gate end-to-end.
- **Don't omit the demo-origin History row or `demo_seed: true` marker.** A demo-signed goal whose audit trail looks like a human-signed goal breaks Article III §1 and Article VIII §1 — the goal gate is the load-bearing guarantee, and `goal_signed_off: true` must always trace to either a human signature in `## History` or an explicit demo-origin marker.
