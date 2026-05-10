# Specorator Technical Steering

## Stack

- **Primary artifact format:** Markdown with YAML frontmatter where required.
- **Runtime for checks:** Node.js 20.6+.
- **Language for automation:** TypeScript run through `tsx`.
- **Package manager:** npm with `npm-shrinkwrap.json`.
- **Public page:** Astro static site under `sites/`, built into `sites/dist/` and deployed by GitHub Pages (per [ADR-0037](../adr/0037-adopt-astro-for-product-page.md)).
- **CI/CD:** GitHub Actions for verify, security scans, typos, product-page checks, release/publish workflows, and PR title rules.
- **Distribution:** GitHub source archive and GitHub Packages npm package, with package shape governed by release-package docs and checks.

## Repository Layout

```text
AGENTS.md       - cross-tool operating source of truth
CLAUDE.md       - Claude Code entry point
.codex/         - Codex-specific instructions and workflows
.claude/        - Claude agents, commands, skills, memory, settings
docs/           - methodology, steering, quality, release, and reference docs
claude-plugin/  - generated installable Claude Code plugin package
specs/          - per-feature workflow artifacts and state
templates/      - blank artifacts for downstream use
scripts/        - deterministic checks, fixers, reports, and helpers
tests/          - script and library tests
sites/          - Astro static site (built into sites/dist/, deployed via GitHub Pages)
```

## Coding Conventions

- Keep scripts deterministic and read-only unless explicitly named `fix:*`.
- Use shared helpers under `scripts/lib/` before adding one-off parsing logic.
- Prefer structured parsers for YAML, Markdown frontmatter, and repository inventories.
- Add or update tests when script behavior changes.
- Regenerate generated docs when TypeScript script APIs change.
- Commit messages are imperative and reference task IDs or issue numbers.

## Documentation Conventions

- Keep methodology docs in Markdown.
- Use stable IDs for requirements, tasks, tests, ADRs, and findings.
- One folder gets one `README.md`; non-root README files need folder frontmatter.
- Preserve downstream templates as templates. Put Specorator-specific reality in `docs/specorator-product/`.
- Link to canonical sources rather than duplicating large sections.

## Build, Test, Run

```bash
npm ci
npm run check:fast          # or: specorator check:fast
npm run verify:changed
npm run verify              # or: specorator verify
```

Use `npm run verify` (or `specorator verify`) as the final local gate before pushing implementation PRs. Use narrower checks while iterating.

## Plugin bundle

`claude-plugin/specorator/` is a **generated artifact** — `scripts/build-claude-plugin.ts` copies canonical `.claude/{agents,skills,commands}/` and `.mcp.json` sources into the bundle, then writes `claude-plugin/specorator/.claude-plugin/plugin.json` from `package.json#version`.

```bash
npm run build:claude-plugin            # build into claude-plugin/specorator/
npm run build:claude-plugin -- --out X # build into X/ (used by release-staging tests)
npm run build:claude-plugin -- --check # drift-check committed vs source
```

**The bundle stays tracked in git, not gitignored.** End users install Specorator via `/plugin marketplace add Luis85/agentic-workflow` followed by `/plugin install specorator@specorator-marketplace`. Claude Code reads `.claude-plugin/marketplace.json` from `main`, finds the `specorator` plugin's `source: "./claude-plugin/specorator"`, and fetches files directly from that path on `main`. It does **not** run `npm run build:claude-plugin`. If the bundle were gitignored, marketplace consumers would receive only the README and the plugin would be non-functional. See [`docs/how-to/install-claude-plugin.md`](../how-to/install-claude-plugin.md) for the install flow.

Drift control:

- **Edit only the canonical sources** under `.claude/skills/`, `.claude/agents/`, or `.claude/commands/`, then run `npm run build:claude-plugin` and commit the resulting bundle changes alongside your source changes.
- `npm run check:claude-plugin` (part of `npm run verify`) runs the structural check (manifest / marketplace / README frontmatter) followed by `build:claude-plugin --check`, which fails closed if the committed bundle drifts from what `build:claude-plugin` would produce.
- The `--check` mode is read-only — it never writes. Use it locally to validate before pushing.

The release workflow does not need to rebuild the bundle: Layer 1 readiness validates `package.json#version == claude-plugin/specorator/.claude-plugin/plugin.json#version`, and `npm run build:release-archive` stages the committed bundle as-is into `.release-staging/`.

## CLI Binary

After `npm install`, the `specorator` binary is available via `node_modules/.bin/specorator`:

```bash
specorator verify           # full gate
specorator check:fast       # fast subset
specorator fix              # all deterministic fixers
specorator --help           # list all subcommands
specorator <sub> --help     # subcommand usage
specorator --cwd <path> verify  # explicit project root
```

All `npm run <target>` aliases remain and produce identical output. The binary is a thin dispatcher — each subcommand delegates to the corresponding `scripts/<name>.ts` entry point. See ADR-0034 and `specs/extract-scripts-cli/` for the design and distribution model rationale.

## Runtime And Plugin Boundaries

- **Markdown workflow core:** `AGENTS.md`, `CLAUDE.md`, `memory/`, `docs/`, `templates/`, and `specs/` remain the durable project contract. A project can adopt this layer without any runtime, MCP server, or plugin.
- **CLI runtime:** the `specorator` binary runs deterministic local scripts and the safe project initializer. It may create missing project-shell files, but it must not overwrite existing project files by default.
- **Claude Code plugin:** `claude-plugin/specorator/` packages Claude agents, skills, and commands for installation across folders. It exposes the reusable Claude layer; durable project state still lives in the target repository after `specorator init` or `/specorator:init`.
- **MCP capability broker:** future MCP work belongs to [#316](https://github.com/Luis85/agentic-workflow/issues/316). It should expose capabilities and safe script execution; it is not the workflow brain.
- **Consumed MCP servers:** project-scoped servers shared via `.mcp.json` at the repo root. Today: GitHub remote MCP for issue, PR, branch, and review-comment operations. See [`docs/mcp-servers.md`](../mcp-servers.md).
- **Plugin architecture contract:** the external capability contract under `plugins/` follows [#317](https://github.com/Luis85/agentic-workflow/issues/317) and ADR-0036. It is distinct from the installable Claude Code plugin package.
- **Obsidian plugin direction:** the future Obsidian plugin remains [#96](https://github.com/Luis85/agentic-workflow/issues/96). This PR only adds an Obsidian-friendly Markdown checklist, not an Obsidian runtime plugin.

## Dependency Policy

- New runtime or dev dependencies require a PR justification.
- Architecturally significant dependencies require an ADR.
- Security-sensitive dependencies require explicit review.
- Keep package metadata and release-package checks in sync.

## Security Baseline

- Do not commit secrets, tokens, private keys, or customer data.
- Treat hooks and agentic-security checks as opt-in until an ADR promotes them.
- Keep destructive operations behind explicit human authorization.
- Keep adapters thin so workflow authority does not drift away from canonical sources.

## Common Agent Mistakes

- Editing the main checkout instead of the topic worktree.
- Running only a targeted check and forgetting the final `npm run verify`.
- Adding generated docs without updating the generating script or vice versa.
- Making a tool adapter authoritative instead of a pointer to the canonical workflow.
