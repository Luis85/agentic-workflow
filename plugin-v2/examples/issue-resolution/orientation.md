---
title: "EXAMPLE — Orientation — wiki-redirect-fix / iter 1"
description: "EXAMPLE — do not consume. Worked orientation.md for the issue-resolution narrative."
example: true
goal_slug: wiki-redirect-fix
iteration: 1
synthesised_at: 2026-01-15T10:00:00Z
---

# Orientation — wiki-redirect-fix / iter 1

> [!warning] Example only — do not consume
> Worked example referenced from [`../../docs/examples/issue-resolution.md`](../../docs/examples/issue-resolution.md). Do not point a live orchestrator at this file.

Synthesis across all observations in this iteration. Every claim cites an observation; no speculation.

## Summary

Of the 312 legacy URLs catalogued in the inventory, 271 are correctly mapped in `redirects.yaml`, 38 are mapped to slugs that no longer exist (mapping rot from a prior slug rename), and 3 are unmapped entirely. The 41 distinct 404s observed in the past-week crawl all fall within the 38 + 3 set. The maintainer's hypothesis on the issue thread (`"we shipped the slug rename without regenerating the map"`) aligns with the evidence.

See [`observations/2026-01-15T09-00-00--legacy-urls.md`](observations/2026-01-15T09-00-00--legacy-urls.md) signals 1–4 for inventory counts; [`observations/2026-01-15T09-00-00--redirects-yaml.md`](observations/2026-01-15T09-00-00--redirects-yaml.md) signals 1–38 for the broken-target entries; [`observations/2026-01-15T09-00-00--crawl-log.md`](observations/2026-01-15T09-00-00--crawl-log.md) signals 1–41 for the 404 set.

## What's New

First iteration — full baseline. No prior orientation.

## What's Blocked

- Nothing structurally blocked. The refresh tool exists (`tools/refresh-redirects`) and the inventory file is complete.

## What's At Risk

- Criterion #3 (review + merge) requires a maintainer; if the on-rota maintainer is unavailable, merge slips beyond the one-working-day constraint. — source: [`observations/2026-01-15T09-00-00--issue-thread.md`](observations/2026-01-15T09-00-00--issue-thread.md) signal 4 (maintainer's hypothesis posted, but no commitment to review window).

## Signal Map

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Every legacy URL → 301 to working slug | partial | 271 / 312 working; see redirects-yaml + legacy-urls observations |
| 2 | No `/old/...` 404 in fresh crawl | unmet | 41 distinct 404s in past-week crawl; see crawl-log signals 1–41 |
| 3 | Redirect map change reviewed and merged | unknown | no PR yet — issue-thread §signal 4 mentions intent but no PR |

## Contradictions

None.

## Recommended Areas For Decision

- Close the 38 broken-target mappings using `tools/refresh-redirects` against the inventory.
- Choose targets for the 3 unmapped URLs from the inventory's annotation column.
- Open a PR with the updated `redirects.yaml` and request a maintainer review explicitly to control the merge window.
