---
number: 474
kind: issue
type: issue
type_locked: false
title: Redesign Claude Code plugin install flow to support gitignored bundle
aliases:
  - Redesign Claude Code plugin install flow to support gitignored bundle
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/474
author: Luis85
labels:
  - enhancement
  - P2
  - track:specorator-improvement
  - architecture
milestone: null
assignees: []
created_at: 2026-05-10T16:31:59Z
updated_at: 2026-05-10T19:43:25Z
closed_at: 2026-05-10T19:43:25Z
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
  - enhancement
  - P2
  - track:specorator-improvement
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/474

## Background

[[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] proposed gitignoring `claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` so PR diffs would stop carrying generated bundle noise from edits to canonical `.claude/` sources. PR [[467-docs-plugin-document-marketplace-install-constraint]] implemented that approach end-to-end and was reverted on Codex P1 round 4 ([[467-docs-plugin-document-marketplace-install-constraint]] review thread): the change is architecturally incompatible with the documented marketplace install path.

End users install Specorator via:

\`\`\`
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
\`\`\`

Claude Code reads `.claude-plugin/marketplace.json` from `main`, finds the `specorator` entry's `source: "./claude-plugin/specorator"`, and fetches files **directly from the repo** at that path. It does NOT run `npm run build:claude-plugin`. With the bundle gitignored, marketplace consumers receive only the README and the plugin is non-functional.

So [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] is blocked on a prior architectural decision: where should the marketplace `source` actually point?

## Goal

Decide on (and adopt) an install path that lets us gitignore the generated bundle without breaking marketplace consumers, then close [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] by following the new path.

## Options to evaluate (non-exhaustive)

1. **Separate distribution branch.** A long-lived `dist/claude-plugin` or `release/plugin-bundle` branch that holds only the generated bundle, kept fresh by a CI workflow that runs `npm run build:claude-plugin` on every merge into `develop`/`main`. Marketplace `source` points at that branch (`https://github.com/Luis85/agentic-workflow.git#dist/claude-plugin/...`) — if Claude Code's marketplace `source` field supports git refs.

2. **Per-release tag artifact.** Bundle is built and committed (or attached) as part of each `vX.Y.Z` release. Marketplace consumers install from the latest release tag. Trade-off: install tied to release cadence, not `develop`/`main` HEAD.

3. **External distribution channel.** Publish the bundle to npm or GitHub Pages alongside the package. Marketplace `source` points at that URL. Couples plugin install to npm registry/Pages availability.

4. **Accept current model.** Bundle stays tracked. Mitigate PR diff noise via `.gitattributes` `linguist-generated` (collapses generated files in GitHub UI but doesn't change git's view). Lowest cost; doesn't fully solve [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]].

5. **Auto-commit on merge.** CI commits the generated bundle to `main` after each merge. Bundle stays tracked but contributors don't see it in feature-branch PR diffs. Adds operational complexity (post-merge bot, branch protection bypass).

## Required artifact

An ADR under `docs/adr/` choosing one option, with rationale + consequences. Stage 4 (Design) of the Specorator workflow if this turns into a feature; otherwise a standalone ADR is sufficient.

## Investigation checklist

- [ ] Confirm Claude Code marketplace `source` field semantics — does it accept git refs / URLs / only relative paths?
- [ ] Survey other plugin marketplaces (Claude Code-adjacent ecosystems) for prior art.
- [ ] Test each viable option in a throwaway repo before committing the architecture.
- [ ] Document the install flow change in `docs/how-to/install-claude-plugin.md`.
- [ ] If the chosen option requires a new CI workflow, fold the verify gate into it.

## Acceptance criteria

- [ ] ADR filed and merged.
- [ ] Marketplace `source` updated per the ADR's choice.
- [ ] `claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` are gitignored on `main` (i.e. close [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]]).
- [ ] `/plugin marketplace add Luis85/agentic-workflow` + `/plugin install specorator@specorator-marketplace` produces a functional plugin install on a fresh `main`.

## References

- Issue [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] — original gitignore proposal.
- PR [[467-docs-plugin-document-marketplace-install-constraint]] — abandoned attempt + final tech.md doc explaining the constraint.
- Codex review thread that surfaced the conflict: [[467-docs-plugin-document-marketplace-install-constraint]]#discussion_r3215150958
- `.claude-plugin/marketplace.json` — current marketplace config.
- `docs/how-to/install-claude-plugin.md` — documented install flow.
- `docs/specorator-product/tech.md#plugin-bundle` — added in PR [[467-docs-plugin-document-marketplace-install-constraint]], explains the marketplace constraint and why the bundle currently stays tracked.

🤖 Filed as follow-up to PR [[467-docs-plugin-document-marketplace-install-constraint]] / issue [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]].
