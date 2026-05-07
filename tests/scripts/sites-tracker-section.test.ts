/**
 * TEST-SITE-004 / TEST-SITE-005 — feature-tracker section + no-snapshot banner.
 *
 * Two scenarios per T-SITE-022:
 *   (a) Given the real `issues/*.md` set, the built page contains
 *       `<section id="feature-tracker">` listing those entries with title
 *       and stage / status. (TEST-SITE-004)
 *   (b) When `sites/src/data/issues.json` is absent (the gitignored
 *       baseline), the page renders the no-snapshot `InlineBanner`
 *       (`role="note"`). (TEST-SITE-005, EC-004)
 *
 * Owned by T-SITE-022 (qa scope; written by dev per the Batch G prompt's
 * TDD discipline directive). Goes red on Batch F output (no tracker
 * section).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { describe, test, beforeAll } from "vitest";
import assert from "node:assert/strict";
import { acquireSiteBuildLock } from "./helpers/sites-build-fixture.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const sitesDir = path.join(repoRoot, "sites");
const distIndex = path.join(sitesDir, "dist", "index.html");
const snapshotPath = path.join(sitesDir, "src", "data", "issues.json");

beforeAll(async () => {
  // Ensure the snapshot is absent so the no-snapshot banner branch fires.
  if (fs.existsSync(snapshotPath)) {
    fs.rmSync(snapshotPath);
  }
  const lock = await acquireSiteBuildLock(sitesDir);
  try {
    const result = spawnSync(
      "npx",
      ["--no-install", "astro", "build"],
      {
        cwd: sitesDir,
        encoding: "utf8",
        shell: process.platform === "win32",
        env: { ...process.env, CI: "1" },
      },
    );
    if (result.status !== 0) {
      throw new Error(
        `astro build failed in tracker setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-004 feature-tracker section in built HTML", () => {
  test('dist/index.html contains <section id="feature-tracker"> with tracker rows', () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const sectionMatch = html.match(
      /<section[^>]*\bid=["']feature-tracker["'][^>]*>([\s\S]*?)<\/section>/,
    );
    assert.ok(
      sectionMatch,
      'expected <section id="feature-tracker"> in dist/index.html',
    );
    const inside = sectionMatch[1] ?? "";
    // Each tracker row carries `data-feature-slug` for grep-testability.
    assert.match(
      inside,
      /data-feature-slug=["'][a-z0-9-]+["']/,
      'expected at least one element with data-feature-slug inside <section id="feature-tracker">',
    );
    // The fixture issue (#335) renders title text from issues/335-*.md.
    assert.match(
      inside,
      /Migrate product page to Astro/,
      'expected the issues/335-*.md title to render inside the tracker',
    );
  });
});

describe("TEST-SITE-005 no-snapshot banner present when snapshot absent", () => {
  test("dist/index.html contains role=\"note\" banner inside the tracker", () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const sectionMatch = html.match(
      /<section[^>]*\bid=["']feature-tracker["'][^>]*>([\s\S]*?)<\/section>/,
    );
    assert.ok(sectionMatch, 'expected <section id="feature-tracker">');
    const inside = sectionMatch[1] ?? "";

    // InlineBanner renders as role="note" per design.md Part B §B.2.
    assert.match(
      inside,
      /role=["']note["']/,
      'expected an InlineBanner (role="note") above the tracker list when snapshot is absent',
    );
    // The no-snapshot copy from design.md Part B §B.4 must appear verbatim.
    assert.match(
      inside,
      /Tracker data comes from local repository files/,
      'expected the no-snapshot copy inside the role="note" banner',
    );
  });
});
