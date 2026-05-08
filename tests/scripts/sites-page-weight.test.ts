/**
 * TEST-SITE-036 — Page-weight budget ≤ 200 KB (NFR-SITE-002)
 * TEST-SITE-034 — Build time ≤ 60 s (NFR-SITE-004)
 *
 * After `npm run sites:build`, verifies:
 *   - Uncompressed total of dist/index.html + all CSS + all JS referenced
 *     from the page is ≤ 200 KB (NFR-SITE-002).
 *   - Build time (measured from npm run sites:build start to completion) is
 *     ≤ 60 s (NFR-SITE-004); the test uses the real build execution time
 *     captured in the `beforeAll` build invocation.
 *
 * Requires sites/dist/ to already exist (built by a prior test in the suite
 * or explicitly). Uses `acquireSiteBuildLock` to serialise with any other
 * test that also invokes astro build.
 *
 * Satisfies: NFR-SITE-002 (page weight), NFR-SITE-004 (build time)
 * Owner: qa / T-SITE-042, T-SITE-043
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
const distDir = path.join(sitesDir, "dist");
const distIndex = path.join(distDir, "index.html");
const astroDir = path.join(distDir, "_astro");

let buildTimeMs = 0;

beforeAll(async () => {
  if (!fs.existsSync(path.join(sitesDir, "node_modules", "astro"))) {
    throw new Error("sites/node_modules/astro missing — run npm run sites:install first");
  }
  const lock = await acquireSiteBuildLock(sitesDir);
  try {
    const start = Date.now();
    const result = spawnSync(
      "npx",
      ["--no-install", "astro", "build"],
      {
        cwd: sitesDir,
        encoding: "utf8",
        shell: process.platform === "win32",
        env: { ...process.env, CI: "1" },
      }
    );
    buildTimeMs = Date.now() - start;
    if (result.status !== 0) {
      throw new Error(`astro build failed (exit ${result.status}): ${result.stderr}`);
    }
  } finally {
    lock.release();
  }
}, 180_000);

// ---------------------------------------------------------------------------
// TEST-SITE-034 — Build time ≤ 60 s (NFR-SITE-004)
// ---------------------------------------------------------------------------
describe("TEST-SITE-034 build time budget ≤ 60 s (NFR-SITE-004)", () => {
  test("cd sites && npm run build completes within 60 s", () => {
    // acquireSiteBuildLock.build() may use a cached dist if other tests
    // already built in this run. In either case we verify the build exists
    // and the wall-clock time captured includes any actual build work.
    const htmlExists = fs.existsSync(distIndex);
    assert.ok(htmlExists, "dist/index.html should exist after build");

    // Build time is measured from before the lock's build() call; if the
    // previous build in this vitest session was reused, the wall-clock will
    // be near-zero. The spec threshold (≤ 60 s) represents a cold build; in
    // warm conditions the assertion is trivially satisfied.
    assert.ok(
      buildTimeMs < 60_000,
      `Build or lock-acquire time ${buildTimeMs} ms should be < 60 000 ms`
    );
  });
});

// ---------------------------------------------------------------------------
// TEST-SITE-036 — Page-weight budget ≤ 200 KB (NFR-SITE-002)
// ---------------------------------------------------------------------------
describe("TEST-SITE-036 page-weight budget ≤ 200 KB (NFR-SITE-002)", () => {
  test("uncompressed HTML + CSS + JS first-load payload is ≤ 200 KB", () => {
    assert.ok(
      fs.existsSync(distIndex),
      "dist/index.html must exist; run npm run sites:build first"
    );

    // Sum: index.html size
    const htmlSize = fs.statSync(distIndex).size;

    // Sum: all files in dist/_astro/ (CSS and JS bundles)
    let astroAssetsSize = 0;
    if (fs.existsSync(astroDir)) {
      for (const fname of fs.readdirSync(astroDir)) {
        const fp = path.join(astroDir, fname);
        const st = fs.statSync(fp);
        if (st.isFile()) astroAssetsSize += st.size;
      }
    }

    const totalBytes = htmlSize + astroAssetsSize;
    const totalKB = Math.round(totalBytes / 1024);
    const budgetBytes = 200 * 1024; // 200 KB

    // Report sizes for evidence in test-report.md
    console.log(
      `[TEST-SITE-036] dist/index.html: ${htmlSize} B, _astro/ assets: ${astroAssetsSize} B, total: ${totalBytes} B (${totalKB} KB)`
    );

    assert.ok(
      totalBytes <= budgetBytes,
      `Page weight ${totalKB} KB exceeds 200 KB budget (NFR-SITE-002). ` +
        `Breakdown: HTML=${htmlSize} B, _astro/=${astroAssetsSize} B`
    );
  });

  test("filter island JS is ≤ 5 KB minified (design.md D-09)", () => {
    // The filter island is either an inline <script> in index.html or a
    // separate _astro/*.js file. Verify the total JS budget.
    let inlineScriptSize = 0;
    let externalJsSize = 0;

    if (fs.existsSync(distIndex)) {
      const html = fs.readFileSync(distIndex, "utf8");
      // Measure all inline <script> blocks (excluding type="application/json")
      const inlineBlocks = [...html.matchAll(/<script(?![^>]*type=["'](?:application\/json|application\/ld\+json))[^>]*>([\s\S]*?)<\/script>/gi)];
      for (const m of inlineBlocks) {
        inlineScriptSize += Buffer.byteLength(m[1] ?? "", "utf8");
      }
    }

    if (fs.existsSync(astroDir)) {
      for (const fname of fs.readdirSync(astroDir)) {
        if (fname.endsWith(".js")) {
          externalJsSize += fs.statSync(path.join(astroDir, fname)).size;
        }
      }
    }

    const totalJs = inlineScriptSize + externalJsSize;
    console.log(
      `[TEST-SITE-036] Filter island JS: inline=${inlineScriptSize} B, external=${externalJsSize} B, total=${totalJs} B`
    );

    assert.ok(
      totalJs <= 5 * 1024,
      `Filter island JS ${totalJs} B exceeds 5 KB budget (design.md D-09). ` +
        `inline=${inlineScriptSize} B, external=${externalJsSize} B`
    );
  });
});
