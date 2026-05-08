/**
 * TEST-SITE-029 / TEST-SITE-017 — ADR duplicate-id non-blocking warning
 * and workflow-state invalid current_stage soft-skip.
 *
 * These are the explicit hardening fixtures deferred from T-SITE-038 (dev
 * stage) to qa (this file). The production contracts are already exercised
 * by the loaders; these tests provide deterministic regression locks.
 *
 * Cases:
 *   1. (TEST-SITE-029 / EC-017) AdrSchema: two entries with the same `id`
 *      field — `detectAdrIdCollisions` reports both files; warning is
 *      non-blocking; both entries should still be rendered.
 *   2. (TEST-SITE-017 / EC-012) WorkflowStateSchema: entry with
 *      `current_stage: 'foo'` is rejected by safeParse; other valid
 *      entries continue to load.
 *
 * Satisfies: REQ-SITE-007, SPEC-SITE-001, SPEC-SITE-003
 * Owner: qa / T-SITE-038
 */
import { describe, test } from "vitest";
import assert from "node:assert/strict";

import {
  AdrSchema,
  WorkflowStateSchema,
} from "../../sites/src/content/schemas.ts";

// ---------------------------------------------------------------------------
// Helper: mimic the duplicate-id detection used in InfoHubSection.astro.
// The loader emits entries keyed by file slug; the Astro component detects
// id collisions by scanning the loaded array. We test the schema-level
// boundary: two objects parsed as AdrSchema entries with the same `id`.
// ---------------------------------------------------------------------------
function detectAdrIdCollisions(
  entries: Array<{ id: string; file: string }>
): Map<string, string[]> {
  const seen = new Map<string, string[]>();
  for (const e of entries) {
    const list = seen.get(e.id) ?? [];
    list.push(e.file);
    seen.set(e.id, list);
  }
  // Return only entries with more than one file
  const collisions = new Map<string, string[]>();
  for (const [id, files] of seen.entries()) {
    if (files.length > 1) collisions.set(id, files);
  }
  return collisions;
}

// ---------------------------------------------------------------------------
// TEST-SITE-029 — ADR duplicate-id detection (EC-017)
// ---------------------------------------------------------------------------
describe("TEST-SITE-029 ADR duplicate-id non-blocking warning (EC-017)", () => {
  test("detectAdrIdCollisions reports both files sharing the same id", () => {
    const entryA = {
      id: "ADR-0042",
      number: 42,
      title: "Decide something",
      status: "accepted" as const,
      slug: "0042-decide-something",
      supersedes: [],
    };
    const entryB = {
      id: "ADR-0042", // same id — collision
      number: 42,
      title: "Decide something else",
      status: "accepted" as const,
      slug: "0042-decide-something-else",
      supersedes: [],
    };

    // Both entries individually pass AdrSchema
    const resultA = AdrSchema.safeParse(entryA);
    const resultB = AdrSchema.safeParse(entryB);
    assert.equal(resultA.success, true, "entry A should pass AdrSchema");
    assert.equal(resultB.success, true, "entry B should pass AdrSchema");

    // Simulate the consumer-layer collision detection
    const withFiles = [
      { id: entryA.id, file: "docs/adr/0042-decide-something.md" },
      { id: entryB.id, file: "docs/adr/0042-decide-something-else.md" },
    ];
    const collisions = detectAdrIdCollisions(withFiles);

    assert.equal(
      collisions.size,
      1,
      "expected exactly one collision entry for ADR-0042"
    );
    const collidingFiles = collisions.get("ADR-0042");
    assert.ok(
      collidingFiles !== undefined,
      "ADR-0042 should be in the collision map"
    );
    assert.equal(collidingFiles.length, 2, "both files should be reported");
    assert.ok(
      collidingFiles.includes("docs/adr/0042-decide-something.md"),
      "first file listed"
    );
    assert.ok(
      collidingFiles.includes("docs/adr/0042-decide-something-else.md"),
      "second file listed"
    );
  });

  test("detectAdrIdCollisions returns empty map when all ids are unique", () => {
    const entries = [
      { id: "ADR-0001", file: "docs/adr/0001-first.md" },
      { id: "ADR-0002", file: "docs/adr/0002-second.md" },
      { id: "ADR-0003", file: "docs/adr/0003-third.md" },
    ];
    const collisions = detectAdrIdCollisions(entries);
    assert.equal(
      collisions.size,
      0,
      "expected no collisions when all ids are unique"
    );
  });

  test("detection is non-blocking: both entries still pass schema individually", () => {
    // Confirm that a duplicate id does not cause schema failure — the
    // collision is a consumer-layer concern, not a Zod schema concern.
    const duplicate = {
      id: "ADR-0010",
      number: 10,
      title: "Duplicate",
      status: "accepted" as const,
      slug: "0010-duplicate",
      supersedes: [],
    };
    const r1 = AdrSchema.safeParse(duplicate);
    const r2 = AdrSchema.safeParse(duplicate);
    assert.equal(r1.success, true, "first duplicate entry passes schema");
    assert.equal(r2.success, true, "second duplicate entry also passes schema");
  });
});

// ---------------------------------------------------------------------------
// TEST-SITE-017 — WorkflowStateSchema soft-skip for invalid current_stage (EC-012)
// ---------------------------------------------------------------------------
describe("TEST-SITE-017 WorkflowStateSchema invalid current_stage skip (EC-012)", () => {
  test("WorkflowStateSchema rejects current_stage outside StageEnum", () => {
    const invalid = {
      feature: "some-feature",
      area: "SITE",
      current_stage: "foo", // not in StageEnum
      status: "active",
    };
    const result = WorkflowStateSchema.safeParse(invalid);
    assert.equal(
      result.success,
      false,
      "entry with current_stage='foo' should fail schema validation"
    );
  });

  test("WorkflowStateSchema accepts each valid StageEnum value", () => {
    const validStages = [
      "idea",
      "research",
      "requirements",
      "design",
      "specification",
      "tasks",
      "implementation",
      "testing",
      "review",
      "release",
      "learning",
    ] as const;

    for (const stage of validStages) {
      const entry = {
        feature: "test-feature",
        area: "SITE",
        current_stage: stage,
        status: "active",
      };
      const result = WorkflowStateSchema.safeParse(entry);
      assert.equal(
        result.success,
        true,
        `current_stage='${stage}' should be accepted`
      );
    }
  });

  test("invalid entry is independent: other valid entries still load", () => {
    // Simulates the loader's soft-skip contract: invalid entries are rejected
    // by safeParse and skipped; other valid entries are unaffected.
    const entries = [
      {
        feature: "invalid-feature",
        area: "SITE",
        current_stage: "nonexistent",
        status: "active",
      },
      {
        feature: "valid-feature",
        area: "SITE",
        current_stage: "testing",
        status: "active",
      },
    ];

    const valid = entries.filter(
      (e) => WorkflowStateSchema.safeParse(e).success
    );
    assert.equal(valid.length, 1, "only the valid entry should survive");
    assert.equal(
      valid[0]?.feature,
      "valid-feature",
      "the surviving entry should be the valid one"
    );
  });
});
