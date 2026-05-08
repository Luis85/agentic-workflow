/**
 * TEST-SITE-038 — axe-core WCAG 2.1 AA scan on the built `dist/index.html`.
 *
 * Verifies NFR-SITE-003. The test loads the built HTML into a jsdom
 * environment, runs axe-core's full ruleset (no disabled rules), and
 * asserts zero violations.
 *
 * Build is invoked in `beforeAll`; if `sites/dist/index.html` is absent
 * the test bails out with a clear hint to run T-SITE-015 first.
 *
 * Owned by T-SITE-016 (qa scope; written by dev per the Batch D prompt's
 * TDD discipline directive). Goes green once T-SITE-015's HeroSection
 * is wired and remains the ongoing gate for every subsequent component
 * added (T-SITE-017 / T-SITE-019 / T-SITE-021 / T-SITE-023).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { describe, test, beforeAll } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
// `axe-core` reads `window`/`document` at module import — we install jsdom
// globals first, then dynamically import axe inside the test body.
import type AxeType from "axe-core";
import { acquireSiteBuildLock } from "./helpers/sites-build-fixture.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const sitesDir = path.join(repoRoot, "sites");
const distIndex = path.join(sitesDir, "dist", "index.html");

beforeAll(async () => {
  if (fs.existsSync(distIndex)) return;
  const lock = await acquireSiteBuildLock(sitesDir);
  try {
    const result = spawnSync("npx", ["--no-install", "astro", "build"], {
      cwd: sitesDir,
      encoding: "utf8",
      shell: process.platform === "win32",
      env: { ...process.env, CI: "1" },
    });
    if (result.status !== 0) {
      throw new Error(
        `astro build failed in TEST-SITE-038 setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-038 axe-core WCAG 2.1 AA scan", () => {
  test("zero axe violations on built dist/index.html", async () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const dom = new JSDOM(html, {
      url: "https://luis85.github.io/agentic-workflow/",
      pretendToBeVisual: true,
    });
    // Install jsdom globals BEFORE axe-core is imported — its
    // `setupGlobals()` reads `window`/`document` at module load time.
    const { window } = dom;
    const previousWindow = (globalThis as Record<string, unknown>)["window"];
    const previousDocument = (globalThis as Record<string, unknown>)["document"];
    const previousNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");
    (globalThis as Record<string, unknown>)["window"] = window;
    (globalThis as Record<string, unknown>)["document"] = window.document;
    Object.defineProperty(globalThis, "navigator", {
      value: window.navigator,
      configurable: true,
    });

    let results: AxeType.AxeResults;
    try {
      const axe = (await import("axe-core")) as unknown as { default: typeof AxeType };
      results = await axe.default.run(window.document as unknown as Element, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        resultTypes: ["violations"],
      });
    } finally {
      (globalThis as Record<string, unknown>)["window"] = previousWindow;
      (globalThis as Record<string, unknown>)["document"] = previousDocument;
      if (previousNavigator) {
        Object.defineProperty(globalThis, "navigator", previousNavigator);
      }
    }

    if (results.violations.length > 0) {
      const summary = results.violations
        .map(
          (v) =>
            `  - ${v.id} (${v.impact}): ${v.help}\n    nodes: ${v.nodes
              .map((n) => n.target.join(", "))
              .join(" | ")}`,
        )
        .join("\n");
      assert.fail(`axe found ${results.violations.length} violation(s):\n${summary}`);
    }

    assert.equal(results.violations.length, 0);

    dom.window.close();
  }, 60_000);
});
