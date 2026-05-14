---
number: 491
kind: issue
type: issue
type_locked: false
title: "research(publishing): audit & redesign publishing pipeline — npm · Claude plugin · product page"
aliases:
  - "research(publishing): audit & redesign publishing pipeline — npm · Claude plugin · product page"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/491
author: Luis85
labels:
  - area:ci
  - release
  - P1
  - track:specorator-improvement
  - research
milestone: null
assignees: []
created_at: 2026-05-11T12:29:47Z
updated_at: 2026-05-14T10:20:20Z
closed_at: 2026-05-14T10:20:20Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - area:ci
  - release
  - P1
  - track:specorator-improvement
  - research
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/491

## Context

Three independent publish targets exist with no coordination layer:

| Target | Mechanism | Trigger |
|---|---|---|
| npm package (`specorator`) | `release.yml` manual `workflow_dispatch` | Manual only |
| Claude Code plugin bundle | Committed to git, auto-served from `main` | Implicit (any push to main) |
| Product page (Astro/GitHub Pages) | `pages.yml` triggered by `product-page` branch push | `product-page` branch |

This issue documents a full audit, research findings, and a recommended redesign so each target can be published independently **and** all three can be published in one coordinated release.

---

## 🔴 Critical: npm Classic Token Is Broken

**npm permanently revoked all classic tokens on 9 December 2025.**

`ADR-0041` chose a classic Automation token as the interim fallback for npm publish. That token type no longer exists. The current `NPM_TOKEN` secret in the `release` environment is a dead credential — any npm publish step will silently fail or receive a 401.

