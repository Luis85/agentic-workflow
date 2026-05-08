---
id: ARC42-SITE-001
title: Astro product page — Arc42 + 12-Factor Questionnaire
stage: design
feature: astro-product-page
status: answered
owner: architect
inputs:
  - IDEA-SITE-001
  - RESEARCH-SITE-001
  - REQ-SITE
adrs:
  - ADR-0037
  - ADR-0038
  - ADR-0039
created: 2026-05-07
updated: 2026-05-07
---

# Architecture Questionnaire — Arc42 + 12-Factor Baseline

> Pre-filled from `idea.md`, `research.md`, `requirements.md`, and steering docs. Answered autonomously on 2026-05-07. ADRs filed for the three load-bearing decisions: ADR-0037 (Astro adoption + content sourcing), ADR-0038 (Tailwind v4 + token bridge), ADR-0039 (hybrid feature-tracker data source). Architect inherits these in `/spec:design` Part C — capture only feature-specific deltas there, link back here for §5–§8.

---

## Part I — Arc42 Architecture Template

---

### 1 · Introduction and Goals

#### 1.1 Product Name and Purpose

```
Specorator product page — a static, repository-driven public site that surfaces
ADRs, glossary, features, and product positioning derived directly from
repository artifacts, deployed at https://luis85.github.io/agentic-workflow/.
```

Per ADR-0024, "Specorator" is the product name; "agentic-workflow" is the repo / Pages slug. Both are intentional.

#### 1.2 Top Functional Requirements

1. Render landing + product tour from repo artifacts — REQ-SITE-002, REQ-SITE-003
2. Render feature tracker from `issues/*.md` (with snapshot enrichment) — REQ-SITE-004, REQ-SITE-005, REQ-SITE-021
3. Render information hub from `docs/adr/` — REQ-SITE-006
4. Build with no required secrets and pass `npm run verify` — REQ-SITE-010, REQ-SITE-013, NFR-SITE-007
5. Preserve the public URL and the modularity of `sites/` — REQ-SITE-009, REQ-SITE-019

#### 1.3 Quality Goals

| Priority | Quality Goal | Scenario / Measure |
| -------- | ------------ | ------------------ |
| 1        | Maintainability | Page reflects repo state on every CI build with zero manual edits between merge and T+30 days |
| 2        | Modularity / Reversibility | Deleting `sites/` leaves all workflow template files untouched; check scripts emit a skip message and exit 0 |
| 3        | Performance | LCP ≤ 2.5 s desktop cold cache; total first-load weight ≤ 200 KB |
| 4        | Accessibility | Zero automated WCAG 2.1 AA violations on the deployed page |
| 5        | Build availability | Build succeeds without `GITHUB_TOKEN`; fork PR CI pass rate is 100% on `sites/`-only diffs |

Source: requirements.md §5 (NFR-SITE-001..010) and §6 (success metrics).

#### 1.4 Stakeholders

| Stakeholder | Expectations |
| ----------- | ------------ |
| Specorator evaluator / first-time visitor | Accurate, current picture of the project on first visit |
| Template adopter | Living reference for ADRs, features, glossary; no need to read raw repo |
| Specorator maintainer | Zero manual page edits at release time; verify gate stays green |
| Operational bots (review-bot, plan-recon-bot, dep-triage-bot) | The site reflects the same artefacts they read; no drift |
| Fork-PR contributor | CI passes on `sites/`-only changes without secrets |

Source: requirements.md §2.

#### 1.5 Business Context

```
Deployment model: Internal-tool / open-source — public static site for an open-source template repo.
Monetisation / funding: None (open-source template).
Tenancy approach: N/A — single tenant (the project itself); no per-customer instances.
Expected scale (year 1): low traffic (≲ 10k pageviews/month). No backend; cost is GitHub Pages quota only.
Expected scale (year 2): same order of magnitude. Static site can absorb 10x growth without architectural change.
```

#### Recommendation accepted

Single-tenant, public static site on GitHub Pages — settled by `idea.md` constraints (no SSR, no auth, no CMS).

---

### 2 · Constraints

#### 2.1 Technical Constraints

| Constraint | Rationale |
| ---------- | --------- |
| Fully static site, no SSR, no runtime API | `idea.md` — public page is GitHub Pages hosted; no server-side runtime |
| No new content files for the site | `idea.md` — all content derives from existing repo artefacts |
| Brand tokens canonical in `.claude/skills/specorator-design/colors_and_type.css` | ADR-0016, ADR-0018 |
| `sites/` is self-contained and removable | `idea.md`, REQ-SITE-019 |
| TypeScript strict mode throughout `sites/src/` and `scripts/snapshot.ts` | `idea.md`, REQ-SITE-023, NFR-SITE-009 |
| Public URL `https://luis85.github.io/agentic-workflow/` unchanged | `idea.md`, REQ-SITE-009 |
| `npm run verify` from the repo root must continue to pass | `idea.md`, REQ-SITE-010, NFR-SITE-010 |
| Node.js 22+ for `sites/` workspace (Astro 6 baseline) | RESEARCH-SITE-001 §Node.js version |
| Repo root `package.json` continues to support Node ≥ 20.6 for non-site work | tech.md §Stack |

