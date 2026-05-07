/**
 * TEST-SITE-001 — `sites:build` produces a non-empty `sites/dist/index.html`.
 *
 * Verifies REQ-SITE-001: the Astro workspace under `sites/` produces a
 * static build artefact. The test runs `npx astro build` inside `sites/`
 * (which is what the root `npm run sites:build` proxies to) and asserts:
 *
 *   1. exit code 0
 *   2. `sites/dist/index.html` exists
 *   3. `sites/dist/index.html` is non-empty
 *
 * Failure modes the test must distinguish:
 *   - No `sites/src/pages/index.astro` -> Astro produces no `dist/index.html`,
 *     test fails on the existence check with a clear diagnostic.
 *   - `sites/node_modules` missing -> `npx astro` would attempt to fetch from
 *     the registry; we surface a hint to run `npm run sites:install` first.
 *
 * Owned by T-SITE-002 (qa scope; written by dev as the paired test for the
 * Batch A skeleton). Marked .skip()-eligible only when the workspace cannot
 * possibly succeed (no `sites/node_modules`); otherwise the test executes
 * the build and asserts the artefact contract.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, test } from "vitest";
import assert from "node:assert/strict";
import { acquireSiteBuildLock } from "./helpers/sites-build-fixture.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const sitesDir = path.join(repoRoot, "sites");
const distIndexHtml = path.join(sitesDir, "dist", "index.html");

function workspaceInstalled(): boolean {
  return fs.existsSync(path.join(sitesDir, "node_modules", "astro"));
}

describe("TEST-SITE-001 sites:build produces dist/index.html", () => {
  test("running astro build inside sites/ produces a non-empty dist/index.html", async () => {
    if (!workspaceInstalled()) {
      assert.fail(
        "sites/node_modules/astro is missing — run `npm run sites:install` before this test (TEST-SITE-027)."
      );
    }

    const lock = await acquireSiteBuildLock(sitesDir);
    let result;
    try {
      result = spawnSync(
        "npx",
        ["--no-install", "astro", "build"],
        {
          cwd: sitesDir,
          encoding: "utf8",
          shell: process.platform === "win32",
          env: { ...process.env, CI: "1" },
        },
      );
    } finally {
      lock.release();
    }

    assert.equal(
      result.status,
      0,
      `astro build exited with status ${result.status}\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
    );

    assert.equal(
      fs.existsSync(distIndexHtml),
      true,
      `expected sites/dist/index.html to exist after astro build; cwd=${sitesDir}\nstdout:\n${result.stdout}`,
    );

    const html = fs.readFileSync(distIndexHtml, "utf8");
    assert.ok(
      html.length > 0,
      "sites/dist/index.html exists but is empty",
    );
  }, 180_000);
});
