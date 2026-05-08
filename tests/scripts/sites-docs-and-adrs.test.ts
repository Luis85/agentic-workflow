/**
 * TEST-SITE-040 / TEST-SITE-041 / TEST-SITE-042 — docs + ADR baseline lint tests.
 *
 * Verifies REQ-SITE-016 / REQ-SITE-017 / REQ-SITE-018 (acceptance gates 11 + 12):
 *
 *   Case 1 (TEST-SITE-040): `docs/sink.md` lists the four new Astro paths
 *           (`sites/src/`, `sites/dist/`, `sites/src/data/`, `sites/astro.config.ts`)
 *           and does NOT list the legacy flat files
 *           (`sites/index.html`, `sites/styles.css`, `sites/colors_and_type.css`).
 *   Case 2 (TEST-SITE-041): `docs/specorator-product/tech.md` says
 *           "Astro static site under `sites/`" and does NOT contain
 *           "static HTML/CSS/JS" in the sites/ section.
 *   Case 3 (TEST-SITE-042): `docs/adr/0037-*.md`, `0038-*.md`, `0039-*.md`
 *           exist with `status: accepted` in their frontmatter.
 *
 * All three fail before the docs are updated. ADR-0037..0039 already exist
 * with `status: accepted` (filed at the arc42 baseline stage), so Case 3 is
 * already green; this lint test locks the contract in place as a regression
 * guard.
 *
 * Owned by T-SITE-033 (qa scope; written by dev per Batch L TDD-discipline directive).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "vitest";
import assert from "node:assert/strict";

const here = path.dirname(fileURLToPath(import.meta.url));
const realRepoRoot = path.resolve(here, "..", "..");

describe("TEST-SITE-040 / TEST-SITE-041 / TEST-SITE-042 — docs + ADR baseline", () => {
  test("Case 1 — docs/sink.md lists Astro paths and excludes legacy files (TEST-SITE-040)", () => {
    const sinkPath = path.join(realRepoRoot, "docs/sink.md");
    const text = fs.readFileSync(sinkPath, "utf8");

    // Required Astro paths (must appear).
    for (const required of ["sites/src/", "sites/dist/", "sites/src/data/", "sites/astro.config.ts"]) {
      assert.ok(
        text.includes(required),
        `docs/sink.md must list "${required}" (REQ-SITE-016)`,
      );
    }

    // Legacy flat files (must NOT appear in current listings).
    // Allow comments / supersession history if any, but check the canonical
    // tree-listing block (the Markdown block from line ~160 in sink.md).
    const treeBlockMatch = text.match(/├── sites\/[\s\S]*?└── \.claude\//);
    assert.ok(treeBlockMatch, "docs/sink.md must contain the canonical tree-listing block for sites/");
    const treeBlock = treeBlockMatch[0];
    for (const legacy of ["index.html", "styles.css", "colors_and_type.css"]) {
      assert.equal(
        treeBlock.includes(legacy),
        false,
        `docs/sink.md tree-listing must not list legacy "${legacy}" (REQ-SITE-016)`,
      );
    }
  });

  test("Case 2 — docs/specorator-product/tech.md says Astro static site (TEST-SITE-041)", () => {
    const techPath = path.join(realRepoRoot, "docs/specorator-product/tech.md");
    const text = fs.readFileSync(techPath, "utf8");

    // Required Astro phrasing.
    assert.ok(
      /Astro static site under `?sites\/`?/.test(text),
      'docs/specorator-product/tech.md must say "Astro static site under `sites/`" (REQ-SITE-017)',
    );

    // Legacy "static HTML/CSS/JS" phrasing (must NOT appear in the sites/ section).
    // The full document still contains the noun "HTML" elsewhere; restrict the
    // assertion to the Stack section's sites/ row.
    const stackBlock = text.split(/^## /m).find((b) => b.startsWith("Stack")) ?? "";
    assert.equal(
      /static HTML\/CSS\/JS/.test(stackBlock),
      false,
      'docs/specorator-product/tech.md Stack section must not say "static HTML/CSS/JS" (REQ-SITE-017)',
    );
  });

  test("Case 3 — ADR-0037, 0038, 0039 exist with status: accepted (TEST-SITE-042)", () => {
    const adrDir = path.join(realRepoRoot, "docs/adr");
    const expected = [
      { number: "0037", slug: "adopt-astro-for-product-page" },
      { number: "0038", slug: "adopt-tailwind-v4-with-vite-plugin" },
      { number: "0039", slug: "adopt-hybrid-feature-tracker-data-source" },
    ];
    for (const { number, slug } of expected) {
      const filePath = path.join(adrDir, `${number}-${slug}.md`);
      assert.equal(fs.existsSync(filePath), true, `${filePath} must exist (REQ-SITE-018)`);
      const text = fs.readFileSync(filePath, "utf8");
      const fmMatch = text.match(/^---\n([\s\S]*?)\n---/);
      assert.ok(fmMatch, `${filePath} must have YAML frontmatter`);
      const fm = fmMatch[1];
      assert.ok(
        /^status:\s*accepted\s*$/m.test(fm),
        `${filePath} frontmatter must contain status: accepted (REQ-SITE-018)`,
      );
    }
  });
});
