---
title: "Example: Issue Resolution Walkthrough"
description: End-to-end narrative of using the goal-loop plugin to resolve a scoped issue in a single iteration.
---

# Example — Issue Resolution Walkthrough

> A narrative walkthrough of the issue-resolution pattern (see [`../usage-patterns.md`](../usage-patterns.md#1-issue-resolution-one-shot-bounded)). The example is intentionally generic: a wiki redirects breakage. Software framing is illustrative, not required — the same flow works for a contract-clause review or a marketing-copy error.

The narrative follows the user's prompts, the orchestrator's gating, and the artifacts each phase agent writes. A worked artifact set for this example lives under [`../../examples/issue-resolution/`](../../examples/issue-resolution/).

## Setup

The user opens the plugin in a project and types:

> "Let's run a goal loop. The wiki redirects for legacy URLs are broken — all `/old/...` paths return 404 instead of pointing at the new slugs. I want to fix it."

The orchestrator calls the `set-goal` skill, which interviews the user for intent, constraints, acceptance criteria, mode, and observe sources. The interview produces:

- **Slug.** `wiki-redirect-fix`
- **Intent.** "Resolve the wiki-redirect breakage so legacy URLs land on the new article slugs without 404s."
- **Constraints.** No changes to article content; redirect mapping changes only; complete within one working day.
- **Acceptance criteria.**
  1. Every legacy URL listed in `legacy-urls.txt` returns a 301 to a working article slug.
  2. No `/old/...` URL returns a 404 in a fresh crawl.
  3. The redirect map change is reviewed and merged.
- **Mode.** `one-shot`, no cadence.
- **Observe sources.** The wiki repo's `redirects.yaml`, the `legacy-urls.txt` inventory, the production crawl log from the last week, the issue thread.
- **Act gate.** `always` — every change ships through a PR for review.

The user signs off on `goal-state.md`. The orchestrator records the **goal gate** as cleared and recommends `/goal:observe`.

## Iteration 1

### Observe

The orchestrator dispatches one `observer` per source (four in parallel, since the goal allows fan-out — `parallel_observe` defaults to `true` when more than one source is declared, per [the schema](../../skills/_shared/goal-state.md#optional-frontmatter); set it to `false` if you want strictly sequential observers). Each observer writes a file under `goals/wiki-redirect-fix/observations/`:

- `2026-01-15T09-00-00--redirects-yaml.md` — raw current redirect entries, sorted; flags entries with missing targets.
- `2026-01-15T09-00-00--legacy-urls.md` — full inventory list, 312 entries; marks which appear in the current redirect map.
- `2026-01-15T09-00-00--crawl-log.md` — quotes 41 distinct `/old/...` paths that returned 404 in the past week, with timestamps.
- `2026-01-15T09-00-00--issue-thread.md` — quotes the original reporter's two URLs, the maintainer's hypothesis ("we shipped the slug rename without regenerating the map"), and the follow-up confirmation request.

Each observation file lists signals only — quotes, paths, counts. No interpretation. The orchestrator notes the artifacts in `goal-state.md` iteration log and moves on.

### Orient

The orchestrator dispatches one `orienter`. It reads the four observation files and writes `goals/wiki-redirect-fix/orientation.md`. The synthesis includes:

- **Summary.** Of the 312 legacy URLs, 271 are mapped correctly, 38 are mapped to slugs that no longer exist (mapping rot from a prior rename), and 3 are unmapped entirely. The 41 unique 404s observed in the crawl all fall in the 38 + 3 set.
- **Signal map.**
  1. Every legacy URL → 301 to working slug — **partial** — 271 / 312 verified.
  2. No `/old/...` 404 in fresh crawl — **unmet** — 41 distinct 404s observed.
  3. Redirect map change reviewed and merged — **unknown** — no PR yet.
- **Contradictions.** None.
- **Recommended areas for decision.** Closing the 38 broken-target mappings and the 3 unmapped URLs.

The orchestrator updates `goal-state.md` and moves on.

### Decide

The `decider` reads orientation, prior decisions (none), and the goal. It writes a decision block appended to `goals/wiki-redirect-fix/decisions.md`:

| id | action | rationale | impact | confidence | cost | reversible | gate |
|---|---|---|---|---|---|---|---|
| a-1 | Regenerate redirect targets for the 38 mapped-but-broken entries by running `tools/refresh-redirects` against `legacy-urls.txt` and writing the new targets into `redirects.yaml`. | because orientation §Signal-Map #2 shows 38 targets stale; refresh-tool already exists | H | H | L | Y (local edit) | human |
| a-2 | Add the 3 unmapped URLs to `redirects.yaml` with targets chosen from `legacy-urls.txt` notes. | because orientation flags 3 unmapped entries; the notes name the canonical replacement slug | H | M | L | Y | human |
| a-3 | Open a PR with the updated `redirects.yaml`, link the issue, request a maintainer review. | because criterion #3 requires merge; the PR is the gate | H | H | L | Y (until merge) | human |

The decider recommends approving all three as a set; they are independent enough that the user could approve a subset. The block is the **act gate** — the orchestrator stops and asks the user.

### Act gate

The user reviews `decisions.md`. They approve a-1, a-2, and a-3 unchanged. The orchestrator records the approval against the decision-set id in `goal-state.md` and dispatches the `actor`.

### Act

Three actors run, one per action, in parallel:

- `goals/wiki-redirect-fix/actions/iter-1/a-1.md` — runs `tools/refresh-redirects`, captures the diff (38 entries updated), records the command output.
- `goals/wiki-redirect-fix/actions/iter-1/a-2.md` — edits `redirects.yaml` to add the 3 entries, captures the diff and the source notes that justified each chosen target.
- `goals/wiki-redirect-fix/actions/iter-1/a-3.md` — opens the PR via the host's PR tool, captures the URL and the request-for-review acknowledgement.

Each action file copies the approved action verbatim, lists the executed steps with timestamps, links the produced artifacts, and sets `status: done`. No actor expands scope; each stays inside its assigned action.

### Review

The `loop-reviewer` reads all artifacts and writes `goals/wiki-redirect-fix/reviews/2026-01-15T11-30-00.md`:

- **Acceptance check.**
  1. 312 / 312 legacy URLs → 301 to working slug — **met** — see a-1 diff, a-2 diff.
  2. No `/old/...` 404 in fresh crawl — **met** — re-crawl on staging shows 0 of 41 prior 404 URLs still failing.
  3. Redirect map change reviewed and merged — **partial** — PR open, awaiting maintainer.
- **Outcome.** `continue` — criterion #3 not yet met; one short follow-up iteration expected.
- **Next steps.** Re-observe the PR's state after the maintainer review; no other source needs re-scan.

## Iteration 2

The orchestrator re-enters Observe with a single source (the PR). The observer captures the merged status; the orienter records criterion #3 as met; the decider proposes "no action this iteration"; the reviewer writes `outcome: close-met`.

The orchestrator sets `goal-state.md` to `status: done` and archives the working artifacts. The loop is closed.

## What the user typed, in total

Five prompts:

1. The initial goal statement.
2. Sign-off on `goal-state.md` (the goal gate).
3. "Run the next phase" after each agent completes (or a single "drive the full iteration" at the start; the orchestrator gates at the act step regardless).
4. Approval of the decision set (the act gate).
5. Confirmation that the merged PR closes the loop (the close-met gate is implicit in the review's `outcome` once the maintainer's merge is observed).

Everything else — the four observations, the orientation, the ranked decisions, the three action logs, the two reviews — was produced by the subagents. The user reviewed; the loop did the work.

## Files referenced

- [`../method.md`](../method.md) — the canonical loop definition.
- [`../usage-patterns.md`](../usage-patterns.md) — picking the right pattern.
- [`../../examples/issue-resolution/`](../../examples/issue-resolution/) — the worked artifact set for this example.
