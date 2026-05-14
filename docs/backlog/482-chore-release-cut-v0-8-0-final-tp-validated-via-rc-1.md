---
number: 482
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): cut v0.8.0 final (TP validated via rc.1)"
aliases:
  - "chore(release): cut v0.8.0 final (TP validated via rc.1)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/482
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T22:13:48Z
updated_at: 2026-05-10T22:16:48Z
closed_at: 2026-05-10T22:16:46Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T22:16:46Z
merge_commit_sha: 128c75670fbebbb0639c3134e1e02272525c2199
base_ref: main
head_ref: chore/release-v0.8.0-final
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/482

## Summary

Back-bump 0.8.0-rc.1 → 0.8.0. v0.8.0-rc.1 validated the npmjs.com Trusted Publishing path end-to-end ([run 25640962728](https://github.com/Luis85/agentic-workflow/actions/runs/25640962728)): OIDC token minted, sigstore signed, npmjs.com accepted, sigstore provenance landed on the package page.

```
$ npm view specorator dist-tags --json
{ "latest": "0.7.0", "next": "0.8.0-rc.1" }

$ npm view specorator@0.8.0-rc.1 dist.attestations
{
  url: 'https://registry.npmjs.org/-/npm/v1/attestations/specorator@0.8.0-rc.1',
  provenance: { predicateType: 'https://slsa.dev/provenance/v1' }
}
```

After merging this PR, tagging `v0.8.0`, and dispatching `release.yml` with `prerelease=false`, the `latest` dist-tag moves to `0.8.0`.

## What changed since rc.1

| File | Change |
|---|---|
| `package.json` | version `0.8.0-rc.1` → `0.8.0` |
| `README.md` | badge + status banner: RC framing → v0.8.0 final framing; status banner now mentions TP restoration (ADR-0044) alongside plugin distribution (ADR-0043) as the two v0.8.0 headlines |
| `docs/specorator.md` | version line: RC framing → v0.8.0 final framing |

CHANGELOG keeps both `[v0.8.0-rc.1]` (TP validation record) and `[v0.8.0]` (release content) entries.

## Test plan

- [x] \`npm run check:public-surfaces\` — README badge + status line and \`docs/specorator.md\` version line match \`package.json#version\` 0.8.0.
- [x] Full sequential test pool — 445/445 pass.
- [x] \`npm run check:content\` / \`check:workflow\` / \`check:traceability\` / \`check:token-budget\` / \`check:claude-plugin\` — all green.
- [ ] CI green on this PR.
- [ ] Post-merge: tag \`v0.8.0\` on main HEAD, dispatch \`release.yml --ref v0.8.0 -f version=0.8.0 -f dry_run=false -f prerelease=false -f publish_package=true -f confirm=0.8.0\`. Expected: OIDC publish succeeds, \`latest\` dist-tag moves to 0.8.0.
- [ ] Post-publish: \`npm view specorator@0.8.0 dist.attestations\` returns non-null provenance.
- [ ] Decommission \`NPM_TOKEN\` repo secret per ADR-0044 § Compliance.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
