---
title: "Specorator documentation"
folder: "docs"
description: "Entry point for user-facing documentation organized by Diataxis reading mode."
entry_point: true
---
# Specorator documentation

This is the user-facing index for `docs/`. It is organised by [Diátaxis](https://diataxis.fr/) — the four quadrants describe **what kind of doc** something is, not what subject it covers.

|  | If you want to… | Read… |
|---|---|---|
| 📚 | **Learn** Specorator end-to-end | a [Tutorial](#tutorials) |
| 🛠 | **Do** a specific task | a [How-to](#how-to-guides) |
| 📖 | **Look up** an authoritative fact | a [Reference](#reference) doc |
| 💡 | **Understand** why something is the way it is | an [Explanation](#explanation) doc |

If you are new to the project, start with the tutorial. If you already know the basics, jump straight to the recipe or reference you need.

For plugin adopters, start with the [Specorator Claude Code Plugin User Manual](./user-manuals/claude-plugin.md). It is written for Obsidian and surfaced by the Astro product page from the same Markdown metadata.

---

## 📚 Tutorials

Learning-oriented. You follow them step by step; you reach a known end state.

- **[Drive your first feature end-to-end](./tutorials/first-feature.md)** — 60–90 minutes. Add the glossary entry `docs/glossary/tracer-bullet.md`, walking every Specorator stage from Idea to Retrospective. The point is to internalise the lifecycle, not the change.

*Quadrant last reviewed: 2026-04-28.*

---

## 🛠 How-to guides

Task-oriented recipes — *how do I do X?* You arrive knowing the goal; you leave with the steps.

Nineteen recipes are available. Four common starting points:

- [How to fork and personalize the template](./how-to/fork-and-personalize.md) — first-clone setup.
- [How to run the verify gate](./how-to/run-verify-gate.md) — `npm run verify` green before pushing.
- [How to file a new Architecture Decision Record](./how-to/add-adr.md) — capture an irreversible decision.
- [How to resume a paused feature](./how-to/resume-paused-feature.md) — pick up an in-progress feature at the right stage.

For the full set grouped by intent (Onboarding / Day-to-day / Quality and release / Tooling and extensibility), see the [how-to index](./how-to/README.md).

*Quadrant last reviewed: 2026-04-28.*

### Operational runbooks

For 2 a.m. / SRE / on-call procedures, see [`docs/playbooks/`](./playbooks/). Playbooks are *operational responses to incidents*; recipes above are *workflow tasks for builders*.

---

## 📖 Reference

Look-it-up, normative. Authoritative; not narrative.

- [`specorator.md`](./specorator.md) — the full workflow definition.
- [`project-scaffolding-track.md`](./project-scaffolding-track.md) — source-led onboarding track for turning collected docs into starter artifacts.
- [`design-track.md`](./design-track.md) — brand-aware surface creation workflow.
- [`issue-breakdown-track.md`](./issue-breakdown-track.md) — post-tasks issue-to-draft-PR decomposition workflow.
- [`roadmap-management-track.md`](./roadmap-management-track.md) — product/project roadmap management, stakeholder alignment, and team communication workflow.
- [`quality-assurance-track.md`](./quality-assurance-track.md) — ISO 9001-aligned quality assurance review workflow.
- [`release-readiness-guide.md`](./release-readiness-guide.md) — Stage 10 go/no-go guide for product perspectives and stakeholder requirements.
- [`release-operator-guide.md`](./release-operator-guide.md) — runnable operator path for publishing a tagged GitHub Release and (when enabled) a GitHub Package.
- [`release-package-contents.md`](./release-package-contents.md) — fresh-surface contract for what ships in the released template package.
- [`cross-version-handoff.md`](./cross-version-handoff.md) — location, naming, and link rules for handoff contracts consumed by a later release cycle.
- [`workflow-overview.md`](./workflow-overview.md) — one-page lifecycle cheat sheet.
- [`specorator-product/site-vision.md`](./specorator-product/site-vision.md) — product-site vision for the repo-driven Astro website.
- [`slash-commands.md`](./slash-commands.md) — generated Claude Code slash-command inventory.
- [`cross-tool/`](./cross-tool/) — walkthroughs for Codex, Cursor, Aider, Copilot, and Gemini.
- [`how-to/install-claude-plugin.md`](./how-to/install-claude-plugin.md) — install the reusable Specorator Claude Code plugin package.
- [`user-manuals/`](./user-manuals/) — end-user manuals with Obsidian-safe frontmatter and Astro product-page metadata.
- [`specorator-plugin-experience-checklist.md`](./specorator-plugin-experience-checklist.md) — Obsidian-friendly working checklist for installing, initializing, and tuning the plugin in a downstream project.
- [`onboarding/personas.md`](./onboarding/personas.md) — role-keyed first steps for product, engineering, team lead, solo builder, and non-Claude users.
- [`onboarding/first-time-adopter-walkthrough-2026-05.md`](./onboarding/first-time-adopter-walkthrough-2026-05.md) — dated walkthrough evidence for the first-reader path and onboarding friction.
- [`ears-notation.md`](./ears-notation.md) — the requirement-syntax catalogue.
- [`traceability.md`](./traceability.md) — the ID scheme and the requirement → spec → task → code → test chain.
- [`obsidian-metadata.md`](./obsidian-metadata.md) — frontmatter compatibility rules for Obsidian source mode, Obsidian Properties UI, and repository checks.
- [`sink.md`](./sink.md) — catalog of every artifact: where it lives, who owns it. *Regenerable index — don't edit by hand.*
- [`sink.md#readme-entry-points`](./sink.md#readme-entry-points) — folder `README.md` entry-point and frontmatter convention.
- [`quality-framework.md`](./quality-framework.md) — quality dimensions, gates, and Definition of Done per stage.
- [`glossary/`](./glossary/) — plain-English glossary, one file per term (per [ADR-0010](./adr/0010-shard-glossary-into-one-file-per-term.md)). The directory listing is the index; add a term with `/glossary:new "<term>"`.
- [`goals/`](./goals/) — session goal documents produced by `/create-goal`. Each file captures objective, scope, success criteria, and a stop-hook condition string for `/goal`.
- [`scripts/`](./scripts/) — generated TypeDoc API reference for the Node integrity scripts under `scripts/`. *Regenerable — `npm run fix:script-docs` rebuilds it from JSDoc.*
- [`adr/`](./adr/) — index of every Architecture Decision Record. (Each ADR's *rationale* is an Explanation doc; this is the index.)

### Reference + How-to (dual-purpose)

These three docs answer two questions side-by-side: *what is the rule?* (Reference) and *how do I follow it?* (How-to). Read the Reference first when you want to know the contract; read the How-to first when you want to do the task.

| Topic | Reference (the rule) | How-to (the procedure) |
|---|---|---|
| Pre-PR gate | [`verify-gate.md`](./verify-gate.md) | [`how-to/run-verify-gate.md`](./how-to/run-verify-gate.md) |
| Branch shapes and prefixes | [`branching.md`](./branching.md) | [`how-to/open-pr.md`](./how-to/open-pr.md) |
| Worktree lifecycle | [`worktrees.md`](./worktrees.md) | [`how-to/resume-paused-feature.md`](./how-to/resume-paused-feature.md), [`how-to/open-pr.md`](./how-to/open-pr.md) |
| Doctor preflight | [`scripts/doctor/`](./scripts/doctor/) | [`how-to/run-doctor.md`](./how-to/run-doctor.md) |

*Quadrant last reviewed: 2026-04-28.*

---

## 💡 Explanation

Understanding-oriented. Background, rationale, and the *why* behind decisions.

- [`discovery-track.md`](./discovery-track.md) — why Discovery exists, how it sits before Stage 1.
- [`project-scaffolding-track.md`](./project-scaffolding-track.md) — why source-led template adoption needs a separate evidence-first track.
- [`sales-cycle.md`](./sales-cycle.md) — why service-provider work needs a pre-Discovery commercial track.
- [`project-track.md`](./project-track.md) — why client engagements need P3.Express-style governance.
- [`roadmap-management-track.md`](./roadmap-management-track.md) — why roadmap management needs a separate outcome, delivery-confidence, and communication surface.
- [`quality-assurance-track.md`](./quality-assurance-track.md) — why project execution health needs evidence-backed QA checklists and corrective actions.
- [`portfolio-track.md`](./portfolio-track.md) — why portfolios sit above the Specorator lifecycle.
- [`stock-taking-track.md`](./stock-taking-track.md) — why brownfield projects need a separate inventory step.
- [`design-track.md`](./design-track.md) — why branded surface creation is separate from feature-level Stage 4 design.
- [`issue-breakdown-track.md`](./issue-breakdown-track.md) — why post-tasks issue work gets its own decomposition workflow.
- [`adr/`](./adr/) — the rationale half of each ADR file. (The index lives under Reference above.)

*Quadrant last reviewed: 2026-04-28.*

---

## For agents and contributors

These directories are not user-facing reading material; they are listed here so the doc map is complete.

- [`steering/`](./steering/) — scoped context loaded by stage agents (product, tech, ux, quality, operations). If you are *configuring* the agents for your own project, start with [`steering/README.md`](./steering/README.md). It is not part of the Diátaxis surface for human readers.
- `archive/`, `daily-reviews/`, `postmortems/`, `issues/`, `pull-requests/`, `plans/`, `superpowers/` — operational, historical, or contributor-internal collections. They will grow as the project adds methods, constraints, and frameworks; they are deliberately outside the Diátaxis quadrant map and the hub-drift check. The `docs-review-bot` keeps the rest of `docs/` in check.

---

## Maintaining this hub

Any PR that adds, renames, or removes a file under `docs/` **must update this hub in the same PR**. The rule lives in [`CONTRIBUTING.md`](../CONTRIBUTING.md). The `docs-review-bot` flags PRs that touch `docs/` without touching `docs/README.md`.
