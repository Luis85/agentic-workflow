---
number: 312
kind: pull-request
type: pull-request
type_locked: false
title: "chore(graph): update Graphify 0.7.x integration"
aliases:
  - "chore(graph): update Graphify 0.7.x integration"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/312
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-05T20:45:59Z
updated_at: 2026-05-05T21:10:52Z
closed_at: 2026-05-05T21:10:49Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-05T21:10:49Z
merge_commit_sha: 41c2c5637a780180b8d4d6640f1b3f5b16c7d92c
base_ref: develop
head_ref: chore/graphify-0-7-6-update
review_count: 4
review_comments_count: 4
commit_count: 4
changed_files: 12
additions: 6605
deletions: 5946
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/312

## Summary

- Updates the Graphify how-to for the upstream 0.7.x line: GitHub latest release `v0.7.6`, PyPI latest package `graphifyy` 0.7.7.
- Documents the verified wrapper command shape, optional `graphify hook install` workflow, and newer local manifest/cost run state.
- Ignores `graph/manifest.json` and `graph/cost.json` under the repo's custom `GRAPHIFY_OUT=graph` directory.
- Regenerates committed `graph/` artifacts with `graphifyy` 0.7.7.
- Fixes Windows local verify by invoking the CLI tests through `node --import <resolved tsx loader>` instead of the extensionless `.bin/tsx` shim.
- Raises the documented and enforced minimum Node.js version to `>=20.6` to match the unflagged `import.meta.resolve` requirement.
- Addresses PR review feedback by making `GRAPH_REPORT.md` list all 24 detected communities in both navigation and detailed sections.
- Merges current `develop` and resolves the CLI test conflict while preserving the Node 20.6+ loader path.

## Verification

- `npm ci` passed.
- `python -m pip install --user --upgrade graphifyy` upgraded local verification binary to 0.7.7.
- `python -c "import importlib.metadata as m; print(m.version('graphifyy'))"` returned `0.7.7`.
- `graphify --help` passed and showed the 0.7.7 command surface.
- `npm run graph` passed: regenerated 538 nodes, 1265 edges, 24 communities.
- `npm run test:scripts -- cli` passed for the CLI tests; the full script suite ignores the filter flag, so final validation used `npm run verify`.
- `npm run typecheck:scripts` passed.
- `npm run check:content` passed.
- `npm run verify` passed locally on Windows at `31f6fa5`.
- `npm run verify` passed locally on Windows after merging `develop` at `d1d3207`.
- GitHub Actions completed successfully on `d1d3207`: Verify, markdownlint, typos, pr-title, gitleaks, dependency-review.

## Traceability

- REQ-GRAPH-007
- T-GRAPH-010