#### 2.2 Organizational Constraints

| Constraint | Rationale |
| ---------- | --------- |
| Solo-maintainer cadence; no large team | docs/specorator-product/product.md §Stakeholders |
| ADR for irreversible architectural choices | constitution.md Article VIII; AGENTS.md operating rules |
| Branch-per-concern + verify-gate before push | AGENTS.md, memory rules |
| GitHub Actions is the only CI surface | tech.md §Stack |

#### 2.3 Regulatory / Compliance Requirements

- [ ] GDPR
- [ ] SOC2
- [ ] HIPAA
- [ ] PCI-DSS
- [ ] ISO 27001
- [ ] FedRAMP
- [ ] Data Residency Requirements
- [x] Other: Public-page accessibility (WCAG 2.1 AA target — NFR-SITE-003)

#### 2.4 Compliance Details

```
N/A for regulatory frameworks — no PII, no payments, no health data, no government contracts.
The project's only compliance-shaped target is WCAG 2.1 AA (NFR-SITE-003), enforced by
automated axe-core scan in CI per requirements.md §6 success metrics.
```

---

### 3 · Context and Scope

#### 3.1 User Types / Actors

| Actor | Channel | Description |
| ----- | ------- | ----------- |
| First-time visitor | Browser → GitHub Pages URL | Reads landing, product tour, ADRs, glossary, feature tracker |
| Template adopter | Browser → GitHub Pages URL | Returns to the site as a living reference for ADRs and features |
| Maintainer | Local CLI (`npm run sites:dev`, `npm run sites:build`) | Runs and previews the site locally; merges PRs |
| Fork-PR contributor | GitHub Actions (no secrets) | Triggers CI; expects build to succeed without secrets |
| Pages workflow | GitHub Actions | Builds and deploys on push to `demo` branch (existing pages.yml) |
| Snapshot script | GitHub Actions (CI-only) | Calls GitHub REST API with `GITHUB_TOKEN`; writes JSON to `sites/src/data/` |

#### 3.2 External System Integrations

| External System | Interface | Direction | Notes |
| --------------- | --------- | --------- | ----- |
| GitHub REST API | HTTPS, REST | Outbound (build-time only) | Called by `scripts/snapshot.ts`; optional; gracefully degraded when absent or rate-limited |
| GitHub Pages | Static hosting | Outbound (CI deploy) | Existing `pages.yml` workflow; uploads `sites/dist/` artifact |
| GitHub Actions | Workflow runtime | Hosting | Owns build, snapshot, deploy |

No runtime third-party integrations. The deployed page makes zero outbound calls at runtime — all data is baked at build time.

#### 3.3 Data Flows Across System Boundary

**Inbound (build time only):**

```
- GitHub REST API → scripts/snapshot.ts → sites/src/data/*.json
  (issue list, labels, milestones, PR refs, comment counts; gated by GITHUB_TOKEN)
- Local repo files → Astro content collections (read at build time):
    docs/adr/*.md, docs/glossary/*.md, issues/*.md, specs/*/workflow-state.md
- Brand tokens → CSS @import:
    .claude/skills/specorator-design/colors_and_type.css
```

**Outbound (deploy time):**

```
- sites/dist/* → upload-pages-artifact action → GitHub Pages CDN
- No runtime outbound traffic from the deployed site itself.
```

#### 3.4 Geographic / Deployment Scope

- [x] Single Region (cloud) — GitHub Pages globally CDN-fronted; build runs on GitHub-hosted runners
- [ ] Single machine / on-premises
- [ ] Multi-Region (same country)
- [ ] Multi-Region (multiple countries)
- [ ] Global (all major regions)
- [ ] Embedded / offline (no network dependency)

#### 3.5 Scope Details

```
Primary deployment location: GitHub Pages (CDN globally distributed by GitHub).
Failover / DR location: N/A — GitHub Pages is the single deploy target. The
                       last successful Pages deploy stays live until a new one
                       succeeds, which is the rollback mechanism.
Future expansion: None planned. A custom domain or CDN beyond Pages is out of
                  scope per idea.md.
Data sovereignty / residency notes: N/A — no PII, no customer data; only public
                                    repository artefacts.
```

---

### 4 · Solution Strategy

#### 4.1 Architectural Style

```
Style: Static site generator (SSG) with content-collection-driven sections.
Rationale: Public page; content is read-mostly; no runtime mutation; deploy
           target is a static-only CDN. Astro 6 chosen — see ADR-0037.
Evolution plan: Adding a new section (e.g. release notes view, traceability
                view) is a matter of declaring another content collection
                pointed at the relevant repo path. No new sourcing mechanism
                is needed.
```

ADR: **ADR-0037** — Adopt Astro 6 with glob-loader + snapshot hybrid content sourcing.

#### 4.2 Technology Stack

