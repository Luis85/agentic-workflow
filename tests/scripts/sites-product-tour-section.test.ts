/**
 * TEST-SITE-003 — product-tour section structure in built HTML.
 *
 * Verifies REQ-SITE-003: the rendered `sites/dist/index.html` contains
 * `<section id="product-tour">` with at least one stage pill descendant.
 *
 * Owned by T-SITE-018 (qa scope; written by dev per the Batch E prompt's
 * TDD discipline directive). Goes red against the Batch D output (no
 * product-tour section); T-SITE-019 wires `TourSection.astro` to make it
 * green.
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

beforeAll(async () => {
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
        `astro build failed in TEST-SITE-003 setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-003 product-tour section in built HTML", () => {
  test('dist/index.html contains <section id="product-tour"> with a stage pill', () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html to exist");
    const html = fs.readFileSync(distIndex, "utf8");

    const sectionMatch = html.match(
      /<section[^>]*\bid=["']product-tour["'][^>]*>([\s\S]*?)<\/section>/,
    );
    assert.ok(
      sectionMatch,
      'expected <section id="product-tour"> in dist/index.html',
    );

    const inside = sectionMatch[1] ?? "";
    // Stage pills carry `class="stage-pill ..."` (or contain `data-stage`)
    // per design.md Part B §B.2; assert at least one descendant.
    assert.match(
      inside,
      /class=["'][^"']*\bstage-pill\b[^"']*["']/,
      'expected at least one element with class="stage-pill" inside <section id="product-tour">',
    );
  });
});
