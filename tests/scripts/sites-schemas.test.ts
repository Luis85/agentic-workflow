/**
 * TEST-SITE-006 / TEST-SITE-008 / TEST-SITE-016 / TEST-SITE-017 —
 * unit-test the four Zod schemas declared in `sites/src/content/schemas.ts`.
 *
 * Verifies SPEC-SITE-001..004 boundary behaviour:
 *
 *   (a) AdrSchema       — entry without `status` fails parse (EC-010, TEST-SITE-006).
 *   (b) IssueFrontmatterSchema — invalid `type` enum value fails (EC-002, TEST-SITE-008).
 *   (c) GlossarySchema  — collision detection runs at the loader/consumer level;
 *       schema-level: duplicate-slug detection is exposed via a helper
 *       `detectGlossarySlugCollisions` that returns the colliding pairs
 *       (EC-011, TEST-SITE-016).
 *   (d) WorkflowStateSchema — unknown `current_stage` fails (EC-012, TEST-SITE-017).
 *
 * Owned by T-SITE-008 (qa scope; written by dev per the Batch C prompt's
 * TDD discipline directive). Goes red before T-SITE-009 lands the schemas.
 */
import { describe, test } from "vitest";
import assert from "node:assert/strict";

// Plain Zod schemas re-exported from sites/src/content/config.ts so they can
// be unit-tested without resolving `astro:content` (which is virtual at
// build-time only). See SPEC-SITE-001 §Signature.
import {
  AdrSchema,
  IssueFrontmatterSchema,
  GlossarySchema,
  WorkflowStateSchema,
  detectGlossarySlugCollisions,
} from "../../sites/src/content/schemas.ts";

describe("TEST-SITE-006 AdrSchema rejects missing status", () => {
  test("(a) AdrSchema — entry without `status` fails", () => {
    const result = AdrSchema.safeParse({
      id: "ADR-0042",
      number: 42,
      title: "Decide stuff",
      slug: "decide-stuff",
    });
    assert.equal(result.success, false, "expected parse failure when `status` is missing");
  });

  test("AdrSchema accepts a complete valid entry", () => {
    const result = AdrSchema.safeParse({
      id: "ADR-0042",
      number: 42,
      title: "Decide stuff",
      slug: "decide-stuff",
      status: "accepted",
    });
    assert.equal(result.success, true, "expected valid entry to parse");
  });
});

describe("TEST-SITE-008 IssueFrontmatterSchema rejects invalid type enum", () => {
  test("(b) IssueFrontmatterSchema — type='invalid' fails", () => {
    const result = IssueFrontmatterSchema.safeParse({
      issue_number: 1,
      title: "Whatever",
      feature_slug: "whatever",
      type: "invalid",
      roadmap_status: "planned",
      github_url: "https://example.com/issues/1",
    });
    assert.equal(result.success, false, "expected parse failure for type='invalid'");
  });

  test("IssueFrontmatterSchema accepts a valid feature entry", () => {
    const result = IssueFrontmatterSchema.safeParse({
      issue_number: 335,
      title: "Migrate product page to Astro",
      feature_slug: "astro-product-page",
      type: "feature",
      roadmap_status: "planned",
      github_url: "https://github.com/Luis85/agentic-workflow/issues/335",
    });
    assert.equal(result.success, true, "expected valid entry to parse");
  });
});

describe("TEST-SITE-016 GlossarySchema slug-collision detection", () => {
  test("(c) detectGlossarySlugCollisions reports both colliding entries", () => {
    const collisions = detectGlossarySlugCollisions([
      { file: "docs/glossary/adr-a.md", entry: { term: "ADR", slug: "adr", definition: "A" } },
      { file: "docs/glossary/adr-b.md", entry: { term: "Adr", slug: "adr", definition: "B" } },
      { file: "docs/glossary/spec.md", entry: { term: "Spec", slug: "spec", definition: "C" } },
    ]);
    assert.equal(collisions.size, 1, "expected exactly one colliding slug");
    const adrFiles = collisions.get("adr");
    assert.ok(adrFiles, "expected `adr` to be in the collision map");
    assert.deepEqual(
      [...adrFiles].sort(),
      ["docs/glossary/adr-a.md", "docs/glossary/adr-b.md"],
      "expected both colliding files to be listed",
    );
  });

  test("detectGlossarySlugCollisions returns empty map when slugs unique", () => {
    const collisions = detectGlossarySlugCollisions([
      { file: "docs/glossary/a.md", entry: { term: "A", slug: "a", definition: "A" } },
      { file: "docs/glossary/b.md", entry: { term: "B", slug: "b", definition: "B" } },
    ]);
    assert.equal(collisions.size, 0);
  });
});

describe("TEST-SITE-017 WorkflowStateSchema rejects unknown current_stage", () => {
  test("(d) WorkflowStateSchema — current_stage='foo' fails", () => {
    const result = WorkflowStateSchema.safeParse({
      feature: "astro-product-page",
      area: "SITE",
      current_stage: "foo",
      status: "in-progress",
    });
    assert.equal(result.success, false, "expected parse failure for current_stage='foo'");
  });

  test("WorkflowStateSchema accepts a valid entry", () => {
    const result = WorkflowStateSchema.safeParse({
      feature: "astro-product-page",
      area: "SITE",
      current_stage: "implementation",
      status: "in-progress",
    });
    assert.equal(result.success, true, "expected valid entry to parse");
  });
});