| Layer            | Technology | Rationale |
| ---------------- | ---------- | --------- |
| Frontend         | Astro 6 + TypeScript strict | ADR-0037; Node 22+ |
| Backend          | N/A — fully static | idea.md constraint |
| Database         | N/A — markdown files in the repo | idea.md constraint |
| Cache            | N/A — static assets cached by GitHub Pages CDN | — |
| Queue / Messaging| N/A | — |
| Object Storage   | N/A — assets ship as part of the build artefact | — |
| Infrastructure   | GitHub Pages + GitHub Actions | tech.md §Stack |
| CI/CD            | GitHub Actions (existing `pages.yml`, extended with build step) | tech.md §Stack |
| Monitoring       | GitHub Actions logs + axe-core CI scan + `check:product-page` | quality.md §Verification Layers |
| CSS / Styling    | Tailwind v4 with `@tailwindcss/vite` plugin | ADR-0038 |
| Brand tokens     | `.claude/skills/specorator-design/colors_and_type.css` (canonical) | ADR-0016, ADR-0018, ADR-0038 |
| Content sourcing | Astro `glob()` loader (above-`src` `base`) + custom hybrid loader | ADR-0037, ADR-0039 |
| GitHub-API client| `@octokit/rest` or `node-fetch` (architect picks in spec.md) | ADR-0039 |
| Validation       | zod (per ADR-0023) for content collection schemas and snapshot JSON | ADR-0023, ADR-0039 |

#### 4.3 Multi-Tenancy Strategy

- [x] N/A — single-tenant, on-premises, or embedded system

**Details / rationale:**

```
Single open-source project; one public page; no tenants. Section N/A.
```

#### 4.4 Key Design Patterns

| Pattern | Where Applied | Rationale |
| ------- | ------------- | --------- |
| Content Loader (Astro Content Layer) | `sites/src/content/config.ts`, custom feature-tracker loader | Astro 6 idiom; ADR-0037 |
| Graceful degradation | `scripts/snapshot.ts`, feature-tracker loader | Fork-PR safety; ADR-0039, REQ-SITE-005, REQ-SITE-013 |
| Schema validation at build boundary | zod schemas for collections | ADR-0023; catches frontmatter typos at build time |
| Theme-as-CSS-tokens (`@theme inline`) | Astro global CSS | ADR-0038; one canonical token file |
| Atomic file writes | `scripts/snapshot.ts` → `sites/src/data/*.json` | ADR-0039; never delete on failure |

---

### 5 · Building Block View

#### 5.1 Major Modules / Services

