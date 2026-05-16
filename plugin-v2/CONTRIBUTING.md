---
title: Contributing to goal-loop
folder: plugin-v2
description: Entry point for contributors. Quick start; full contributor guide at docs/contributing.md.
entry_point: false
---

# Contributing to goal-loop

Thanks for contributing. This is the short version. The full contributor guide is [`docs/contributing.md`](docs/contributing.md) — read it before opening anything bigger than a typo fix.

## Before you start

- Read [`memory/constitution.md`](memory/constitution.md) — ten articles, about 5 minutes. Every contribution is read against them.
- Read [`docs/method.md`](docs/method.md) — the canonical Goal Loop definition (phases, vocabulary, state model).
- Decide where your change lands: extending **in your own project** (overlay), shipping a **domain pack**, or contributing to the **baseline** here. See [`docs/contributing.md` §"Fork vs. overlay vs. baseline"](docs/contributing.md#fork-vs-overlay-vs-baseline). The default answer to "should this be in the baseline?" is **no, write it as an overlay first**.
- Run the verify gate locally before opening a PR: `bash scripts/check-all.sh`.

## What contributions look like

- **New agent** — see [`templates/agent-template.md`](templates/agent-template.md) plus [`docs/contributing.md` §"Adding a new agent"](docs/contributing.md#adding-a-new-agent). New **phase** agents require a filled constitution amendment first.
- **New skill** — see [`templates/skill-template.md`](templates/skill-template.md) plus [`docs/contributing.md` §"Adding a new skill"](docs/contributing.md#adding-a-new-skill). Frontmatter `description` must carry three or more quoted trigger phrases.
- **New template** — see [`templates/README.md`](templates/README.md) for ownership plus [`docs/contributing.md` §"Adding a new template"](docs/contributing.md#adding-a-new-template).
- **New command** — see [`commands/goal/README.md`](commands/goal/README.md) for the existing surface. New commands need a backing skill in most cases.
- **Constitution amendment** — see [`templates/constitution-amendment-template.md`](templates/constitution-amendment-template.md) plus [`memory/constitution.md` §"Amendment process"](memory/constitution.md#amendment-process). The filled amendment is the first deliverable, not the code.

## PR checklist

```markdown
- [ ] Verify gate passes locally: `bash scripts/check-all.sh`
- [ ] All new or changed files have frontmatter with the required keys for their category.
- [ ] Locked vocabulary respected (see `docs/method.md` §"Naming reference").
- [ ] No `pending_actions`, `act_approval`, `closed_at`, `/goal:set`, `reversible: true|false`, `outcome: done|failed|skipped` in the diff.
- [ ] Cross-references resolve (`npm run check:links`).
- [ ] Conventional Commits 1.0.0 message (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`).
- [ ] If touching agents or skills, the `tools:` list is justified (narrowing is fine; broadening requires an amendment-log entry).
- [ ] Constitution Articles I–III amendments include a filled `templates/constitution-amendment-template.md`.
- [ ] Worked example or test fixture exercising the change ships in the same PR.
```

Tick boxes you actually ran. Do not pre-tick.

## Where to file bugs and feature requests

- **Bugs and feature requests:** [github.com/Luis85/agentic-workflow/issues](https://github.com/Luis85/agentic-workflow/issues).
- **Security disclosures:** [`SECURITY.md`](SECURITY.md) — use the private security advisory channel for anything not safely public.

## Code of conduct

Reasonable open-source behaviour: plain language, no harassment, no demands for free maintainer time. Escalate conflicts to the maintainer. The plugin inherits the parent [`agentic-workflow`](../README.md) repository's norms; a dedicated `CODE_OF_CONDUCT.md` may be added when the contributor base grows.

## See also

- [`docs/contributing.md`](docs/contributing.md) — the deep dive (fork-vs-overlay decision, per-surface rubric, full verification checklist).
- [`docs/maintenance.md`](docs/maintenance.md) — for maintainers (versioning, deprecation, security cadence, EOL).
- [`docs/improvement-strategy.md`](docs/improvement-strategy.md) — forward-looking direction for the baseline.
