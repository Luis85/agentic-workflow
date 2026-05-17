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
| [`goal-state-template.md`](goal-state-template.md) | `set-goal` skill (creation + body sections) + `goal-orchestrator` (frontmatter transitions + `## History`) | `goals/<slug>/` | `goal-state.md` |
| [`acceptance-criteria-template.md`](acceptance-criteria-template.md) | authoring aid — [`acceptance-criteria-helper`](../skills/acceptance-criteria-helper/SKILL.md) (loads the five EARS patterns and renders the canonical criterion block) + [`set-goal`](../skills/set-goal/SKILL.md) clarity gate (dispatches the helper on repeat failure) | not written per goal — criteria are rendered into `## Acceptance Criteria` in `goal-state.md` | n/a (template-only) |
| [`observation-template.md`](observation-template.md) | `observer` (one per source when fan-out is on) | `goals/<slug>/observations/` | `<ISO-8601-timestamp>--<src-id>.md` |
| [`orientation-template.md`](orientation-template.md) | `orienter` | `goals/<slug>/` | `orientation.md` (overwritten each iteration; prior versions go to `archive/orientation-<iso-timestamp>.md`) |
| [`decision-template.md`](decision-template.md) | `decider` (body) + `decide` skill (`## Human Approval` section) | `goals/<slug>/` | `decisions.md` (appended each iteration) |
| [`action-spec-template.md`](action-spec-template.md) | `actor` (copies spec into head of action log) | `goals/<slug>/actions/iter-<n>/` | `<action-id>.spec.md` (optional; the log carries the spec inline) |
| [`action-log-template.md`](action-log-template.md) | `actor` | `goals/<slug>/actions/iter-<n>/` | `<action-id>.md` |
| [`review-template.md`](review-template.md) | `loop-reviewer` | `goals/<slug>/reviews/` | `<ISO-8601-timestamp>.md` (`outcome:` frontmatter distinguishes `continue` / `close-met` / `close-abandon` / `amend` reviews) |
| [`brief-template.md`](brief-template.md) | `/goal:brief` command (pure render — no agent dispatched) | `goals/<slug>/` | `brief.md` (current; archived as `archive/brief/<iso-timestamp>.md`) |
| [`health-template.md`](health-template.md) | `goal-orchestrator` (every phase transition) | `goals/<slug>/` | `health.md` (current; archived as `archive/health-<iso-timestamp>.md`) |
| [`lessons-template.md`](lessons-template.md) | filled by the user (or `loop-reviewer` in extended mode) at close-met or close-abandon | `goals/<slug>/` | `lessons.md` |
| [`goal-archive-template.md`](goal-archive-template.md) | `goal-orchestrator` (appends a row on each goal closure) | `goals/` (project root) | `INDEX.md` |
| [`constitution-amendment-template.md`](constitution-amendment-template.md) | the human proposing the amendment (per [`../memory/constitution.md`](../memory/constitution.md) §"Amendment process") | adopter project's `memory/amendments/` | `<date>-<short-slug>.md` |
| [`agent-template.md`](agent-template.md) | contributor (copied to `agents/` on adoption) — see [`../docs/contributing.md`](../docs/contributing.md) §"Adding a new agent" | `agents/` | `<kebab-case-name>.md` |
| [`skill-template.md`](skill-template.md) | contributor (copied to `skills/<name>/` on adoption) — see [`../docs/contributing.md`](../docs/contributing.md) §"Adding a new skill" | `skills/<kebab-case-name>/` | `SKILL.md` |
| [`session-goal-template.md`](session-goal-template.md) | [`create-goal`](../skills/create-goal/SKILL.md) skill (frontmatter + body through `## Reversibility note`) + [`activate-goal`](../skills/activate-goal/SKILL.md) skill (`## Activation notes` + `status` / `activated_at` stamps) | `session-goals/` | `<kebab-case-slug>.md` |
| [`goal-card-template.md`](goal-card-template.md) | `set-goal` skill (creation) + `/goal:amend` (refresh) | `goals/<slug>/` | `card.md` |
| [`observe-source-datasheet-template.md`](observe-source-datasheet-template.md) | `set-goal` skill (per declared source) | `goals/<slug>/sources/` | `<source-id>.md` |

## Conventions

- **YAML frontmatter is required** on every artifact. Fields listed in the template are required unless explicitly marked optional.
- **Placeholders use angle brackets** (`<like-this>`). Replace before committing.
- **Phase isolation.** Each agent writes only the templates assigned above. No cross-writing; the `goal-orchestrator` is the only writer of `goal-state.md`.
- **Append vs. overwrite.** Observations, action specs/logs, and reviews are append-only history. `orientation.md` and `brief.md` are current-state files; the prior version moves to `archive/` before overwrite.
- **Timestamps are ISO-8601.** Use `YYYY-MM-DDThh-mm-ss` for filenames (colons replaced with dashes for filesystem safety) and full ISO-8601 inside frontmatter.

## See also

- [`../docs/method.md`](../docs/method.md) — the Goal Loop method definition, state model, and quality gates.
- [`../memory/constitution.md`](../memory/constitution.md) — governing principles for goal-loop authorship.
