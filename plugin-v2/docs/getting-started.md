---
title: Goal Loop — Getting started
folder: plugin-v2/docs
description: Guided first-loop walkthrough. Pairs with the /goal:welcome command. Reads in 5–10 minutes; gets you to a working loop in 15.
entry_point: false
---

# Getting started

> A guided first loop. Reads in 5–10 minutes; runs in 15. Pairs with the [`/goal:welcome`](../commands/goal/welcome.md) command — the doc walks you through the same loop the welcome skill would conduct for you.

You have just installed the `goal-loop` plugin. The next ten minutes will:

1. Verify the install is in place.
2. Define a trivial "hello world" goal so you have a contract for the loop to run against.
3. Run one full iteration (one Observe → Orient → Decide → Act → Review pass; see [glossary](glossary.md)) — with you watching every artifact land.
4. Close the loop and point you at where to go next.

If you would rather have the plugin drive this for you with conductor gating, stop reading and run `/goal:welcome hello`. The reading-along version below covers the same ground at the same depth.

The plugin is **domain-agnostic**. Examples here use a tiny self-referential goal (confirm the plugin runs in this project). Once the loop has fired once, the same shape covers code work, research, operations, content review, or any knowledge work — see [`usage-patterns.md`](usage-patterns.md).

## Install verification

Before you define a goal, confirm the plugin is in place. Three checks; thirty seconds.

- **Agents present.** `ls plugin-v2/agents/ | wc -l` — expect at least 9 (orchestrator + five phase agents + three consult-only specialists). If the count is short, the plugin folder did not copy fully — re-do the install step in [`../README.md`](../README.md).
- **Slash commands registered.** In Claude Code: `/help | grep goal:` — expect at least `/goal:start`, and ideally the full namespace (`observe`, `orient`, `decide`, `act`, `review`, `run`, `status`, `close`, `brief`, `amend`, `trace`, `welcome`). If nothing shows, your Claude Code session has not picked up the plugin folder yet — restart the session.
- **Manifest reachable.** `cat plugin-v2/.claude-plugin/plugin.json | grep '"version"'` — expect the version string to print. If the file is missing, see [`troubleshooting.md`](troubleshooting.md).

If any check fails, [`troubleshooting.md`](troubleshooting.md) lists the common causes (folder not adopted, adapter not configured, session not restarted). Do not proceed until all three pass — every later step depends on the plugin actually being loaded.

## Your first goal in 60 seconds

A goal is the contract the loop runs against. It declares what outcome you want, what limits apply, and how an outside observer would verify it is met. Without one, the loop has no anchor.

For the walkthrough, the goal is deliberately self-referential — *confirm the plugin runs in this project*. The shape is real; the data is small.

The canonical seed lives at [`../examples/hello-loop/goal-state.md`](../examples/hello-loop/goal-state.md). Copy it to `goals/hello-loop/goal-state.md`:

```
mkdir -p goals/hello-loop/observations goals/hello-loop/actions goals/hello-loop/reviews goals/hello-loop/archive
cp plugin-v2/examples/hello-loop/goal-state.md goals/hello-loop/goal-state.md
```

Then open `goals/hello-loop/goal-state.md` and surgically remove two lines:

- The `example: true` frontmatter line (frontmatter — the YAML block at the top of each `.md` file, parsed by Obsidian and Dataview; see [glossary](glossary.md)).
- The body notice that begins `> **EXAMPLE — this is the seed for /goal:welcome's hello-world path.**` (the whole blockquote).

Everything else is correct as-is. The file declares:

- **Intent.** Confirm the plugin runs end-to-end in this project.
- **Constraints.** Do not edit anything outside `goals/hello-loop/`. Complete in one iteration.
- **Acceptance criteria** (falsifiable, observer-checkable conditions that decide "done"; see [glossary](glossary.md))**.** Three falsifiable items — sign-off flag set, one observation file produced, one review file with outcome `close-met`.
- **Mode.** `one-shot`. Cadence `null`. (Recurring goals carry a cadence; this one closes after a single iteration.)
- **Observe source** (a declared input the observer scans — a feed, repo, inbox, document, person, command, etc.; see [glossary](glossary.md))**.** One — `goals/hello-loop/` as a document target. Trivial because the goal is self-referential.
- **Act gate** (the human approval before Act executes any decision; see [glossary](glossary.md))**.** `always`. Every action is human-gated, even the trivial ones — the point is to exercise the gate.
- **Status.** `draft`. **`goal_signed_off`.** `false`. The loop refuses to advance until you sign off.

