import { test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { repoRoot } from "../../scripts/lib/repo.js";

const TEST_DIR = path.join(repoRoot, "docs", "backlog");

function withTempBacklogFile(name: string, content: string, fn: () => void): void {
  const filePath = path.join(TEST_DIR, name);
  fs.mkdirSync(TEST_DIR, { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  try {
    fn();
  } finally {
    fs.rmSync(filePath, { force: true });
  }
}

const VALID_FRONTMATTER = `---
number: 99999
kind: issue
type: bug
type_locked: false
title: "Temp Test"
aliases:
  - "Temp Test"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/99999
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: "2026-05-10T00:00:00Z"
updated_at: "2026-05-10T00:00:00Z"
closed_at: null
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
  - bug
  - kind/issue
  - type/bug
  - status/planned
---
`;

// check-backlog.ts processes 376+ files; allow up to 30 s per test.
const CHECK_TIMEOUT = 30_000;

test("check:backlog passes on a valid file", { timeout: CHECK_TIMEOUT }, () => {
  withTempBacklogFile("99999-temp-test.md", VALID_FRONTMATTER, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true, timeout: CHECK_TIMEOUT },
    );
    const out = JSON.parse(result.stdout) as { errors: string[]; warnings: string[] };
    expect(out.errors.filter((e) => e.includes("99999"))).toEqual([]);
  });
});

test("check:backlog rejects malformed frontmatter", { timeout: CHECK_TIMEOUT }, () => {
  const broken = VALID_FRONTMATTER.replace("kind: issue", "kind: epic");
  withTempBacklogFile("99998-broken.md", broken, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true, timeout: CHECK_TIMEOUT },
    );
    expect(result.status).not.toBe(0);
    const out = JSON.parse(result.stdout) as { errors: string[] };
    expect(out.errors.some((e) => e.includes("99998") && e.includes("kind"))).toBe(true);
  });
});

test("check:backlog warns on feature_slug without spec, exits 0", { timeout: CHECK_TIMEOUT }, () => {
  const broken = VALID_FRONTMATTER.replace("feature_slug: null", "feature_slug: nonexistent-feature-slug");
  withTempBacklogFile("99997-broken.md", broken, () => {
    const result = spawnSync(
      process.execPath,
      ["--import", "tsx", "scripts/check-backlog.ts", "--json"],
      { cwd: repoRoot, encoding: "utf8", windowsHide: true, timeout: CHECK_TIMEOUT },
    );
    expect(result.status).toBe(0);
    const out = JSON.parse(result.stdout) as { errors: string[]; warnings: string[] };
    expect(out.warnings.some((w) => w.includes("nonexistent-feature-slug"))).toBe(true);
  });
});
