---
id: ADR-0043
title: Distribute Claude Code plugin bundle from an orphan dist branch via git-subdir
status: accepted
date: 2026-05-10
deciders:
  - Luis Mendez
consulted:
  - Codex (PR #467 P1 review)
informed:
  - Specorator contributors
supersedes: []
superseded-by: []
tags: [plugin, distribution, ci, marketplace]
---

# ADR-0043 — Distribute Claude Code plugin bundle from an orphan dist branch via git-subdir

## Status

Accepted

## Context

`claude-plugin/specorator/` is a generated artifact rebuilt by `scripts/build-claude-plugin.ts` from canonical `.claude/{agents,skills,commands}/` and `.mcp.json` sources. The bundle is committed to git so that the documented install path

```
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
```

resolves the plugin source `./claude-plugin/specorator` against the marketplace's source repo at `main` and fetches the bundle directly. Claude Code does not run `npm run build:claude-plugin` for marketplace consumers.

Issue [#461](https://github.com/Luis85/agentic-workflow/issues/461) proposed gitignoring the bundle to remove generated-artifact noise from PR diffs. PR [#467](https://github.com/Luis85/agentic-workflow/pull/467) implemented that and was reverted on Codex P1 round 4 (https://github.com/Luis85/agentic-workflow/pull/467#discussion_r3215150958): with the bundle gitignored on `main`, the marketplace install ships a non-functional plugin.

Issue [#474](https://github.com/Luis85/agentic-workflow/issues/474) opened to choose an install architecture that lets `claude-plugin/specorator/` be gitignored on `develop`/`main` without breaking marketplace consumers.

The Claude Code marketplace `source` field accepts five forms (per [code.claude.com/docs/en/plugin-marketplaces](https://code.claude.com/docs/en/plugin-marketplaces)):

| Form | `ref` (branch/tag) | `sha` (commit) | Notes |
| --- | --- | --- | --- |
| relative path (current) | n/a — uses marketplace ref | n/a | Resolves inside the marketplace repo at the marketplace's ref |
| `github` | yes | yes | `repo` only — no subdirectory |
| `url` | yes | yes | Full git URL — no subdirectory |
| `git-subdir` | yes | yes | Sparse clone of one subdirectory at a chosen ref |
| `npm` | n/a — uses `version` | n/a | Installed via `npm install` |

`git-subdir` is the only built-in source that fetches a subdirectory of a git repo at a chosen ref. That unlocks a same-repo solution where the bundle lives on a separate branch.

## Decision

We will move the Claude Code plugin bundle to a long-lived **orphan branch `dist/claude-plugin`** of `Luis85/agentic-workflow`, kept fresh by a CI workflow that runs `scripts/build-claude-plugin.ts` on every push to `main`. `develop` does not publish — marketplace consumers track release-grade work, not in-flight integration. The marketplace entry will point at it via `git-subdir`:

```jsonc
{
  "name": "specorator",
  "source": {
    "source": "git-subdir",
    "url": "https://github.com/Luis85/agentic-workflow.git",
    "path": "claude-plugin/specorator",
    "ref": "dist/claude-plugin"
  },
  "description": "Spec-driven agentic software development workflow for Claude Code."
}
```

`claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` is gitignored on `develop` and `main`. Contributors stop running `npm run build:claude-plugin` locally; the CI bundle build is the sole producer.

This closes #461 and #474 in one PR.

## Considered options

### Option A — Separate distribution branch (`dist/claude-plugin`) + `git-subdir` source — chosen

- Pros:
  - Native marketplace support (`git-subdir` with `ref`).
  - Bundle gitignored on `develop`/`main`; PR diffs lose all generated-artifact noise.
  - No version-bump or publish step — every push to `main` regenerates the bundle automatically.
  - Sparse clone keeps bandwidth minimal for marketplace consumers.
  - Same repo, same auth surface — no extra registry credentials.
- Cons:
  - Adds one long-lived automation-managed branch.
  - Marketplace consumers depend on the CI workflow succeeding to get the latest skills.
  - Local contributor smoke-test (`claude --plugin-dir ./claude-plugin/specorator`) requires running `npm run build:claude-plugin` first; documented in the install how-to.

### Option B — Per-release tag artifact + `github`/`git-subdir` source with `ref: vX.Y.Z`

- Pros: deterministic install pinned to release; no separate branch.
- Cons: marketplace consumers stay on the last published release until the next tag — awkward during early-stage iteration where new skills land between releases. Either the release workflow gains a "stash bundle into the tagged commit" step, or the bundle stays tracked just before tagging — both reintroduce friction.

### Option C — npm package (`specorator-plugin`) + `npm` source

- Pros: native marketplace support; reuses our existing npm publication pathway.
- Cons: forces a second publish artifact and version bump on every skill change; couples plugin freshness to npm publish cadence; adds registry surface area when the bundle is plain Markdown that doesn't need npm semantics.

### Option D — `.gitattributes linguist-generated`

- Pros: zero ops change.
- Cons: only collapses the bundle in GitHub UI — git still tracks every byte. Does not satisfy the #461 acceptance criterion.

### Option E — Auto-commit bundle to `main` after every merge

- Pros: feature-branch PRs no longer carry bundle diffs.
- Cons: bundle stays tracked on `main`; requires a bot with branch-protection bypass; does not satisfy "gitignored on `main`".

## Consequences

### Positive

- `develop` and `main` PR diffs stop carrying `claude-plugin/specorator/` churn (closes #461).
- Marketplace consumers always get the latest bundle once `marketplace update` runs after a merge to `main`.
- Contributors stop running `npm run build:claude-plugin` as a pre-commit step.
- `npm run check:claude-plugin` drift-check on `develop`/`main` becomes structural-only — no committed copy to diff against.

### Negative

- A failed CI bundle build leaves marketplace consumers on the last good `dist/claude-plugin` snapshot until the workflow is fixed. Mitigation: failure paging via existing CI signal; the dist branch is never force-cleared, so the previous snapshot continues to serve installs.
- Local contributor smoke-test of the plugin path (`claude --plugin-dir ./claude-plugin/specorator`) requires an explicit `npm run build:claude-plugin` first. Documented.

### Neutral

- The release archive (`npm run build:release-archive`) continues to stage `claude-plugin/specorator/` from a pre-built tree; the workflow now runs `npm run build:claude-plugin` before staging instead of relying on a committed copy.
- `package.json#version == claude-plugin/specorator/.claude-plugin/plugin.json#version` invariant moves from "checked at verify time on a tracked file" to "produced at build time"; the build script writes the latter from the former, so the invariant holds by construction.

## Compliance

- `.github/workflows/publish-claude-plugin.yml` runs on every push to `main`, builds the bundle, and force-pushes the resulting tree to `dist/claude-plugin`.
- `npm run check:claude-plugin` keeps the structural marketplace / README-frontmatter checks against canonical-source files; checks against generated outputs (`plugin.json`, `.mcp.json`, `agents/`, `skills/`, `commands/`) become conditional on the file being present, so a clean checkout on `develop`/`main` validates without a prior local `build:claude-plugin`. The drift-check (`build:claude-plugin --check`) is dropped from the verify gate.
- `.github/workflows/release.yml` runs `npm run build:claude-plugin` before `check:release-readiness` and `build:release-archive` so the published npm package still ships the bundle in `claude-plugin/specorator/`.
- `docs/how-to/install-claude-plugin.md` documents the new install flow and the contributor smoke-test prerequisite.
- `docs/specorator-product/tech.md#plugin-bundle` is rewritten to reflect the orphan-branch model.

## References

- Issue [#461](https://github.com/Luis85/agentic-workflow/issues/461) — original gitignore proposal.
- Issue [#474](https://github.com/Luis85/agentic-workflow/issues/474) — install-flow redesign decision.
- PR [#467](https://github.com/Luis85/agentic-workflow/pull/467) — reverted gitignore attempt + Codex P1 finding.
- Claude Code marketplace docs — [code.claude.com/docs/en/plugin-marketplaces](https://code.claude.com/docs/en/plugin-marketplaces) (Plugin sources section).
- [ADR-0040](0040-migrate-npm-publication-to-npmjs-com.md) — npm publication target (informs Option C cost analysis).
- [`docs/specorator-product/tech.md`](../specorator-product/tech.md) — plugin-bundle steering.
- [`docs/how-to/install-claude-plugin.md`](../how-to/install-claude-plugin.md) — install flow documentation.

---

> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
