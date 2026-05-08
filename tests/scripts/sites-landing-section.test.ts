/**
 * TEST-SITE-002 — landing section structure in built HTML.
 *
 * Verifies REQ-SITE-002: the rendered `sites/dist/index.html` contains
 * `<section id="landing">` with an `<h1>` mentioning "Specorator".
 *
 * The build is invoked here so the test is hermetic — no other test owns
 * keeping the dist directory fresh.
 *
 * Owned by T-SITE-014 (qa scope; written by dev per the Batch D prompt's
 * TDD discipline directive). Goes red against the Batch A stub (one bare
 * <h1>); T-SITE-015 wraps that h1 inside <section id="landing">.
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
const siteBaseHelper = path.join(sitesDir, "src", "lib", "site-base.ts");
const baseLayout = path.join(sitesDir, "src", "layouts", "BaseLayout.astro");
const siteHeader = path.join(sitesDir, "src", "components", "SiteHeader.astro");
const configuredSiteBase = process.env.GITHUB_PAGES_BASE || "/agentic-workflow/";
const expectedSiteBase = configuredSiteBase.endsWith("/")
  ? configuredSiteBase
  : `${configuredSiteBase}/`;

function expectHtmlAttribute(html: string, attribute: "href" | "src", pathFromBase: string): void {
  const expectedValue = `${expectedSiteBase}${pathFromBase.replace(/^\/+/, "")}`;
  assert.match(
    html,
    new RegExp(`${attribute}=["']${escapeRegExp(expectedValue)}["']`),
    `expected ${attribute}="${expectedValue}" in dist/index.html`,
  );
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

beforeAll(async () => {
  // Serialise with sites-build / sites-axe via filesystem mutex — parallel
  // `astro build` invocations clobber `.astro/content-assets.mjs.tmp` rename.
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
        `astro build failed in TEST-SITE-002 setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-002 landing section in built HTML", () => {
  test("dist/index.html contains <section id=\"landing\"> with an <h1>Specorator</h1>", () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html to exist");
    const html = fs.readFileSync(distIndex, "utf8");

    // Detect the section element (with optional whitespace and other attributes).
    const sectionMatch = html.match(/<section[^>]*\bid=["']landing["'][^>]*>([\s\S]*?)<\/section>/);
    assert.ok(
      sectionMatch,
      "expected <section id=\"landing\"> in dist/index.html",
    );

    // The hero <h1> mentioning Specorator must live inside that section.
    const inside = sectionMatch[1] ?? "";
    assert.match(
      inside,
      /<h1[^>]*>[\s\S]*Specorator[\s\S]*<\/h1>/,
      "expected an <h1> containing \"Specorator\" inside <section id=\"landing\">",
    );
  });

  test("dist/index.html references product-page image assets through the configured base path", () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html to exist");
    const html = fs.readFileSync(distIndex, "utf8");

    expectHtmlAttribute(html, "href", "assets/favicon.svg");
    expectHtmlAttribute(html, "href", "favicon.ico");
    expectHtmlAttribute(html, "src", "assets/specorator-mark.svg");
    expectHtmlAttribute(html, "src", "assets/specorator-workflow.svg");
  });

  test("asset helpers use the configured site base rather than the current route path", () => {
    const helper = fs.readFileSync(siteBaseHelper, "utf8");
    const layout = fs.readFileSync(baseLayout, "utf8");
    const header = fs.readFileSync(siteHeader, "utf8");

    assert.match(
      helper,
      /PUBLIC_SITE_BASE/,
      "expected shared helper to derive URLs from the configured site base",
    );
    assert.doesNotMatch(
      `${layout}\n${header}`,
      /Astro\.url\.pathname/,
      "layout and header assets must not derive their base from the current page path",
    );
  });
});
