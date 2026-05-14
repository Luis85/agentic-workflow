# Specorator — Agentic Development Workflow

![Version](https://img.shields.io/badge/version-v0.8.0-blue) ![License](https://img.shields.io/badge/license-MIT-green)

[![Verify](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/verify.yml) [![gitleaks](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/gitleaks.yml) [![typos](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/typos.yml) [![zizmor](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml/badge.svg?branch=main)](https://github.com/Luis85/agentic-workflow/actions/workflows/zizmor.yml)

**Build software the right way with AI.** Specorator is a spec-driven workflow template: humans decide what to build, specialist agents handle how, and every requirement, decision, task, test, and release note stays traceable.

> **Status:** v0.8.0 — Claude Code plugin bundle moves to a long-lived orphan branch (`dist/claude-plugin`) rebuilt by CI on every push to `main`; the marketplace entry now uses a `git-subdir` source pinned to that ref ([ADR-0043](docs/adr/0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md)). Bundle is gitignored on `develop`/`main`, so PR diffs stop carrying generated-artifact churn. New `/issue:tackle` conductor skill, `/specorator:onboard` guided issue series, GitHub remote MCP server in the project default, conductor-driven model-tier injection for subagents, and `specorator --version` flag. npmjs.com Trusted Publishing restored ([ADR-0044](docs/adr/0044-restore-npmjs-trusted-publishing.md), supersedes ADR-0041); every v0.8.x release ships with a sigstore provenance attestation visible on the npmjs.com package page. v0.7.0 migrated the npm CLI from GitHub Packages to npmjs.com as `specorator` (unscoped, public, no `.npmrc`). Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs.

Product page: <https://luis85.github.io/agentic-workflow/>

## Get Started In 5 Minutes

> **No runtime required.** The Markdown workflow core (`AGENTS.md`, `docs/`, `templates/`) works with any AI coding tool and needs no installation. Clone the repository and follow the [workflow guide](docs/specorator.md) to start. The steps below add the `specorator` CLI and Claude Code plugin as optional accelerators — see the [product ladder](docs/specorator-product/product.md#product-ladder) for the full adoption model.

Two one-line installs — npm CLI plus Claude Code plugin. No `.npmrc` configuration, no PAT.

In your shell:

```bash
npm install -g specorator
```

In Claude Code:

```text
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
/specorator:welcome
/specorator:init
```

The npm CLI provides `specorator init` (project file seeding); the plugin provides the Claude agents, skills, and slash commands. `/specorator:welcome` runs the initializer in dry-run mode and recommends the next command. `/specorator:init` is non-destructive: existing files are skipped, and a report lands at `.specorator/install-report-*.md`.

Then say:

> let's start a feature: user login with email and password

Claude Code runs the conversational path, asks the stage-gate questions, and writes artifacts under `specs/<feature>/`.

### Other tools or hacking on the template

- **Codex, Cursor, Aider, Copilot, Gemini** — those tools cannot load Claude Code plugins. Use the [tool guides](#tool-guides), which assume a cloned template.
- **Improving Specorator itself** — clone the repository, run `npm install`, and use the local install path documented in [`docs/how-to/install-claude-plugin.md`](docs/how-to/install-claude-plugin.md#option-b--install-from-a-local-clone-contributors).

## Pick Your Entry Point

| You are | Start here | Outcome |
|---|---|---|
| Product manager or designer | Say "let's start a feature" or "let's run a design sprint" in Claude Code. | `idea.md`, research notes, and `requirements.md` that engineering can review. |
| Developer | Read `specs/<feature>/workflow-state.md`, then say "continue this feature". | The next stage runs from the existing artifact state. |
| Team lead | Fork the repo, adapt `memory/constitution.md`, fill `docs/steering/`, and gate stages from `workflow-state.md`. | A project-local workflow with explicit quality gates. |
| Solo builder | Say "drive this end-to-end: <idea>" in Claude Code. | The orchestrator walks all 11 stages with you. |
| Non-Claude user | Open the guide for your tool under `docs/cross-tool/`. | Manual stage execution using the same Markdown artifacts. |

More persona detail: [`docs/onboarding/personas.md`](docs/onboarding/personas.md). Role-keyed starting paths: [`docs/adoption-profiles/`](docs/adoption-profiles/).

## First-Reader Route

If this is your first time here, read in this order:

1. Finish this README through the Tool Guides table.
2. Pick your role in [`docs/onboarding/personas.md`](docs/onboarding/personas.md).
3. For setup, follow [`docs/how-to/fork-and-personalize.md`](docs/how-to/fork-and-personalize.md). For learning the lifecycle before setup, follow [`docs/tutorials/first-feature.md`](docs/tutorials/first-feature.md).

Ignore until needed: `docs/superpowers/`, generated script reference under `docs/scripts/`, release operator docs, optional tracks that do not match your job, and ADRs that are not linked by your current page.

For the plugin path, use the [Specorator Claude Code Plugin User Manual](docs/user-manuals/claude-plugin.md). It combines install, first-run, daily use, Obsidian, verification, troubleshooting, and maintenance in one page.

## Tool Guides

Claude Code gets the native commands, agents, and skills. Other tools use the same files and stage order:

- [Install the Specorator Claude Code plugin](docs/how-to/install-claude-plugin.md)
- Use `specorator init` or `/specorator:init` after plugin installation to create a non-destructive project shell in a downstream repo.
- [Codex](docs/cross-tool/codex.md)
- [Cursor](docs/cross-tool/cursor.md)
- [Aider](docs/cross-tool/aider.md)
- [Copilot](docs/cross-tool/copilot.md)
- [Gemini](docs/cross-tool/gemini.md)

## What You Get

- An 11-stage lifecycle: Idea, Research, Requirements, Design, Specification, Tasks, Implementation, Testing, Review, Release, Retrospective.
- Optional and companion tracks for Discovery, Stock-taking, Sales, Project Management, Roadmap, Portfolio, Quality Assurance, Project Scaffolding, Design, Issue Breakdown, and Specorator Improvement. The canonical v1.0 track taxonomy is frozen in [ADR-0026](docs/adr/0026-freeze-v1-workflow-track-taxonomy.md).
- Markdown artifacts in `specs/<feature>/`, stable IDs (`REQ-*`, `T-*`, `TEST-*`, `ADR-*`), and `npm run verify` as the local and CI gate.
- Claude Code agents, skills, and slash commands in `.claude/`, with shared root context in `AGENTS.md`.
- **Live verified examples** in [`examples/`](examples/) with `EVIDENCE.md` recording date, commit, commands, and caveats — see [`docs/golden-path-contract.md`](docs/golden-path-contract.md).
- **Cross-tool adapters** for Copilot ([`.github/copilot-instructions.md`](.github/copilot-instructions.md)), Codex ([`.codex/`](.codex/)), and Cursor ([`.cursor/rules/`](.cursor/rules/)) — all point back to `AGENTS.md`; no duplicated rules. See [`docs/adapters.md`](docs/adapters.md).
- **Adoption profiles** for solo builders, product teams, agency delivery, enterprise governance, and brownfield migration — [`docs/adoption-profiles/`](docs/adoption-profiles/).
- **OWASP-aligned agentic security review path** — opt-in skill covering goal hijacking, tool misuse, excessive agency, memory poisoning, secrets exposure, and handoff failures. See [`docs/agentic-security-review.md`](docs/agentic-security-review.md).

## Reference

- Workflow definition: [`docs/specorator.md`](docs/specorator.md)
- User manual: [`docs/user-manuals/claude-plugin.md`](docs/user-manuals/claude-plugin.md)
- Documentation hub: [`docs/README.md`](docs/README.md)
- Slash commands inventory: [`docs/slash-commands.md`](docs/slash-commands.md)
- Repository map: [`docs/repo-map.md`](docs/repo-map.md)
- Quality framework: [`docs/quality-framework.md`](docs/quality-framework.md)
- Proof loop (real feature, end-to-end): [`docs/proof-loop.md`](docs/proof-loop.md)
- Contribution guide: [`CONTRIBUTING.md`](CONTRIBUTING.md)

## Roadmap

| Version | Status | Focus |
|---|---|---|
| v0.5 | Done | [Release workflow, branching strategy, GitHub Releases and Packages](https://github.com/Luis85/agentic-workflow/issues/90) |
| v0.5.1 | Done | [Recovery release for v0.5 — republished GitHub Release page after Immutable Releases incident](https://github.com/Luis85/agentic-workflow/issues/233) |
| v0.5.2 | Planned | [Issue-breakdown track patch release](https://github.com/Luis85/agentic-workflow/issues/183) |
| v0.6.0 | Done | Astro product page — `sites/index.html` replaced by Astro 6 build, repo-driven sections (landing / tour / tracker / info hub), brand-token bridge, and dynamic Pages base ([#335](https://github.com/Luis85/agentic-workflow/issues/335)) |
| v0.6 | Done | [Cross-tool adapters, live proof, hook packs, adoption profiles, agentic security, ISO 9001:2026 watch item](https://github.com/Luis85/agentic-workflow/issues/91) |
| v0.8.1 | In progress | Consolidation patch: closes out v0.6 plan artifacts (stages 8–10), tiered verify gate, backlog mirror, template init fixes |
| v1.0 | Planned | [Release readiness checklist](https://github.com/Luis85/agentic-workflow/issues/92) |

## License

[MIT](LICENSE)
