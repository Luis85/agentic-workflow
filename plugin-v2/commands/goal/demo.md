---
description: One-command first-touch — scaffolds the hello-loop goal and runs one complete iteration end-to-end. The fastest way to see the plugin work. No prompts; no acceptance-criteria interview; ideal for "does this even work in my project?".
argument-hint: (none)
allowed-tools: [Read, Edit, Write, Bash]
model: haiku
---

# /goal:demo

Zero-input first-touch. Scaffolds `goals/hello-loop/` from [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md), drives one complete Observe → Orient → Decide → Act → Review iteration, and reports what landed. Equivalent to `/goal:welcome hello` but without the choice gate or per-phase narration — the loop runs end-to-end on a pre-signed seed.

Use this when you want to confirm the plugin works in your project before investing in a real goal. For the guided walkthrough with explanations between phases, use [`/goal:welcome`](welcome.md) instead.

## Inputs

- `$1` *(optional)* — alternate demo slug. Defaults to `hello-loop`. The slug only renames the scaffolded folder; the seed content is unchanged.

## Procedure

1. **Detect prior scaffold.** If `goals/<slug>/` already exists, surface via `AskUserQuestion`:
   - `Skip — goal already scaffolded; just run an iteration` (Recommended) — proceed to Step 4 against the existing folder.
   - `Re-scaffold — archive existing and start fresh` — move the existing folder to `goals/<slug>/archive/<iso-timestamp>/` and continue from Step 2.
   - `Cancel` — exit without changes.
2. **Scaffold from the seed.** `mkdir -p goals/<slug>/observations goals/<slug>/actions goals/<slug>/reviews goals/<slug>/archive` (Bash). Then `Write` `goals/<slug>/goal-state.md` by copying [`../../examples/hello-loop/goal-state.md`](../../examples/hello-loop/goal-state.md) with four surgical edits:
   - Remove the `example: true` frontmatter line.
   - Remove the `EXAMPLE — this is the seed for /goal:welcome's hello-world path` body notice block.
   - Flip `status: active` (was `draft`).
   - Flip `goal_signed_off: true` (was `false`). The demo is pre-signed by virtue of being a verified seed — no goal-gate interview.
3. **Print the "what you just got" summary** — three lines: slug, intent (from the seed's `intent` field), acceptance criteria (count + first criterion verbatim).
4. **Dispatch the [`goal-loop`](../../skills/goal-loop/SKILL.md) skill** against `<slug>` to drive **one** iteration end-to-end. The skill sequences `observe` → `orient` → `decide` → (act gate; the seed's `act_gate: always` policy still applies even for the trivial demo set) → `act` → `review-loop`. Required decision-metadata fields (`rationale`, `confidence`, `reversible`) are verified by the `decide` skill before the act gate opens.
5. **Print the closing summary** — one line for the review outcome and one recommendation: `/goal:trace <slug>` to walk the reasoning trail produced by this run.

## Don't

- **Don't ask the user to fill in a goal.** That is `/goal:welcome tour` (concept walkthrough) or `/goal:start` (full intake). `/goal:demo` is a zero-input first-touch and the seed is the contract.
- **Don't run multiple iterations.** One iteration only, matching [`/goal:run`](run.md)'s one-iteration contract. If the review returns `continue`, surface the outcome verbatim and stop — the user re-invokes the loop on their own terms.
- **Don't write to [`../../examples/hello-loop/`](../../examples/hello-loop/).** That folder is the canonical seed; the scaffolded copy lands in `goals/<slug>/` only.
- **Don't bypass the act gate** even though the goal is pre-signed. The seed declares `act_gate: always` for the same reason the welcome flow does — the point is to exercise every non-negotiable gate end-to-end.
