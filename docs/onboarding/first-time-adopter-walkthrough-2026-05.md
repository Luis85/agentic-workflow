---
title: "First-time adopter walkthrough, 2026-05"
folder: "docs/onboarding"
description: "Evidence log for the first-reader path through Specorator onboarding."
---
# First-Time Adopter Walkthrough, 2026-05

## Walkthrough Frame

| Field | Evidence |
|---|---|
| Date | 2026-05-07 |
| Persona | Team lead adopting Specorator for a new repository, with Claude Code available but no prior Specorator context |
| Starting point | [`README.md`](../../README.md) |
| Goal | Reach the first useful setup or workflow step without reading maintainer-only material |
| Environment | Windows 11, Node v24.12.0, npm 11.9.0 |

## Route Taken

1. Read the README headline, status note, 5-minute setup block, persona table, tool guides, and reference links.
2. Followed the Team lead row to [`docs/onboarding/personas.md`](personas.md).
3. Followed the setup path into [`docs/how-to/fork-and-personalize.md`](../how-to/fork-and-personalize.md).
4. Installed dependencies with `npm ci` in a fresh worktree.
5. Ran `npm run doctor` to validate the local toolchain.
6. Opened [`docs/tutorials/first-feature.md`](../tutorials/first-feature.md) to check whether it can be the first learning path after setup.

## What Worked

- The README states what Specorator is before presenting the lifecycle details.
- The persona table gives a reasonable role-based first branch.
- `docs/onboarding/personas.md` is short enough for a first reader.
- `docs/how-to/fork-and-personalize.md` gives a concrete first setup task.
- `npm run doctor` completed successfully and confirmed the local gate was usable.

## Friction

| ID | Observation | Impact | Change made |
|---|---|---|---|
| WALK-001 | The README points to several useful surfaces, but it does not explicitly say what a first reader should ignore until later. | A newcomer can fall into reference docs, roadmaps, or internal workflow material before completing setup. | Added a first-reader route to README that names the first three reads and the material to ignore at first. |
| WALK-002 | `docs/onboarding/README.md` only points to personas and tool guides. | There is no durable place to find the walkthrough evidence that justified onboarding edits. | Linked this walkthrough log from the onboarding index and docs hub. |
| WALK-003 | The first-feature tutorial cleanup snippet checks out `main`. | This template currently performs topic work from `develop`; downstream adopters may also have a different default branch. | Changed cleanup to return to the previous branch with `git switch -` and made the destructive cleanup command explicit. |

## First-Reader Path

Read first:

1. [`README.md`](../../README.md) through the persona table.
2. [`docs/onboarding/personas.md`](personas.md) for the role-specific route.
3. [`docs/how-to/fork-and-personalize.md`](../how-to/fork-and-personalize.md) for setup, or [`docs/tutorials/first-feature.md`](../tutorials/first-feature.md) if learning the lifecycle before personalizing.

Ignore until needed:

- `docs/superpowers/`, `docs/archive/`, `docs/plans/`, and `docs/scripts/`.
- Release operator docs unless you are preparing a release.
- Optional tracks that do not match the immediate job, such as Sales, Portfolio, Roadmap, or Operational bots.
- ADRs beyond the ones directly linked by the page you are reading.

## Verification

- `npm ci` passed.
- `npm run doctor` passed with worktree hygiene warnings unrelated to the first-reader path.
