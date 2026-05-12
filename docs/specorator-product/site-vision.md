# Specorator product site vision

## Purpose

This artifact defines the next product direction for the Astro site introduced by
`specs/astro-product-page/`: evolve the compact repo-driven product page into a
repo-driven product website that helps new visitors understand Specorator, trust
the workflow, adopt it, and keep learning from versioned repository content.

This is a product vision and requirements input for future specs. It does not
authorize implementation by itself.

## Source Inputs

| Input | Use |
|---|---|
| GitHub issue [#364](https://github.com/Luis85/agentic-workflow/issues/364) and `issues/364-astro-product-site-vision.md` | Primary scope, acceptance criteria, and candidate information architecture. |
| `docs/specorator-product/product.md` | Product mission, target users, value proposition, non-goals, and success metrics. |
| `docs/specorator-product/ux.md` | UX principles, information architecture rules, accessibility, and content standards. |
| `docs/specorator-product/tech.md` | Astro static-site architecture, repository layout, and verification contract. |
| `docs/specorator-product/quality.md` | Evidence-backed quality model and verification expectations. |
| `docs/specorator-product/operations.md` | GitHub Pages, branch/PR, release, and rollback posture. |
| `specs/astro-product-page/requirements.md` | Existing Astro content-hub requirements and constraints from issue #335. |

## Audiences

| Audience | Primary question | Site job |
|---|---|---|
| Solo builder | "Can this help me move from idea to shipped feature without process overhead?" | Show the smallest adoption path, first feature tutorial, and reversible workflow controls. |
| Product or engineering team | "Can agents help us without losing intent, reviews, and handoffs?" | Explain lifecycle roles, traceability, quality gates, and branch-per-concern delivery. |
| Service provider or agency | "Can this support repeatable client discovery, scoping, delivery, and records?" | Surface sales, discovery, project, QA, release, and retrospective tracks as optional client-work capabilities. |
| Enterprise evaluator | "Is there enough governance, auditability, and operational discipline to evaluate adoption?" | Link to ADRs, security/process posture, verify gates, release evidence, and non-claims. |
| Brownfield maintainer | "Can we adopt this around an existing system without a rewrite?" | Explain stock-taking, repo adoption, source-led scaffolding, and incremental feature entry points. |
| Maintainer or contributor | "How do I improve Specorator without breaking the template?" | Provide contribution, issue, PR, verification, and release paths tied to repo artifacts. |

## Conversion Goals

The primary conversion action is **try Specorator in a repository**. The site
should lead users toward cloning or forking the template and running the first
verified workflow step.

Secondary conversion actions:

- Read the first-feature tutorial.
- Inspect the workflow reference.
- Review roadmap and shipped evidence.
- Open GitHub to inspect issues, PRs, checks, and releases.
- Contribute an issue or PR.

Do not optimize for hosted-SaaS sign-up, sales contact capture, or broad
marketing claims. Those are non-goals in `docs/specorator-product/product.md`.

## Content Model

The product site should use the repository as the canonical content system. Astro
routes may curate, summarize, and transform source artifacts, but they should not
become a second place where workflow facts are maintained.

| Site content | Canonical source | Astro responsibility | Duplication rule |
|---|---|---|---|
| Product positioning | `README.md`, `docs/product-brief.md`, `docs/specorator-product/product.md` | Present visitor-facing value proposition, audience fit, and next actions. | Copy may be editorial, but claims must trace to source docs or evidence. |
| Workflow overview | `docs/specorator.md`, `docs/workflow-overview.md`, `AGENTS.md` | Render a scan-friendly product tour and link to authoritative workflow docs. | Do not restate full stage rules in Astro components. |
| User manual | `docs/README.md`, `docs/how-to/`, `docs/cross-tool/`, `docs/onboarding/`, `docs/specorator.md` | Create navigable task groupings and reader paths. | Manual pages should summarize and deep-link; long-form docs stay in `docs/`. |
| Tutorials | `docs/tutorials/`, examples under `specs/`, future tutorial specs | Expose guided learning paths with prerequisites and outcomes. | Tutorial source remains Markdown unless a step needs an interactive Astro enhancement. |
| Roadmap and feature tracker | `issues/*.md`, `specs/*/workflow-state.md`, optional `roadmaps/**`, optional GitHub snapshot JSON | Render Now / Next / Later, shipped history, open risks, and issue/spec links. | Local files remain authoritative when GitHub data is missing. |
| Trust and proof | `docs/adr/`, `docs/quality-framework.md`, `docs/security-ci.md`, release notes, CI status snapshots | Curate evidence: decisions, checks, release posture, caveats, and limitations. | Do not claim certification or coverage beyond committed evidence. |
| Reference | `docs/adr/`, `docs/glossary/`, `docs/slash-commands.md`, `docs/scripts/`, `templates/` | Provide indices, filters, and short context for reference material. | Detailed reference remains in source Markdown/generated docs. |
| Releases and upgrades | `CHANGELOG.md`, `specs/*/release-notes.md`, GitHub releases, package docs | Present latest release, upgrade notes, known limitations, and package path. | GitHub-enriched data is additive; local release docs must be enough offline. |
| Contribution path | `CONTRIBUTING.md`, `docs/branching.md`, `docs/worktrees.md`, `.codex/`, `.claude/memory/` | Explain issue-to-PR workflow, verification, branch hygiene, and role boundaries. | Contributor rules stay canonical in repository docs. |

## Desired Information Architecture

| Route | Purpose | Primary user intent | Source-of-truth mapping | Offline/fork behavior |
|---|---|---|---|---|
| `/` | Product landing page with positioning, proof, primary CTA, and entry points into learning, roadmap, and GitHub. | Decide whether Specorator is worth trying. | `README.md`, `docs/product-brief.md`, `docs/specorator-product/product.md`, selected release/quality evidence. | Fully static from committed files; GitHub status badges or snapshots degrade to local text. |
| `/manual/` | Task-oriented user manual for operating Specorator and its tracks. | Learn what to do next for a role or workflow stage. | `docs/README.md`, `docs/how-to/`, `docs/onboarding/`, `docs/cross-tool/`, `docs/specorator.md`. | Local Markdown sources render without GitHub API. |
| `/tutorials/` | Guided adoption paths from installation through a first feature and later advanced scenarios. | Follow a known path to a working outcome. | `docs/tutorials/`, example specs, onboarding walkthroughs. | Tutorials remain usable from committed Markdown; external video or rich media must be optional. |
| `/roadmap/` | Now / Next / Later direction, shipped history, open risks, and linked issue/spec state. | Understand current direction and delivery confidence. | `issues/*.md`, `specs/*/workflow-state.md`, `roadmaps/**` when present, optional GitHub issue snapshot. | If no token or snapshot exists, render local issue/spec state and explain freshness limits. |
| `/reference/` | Authoritative indexes for ADRs, glossary, workflow commands, quality model, scripts, and templates. | Look up a specific concept, decision, command, or artifact. | `docs/adr/`, `docs/glossary/`, `docs/slash-commands.md`, `docs/scripts/`, `templates/`, `docs/quality-framework.md`. | Fully static; generated references must be committed or built from local files. |
| `/releases/` | Release notes, upgrade guidance, package/distribution path, and known limitations. | Decide whether to upgrade or inspect shipped evidence. | `CHANGELOG.md`, `specs/*/release-notes.md`, `docs/release-operator-guide.md`, `docs/release-package-contents.md`, GitHub releases when available. | Local release docs render; GitHub release metadata is additive only. |
| `/contribute/` | Contribution path, governance, issue process, PR workflow, and verification. | File a useful issue or open a reviewable PR. | `CONTRIBUTING.md`, `AGENTS.md`, `.codex/instructions.md`, `docs/branching.md`, `docs/worktrees.md`, `docs/verify-gate.md`. | Fully static from committed docs. |

The route names are candidate product requirements, not an implementation lock.
Future discovery/design may merge routes or introduce nested pages if user
testing shows a simpler path.

## Landing Page Requirements

- Position Specorator as a repository-native operating system for agentic
  software delivery: specs first, role-scoped agents, quality gates, and
  traceability in Markdown.
- Lead the first viewport with the product name, concrete value proposition, and
  one primary CTA: "Try Specorator" or equivalent clone/fork action.
- Include secondary CTAs for "Read the first tutorial", "Inspect the workflow",
  and "View roadmap".
- Show trust/proof signals that are backed by repository evidence: workflow
  stages, verify gate, ADR count, release status, CI checks, documented quality
  framework, and linked artifacts.
- Explain who the product is for without forcing persona selection before the
  user understands the value.
- Keep the page responsive, keyboard navigable, semantically headed, and useful
  on narrow screens before adding visual enhancements.
- Reveal the next content section in the first viewport on common mobile and
  desktop sizes; do not turn the site into a splash-only marketing page.

## Manual And Tutorial Requirements

- Manual navigation should be task-oriented, not a raw mirror of the repository
  tree.
- Existing `docs/` Markdown remains canonical for detailed procedures and
  reference rules.
- Astro manual pages may group, summarize, and deep-link docs by role, stage,
  track, or adoption path.
- Tutorials should state prerequisites, expected duration, starting files,
  commands, verification, and completed state.
- The first tutorial path should start from a fresh clone or fork and end with a
  completed, verified small change.
- Tool-specific guidance should point to `.codex/`, `.claude/`, `docs/cross-tool/`,
  or equivalent source docs instead of duplicating adapter rules.

## Roadmap Requirements

- Roadmap views must not become a second planning system.
- `issues/*.md` remains the local build-time source for feature cards and
  roadmap status.
- `specs/*/workflow-state.md` remains the source for lifecycle stage and
  artifact progress.
- `roadmaps/**` artifacts, when present, provide outcome framing, delivery
  confidence, stakeholder notes, and communication history.
- Optional GitHub snapshots may enrich freshness, comments, labels, assignees,
  and live state, but the site must build and remain truthful without a token.
- The roadmap page should show freshness and source labels so users can tell
  whether a section came from committed files or GitHub-enriched data.
- Open risks should be linked to their source issue, spec, roadmap artifact, or
  release note.

## SEO, Accessibility, Performance, And Maintainability

| Constraint | Requirement |
|---|---|
| SEO | Each route should have a unique title, description, canonical URL, Open Graph metadata, and crawlable static HTML. |
| Accessibility | Public pages should meet WCAG 2.1 AA expectations with semantic landmarks, heading order, keyboard access, visible focus, sufficient contrast, and no color-only status. |
| Performance | Keep pages static-first, avoid mandatory client JavaScript for core reading/navigation, and preserve a conservative page-weight budget for first load. |
| Maintainability | Prefer content loaders and typed schemas over ad hoc parsing; document every canonical source mapping; avoid duplicating long Markdown bodies into Astro components. |
| Fork safety | No build path may require secrets; absent GitHub API data must degrade to committed repository content. |
| Brand consistency | Use the existing token bridge from `.claude/skills/specorator-design/colors_and_type.css`; do not introduce unreviewed colors, fonts, icons, or spacing systems. |

## Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| First useful action | A first-time visitor can choose clone/fork, first tutorial, workflow reference, or roadmap in under five minutes. | Moderated walkthrough or dated onboarding review. |
| Source traceability | Every major site section names its canonical repository source. | Route/source mapping reviewed in future spec and PR. |
| Offline/fork readiness | `npm run sites:build` succeeds without `GITHUB_TOKEN` and renders meaningful content for every route. | Local build with no token. |
| Docs duplication control | Long-form workflow, manual, and tutorial content remains in Markdown source files. | PR review of Astro components and content loaders. |
| Public claim evidence | Product claims link to ADRs, checks, release notes, specs, or source docs. | Content review checklist before launch. |
| Accessibility baseline | Automated accessibility checks report zero serious or critical violations on primary routes. | Axe or equivalent route scan. |
| Performance baseline | Primary routes meet the budget defined in the future spec before launch. | Build artifact size and Lighthouse/Core Web Vitals check. |

## Follow-Up Work Breakdown

These are implementation-sized follow-up issues or task slices for a future spec.
They should be filed or copied into `specs/<feature>/tasks.md` before any code
changes begin.

| Slice | Outcome | Likely scope |
|---|---|---|
| SITE-VISION-001 | Product-site discovery validates audience priority, primary CTA, and route names. | Discovery/design artifact only. |
| SITE-VISION-002 | Astro content inventory maps every candidate route to committed source files and schemas. | Content model, loader design, no UI implementation. |
| SITE-VISION-003 | Landing page redesign specifies positioning, CTA hierarchy, trust signals, and responsive UX. | Requirements/design for `/`. |
| SITE-VISION-004 | Manual IA specifies role/stage/task navigation over existing docs without copying long content. | Requirements/design for `/manual/`. |
| SITE-VISION-005 | Tutorial IA specifies first-feature and advanced guided paths from Markdown sources. | Requirements/design for `/tutorials/`. |
| SITE-VISION-006 | Roadmap view specifies local issue/spec/roadmap merge rules and GitHub snapshot enrichment. | Requirements/spec for `/roadmap/`. |
| SITE-VISION-007 | Reference/release/contribute routes specify source mappings, filters, and offline behavior. | Requirements/spec for `/reference/`, `/releases/`, `/contribute/`. |
| SITE-VISION-008 | Site quality plan defines SEO, accessibility, page-weight, performance, and maintainability gates. | Test plan and verification scripts. |
| SITE-VISION-009 | Implementation batches build routes behind the approved content model and quality gates. | Future code PRs, split by route group. |

## Open Clarifications For Future Spec

- Confirm whether the primary CTA label should be "Clone the template", "Fork on
  GitHub", "Try Specorator", or another repo-native action.
- Confirm whether `docs/product-brief.md` remains a source for public
  positioning or is superseded by `docs/specorator-product/product.md`.
- Confirm the minimum release metadata that must be available offline on
  `/releases/`.
- Confirm whether roadmap outcome framing should require `roadmaps/**` artifacts
  before the first `/roadmap/` implementation, or start from `issues/*.md` plus
  `specs/*/workflow-state.md`.
