---
title: Goal Loop Templates
folder: plugin-v2/templates
description: Canonical artifact templates for the goal-loop plugin. Each template is owned by exactly one agent and lives at a fixed path under goals/<slug>/.
entry_point: true
---

# Goal Loop Templates

Canonical Markdown templates for every artifact in the Goal Loop. Each file lists its placeholders with `<like-this>`. Templates are domain-agnostic — they assume no programming language, no toolchain.

## Index

| Template | Produced by | Lives at | Filename pattern |
|---|---|---|---|
| [`goal-state-template.md`](goal-state-template.md) | `goal-orchestrator` | `goals/<slug>/` | `goal-state.md` |
| [`observation-template.md`](observation-template.md) | `observer` | `goals/<slug>/observations/` | `<ISO-8601-timestamp>.md` (e.g., `2026-05-16T10-00-00.md`) |
| [`orientation-template.md`](orientation-template.md) | `orienter` | `goals/<slug>/` | `orientation.md` (overwritten each iteration; prior versions move to `archive/`) |
| [`decision-template.md`](decision-template.md) | `decider` | `goals/<slug>/` | `decisions.md` (appended each iteration) |
| [`action-spec-template.md`](action-spec-template.md) | `decider` or `goal-orchestrator` | `goals/<slug>/actions/` | `<action-id>.spec.md` |
| [`action-log-template.md`](action-log-template.md) | `actor` | `goals/<slug>/actions/` | `<action-id>.md` |
| [`review-template.md`](review-template.md) | `loop-reviewer` | `goals/<slug>/reviews/` | `<ISO-8601-timestamp>.md` |
| [`brief-template.md`](brief-template.md) | `goal-orchestrator` | `goals/<slug>/` | `brief.md` (current; archived as `archive/brief-<YYYY-MM-DD>.md`) |

## Conventions

- **YAML frontmatter is required** on every artifact. Fields listed in the template are required unless explicitly marked optional.
- **Placeholders use angle brackets** (`<like-this>`). Replace before committing.
- **Phase isolation.** Each agent writes only the templates assigned above. No cross-writing; the `goal-orchestrator` is the only writer of `goal-state.md`.
- **Append vs. overwrite.** Observations, action specs/logs, and reviews are append-only history. `orientation.md` and `brief.md` are current-state files; the prior version moves to `archive/` before overwrite.
- **Timestamps are ISO-8601.** Use `YYYY-MM-DDThh-mm-ss` for filenames (colons replaced with dashes for filesystem safety) and full ISO-8601 inside frontmatter.

## See also

- [`../docs/method.md`](../docs/method.md) — the Goal Loop method definition, state model, and quality gates.
- [`../memory/constitution.md`](../memory/constitution.md) — governing principles for goal-loop authorship.
