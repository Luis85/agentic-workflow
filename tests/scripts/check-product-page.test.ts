/**
 * TEST-SITE-014 / TEST-SITE-019 / TEST-SITE-033 — `check:product-page` exit codes.
 *
 * Verifies SPEC-SITE-006 / REQ-SITE-014 / REQ-SITE-020 / NFR-SITE-006 by spawning
 * the rewritten script against a synthetic repo root (via `SPECORATOR_ROOT`).
 *
 *   Case 1 (TEST-SITE-033): all four required artefacts present + correct
 *           pages.yml upload path -> exit 0.
 *   Case 2: `sites/src/pages/index.astro` missing
 *           -> exit 1 with `[check:product-page] missing required artefact: <path>`.
 *   Case 3: pages.yml uploads from `sites` (not `sites/dist`)
 *           -> exit 1 with `[check:product-page] .github/workflows/pages.yml does not upload from sites/dist`.
 *   Case 4 (TEST-SITE-014, EC-003, NFR-SITE-006): snapshot `generated_at` 8 days ago
 *           -> exit 0 with non-blocking `[check:product-page] WARNING: snapshot ... is <n> days old (>7 day threshold)`.
 *   Case 5 (TEST-SITE-019, REQ-SITE-020): `sites/` absent
 *           -> exit 0 with `[check:product-page] sites/ not present, skipping product-page checks`.
 *
 * Owned by T-SITE-029 (qa scope; written by dev per Batch J TDD-discipline directive).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, test, beforeEach, afterEach } from "vitest";
import assert from "node:assert/strict";

const here = path.dirname(fileURLToPath(import.meta.url));
const realRepoRoot = path.resolve(here, "..", "..");
const checkScript = path.join(realRepoRoot, "scripts", "check-product-page.ts");
const realCanonical = path.join(
  realRepoRoot,
  ".claude/skills/specorator-design/colors_and_type.css",
);

interface Fixture {
  root: string;
}

const PAGES_YML_GOOD = `name: Deploy GitHub Pages
on:
  push:
    branches:
      - demo
  workflow_dispatch:
permissions: {}
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
          cache-dependency-path: 'sites/package-lock.json'
      - name: Install site deps
        run: npm ci
        working-directory: sites
      - name: Snapshot GitHub issues (optional)
        run: npm run snapshot
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          GITHUB_REPOSITORY: \${{ github.repository }}
        if: \${{ env.GITHUB_TOKEN != '' }}
        continue-on-error: true
      - name: Build Astro site
        run: npx astro build
        working-directory: sites
        env:
          GITHUB_PAGES_BASE: /agentic-workflow/
      - uses: actions/upload-pages-artifact@v3
        with:
          path: sites/dist
      - uses: actions/deploy-pages@v5
`;

const PAGES_YML_BAD_PATH = PAGES_YML_GOOD.replace("path: sites/dist", "path: sites");
const PAGES_YML_PREFIX_PATH = PAGES_YML_GOOD.replace("path: sites/dist", "path: sites/distribution");
const PAGES_YML_QUOTED_PATH = PAGES_YML_GOOD.replace("path: sites/dist", 'path: "sites/dist"');
const PAGES_YML_UNRELATED_SITES_PATH = PAGES_YML_GOOD.replace(
  "      - uses: actions/upload-pages-artifact@v3",
  `      - uses: actions/cache@v4
        with:
          path: sites/node_modules
          key: sites-cache
      - uses: actions/upload-pages-artifact@v3`,
);

// Codex P2 on PR #395: when the upload step has no `path:` (misconfigured)
// and the next step starts with `- if:` or `- id:` (not `- name:` /
// `- uses:` / `- run:`), the old STEP_START regex did not reset
// `inUploadStep`, so a `path:` from the next step's `with:` block was
// misread as the upload step's path. The fix broadens STEP_START to any
// `- <key>:` list-item.
const PAGES_YML_QUOTED_USES = PAGES_YML_GOOD.replace(
  "      - uses: actions/upload-pages-artifact@v3",
  '      - uses: "actions/upload-pages-artifact@v3"',
);

const PAGES_YML_LEAK_INTO_IF_STEP = PAGES_YML_GOOD.replace(
  `      - uses: actions/upload-pages-artifact@v3
        with:
          path: sites/dist
      - uses: actions/deploy-pages@v5`,
  `      - uses: actions/upload-pages-artifact@v3
      - if: \${{ always() }}
        uses: actions/cache@v4
        with:
          path: sites/leak-bait
          key: sites-cache
      - uses: actions/deploy-pages@v5`,
);

const GLOBAL_CSS = `@import "tailwindcss";\n@import "../../../.claude/skills/specorator-design/colors_and_type.css";\n`;

const ASTRO_CONFIG = `import { defineConfig } from 'astro/config';\nexport default defineConfig({});\n`;
const INDEX_ASTRO = `---\n---\n<html><body><h1>Specorator</h1></body></html>\n`;

function makeFixture(): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "spec-check-product-page-"));
  fs.mkdirSync(path.join(root, "sites/src/pages"), { recursive: true });
  fs.mkdirSync(path.join(root, "sites/src/styles"), { recursive: true });
  fs.mkdirSync(path.join(root, "sites/public/assets"), { recursive: true });
  fs.mkdirSync(path.join(root, ".github/workflows"), { recursive: true });
  fs.mkdirSync(path.join(root, ".claude/skills/specorator-design"), { recursive: true });
  // Sentinel files
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ name: "fixture" }));
  fs.writeFileSync(path.join(root, "sites/src/pages/index.astro"), INDEX_ASTRO);
  fs.writeFileSync(path.join(root, "sites/astro.config.ts"), ASTRO_CONFIG);
  fs.writeFileSync(path.join(root, "sites/src/styles/global.css"), GLOBAL_CSS);
  fs.writeFileSync(path.join(root, ".github/workflows/pages.yml"), PAGES_YML_GOOD);
  fs.copyFileSync(realCanonical, path.join(root, ".claude/skills/specorator-design/colors_and_type.css"));
  // Public asset (specorator-mark.svg) — required by T-SITE-039.
  fs.writeFileSync(
    path.join(root, "sites/public/assets/specorator-mark.svg"),
    "<svg xmlns='http://www.w3.org/2000/svg'/>",
  );
  return { root };
}

function cleanup(fx: Fixture): void {
  fs.rmSync(fx.root, { recursive: true, force: true });
}

function runCheck(root: string, env?: Record<string, string>): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, ["--import", "tsx", checkScript], {
    cwd: realRepoRoot,
    env: { ...process.env, SPECORATOR_ROOT: root, ...(env ?? {}) },
    encoding: "utf8",
    windowsHide: true,
  });
}

let fixture: Fixture;

beforeEach(() => {
  fixture = makeFixture();
});

afterEach(() => {
  cleanup(fixture);
});

describe("TEST-SITE-014 / TEST-SITE-019 / TEST-SITE-033 — check:product-page exit codes", () => {
  test("Case 1 — all artefacts present + correct upload path -> exit 0 (TEST-SITE-033)", () => {
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0; stdout=${result.stdout}; stderr=${result.stderr}`);
    assert.ok(
      !/missing required artefact/.test(result.stderr),
      `unexpected missing-artefact error in stderr: ${result.stderr}`,
    );
  });

  test("Case 2 — index.astro missing -> exit 1 with stable error", () => {
    fs.rmSync(path.join(fixture.root, "sites/src/pages/index.astro"));
    const result = runCheck(fixture.root);
    assert.equal(result.status, 1, `expected exit 1; stderr=${result.stderr}`);
    assert.ok(
      /\[check:product-page\] missing required artefact: sites\/src\/pages\/index\.astro/.test(result.stderr),
      `expected missing-artefact error; got: ${result.stderr}`,
    );
  });

  test("Case 3 — pages.yml uploads from sites (not sites/dist) -> exit 1 with stable error", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_BAD_PATH);
    const result = runCheck(fixture.root);
    assert.equal(result.status, 1, `expected exit 1; stderr=${result.stderr}`);
    assert.ok(
      /\[check:product-page\] \.github\/workflows\/pages\.yml does not upload from sites\/dist/.test(result.stderr),
      `expected pages.yml error; got: ${result.stderr}`,
    );
  });

  test("Case 3b — pages.yml uploads from sites/distribution (prefix collision) -> exit 1", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_PREFIX_PATH);
    const result = runCheck(fixture.root);
    assert.equal(result.status, 1, `expected exit 1; stderr=${result.stderr}`);
    assert.ok(
      /\[check:product-page\] \.github\/workflows\/pages\.yml does not upload from sites\/dist/.test(result.stderr),
      `expected pages.yml error for prefix collision; got: ${result.stderr}`,
    );
  });

  test("Case 3c — pages.yml uploads from quoted \"sites/dist\" -> exit 0 (defensive)", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_QUOTED_PATH);
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0 for quoted form; stderr=${result.stderr}`);
  });

  test("Case 3d — unrelated sites/ path outside upload-pages-artifact step -> exit 0", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_UNRELATED_SITES_PATH);
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0 for unrelated sites path; stderr=${result.stderr}`);
  });

  test("Case 3f — quoted `uses: \"actions/upload-pages-artifact@v3\"` still recognised as upload step (Codex P2 #395)", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_QUOTED_USES);
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0 for quoted uses; stderr=${result.stderr}`);
  });

  test("Case 3e — unrelated path inside next step starting with `- if:` does not leak into upload-step scope (Codex P2 #395)", () => {
    fs.writeFileSync(path.join(fixture.root, ".github/workflows/pages.yml"), PAGES_YML_LEAK_INTO_IF_STEP);
    const result = runCheck(fixture.root);
    assert.equal(
      result.status,
      1,
      `expected exit 1 because the upload step has no path (the unrelated path: sites/leak-bait in the next step must NOT satisfy the upload-step check); stderr=${result.stderr}`,
    );
    assert.ok(
      /\[check:product-page\] \.github\/workflows\/pages\.yml does not upload from sites\/dist/.test(result.stderr),
      `expected upload-path error; got: ${result.stderr}`,
    );
  });

  test("Case 4 — 8-day-old snapshot -> exit 0 with non-blocking warning (TEST-SITE-014, EC-003)", () => {
    // Write a snapshot whose generated_at is 8 days ago.
    const eightDaysAgo = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString();
    const snapshot = {
      generated_at: eightDaysAgo,
      repo: "owner/name",
      issues: [],
      rate_limit: { limit: 5000, remaining: 5000, reset: new Date(Date.now() + 3600 * 1000).toISOString() },
    };
    fs.mkdirSync(path.join(fixture.root, "sites/src/data"), { recursive: true });
    fs.writeFileSync(
      path.join(fixture.root, "sites/src/data/issues.json"),
      JSON.stringify(snapshot, null, 2),
    );
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0; stderr=${result.stderr}; stdout=${result.stdout}`);
    const combined = result.stderr + result.stdout;
    assert.ok(
      /\[check:product-page\] WARNING: snapshot at sites\/src\/data\/issues\.json is \d+ days old \(>7 day threshold\)/.test(
        combined,
      ),
      `expected staleness warning; got stderr=${result.stderr}; stdout=${result.stdout}`,
    );
  });

  test("Case 5 — sites/ absent -> exit 0 with skip log (TEST-SITE-019, REQ-SITE-020)", () => {
    fs.rmSync(path.join(fixture.root, "sites"), { recursive: true, force: true });
    const result = runCheck(fixture.root);
    assert.equal(result.status, 0, `expected exit 0; stderr=${result.stderr}; stdout=${result.stdout}`);
    assert.ok(
      /\[check:product-page\] sites\/ not present, skipping product-page checks/.test(result.stdout),
      `expected skip log; got: ${result.stdout}`,
    );
  });
});
