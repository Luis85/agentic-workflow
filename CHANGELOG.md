# Changelog

All notable changes to Specorator are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

---

## [v0.8.1] — 2026-05-14

### Added

- **Specorator product steering split** (`docs/specorator-product/`) — Specorator's own product steering is now in a dedicated folder, separated from blank downstream starter templates in `docs/steering/`. `AGENTS.md` and `CLAUDE.md` route template-improvement agents to the new folder. T-V06-001/002, PR #175.
- **Golden-path demo contract and evidence** (`docs/golden-path-contract.md`, `examples/glossary-term/EVIDENCE.md`) — the first-feature tutorial is backed by a maintainer-run evidence note. A deterministic check in `scripts/lib/spec-state.ts` validates EVIDENCE.md presence in every example directory. T-V06-003/004, PR #176.
- **Cross-tool adapter inventory** (`docs/adapters.md`) with thin pointer files for GitHub Copilot (`.github/copilot-instructions.md`), Cursor/editor-agents (`.cursor/rules/agents.mdc`), and Codex (`.codex/instructions.md`) — each references `AGENTS.md` as source of truth. T-V06-005/006/007, PR #177.
- **Opt-in advisory hook packs** (`.claude/hooks/`) — five scripts covering worktree guard, branch guard, Markdown guard, secrets guard, and handoff-context. Advisory by default (exit 0); activate via `settings.example.json`. `docs/hooks.md` documents disable paths and the ADR-gated promotion path to blocking behavior. T-V06-008/009, PR #178.
- **Agentic security review path** (`docs/agentic-security-review.md`, skill, and findings template) — OWASP-aligned internal risk-reduction guidance covering seven risk categories. No certification or completeness claims. T-V06-010, PR #179.
- **Adoption profiles** (`docs/adoption-profiles/`) — five persona-keyed starting paths: solo builder, product team, agency delivery, enterprise governance, and brownfield migration. T-V06-011, PR #180.
- **ISO 9001:2026 watch item** — FDIS timeline reference added to `docs/quality-assurance-track.md`; named follow-up tracked in issue #91. T-V06-013, PR #181.
- **Tiered verify gate** — `git hooks` path and `verify:ci` split for CI use without a local git-hooks setup. PR #494.
- **`docs/backlog/` as canonical issue + PR mirror** — feature tracker page defaults to `docs/backlog/`. PR #476.
- **CI pass-through for backlog-only PRs** — dedicated workflow passes CI on mirror-only `docs/backlog/` updates. PR #498.

### Fixed

- Site feature tracker defaults to `docs/backlog/` source. PR #504.
- `specorator init` edge cases in target-path resolution. PR #499.

### Internal

