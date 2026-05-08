# Third-Party Skills

## Caveman Skills

These skills are vendored from [juliusbrussee/caveman](https://github.com/juliusbrussee/caveman),
copyright (c) 2026 Julius Brussee, licensed under the MIT License.

Included skills:

- `caveman/` — ultra-compressed response mode (lite / full / ultra / wenyan-*)
- `caveman-commit/` — terse Conventional Commits messages
- `caveman-review/` — one-line PR review comments
- `caveman-help/` — quick-reference card for caveman commands

The upstream `compress` skill (which compresses prose-heavy markdown files
into caveman form to save input tokens) is **not** vendored here, since it
ships executable Python scripts that we don't want to maintain a fork of. If
you want it, install the upstream plugin directly:
<https://github.com/juliusbrussee/caveman#caveman-compress>

## Usage

The skills are auto-discovered by Claude Code from `.claude/skills/`. Trigger
the main mode with `/caveman` (or `/caveman lite|full|ultra|wenyan|wenyan-lite|wenyan-ultra`),
and stop with "stop caveman" or "normal mode". See each skill's `SKILL.md` for
details, or run `/caveman-help` for a reference card.

The original upstream repo also ships SessionStart hooks, a statusline badge,
and an `npx skills` installer for other agents. Those are not vendored here —
this directory contains only the skill definitions themselves. See the upstream
repo if you want auto-activation on every session start.

## License

MIT. Full license text:
<https://github.com/juliusbrussee/caveman/blob/main/LICENSE>

## Improve Codebase Architecture

The `improve-codebase-architecture/` skill is adapted from
[mattpocock/skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture),
copyright (c) 2026 Matt Pocock, licensed under the MIT License.

The vendored copy is adapted to Specorator's glossary, ADR, and cross-tool workflow conventions.
Full upstream license text:
<https://github.com/mattpocock/skills/blob/main/LICENSE>