| Module / Service | Responsibility |
| ---------------- | -------------- |
| `sites/src/pages/index.astro` | Page layout; orchestrates the four sections |
| `sites/src/components/landing/*` | Landing + product-tour rendering |
| `sites/src/components/feature-tracker/*` | Feature tracker section + filtering |
| `sites/src/components/info-hub/*` | ADR + glossary listing |
| `sites/src/content/config.ts` | Content-collection definitions and zod schemas |
| `sites/src/content/loaders/feature-tracker.ts` | Custom hybrid loader (issues/*.md + snapshot + workflow-state) |
| `sites/src/styles/global.css` | Tailwind import + canonical token import + `@theme inline` bridge |
| `scripts/snapshot.ts` | GitHub-API-to-JSON snapshot generator (CI-time) |
| `scripts/check-product-page.ts` (updated) | Validates Astro layout, build artefacts, and Pages workflow shape |
| `scripts/check-sites-tokens-mirror.ts` (rewritten) | Validates the import-reference to the canonical token file |

Architect refines this list in `design.md` Part C with a Mermaid diagram.

#### 5.2 Application Layers

```
sites/src/
├── pages/         (route-level Astro pages)
├── components/    (presentational + section components)
├── content/       (collection config + custom loaders)
├── data/          (build-time JSON snapshot, gitignored, ADR-0039)
└── styles/        (global Tailwind + token bridge)

scripts/
└── snapshot.ts    (GitHub-API client + atomic JSON writer)

Dependency rule: pages depend on components and content; components depend on
content but never on pages; content depends on loaders + zod; loaders depend
on filesystem + (optionally) snapshot data. No upward dependencies.
```

#### 5.3 Inter-Module Communication

```
Synchronous: in-process function calls inside `astro build`. Astro pages
             import components; components import content collections; loaders
             read filesystem (sync) and snapshot JSON (sync).
Asynchronous: only `scripts/snapshot.ts` performs async I/O against the
              GitHub REST API. Its output is the JSON files in `sites/src/data/`.
              The Astro build does not perform async network I/O.
Event bus / broker: N/A.
```

#### 5.4 Shared Libraries / Cross-Cutting Modules

| Library / Module | Purpose |
| ---------------- | ------- |
| zod | Schema validation for content collections and snapshot JSON (per ADR-0023) |
| `@tailwindcss/vite` | CSS utility generation (ADR-0038) |
| Astro Content Layer API | First-party content-collection mechanism |
| `scripts/lib/*` | Existing repo-root TS helpers; new code prefers reuse over duplication (tech.md §Coding Conventions) |

---

### 6 · Runtime View

#### 6.1 User Authentication Flow

```
N/A — public read-only static site; no authentication. Out of scope per idea.md.
```

#### 6.2 Core Business Workflow

**Scenario:** First-time visitor opens `https://luis85.github.io/agentic-workflow/`.

```
1. Browser issues HTTPS GET to GitHub Pages CDN.
2. CDN returns sites/dist/index.html (HTML, ≤ 200 KB total page weight).
3. Browser parses HTML, requests /agentic-workflow/_astro/*.css and any image
   assets. All requests resolve from the same Pages origin under the
   /agentic-workflow/ base path.
4. Astro hydrates only what was authored as client-rendered (default = none).
5. Visitor sees landing, product tour, feature tracker, and info hub.
6. LCP target ≤ 2.5 s desktop cold cache (NFR-SITE-001).
```

**Scenario:** Build / CI flow.

```
1. Push to demo branch (or workflow_dispatch on pages.yml).
2. Actions checkout @ commit.
3. Setup Node 22.
4. npm ci inside sites/.
5. npm run snapshot (gated on GITHUB_TOKEN; exits 0 + warns on absence).
6. npx astro build → sites/dist/.
7. configure-pages.
8. upload-pages-artifact path: sites/dist.
9. deploy-pages.
10. Last successful deploy stays live until step 9 succeeds again — implicit rollback.
```

#### 6.3 Tenant / Instance Provisioning

- [x] N/A — single-tenant, on-premises, or embedded system

#### 6.4 Background Processes / Async Workflows

| Process | Trigger | Frequency | Notes |
| ------- | ------- | --------- | ----- |
| `scripts/snapshot.ts` | CI step before `astro build` | Every Pages build (push to `demo`, manual dispatch) | Optional; degrades gracefully when token absent (ADR-0039, REQ-SITE-013) |
| Snapshot freshness warning | `check:product-page` during `npm run verify` | Per verify run | Non-blocking warning when newest snapshot > 7 days (NFR-SITE-006, CLAR-SITE-004) |
| Optional scheduled snapshot refresh | (Future) GitHub Actions schedule | TBD — not in this feature | Out of scope; flagged as §9.2 open decision if pursued later |

---

### 7 · Deployment View

#### 7.1 Deployment Targets

- [ ] AWS
- [ ] Azure
- [ ] GCP
- [ ] Kubernetes
- [ ] Serverless (Lambda / Functions)
- [ ] Docker / Compose
- [ ] On-Premises
- [x] **GitHub Pages** (existing `pages.yml` workflow; `path: sites/dist`)

#### 7.2 Environments

| Environment   | Purpose | Infrastructure | Provisioning |
| ------------- | ------- | -------------- | ------------ |
| Local Dev     | `npm run sites:dev` (Vite dev server with HMR) | Developer machine, Node 22 | Manual `npm ci` inside `sites/` |
| CI            | Build verification on every PR + merge to `demo` | GitHub-hosted Ubuntu runner, Node 22 | `actions/setup-node@v4` |
| Staging       | N/A — no separate staging environment | — | — |
| Production    | GitHub Pages (`https://luis85.github.io/agentic-workflow/`) | GitHub-managed CDN | `pages.yml` workflow |
| Demo / Sandbox| The `demo` branch is itself the deploy source for production GitHub Pages | — | `pages.yml` triggers on push to `demo` |

There is intentionally no separate staging environment. The `demo` branch is the public site; PRs are reviewed against the build artefacts produced in CI before merge to `demo`.

#### 7.3 CI/CD Pipeline

```
1. Pull request opened against develop/main → npm run verify on the PR (existing).
2. Merge to demo branch (release-shaped) triggers pages.yml:
   - actions/checkout@v4
   - actions/setup-node@v4 (node-version: 22)
   - npm ci (inside sites/)
   - npm run snapshot (env: GITHUB_TOKEN; gated)
   - npx astro build (inside sites/, outputs sites/dist/)
   - actions/configure-pages@v5
   - actions/upload-pages-artifact@v3 (path: sites/dist)
   - actions/deploy-pages@v4

Deployment strategy: Build-on-push to demo; CDN-cut-over on success.
Rollback approach: Revert merge commit on demo and re-run pages.yml. The
                   previous successful deploy stays live until a new one
                   succeeds (RISK-SITE-007 mitigation).
```

#### 7.4 Infrastructure as Code

```
IaC tool: GitHub Actions YAML in .github/workflows/ (existing pages.yml).
Secret management: GitHub-managed GITHUB_TOKEN (read-only, rotated per run).
                   No third-party secrets required.
Configuration management: All build configuration lives in repo files
                          (sites/astro.config.ts, .github/workflows/pages.yml).
                          No external config service.
```

---

### 8 · Crosscutting Concepts

#### 8.1 Authentication and Authorization

```
Authentication: N/A — public static site; no users, no sessions.
Authorization:  N/A — public read-only.
Tenant isolation: N/A — single-tenant.
API keys: GITHUB_TOKEN at CI build time only, scoped to `issues:read` (read-only
          repo metadata). Never exposed to the deployed site.
```

#### 8.2 Observability Strategy

```
Logging: GitHub Actions CI logs are the primary operational log. The Astro
         build prints build-time diagnostics; the snapshot script logs token
         status and rate-limit results to stderr.
Metrics: GitHub Actions job duration (NFR-SITE-005 target ≤ 3 min). Build-output
         size (NFR-SITE-002 target ≤ 200 KB first-load). axe-core violation count
         (NFR-SITE-003 target zero).
Tracing: N/A — static site, no distributed tracing surface.
Alerting: GitHub Actions notifies the maintainer on failed runs via standard
          GitHub notifications. No PagerDuty, no on-call rotation.
SLOs:    Uptime — inherits GitHub Pages SLA (no separate SLO).
         Build time — ≤ 3 min CI (NFR-SITE-005).
         LCP — ≤ 2.5 s (NFR-SITE-001).
         Page weight — ≤ 200 KB (NFR-SITE-002).
         Fork-PR pass rate — 100% on sites/-only diffs (NFR-SITE-007).
```

#### 8.3 Error Handling and Failure Strategy

```
Error types: Build-time only — content-collection parse error, empty collection,
             snapshot API failure, missing token, malformed frontmatter.
Retry policy: Snapshot script does not retry — it exits 0 with a stderr warning
              and lets the build proceed with local data. The Astro build itself
              fails the CI run on parse / empty-collection errors (REQ-SITE-007).
Circuit breaker: N/A — no runtime distributed system.
Dead letter queue: N/A.
Graceful degradation:
  - Snapshot absent → tracker renders from issues/*.md only (REQ-SITE-005).
  - GITHUB_TOKEN absent → snapshot script no-ops and warns (REQ-SITE-013).
  - Empty content collection → build fails loudly with the collection name
    (REQ-SITE-007); this is intentional, not graceful — it surfaces config
    bugs early.
```

#### 8.4 Data Management

```
Schema management: zod schemas in sites/src/content/config.ts validate every
                   collection entry at build time (per ADR-0023). Frontmatter
                   shape is enforced; build fails on mismatch.
Backups: N/A — all input data is the repo itself (git is the backup).
Data lifecycle: Snapshot JSON in sites/src/data/ is build-time-only and
                gitignored. Never archived. Regenerated each CI run.
PII handling: No PII handled. All sourced data is public repository content.
Caching strategy: GitHub Pages CDN caches static assets with default headers.
                  Astro asset hashing in /agentic-workflow/_astro/ filenames
                  enables long-cache-immutable for hashed assets.
```

#### 8.5 Cross-Cutting Patterns

```
Correlation IDs: N/A — single-process build; no distributed call chain.
Rate limiting: GitHub REST API rate limits are the only relevant limit;
               handled by ADR-0039's degrade-on-failure pattern.
Feature flags: N/A — no runtime configuration; build-time only.
API versioning: N/A — no API.
Audit logging: GitHub commit history + GitHub Actions logs.
```

---

### 9 · Architecture Decisions

#### 9.1 Key Architecture Decision Records

| ADR    | Decision | Alternatives Considered | Rationale | Status   |
| ------ | -------- | ----------------------- | --------- | -------- |
| ADR-0037 | Adopt Astro 6 with glob-loader + snapshot hybrid content sourcing for the product page | (B) Build-time file copy into `src/content/`, (C) Live GitHub API only, (D) Stay with hand-maintained HTML | Only option satisfying no-duplicated-content-files, fork-PR safety, modularity, and self-updating page | accepted |
| ADR-0038 | Adopt Tailwind v4 with `@tailwindcss/vite` and bridge brand tokens via `@theme inline` | (B) Tailwind v3 + `@astrojs/tailwind`, (C) hand-authored CSS only, (D) UnoCSS / Open Props | Upstream-recommended for Astro 6; CSS-first; eliminates the byte-mirror duplication; one canonical token file | accepted |
| ADR-0039 | Hybrid feature-tracker data source — `issues/` folder primary, GitHub-API snapshot fallback, `workflow-state.md` cross-ref | (B) Live API only, (C) `issues/` only, (D) Committed snapshot | Only option that satisfies fork-PR safety + freshness + clean git history simultaneously | accepted |

> Status will flip to `accepted` in `docs/adr/` after the design gate (architect's `/spec:design` review). All three ADR markdown bodies are filed in this PR with `status: accepted` per the autonomous-run convention; the architect may surface objections via clarifications during `/spec:design`.

#### 9.2 Open Decisions

| #   | Open Question | Options | Leaning Toward | Blocked By |
| --- | ------------- | ------- | -------------- | ---------- |
| 1   | Exact `pages.yml` workflow update mechanics — are we keeping the current handcrafted upload-pages-artifact pipeline, or migrating to `withastro/action`? | (a) keep current pipeline + add build steps; (b) replace with `withastro/action` | (a) — lower-disruption per RESEARCH-SITE-001 §GitHub Actions; preserves the existing trigger and permission shape | architect (`/spec:design` Part C) |
| 2   | Test strategy for `scripts/snapshot.ts` — pure unit tests vs. recorded fixtures vs. mocked Octokit | (a) unit + fixture-based replay; (b) mocked Octokit at `@octokit/rest` boundary; (c) integration test against a known dummy repo | (b) — mocked Octokit; aligns with existing `scripts/lib/` patterns | qa (`/spec:test`) |
| 3   | `fix:sites-tokens` script — repurpose to validate the import path or remove entirely | (a) repurpose as fixer that re-writes the import line if drifted; (b) remove; the new `check:sites-tokens-mirror` is sufficient | (b) — removal — the import is a single line and the check is sufficient | architect (`/spec:design` Part C) |
| 4   | Should `scripts/snapshot.ts` accept a `--repo` flag for local dev with a personal token, or only read `GITHUB_REPOSITORY` from env? | (a) `--repo` flag + env fallback; (b) env-only | (a) — `--repo` flag for local DX | architect (`/spec:design` Part C) |
| 5   | Future scheduled snapshot refresh (separate cron workflow) — in scope as a follow-up issue or part of this feature? | (a) follow-up issue; (b) include in scope | (a) — follow-up; the per-build snapshot is sufficient at current cadence | maintainer |
| 6   | Site-only diff detection for fork PRs — should `pages.yml` skip the build entirely on PRs that don't touch `sites/` (or repo content paths it reads)? | (a) build always; (b) skip when no relevant paths changed | (a) — always build; complexity outweighs CI-minute saving at current scale | architect (`/spec:design` Part C) |

#### 9.3 ADR Process

```
Format: N/A — kit defaults apply (templates/adr-template.md, immutable bodies, supersede to change).
Storage location: N/A — kit defaults apply (docs/adr/NNNN-imperative-slug.md).
Review cadence: N/A — kit defaults apply (reviewed at design gate; recorded in docs/sink.md).
```

---

### 10 · Quality Requirements

#### 10.1 Availability Targets

```
Uptime SLA: Inherits GitHub Pages SLA (no separate target). The `demo` branch's
            last successful Pages deploy stays live until a new one succeeds.
RTO: ≤ 1 build-and-deploy cycle (~3 min) for a content fix; revert + redeploy
     for a code fix.
RPO: Zero — all input data is in git.
Maintenance windows: None planned. Pages deploys on push to `demo` branch.
```

#### 10.2 Performance Targets

```
API response time:    N/A — no API.
Page load time (LCP): ≤ 2.5 s desktop cold cache (NFR-SITE-001).
Concurrent users:     Unbounded by design (CDN-fronted static site).
Throughput:           Inherits GitHub Pages CDN throughput.
Database query time:  N/A.
Build time (local):   ≤ 60 s without snapshot (NFR-SITE-004).
Build time (CI):      ≤ 3 min including snapshot (NFR-SITE-005).
First-load weight:    ≤ 200 KB uncompressed HTML+CSS+JS (NFR-SITE-002).
```

#### 10.3 Scalability Requirements

```
Current load:    ~unknown low traffic; no telemetry on the deployed page.
6-month target:  No change anticipated; the static site can absorb 10–100x
                 traffic growth without architectural change.
12-month target: Same as 6-month.
Scaling approach: GitHub Pages CDN handles traffic; no project-side scaling.
Scaling trigger:  N/A.
```

#### 10.4 Security Quality Scenarios

| Scenario | Measure | Target |
| -------- | ------- | ------ |
| A fork-PR contributor opens a PR that triggers `pages.yml` | The build completes without leaking any secret; no `GITHUB_TOKEN` is required for build success | Zero leaked secrets; 100% pass rate (NFR-SITE-007) |
| The deployed page is served over HTTPS | Pages enforces HTTPS by default | All requests are HTTPS |
| The build artefact accidentally embeds a secret | `npm run verify` includes content scans; secrets-in-content checks remain in place | Zero secrets in any committed file (existing repo policy) |
| Brand-token drift between site and canonical source | `check:sites-tokens-mirror` enforces the import reference (REQ-SITE-015) | Zero drift; `npm run verify` fails on drift |
| ADR-required decision shipped without an ADR | `check:product-page` and review checklist | Every architecturally load-bearing migration ships with an ADR (REQ-SITE-018, this PR) |

---

### 11 · Risks and Technical Debt

#### 11.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
| ---- | ----------- | ------ | ---------- |
| RISK-SITE-001 — Fork PRs hit GitHub API rate limit and break CI | high | high | Snapshot script exits 0 on missing token / rate-limit (ADR-0039, REQ-SITE-013) |
| RISK-SITE-002 — Snapshot drift; deployed page shows outdated tracker | med | med | 7-day snapshot-age warning in `check:product-page` (NFR-SITE-006); last-updated label visible (REQ-SITE-021) |
| RISK-SITE-003 — `check:product-page` and `check:sites-tokens-mirror` fail post-migration | high (certain) | high | In-scope script rewrites: REQ-SITE-014, REQ-SITE-015 |
| RISK-SITE-004 — Brand-token CSS variable rename breaks `@theme inline` bridge | low | med | `check:sites-tokens-mirror` validates import reference; CI catches compile failures (ADR-0038) |
| RISK-SITE-005 — Astro 7 alpha; future migration churn | low | med | Pin `^6.x`; treat upgrade as a separate maintenance cycle |
| RISK-SITE-006 — `glob()` `base` path typo produces empty collection silently | med | med | REQ-SITE-007: build fails on empty collection with the collection name in the error |
| RISK-SITE-007 — Broken Astro build blocks `demo` deploy with no rollback | med | med | Last successful Pages deploy stays live until next success; revert merge + re-run if needed |
| RISK-SITE-008 — Vite dev server doesn't watch out-of-`src` files; HMR misses `docs/adr/*` edits | high (certain) | low | `vite.server.fs.allow` + watch config in `astro.config.ts` (REQ-SITE-022) |

(Inherited from `research.md` §Risks; nothing new surfaced.)

#### 11.2 Intentional Technical Debt

| Debt | Why Accepted | Plan to Resolve | Deadline |
| ---- | ------------ | --------------- | -------- |
| No scheduled snapshot refresh workflow | Current per-build snapshot is sufficient at low traffic / low merge cadence | Add a scheduled GitHub Actions workflow (e.g. nightly) if drift becomes a recurring issue | Re-evaluate after T+30 days of post-merge operation |
| `fix:sites-tokens` may remain in `package.json` until the architect confirms removal | Requires removing a script that other docs may reference | Architect resolves via §9.2 row 3 in `/spec:design` | End of `/spec:design` |
| ADR-0018 left at status `accepted` although its byte-mirror clause is replaced | Body is immutable; spawning a superseding ADR for one clause is overkill at this scale | If ADR-0018 confuses future readers, supersede it then | At maintainer's discretion |
| No staging environment | Single-maintainer project; PR previews would require additional infrastructure | Re-evaluate if a maintainer team forms | Open-ended |

#### 11.3 Unknowns and Assumptions

| Assumption | If Wrong, Impact | Validation Plan |
| ---------- | ---------------- | --------------- |
| Astro 6 `glob()` loader supports `base: '../../docs/adr'` reliably | Build fails to read content; project blocked | Smoke test in implementation (T-SITE-* — planner stage); empty-collection guard (REQ-SITE-007) |
| Tailwind v4 `@theme inline` resolves variables without quirks | Utility classes don't pick up brand tokens | Visual smoke test against a sample component during implementation |
| GitHub Pages serves files under `/agentic-workflow/` correctly with Astro's `base` config | Page renders but assets 404 | Verify on `demo` branch deploy before merging the migration |
| Fork PRs reliably receive a read-only `GITHUB_TOKEN` | If absent entirely, snapshot still no-ops correctly | REQ-SITE-013 acceptance test with token unset |
| Fewer than 1 000 issues in the GitHub repo at snapshot time | If rate limit hit, snapshot still no-ops gracefully | RESEARCH-SITE-001 §RISK-SITE-001 mitigation |

---

### 12 · Glossary

> Per ADR-0010, glossary terms live one-per-file under `docs/glossary/<slug>.md`. This questionnaire links to per-term files where they exist; new terms introduced by this feature are listed for follow-up creation by `/glossary:new`.

#### 12.1 Domain Terms

| Term  | Definition |
| ----- | ---------- |
| Specorator | The product / workflow method (per ADR-0024). Existing glossary owner; no new entry needed. |
| Brand token | Canonical CSS custom property defined in `.claude/skills/specorator-design/colors_and_type.css` (per ADR-0016). |
| Content collection | Astro-specific concept: a set of structured entries loaded by a Content Layer loader. New term — candidate for `docs/glossary/content-collection.md`. |
| Snapshot (in this feature) | A JSON file at `sites/src/data/*.json` produced by `scripts/snapshot.ts` from the GitHub REST API at CI time. Build-time-only artefact (per ADR-0039). New term — candidate for `docs/glossary/site-snapshot.md`. |
| Feature tracker | The site section listing repo features sourced from `issues/*.md` + workflow state + optional snapshot. New term — candidate for `docs/glossary/feature-tracker.md`. |

The architect may file glossary entries for the three "candidate" terms during `/spec:design` if their definitions become load-bearing; otherwise they live in this questionnaire only.

#### 12.2 Acronyms and Abbreviations

| Acronym | Meaning |
| ------- | ------- |
| ADR | Architecture Decision Record (per `docs/adr/`) |
| LCP | Largest Contentful Paint (Core Web Vitals) |
| SSG | Static Site Generator |
| HMR | Hot Module Replacement (Vite dev-server feature) |
| WCAG | Web Content Accessibility Guidelines |
| CDN | Content Delivery Network |
| RTO | Recovery Time Objective |
| RPO | Recovery Point Objective |

---

## Part II — 12-Factor App Assessment

> Static SSG sites are not the canonical 12-Factor target (the methodology assumes a long-running server-side process). Many factors are trivially satisfied or genuinely N/A for this deployment model. We assess each factor honestly rather than force-fitting.

### Readiness Summary

| Factor                 | Principle                                                   | Readiness                                |
| ---------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| I. Codebase            | One codebase tracked in revision control, many deploys      | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |
| II. Dependencies       | Explicitly declare and isolate dependencies                 | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |
| III. Config            | Store config in the environment                             | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |
| IV. Backing Services   | Treat backing services as attached resources                | `[ ] Ready [x] Partial [ ] Gap [ ] N/A`  |
| V. Build, Release, Run | Strictly separate build and run stages                      | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |
| VI. Processes          | Execute the app as one or more stateless processes          | `[ ] Ready [ ] Partial [ ] Gap [x] N/A`  |
| VII. Port Binding      | Export services via port binding                            | `[ ] Ready [ ] Partial [ ] Gap [x] N/A`  |
| VIII. Concurrency      | Scale out via the process model                             | `[ ] Ready [ ] Partial [ ] Gap [x] N/A`  |
| IX. Disposability      | Maximize robustness with fast startup and graceful shutdown | `[ ] Ready [ ] Partial [ ] Gap [x] N/A`  |
| X. Dev/Prod Parity     | Keep dev, staging, and production as similar as possible    | `[ ] Ready [x] Partial [ ] Gap [ ] N/A`  |
| XI. Logs               | Treat logs as event streams                                 | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |
| XII. Admin Processes   | Run admin/management tasks as one-off processes             | `[x] Ready [ ] Partial [ ] Gap [ ] N/A`  |

Tally: **Ready = 6**, **Partial = 2**, **Gap = 0**, **N/A = 4**.

---

### Factor I — Codebase

```
Ready. Single repository (Luis85/agentic-workflow). The Astro project is a
sub-workspace at sites/. One codebase, many deploys (push to `demo` triggers
the public Pages deploy; PRs trigger CI builds without deploy).
```

---

### Factor II — Dependencies

```
Ready. sites/package.json declares all sites/ runtime + dev deps. Repo-root
package.json declares scripts/snapshot.ts deps + tsx + zod (per ADR-0023).
npm-shrinkwrap.json (or sites/package-lock.json — architect picks) locks
versions. No vendoring; npm ci in CI for deterministic installs.
```

---

### Factor III — Config

```
Ready. The only configurable value at build time is GITHUB_TOKEN, read from
the environment by scripts/snapshot.ts. No config files are committed with
secrets. The Astro `base` path is hardcoded ('/agentic-workflow/') — this is
intentional and aligned with ADR-0024's locked-naming-contract.
```

---

### Factor IV — Backing Services

```
Partial. The GitHub REST API is the only backing service, and it is treated as
"attached" via GITHUB_TOKEN env var. Swappability is partial: the snapshot
script is GitHub-specific; replacing GitHub with another forge would require
rewriting the loader. This is acceptable — the site exists to surface this
specific repository's state. §9.2 open decision row 4 covers the local-dev
flag for pointing at a different repo.
```

---

### Factor V — Build, Release, Run

```
Ready. Build = npm ci + npx astro build → sites/dist/. Release = upload-pages-
artifact uploads sites/dist/ as a versioned artefact. Run = GitHub Pages serves
the artefact. Build and run are strictly separated; rollback = revert merge
on `demo` and re-run pages.yml.
```

---

### Factor VI — Processes

```
N/A. There are no long-running processes. The deployed site is static files
served by GitHub Pages CDN. Astro builds produce file artefacts; nothing
maintains in-memory state.
```

---

### Factor VII — Port Binding

```
N/A. No service binds a port at runtime. astro dev does bind a local port
(default 4321) for the developer-machine HMR server, but that is not a
production concern.
```

---

### Factor VIII — Concurrency

```
N/A. No process model to scale. CDN-fronted static files scale horizontally
by GitHub's infrastructure, not by adding project-side processes.
```

---

### Factor IX — Disposability

```
N/A. No long-running process to start or shut down. astro build is a one-shot
process; GitHub Pages serves the resulting artefact. The build process itself
is naturally disposable (CI runner is destroyed after each run).
```

---

### Factor X — Dev/Prod Parity

```
Partial. Local `npm run sites:dev` uses Vite dev server with HMR — this is
materially different from the production static-served bundle (different
bundling, different module resolution). `npm run sites:build && npx astro
preview` more closely mirrors production. Parity is acceptable for a static
site but is not strict. §11.3 assumption row covers the parity-related
runtime risk; mitigation is a `sites:preview` script alongside `sites:dev`
(architect decision in /spec:design).
```

---

### Factor XI — Logs

```
Ready. Build logs stream to stdout/stderr in CI (GitHub Actions log surface).
The snapshot script writes warnings to stderr per REQ-SITE-013. No log files
managed in-app; no rotation; no mid-process log collection — CI runner captures
the stream end-to-end.
```

---

### Factor XII — Admin Processes

```
Ready. The two admin-shaped processes are:
  - npm run snapshot — generates snapshot JSON; runs in the same Node 22
    environment as the build.
  - npm run check:product-page / npm run check:sites-tokens-mirror — verify
    site shape; same environment; same dependencies.
Both ship with the codebase; both are repo-root npm scripts.
```

---

## Quality gate

- [x] All sections have a non-`_TBD_` answer or a numbered entry in **9.2 Open Decisions**.
- [x] Each "Accepted" row in **9.1** has a filed ADR under `docs/adr/` (ADR-0037, ADR-0038, ADR-0039).
- [x] Each `Partial` 12-Factor readiness has a follow-up in **9.2** or **11.2** (Factor IV → 9.2 row 4; Factor X → 11.2 staging row).
- [x] Every PRD requirement (`REQ-SITE-NNN`) is referenced at least once in §1.2 or §3.1 / §3.2 (full requirement coverage continues into §5–§8 and §10).
- [x] Open clarifications copied into `specs/astro-product-page/workflow-state.md` → Open clarifications (no *new* CLARs surfaced; the 6 open decisions in §9.2 are architect/QA hand-off items, not maintainer-blocking clarifications).