- `@octokit/rest` bumped from 21.1.1 to 22.0.1 (#490).
- `yaml` dev dependency bumped (#489).
- GitHub Actions toolchain maintenance bumps.

### Notes

- REQ-V06-010 (evidence-first public positioning of README and product page) is deferred to PR-H branch. Owner: release-manager. Expected: v0.8.1 or v0.8.2.
- REQ-V06-011 (named "Watch items" section in `docs/quality-assurance-track.md`) is a v0.7 follow-up tracked in issue #91. Owner: qa.
- Hook-pack positioning in the root README and product page is intentionally withheld until v0.7.

---

## [v0.8.0-rc.1] — 2026-05-10

Release candidate for the v0.8.0 cycle. Smoke-tests npmjs.com Trusted Publishing on the `specorator` package after [ADR-0044](docs/adr/0044-restore-npmjs-trusted-publishing.md) restored the OIDC + `--provenance` path (supersedes ADR-0041). The first successful RC dispatch confirms `release.yml` mints an OIDC token, `npmjs.com` accepts the publish, and the package page surfaces a sigstore provenance attestation. Surface content is identical to the v0.8.0 final entry below.

---

## [v0.8.0] — 2026-05-10

### Changed

- **Plugin distribution moves to an orphan dist branch.** The Claude Code plugin bundle (`claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` + `.mcp.json`) is now gitignored on `develop` and `main` and published to the long-lived orphan branch `dist/claude-plugin` by `.github/workflows/publish-claude-plugin.yml` on every push to `main`. The marketplace entry in `.claude-plugin/marketplace.json` switched from a relative-path source to a `git-subdir` source pinned to that ref. Marketplace consumers transparently pick up the new bundle on `/plugin marketplace update`. ADR-0043 records the rationale and considered alternatives. Closes #461 (gitignore-the-bundle) and #474 (install-flow redesign).
- **npmjs.com Trusted Publishing restored** — `release.yml` step 10 reverts to OIDC + `npm publish --provenance`; `NODE_AUTH_TOKEN` env removed; `NPM_TOKEN` repo secret decommissioned; `# zizmor: ignore[use-trusted-publishing]` suppression dropped. Every v0.8.x release ships with a sigstore provenance attestation visible on the npmjs.com package page. ADR-0044 supersedes ADR-0041; closes #411. Operator-guide §1 (prereqs), §5 (publish step), §5.1 (provenance posture), and §7.1 (manual recovery) refreshed for the OIDC happy path.
- `npm run check:claude-plugin` is now structural-only on a clean `develop`/`main` checkout — generated-output checks (manifest, `.mcp.json`, agents/skills/commands directories) are conditional on the file being present. The `build:claude-plugin --check` drift check is no longer part of the verify gate.
- `.github/workflows/release.yml` now runs `npm run build:claude-plugin` before the readiness gate so the npm tarball still ships the bundle in `claude-plugin/specorator/`.
- ADR-0030 (repo-adoption track) withdrawn — superseded by the plugin-packaging path.

### Added

- **`/issue:tackle` conductor skill** — triage-first workflow for resolving a GitHub issue or PR end-to-end: classifies type/priority, scans for open tasks, proposes a resolution path, creates an isolated worktree, guides execution, and opens a PR (#443).
- **`/specorator:onboard`** — guided 5-step onboarding series scaffolded on first install. Idempotent; falls back to local Markdown when `gh` auth is missing (#460).
- **GitHub remote MCP server** wired into the project `.mcp.json` and the plugin bundle. Issue, PR, branch, and review-comment operations are now first-class for any agent in a Specorator project (#471).
- **`specorator --version` / `-v`** CLI flag — version reported from `package.json#version`, no more drift (#424). Bare `--version` and `-V` now exit `0` (#419).
- **Conductor-driven model-tier injection** for subagents — orchestrator skills can specify the model tier per dispatch (#440).
- **Plugin install smoke test** in CI — `.github/workflows/smoke-test.yml` packs the tarball, installs `specorator` globally, and asserts CLI subcommand exit codes (#427).
- **ADR-0042** — adopt typed-artifact reader seam to keep agent IO contracts auditable (#442).
- **ADR-0043** — distribute Claude Code plugin bundle from an orphan dist branch via `git-subdir`.
- **Plugin user manual** at `docs/how-to/install-claude-plugin.md` rewritten for the orphan-branch flow + plugin-first install path (#410, #431, #467).
- **Operational bot dry-run + drift checks** — `tests/scripts/operational-bots.test.ts` validates every PROMPT.md surface (#438).
- **Agentic control-plane threat model** at `docs/security/control-plane-threats.md` (#437).
- **Specorator product ladder** at `docs/specorator-product/product-ladder.md` and supporting proof-loop asset (#435, #436).
- **Automation contract** entry point at `docs/automation-contract.md` cross-referencing every automation surface (#434).

### Fixed

- `scripts/build-claude-plugin.ts` strips the `specorator/` prefix from canonical command paths so `/specorator:specorator:init` collapses back to `/specorator:init` in the published bundle (#420).
- `specorator init` warns when the target directory has no `.git` so adopters see the missing-VCS state before running through onboarding (#421).
- `/quality:status` and quality-related agents/skills now invoke the `specorator` CLI rather than raw `npm run` (#426, #428).
- Hardcoded `model: opus` removed from `architect`, `dev`, and `reviewer` subagents — the conductor sets the tier (#429).
- Quality status loader normalises historical status values (`done`, `complete`) to the canonical `completed` to silence loader warnings on legacy specs (#439).
- Product page deployment moved to a dedicated `gh-pages` branch — broken images on the public site fixed (#456).
- `.github/workflows/sync-github-archive.yml` sets the bot git identity before the merge step so scheduled syncs no longer fail at `nothing to commit` (#468).
- Feature-tracker test guards `readFile` against the ENOENT race when the page-data fixture is regenerated mid-run (#408).

### Internal

- `actions/setup-node` bumped to v6.4.0 across remaining workflows (#473).
- v0.7 spec stub backfilled at `specs/v07-npm-publish/` for traceability (#432).
- `docs/specorator-product/site-vision.md` defines the Astro product-page roadmap.
- 30+ merged PRs since v0.7.0 — see the GitHub Release notes for the full enumeration.

---

## [v0.7.0] — 2026-05-09

### Breaking

- npm package renamed from `@luis85/agentic-workflow` (on GitHub Packages) to `specorator` (on npmjs.com). Adopters who pinned the old name must switch:

  ```diff
  - "@luis85/agentic-workflow": "^0.6.2"
  + "specorator": "^0.7.0"
  ```

  Existing GitHub Packages versions (v0.6.0–0.6.2) are deprecated with a pointer to the new package. ADR-0040 supersedes ADR-0024.

### Changed

- `release.yml` publishes to npmjs.com via npmjs.com Trusted Publishing (OIDC) with `npm publish --provenance`. GitHub Packages publish step removed.
- Workflow permissions narrowed: `packages: write` removed (no longer needed); the required set is now `{ contents: write, attestations: write, id-token: write }`.
- `scripts/lib/release-readiness.ts` `EXPECTED_PACKAGE_NAME` and `EXPECTED_PACKAGE_REGISTRY` updated to `specorator` and `https://registry.npmjs.org`.
- `docs/release-operator-guide.md` rewrites §5 (publish path), §5.1 (provenance posture), §6 (rollback), §7.1 (failed publish recovery), and §10 (diagnostic codes) for the npmjs.com path.

### Added

- ADR-0040 — Migrate npm publication from GitHub Packages to npmjs.com.
- npm provenance attestation on every released version (visible on the npmjs.com package page).

---

## [v0.6.2] — 2026-05-09

### Fixed
- Layer 1 release readiness now resolves `main` via `refs/remotes/origin/main`
  before falling back to bare `main`. The `release.yml` workflow checks out the
  dispatched `v<version>` tag, so the runner has no `refs/heads/main` even with
  `fetch-depth: 0`; v0.6.1's dry-run dispatch failed Layer 1 with
  `RELEASE_READINESS_TAG_NOT_AT_MAIN: could not resolve refs/heads/main`. The
  fallback ladder + new regression test cover the workflow-runner path.
- `scripts/cli.ts` `VERSION` now derived from `package.json#version` so
  `specorator --help` reflects the bumped version automatically (was
  hardcoded `0.6.0` and drifted on every bump).
- `scripts/check-product-page.ts` step-boundary regex broadened to match any
  `- <key>:` list-item; `USES_UPLOAD_PAGES_ARTIFACT` accepts unquoted,
  double-quoted, and single-quoted scalars. Earlier patterns leaked
  `inUploadStep` into `- if:` / `- id:` steps and missed quoted `uses:` forms.
- `scripts/init-project.ts` resolves `--target <relative>` against the
  caller cwd (forwarded via `SPECORATOR_TARGET_ROOT`) instead of
  `process.cwd()`, which is the package install dir under the CLI's
  spawn shape. Relative targets now land in the user's project.

---

## [v0.6.1] — 2026-05-08

### Added
- `build:claude-plugin` now emits `claude-plugin/specorator/.claude-plugin/plugin.json`
  with `version` derived from `package.json#version`. The plugin manifest is no longer
  hand-edited; bumping the package version is the single trigger.
- `check:claude-plugin` is now part of `npm run verify` (and `contentCheckTasks`), so
  manifest drift or missing generated trees fail the local gate before push.
- Layer 1 release readiness asserts that `claude-plugin/specorator/.claude-plugin/plugin.json#version`
  equals the release version. New diagnostic codes
  `RELEASE_READINESS_PLUGIN_VERSION_MISMATCH` and `RELEASE_READINESS_PLUGIN_MANIFEST_MISSING`
  block dispatch when the plugin package has not been rebuilt for the release.

### Fixed
- `sites/astro.config.ts` falls back to `/agentic-workflow/` when `GITHUB_PAGES_BASE` is
  empty, not just `null`/`undefined`. `actions/configure-pages` emits an empty `base_path`
  for root-hosted Pages (`<owner>.github.io`), and `??` previously let that empty value
  propagate as `base: ""`, breaking root-relative asset paths on forks and root deployments.
- `scripts/test-scripts.ts` skips the sites-coupled exclude list when the caller passes
  an explicit `*.test.{ts,tsx,js,jsx}` target. Previously, on fresh clones / CI shards
  without `sites/node_modules`, the unconditional exclude filtered out explicit single-file
  targets and Vitest exited non-zero with `No test files found`, breaking the documented
  single-file invocation path.

---

## [v0.6.0] — 2026-05-08

### Added
- Astro 6 static site under `sites/` replacing the hand-maintained `sites/index.html`.
  Builds to `sites/dist/`; deployed via the existing `pages.yml` workflow on push to `demo`.
- Four repo-driven page sections: landing (static copy from repo docs), product tour
  (derived from `docs/specorator.md`), feature tracker (sourced from `issues/*.md` with
  optional GitHub API snapshot enrichment), and information hub (ADRs + glossary terms).
- `scripts/snapshot.ts` — writes GitHub API data to `sites/src/data/`; exits 0 on every
  degradation path (no token, rate limit, network failure); atomic-write semantics.
- Brand-token bridge: Tailwind v4 `@theme inline` re-exports tokens from the canonical
  `.claude/skills/specorator-design/colors_and_type.css`; zero hardcoded hex literals
  enforced by CI.
- `sites:install`, `sites:dev`, `sites:build`, `sites:preview`, `snapshot` npm scripts
  added to root `package.json`.
- ADR-0037 (Astro 6 + glob-loader + snapshot hybrid), ADR-0038 (Tailwind v4 `@theme inline`
  token bridge), ADR-0039 (hybrid feature-tracker data source).

### Changed
- `check:product-page` rewritten to validate the Astro-era site structure (four required
  artefacts + `pages.yml` upload path + 7-day snapshot staleness warning); skips when
  `sites/` is absent. Upload-path check is now anchored and rejects mixed `path: sites`
  alongside `path: sites/dist` (FIX-CI-007, FIX-CI-012).
- `check:sites-tokens-mirror` rewritten to assert an import-reference check rather than a
  byte-copy check; skips when `sites/` is absent.
- `pages.yml` updated with gated snapshot step (fork-PR safe), `GITHUB_PAGES_BASE` derived
  from `actions/configure-pages` so forks and renames deploy with their own base path
  (FIX-CI-014), and `issues: read` permission added so the snapshot step can call the repo
  Issues API (FIX-CI-016). Upload path changed to `sites/dist`.
- `IssueFrontmatterSchema` mirrors the canonical `issues/` contract: `RoadmapStatusEnum`
  accepts `in-review` and `cancelled`; `StageEnum` accepts terminal `done`; `issue_number`
  and `github_url` are nullable for issues created before `gh issue create` runs
  (FIX-CI-008). Tracker `STAGE_LANE` maps `done` to the ship lane (FIX-CI-015).
- `featureTrackerLoader` keys the Astro DataStore by `issue_number` rather than
  `feature_slug`, since `scripts/check-issues.ts` does not enforce slug uniqueness
  (FIX-CI-010).
- `adr-loader` reads the hyphenated `superseded-by` frontmatter key as authored in
  `templates/adr-template.md` and every ADR file (FIX-CI-011).
- Status pill on the landing page reads its version from the repo-root `package.json`
  via Vite JSON inlining instead of a hardcoded literal (FIX-CI-013).
- `scripts/test-scripts.ts` now also excludes sites-coupled tests when `sites/node_modules`
  is missing on a fresh root-only `npm ci`; emits a stderr line so callers know to run
  `npm --prefix sites ci` (FIX-CI-015).
- `docs/sink.md` and `docs/specorator-product/tech.md` updated to document the Astro layout.

### Removed
- `sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css`, `sites/assets/` —
  hand-maintained flat-file page replaced by the Astro build.
- `scripts/fix-sites-tokens.ts` and `fix:sites-tokens` npm script — superseded by the
  import-reference mechanism.

### Notes
- **Breaking change:** `sites/index.html` no longer exists. Downstreams that reference this
  file must switch to `sites/dist/index.html` (produced by `npm run sites:build`) or remove
  `sites/` entirely (`npm run verify` passes without it).
- The four acceptance gates (HTTP 200 at deployed URL, Lighthouse LCP, live axe-core,
  fork-PR CI timing) verify post-deploy against the live `demo` deployment of v0.6.0.
  See `specs/astro-product-page/release-notes.md` for the deploy procedure.

---

## [v0.5.1] — 2026-05-02

### Notes
- Recovery release for v0.5: republishes a stable GitHub Release page after the `v0.5.0` publish dispatch hit GitHub's Immutable Releases tag-burn ([#233](https://github.com/Luis85/agentic-workflow/issues/233)). The `v0.5.0` tag remains permanently flagged "used by an immutable release" and cannot host a new Release.
- No behavioural or runtime changes versus `v0.5.0`. The tarball differs in version metadata (`package.json`, `package-lock.json`) and in the documentation surfaces that mirror the version (`README.md`, `CHANGELOG.md`, `docs/specorator.md`, `sites/index.html`, `specs/version-0-5-plan/release-notes.md`).
- Repository setting "Immutable releases" is now disabled to prevent recurrence. Prevention work tracked under [#233](https://github.com/Luis85/agentic-workflow/issues/233).

---

## [v0.5.0] — 2026-05-02

### Added
- Release workflow infrastructure for manually authorized GitHub Releases and GitHub Packages publishing.
- Release operator guide, readiness checks, package contract, and fresh-surface package-content validation.
- Fresh-surface release package contract: released starter archives exclude numbered ADRs, reset intake folders, and ship docs in stub form.

### Changed
- Public distribution docs now describe the v0.5 release path and the `@luis85/agentic-workflow` package identity.
- Repository automation registry tracks the release workflow and release-readiness checks.

### Notes
- npm `@luis85/agentic-workflow@0.5.0` shipped on 2026-05-02 to GitHub Packages.
- The corresponding GitHub Release page exists only as a draft because the publish dispatch hit GitHub's Immutable Releases repo setting and the `v0.5.0` tag is now permanently flagged "used by an immutable release". Incident tracked in [#233](https://github.com/Luis85/agentic-workflow/issues/233); detail in `specs/version-0-5-plan/retrospective.md` §Incident. Package availability is unaffected. Recovery release: see `[v0.5.1]` above for the stable Release page.

---

## [v0.4.0] — 2026-05-01

### Added
- CI quality gates, quality metrics, maturity model, and release validation evidence for the workflow template.
- v0.5 handoff contract so release-readiness checks can consume quality, doctor, and verify signals.

### Changed
- Release notes and retrospectives became first-class lifecycle artifacts for versioned template work.

---

## [v0.3.0] — 2026-04-30

### Added
- Worked end-to-end examples and artifact validation for the lifecycle.
- Deterministic checks for representative workflow artifacts and traceability drift.

### Changed
- Example artifacts moved toward reusable evidence for downstream adopters and future release-readiness checks.

---

## [v0.2] — 2026-04-27

### Added
- Skills layer: `orchestrate`, `discovery-sprint`, `stock-taking`, `sales-cycle`, `project-run`, `portfolio-track` workflow-conductor skills
- Operational bots: `review-bot`, `docs-review-bot`, `plan-recon-bot`, `dep-triage-bot`, `actions-bump-bot`
- Portfolio Manager Track ([ADR-0009](docs/adr/0009-add-portfolio-manager-role.md)) — P5 Express X/Y/Z cycles for multi-project management
- Project Manager Track ([ADR-0008](docs/adr/0008-add-project-manager-track.md)) — P3.Express client engagement governance
- Stock-taking Track ([ADR-0007](docs/adr/0007-add-stock-taking-track-for-legacy-projects.md)) — brownfield/legacy system inventory before ideation
- Sales Cycle Track ([ADR-0006](docs/adr/0006-add-sales-cycle-track-before-discovery.md)) — Qualify → Scope → Estimate → Propose → Order
- Discovery Track ([ADR-0005](docs/adr/0005-add-discovery-track-before-stage-1.md)) — Frame → Diverge → Converge → Prototype → Validate → Handoff
- Branching, verify-gate, and worktree guides (`docs/branching.md`, `docs/verify-gate.md`, `docs/worktrees.md`)
- `cli-todo` worked example (Stages 1–3 complete)

---

## [v0.1] — 2026-04-26

### Added
- Workflow definition: 11-stage SDLC lifecycle (Idea → Research → Requirements → Design → Specification → Tasks → Implementation → Testing → Review → Release → Learning)
- Specialist agents for every stage (analyst, pm, ux-designer, ui-designer, architect, planner, dev, qa, reviewer, release-manager, sre, retrospective)
- Orchestrator agent for cross-stage routing
- Markdown templates for every stage artifact
- EARS notation for functional requirements ([ADR-0003](docs/adr/0003-adopt-ears-for-functional-requirements.md))
- Traceability matrix scheme (`REQ-X-NNN` → `T-X-NNN` → `TEST-X-NNN`)
- Quality framework and per-stage gates
- Architecture Decision Records — ADR-0001 through ADR-0004
- `memory/constitution.md` — governing principles
- `docs/steering/` — scoped agent context (product, tech, ux, quality, ops)
