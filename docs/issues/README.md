---
title: "GitHub Issues"
folder: "docs/issues"
description: "Contributor-facing issue notes and generated GitHub Issue archive records."
entry_point: true
---

# GitHub Issues

This folder holds contributor-facing issue notes and generated GitHub Issue archive records.

## Generated Records

`npm run sync:github-archive` writes GitHub Issue snapshots here with stable zero-padded filenames:

```text
docs/issues/000123.md
```

Generated records are pull-only. Do not edit six-digit numbered files by hand; the scheduled `.github/workflows/sync-github-archive.yml` workflow refreshes them from the GitHub API.

## Contributor Notes

Human-authored issue notes may also live here when they are part of the documentation surface. Use descriptive kebab-case filenames that do not start with the generated six-digit number pattern.