**Evidence:** [npm classic tokens revoked — GitHub Changelog (9 Dec 2025)](https://github.blog/changelog/2025-12-09-npm-classic-tokens-revoked-session-based-auth-and-cli-token-management-now-available/)

**Required action before next release:** Migrate to one of:
1. **Granular access token** (scoped to `specorator` package, short expiry) — drop-in replacement, no bootstrap dance
2. **OIDC Trusted Publishing** — now GA as of 31 Jul 2025 ([changelog](https://github.blog/changelog/2025-07-31-npm-trusted-publishing-with-oidc-is-generally-available/)); requires the package to already exist on npmjs.com (chicken-and-egg for first publish)

Since `specorator` may not yet be registered on npmjs.com, the path is:
1. Create a granular access token scoped to `specorator`, publish a bootstrap stub via [`azu/setup-npm-trusted-publish`](https://github.com/azu/setup-npm-trusted-publish)
2. Configure Trusted Publisher on npmjs.com package settings page
3. Retire the granular token
4. Switch `release.yml` to OIDC (`id-token: write`, `--provenance --access public`, no `NODE_AUTH_TOKEN`)

This closes [[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]] and supersedes ADR-0041.

---

## Design Problems Identified

### 1. No coordinator workflow — no "release all three" button

The three publish mechanisms have no shared trigger. To cut a full release, an operator must:
- Manually dispatch `release.yml`
- Separately push or rebase the `product-page` branch
- Trust that the plugin bundle is already in sync on `main`

Any step can be missed.

### 2. `product-page` branch is an anti-pattern

`pages.yml` triggers on `push: branches: product-page`. The branch holds no build output — it is purely a trigger mechanism. Problems:

- Content changes merged to `main` do **not** deploy the page unless someone separately updates `product-page`
- The branch will fall behind `main`, deploy stale content, and confuse contributors
- No branch protection rules guard it — it can be committed to accidentally
- `ADR-0037` states "public page reflects repository reality on every CI build" — the current trigger violates this invariant

**Fix:** Switch trigger to `push: branches: main` with `paths: ['sites/**', 'docs/adr/**', 'docs/glossary/**']`. The workflow architecture (`upload-pages-artifact` + `deploy-pages`) is already correct; only the trigger needs changing. Delete `product-page` branch after migration.

### 3. Plugin version sync enforced by convention only

`check:claude-plugin` asserts `plugin.json#version == package.json#version` but only runs inside `verify`. No per-PR CI step or pre-commit hook enforces this at commit time. If the bundle is rebuilt without bumping the version, existing users will not receive updates — Claude Code's update detection caches on `plugin.json#version`.

### 4. No SHA anchoring on marketplace source

`marketplace.json` uses a relative path source. Any breaking change pushed to `main` is immediately visible to users who run `/plugin marketplace update`. No staged rollout or version-pinned install path exists.

---

## Research Findings

### Release automation tools

Three tools evaluated: **Changesets**, **Release-please**, **Semantic-release**.

**Recommendation: Release-please**

- Generates a Release PR that bumps `package.json`, `plugin.json` (via `extra-files`), and `CHANGELOG.md`
- `release_created: true` output is a well-tested gate for downstream publish jobs
- After the Release PR merges, a coordinator job calls three child reusable workflows in parallel
- Unlike Changesets, release-please uses a PAT/App token to create tags that _do_ fire `on: push: tags:` in other workflows (escaping GitHub's anti-loop rule for `GITHUB_TOKEN`-created events)

**Gotcha:** `extra-files` path syntax changed in v4; test with a dry-run on a non-`main` branch first. Always configure release-please with a PAT or GitHub App token — `GITHUB_TOKEN`-created tags do not trigger other workflows.

Sources: [npm release automation comparison](https://oleksiipopov.com/blog/npm-release-automation/), [Release-please manifest docs](https://github.com/googleapis/release-please/blob/main/docs/manifest-releaser.md), [v4 migration gotchas](https://danwakeem.medium.com/beware-the-release-please-v4-github-action-ee71ff9de151)

### GitHub Actions coordinator pattern

A `workflow_call`-based coordinator is the right mechanism:

- Caller workflow can invoke up to 50 reusable workflows, nested 10 levels deep
- Each child workflow retains its own `workflow_dispatch` — stays independently triggerable
- Cannot add steps _after_ a `uses:` call in the same job; use a fourth `needs:` job for post-publish notifications

Proposed shape:
```yaml
# coordinator.yml — on: workflow_dispatch + workflow_call
jobs:
  publish-npm:
    uses: ./.github/workflows/publish-npm.yml
  tag-plugin:
    needs: publish-npm
    uses: ./.github/workflows/tag-plugin.yml
  deploy-pages:
    needs: publish-npm
    uses: ./.github/workflows/deploy-pages.yml
```

Sources: [GitHub Docs — Reusing workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations)

### npm Trusted Publishing (OIDC)

Now GA since 31 Jul 2025. Requirements: npm CLI 11.5.1+, Node 22.14.0+, cloud-hosted runner. `--provenance` is automatic with OIDC; with a granular token add `--provenance --access public` explicitly.

Chicken-and-egg for first publish: solved by a one-time bootstrap via `azu/setup-npm-trusted-publish` or a scoped granular access token.

The existing idempotency gate (`npm view` pre-flight in `release.yml`) is correct — keep it.

Sources: [npm Trusted Publishers docs](https://docs.npmjs.com/trusted-publishers/), [Phil Nash walkthrough (Jan 2026)](https://philna.sh/blog/2026/01/28/trusted-publishing-npm/), [Socket.dev — npm revokes classic tokens](https://socket.dev/blog/npm-revokes-classic-tokens)

### GitHub Pages — Astro + artifact deploy

The workflow architecture is already correct (`upload-pages-artifact` + `deploy-pages` + OIDC). This is GitHub's recommended modern approach. The only problem is the trigger.

`product-page` branch serves no structural purpose beyond being a trigger filter. Switching to a `main` + paths filter satisfies ADR-0037 ("every CI build") without any other workflow change.

Sources: [GitHub Pages + Actions (GitHub Blog)](https://github.blog/news-insights/product-news/github-pages-now-uses-actions-by-default/), [Astro GitHub Pages deploy guide](https://docs.astro.build/en/guides/deploy/github/), [actions/deploy-pages](https://github.com/actions/deploy-pages)

### Claude Code plugin distribution

Key findings from official docs (`code.claude.com/docs/en/plugins`):

- `plugin.json#version` is the cache key — unchanged version = no update delivered to existing users
- Third-party marketplaces have auto-update **disabled** by default; users must run `/plugin marketplace update` explicitly
- Relative path source with bundle committed to git is valid and optimal for single-repo operation
- SHA-pinned GitHub source (`{ "source": "github", "sha": "<commit>" }`) adds staged rollout capability at the cost of one extra automation step per release

Sources: [Claude Code plugins docs](https://code.claude.com/docs/en/plugins), [Marketplace docs](https://code.claude.com/docs/en/plugin-marketplaces)

---

## Recommended Redesign

### Phase 1 — Fix the critical break (before next release)

- [ ] Replace `NPM_TOKEN` secret with a granular access token scoped to `specorator`
- [ ] Bootstrap `specorator` on npmjs.com if not yet registered (use `azu/setup-npm-trusted-publish` stub)
- [ ] Configure npm Trusted Publisher on npmjs.com package settings (repo: `Luis85/agentic-workflow`, workflow: `release.yml`, branch: `main`)
- [ ] Update `release.yml` to use OIDC: add `--provenance --access public`, remove `NODE_AUTH_TOKEN`
- [ ] File new ADR superseding ADR-0041 documenting the migration to OIDC Trusted Publishing

### Phase 2 — Fix Pages trigger (low effort)

- [ ] Update `pages.yml` trigger from `product-page` branch to `main` with paths filter
- [ ] Add `workflow_call:` trigger to `pages.yml` so coordinator can invoke it
- [ ] Delete `product-page` branch after trigger migration

### Phase 3 — Coordinator + Release-please (next release milestone)

- [ ] Dry-run Release-please v4 on test branch; validate `extra-files` targeting `claude-plugin/specorator/.claude-plugin/plugin.json`
- [ ] Extract child reusable workflows from `release.yml`: `publish-npm.yml`, `tag-plugin.yml`
- [ ] Add `coordinator.yml` with `workflow_dispatch` + `workflow_call`
- [ ] Integrate release-please to own Release PR, CHANGELOG, and version bump; post-merge job calls `coordinator.yml`
- [ ] Configure PAT or GitHub App token for release-please (required to fire tag-triggered workflows)

### Phase 4 — Plugin hardening (optional)

- [ ] Add required CI step asserting `plugin.json#version == package.json#version`
- [ ] Evaluate SHA-pinned marketplace source for staged rollout capability
- [ ] Consider pre-commit hook (`husky` + diff check on `claude-plugin/`) to catch bundle drift before push

---

## Scope

**In scope:** GitHub Actions workflow redesign, npm auth migration, Pages trigger fix, release-please integration, coordinator pattern.

**Out of scope:** MCP server distribution ([[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]), Obsidian plugin ([[96-v2-0-planning-obsidian-plugin-for-user-friendly-workflow]]), plugin feature additions, workflow methodology changes.

---

## References

- ADR-0020 — tag + release policy
- ADR-0021 — fresh-surface release contract
- ADR-0037 — Astro product page
- ADR-0040 — npm Trusted Publishing (original intent)
- ADR-0041 — classic token fallback (now broken, must supersede)
- [[411-tech-debt-re-enable-npmjs-com-trusted-publishing-once-setup]] — Trusted Publishing tracking issue
- [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] — v0.5.0 release incident (immutable releases guard)