### Sign the goal gate

The **goal gate** (the human approval of the goal contract before the first iteration; see [glossary](glossary.md)) is one of two non-negotiable human gates in the method. You read the goal, agree it is the contract you want, and sign off. In a normal run this is `AskUserQuestion` driven by [`set-goal`](../skills/set-goal/SKILL.md); reading along, you flip two fields by hand.

Edit the frontmatter of `goals/hello-loop/goal-state.md`:

```
status: active
goal_signed_off: true
```

That is the gate signed. The loop may now advance.

## What just happened

After the seed copy and the gate sign-off, `goals/hello-loop/` contains:

```
goals/hello-loop/
├── goal-state.md            # the contract you just signed
├── observations/            # empty — observer will write here
├── actions/                 # empty — actor will write here
├── reviews/                 # empty — loop-reviewer will write here
└── archive/                 # empty — for rolled history on long-running goals
```

Each file or folder is owned by exactly one writer per the [`goal-state.md` ownership matrix](../skills/_shared/goal-state.md#ownership-matrix). You will not edit any of them directly from here on; the phase skills do.

## Drive the loop manually

The full iteration is five phases. You can run them one at a time and inspect each artifact as it lands, or drive the whole thing with `/goal:run hello-loop` and watch the orchestrator dispatch each phase in order. The reading version below does it one phase at a time so you can see what changes after each step.

### Observe

```
/goal:observe hello-loop
```

The [`observe`](../skills/observe/SKILL.md) skill dispatches the [`observer`](../agents/observer.md) subagent (a focused agent role the plugin dispatches for a specific phase; see [glossary](glossary.md)) against the single declared source (`goals/hello-loop/`). The observer scans, records raw signals, and writes one observation file:

```
goals/hello-loop/observations/2026-05-16T10-00-00.md
```

The filename is an ISO-8601 UTC timestamp. The file lists what the observer found — for the hello-world goal, that is a small set of signals describing what is in the folder right now (the seeded `goal-state.md`, four empty sub-directories, no prior artifacts). Open it. Every claim is sourced; nothing is invented.

The orchestrator appends a row to `goal-state.md`'s `## History` table recording the observe phase: `started_at`, `ended_at`, free-text outcome, and the relative path to the artifact.

### Orient

```
/goal:orient hello-loop
```

The [`orient`](../skills/orient/SKILL.md) skill dispatches the [`orienter`](../agents/orienter.md) subagent. It reads every observation in the current iteration, plus the goal, plus any prior `orientation.md`, and writes a refreshed synthesis to:

```
goals/hello-loop/orientation.md
```

Every claim cites an observation by file and signal index. Nothing is speculative — orientation is evidence-based per [Article IV of the constitution](../memory/constitution.md). For hello-world the synthesis is short: the goal is in place, the loop folder is intact, no contradiction is visible against the acceptance criteria.

### Decide

```
/goal:decide hello-loop
```

The [`decide`](../skills/decide/SKILL.md) skill dispatches the [`decider`](../agents/decider.md) subagent. It reads the orientation and proposes a ranked set of next actions with rationale and confidence, written to:

```
goals/hello-loop/decisions.md
```

For a well-formed hello-world iteration the decision set will be small — typically a single action that records "the seeded state is sufficient; no further action required" or a small confirmatory write into `goals/hello-loop/`.

Now the **act gate** fires. The `decide` skill surfaces the decision set and asks you to approve, approve a subset, or reject. This is the second non-negotiable human gate. You see exactly what would be done before it runs. For hello-world, you approve.

### Act

```
/goal:act hello-loop
```

The [`act`](../skills/act/SKILL.md) skill dispatches the [`actor`](../agents/actor.md) subagent against only the approved actions. Each action produces one log under:

```
goals/hello-loop/actions/<action-id>.md
```

The log records exactly what was done, what changed, and what was skipped. Evidence (diffs, output, hashes) is linked, not summarised — per [Article VIII (Transparency)](../memory/constitution.md). For hello-world the act is trivial and reversible; for a real goal it would carry a rollback plan.

### Review

```
/goal:review hello-loop
```

The [`review-loop`](../skills/review-loop/SKILL.md) skill dispatches the [`loop-reviewer`](../agents/loop-reviewer.md) subagent. It compares the outcome of the iteration to each acceptance criterion individually, writes:

```
goals/hello-loop/reviews/2026-05-16T11-30-00.md
```

…and returns one of four loop outcomes. For hello-world all three acceptance criteria are met (sign-off flag set, one observation, one review with outcome `close-met`), so the verdict is **`close-met`**. The orchestrator updates `goal-state.md` to `status: done`, `current_phase: closed`, and appends the closure row to `## History`.

That is one full iteration end-to-end.

## Closing the loop

Every review returns one of four outcomes. You will see all four eventually; here is the short version.

- **`close-met`** — every acceptance criterion is met with cited evidence. The goal becomes `status: done`. Hello-world should end here on the first pass.
- **`close-abandon`** — the goal is no longer worth pursuing. The reviewer records rationale; the goal becomes `status: cancelled`. Use this when reality changes and the goal is moot — not when the loop feels long. Closure is honest per [Article X](../memory/constitution.md).
- **`amend`** — the goal needs revising before the next iteration. The reviewer flags the section that needs to change; [`/goal:amend`](../commands/goal/amend.md) drives the structured change and re-runs the goal gate.
- **`continue`** — acceptance is not yet met but the goal is sound. The orchestrator starts iteration N+1 by re-entering Observe.

The closure outcome is recorded in the review file *and* in `goal-state.md`'s `## History` row. There is no silent closure.

## Where to go next

Three reading paths from here, depending on what you want to do next.

- **Extend the plugin** — add a new observe-source type, a new decision-ranking criterion, a domain-specific template, or a narrower agent tool list. Read [`customizing.md`](customizing.md). Every extension lives in your project; the plugin folder stays clean for upgrades.
- **Pick a real pattern** — the five canonical use-case shapes (issue resolution, daily brief, incident triage, release readiness, continuous awareness) plus the policy-consultation pattern live in [`usage-patterns.md`](usage-patterns.md). Pick the one that matches your work; copy a goal from [`../examples/`](../examples/) and edit.
- **Wire a recurring loop** — if your goal is recurring (e.g. a daily brief), [`cadence-recipes.md`](cadence-recipes.md) shows cron, GitHub Actions, and systemd recipes for scheduling `/goal:run`. The plugin itself schedules nothing.

For the canonical method definition — phases, agents, gates, state model, vocabulary — read [`method.md`](method.md). For the ten governing principles, read [`../memory/constitution.md`](../memory/constitution.md). For the vocabulary in one place, read [`glossary.md`](glossary.md).

## If you got lost

The loop is small enough to inspect at every step. Recovery affordances:

- **`/goal:status hello-loop`** — read-only snapshot. Tells you what phase the goal is in, what iteration, what was the last action, and which acceptance criteria are open.
- **`/goal:trace hello-loop`** — read-only walk of the full reasoning trail for the current iteration, criterion → review verdict → action → decision → orientation → observation. Surfaces gaps in the trail.
- **`goals/hello-loop/goal-state.md` `## History` table** — every phase transition is logged. Read top to bottom to see where the loop is.
- **[`troubleshooting.md`](troubleshooting.md)** — problem → cause → fix for the common loop blockers (goal gate not signed, observer ran but wrote nothing, decision set rejected, act gate timed out).

If a check or gate is making you fight the tool, fix the goal definition. Most loop pain traces to an under-specified acceptance criterion or a missing observe source. The Goal Loop is process-light; the contract is where the work lives.
