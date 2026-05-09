/**
 * Product-page user-manuals section.
 *
 * Verifies that the built Astro page surfaces user manuals from
 * `docs/user-manuals/*.md`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test, beforeAll } from "vitest";
import assert from "node:assert/strict";
import { acquireSiteBuildLock } from "./helpers/sites-build-fixture.ts";
import { runAstroBuild } from "./helpers/astro-build.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");
const sitesDir = path.join(repoRoot, "sites");
const distIndex = path.join(sitesDir, "dist", "index.html");

beforeAll(async () => {
  const lock = await acquireSiteBuildLock(sitesDir);
  try {
    const result = runAstroBuild(sitesDir);
    if (result.status !== 0) {
      throw new Error(
        `astro build failed in user-manuals setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("product-page user-manuals section", () => {
  test('dist/index.html contains <section id="user-manuals"> with the plugin manual', () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const sectionMatch = html.match(
      /<section[^>]*\bid=["']user-manuals["'][^>]*>([\s\S]*?)<\/section>/,
    );
    assert.ok(
      sectionMatch,
      'expected <section id="user-manuals"> in dist/index.html',
    );

    const inside = sectionMatch[1] ?? "";
    assert.match(
      inside,
      /Specorator Claude Code Plugin User Manual/,
      "expected the plugin user manual title inside the user-manuals section",
    );
    assert.match(
      inside,
      /docs\/user-manuals\/claude-plugin\.md/,
      "expected the user-manuals section to link to the Markdown source",
    );
  });
});
