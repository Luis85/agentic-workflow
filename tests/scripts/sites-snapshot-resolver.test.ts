/**
 * TEST-SITE-009 / TEST-SITE-032 / TEST-SITE-045 — `resolveSnapshot()`
 * pure-function behaviour across the four terminal states defined by
 * SPEC-SITE-008.
 *
 * Cases:
 *   1. absent          -> { kind: 'absent' }
 *   2. parse failure   -> { kind: 'invalid', reason: /^parse:/ }
 *   3. schema failure  -> { kind: 'invalid', reason: /^schema:/ }
 *   4. fresh           -> { kind: 'present', stale: false }
 *   5. stale (7d + 1h) -> { kind: 'present', stale: true } (TEST-SITE-032 / EC-020)
 *   6. lastSnapshotAt  -> equals data.generated_at (TEST-SITE-045)
 *
 * Owned by T-SITE-010 (qa scope; written by dev per the Batch C prompt's
 * TDD discipline directive). Goes red before `snapshot-resolver.ts` exists.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, test, beforeAll, afterAll } from "vitest";
import assert from "node:assert/strict";

import { resolveSnapshot } from "../../sites/src/content/loaders/snapshot-resolver.ts";

let tempDir: string;

beforeAll(() => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "spec-snapshot-"));
});

afterAll(() => {
  fs.rmSync(tempDir, { recursive: true, force: true });
});

function writeSnapshot(name: string, content: string): string {
  const p = path.join(tempDir, name);
  fs.writeFileSync(p, content, "utf8");
  return p;
}

function makeValidSnapshot(generatedAt: string): string {
  return JSON.stringify({
    generated_at: generatedAt,
    repo: "Luis85/agentic-workflow",
    issues: [],
    rate_limit: {
      limit: 5000,
      remaining: 4999,
      reset: "2026-05-07T13:00:00.000Z",
    },
  });
}

describe("TEST-SITE-009 resolveSnapshot — absent / parse-fail / schema-fail", () => {
  test("Case 1: absent path -> kind: 'absent'", async () => {
    const result = await resolveSnapshot({
      snapshotPath: path.join(tempDir, "does-not-exist.json"),
    });
    assert.equal(result.kind, "absent");
  });

  test("Case 2: truncated JSON -> kind: 'invalid', reason starts with 'parse:'", async () => {
    const p = writeSnapshot("truncated.json", '{"generated_at": "2026-');
    const result = await resolveSnapshot({ snapshotPath: p });
    assert.equal(result.kind, "invalid");
    if (result.kind === "invalid") {
      assert.match(result.reason, /^parse:/);
    }
  });

  test("Case 3: schema mismatch -> kind: 'invalid', reason starts with 'schema:'", async () => {
    const p = writeSnapshot(
      "wrong-shape.json",
      JSON.stringify({ generated_at: "2026-05-07T12:00:00.000Z" /* missing other fields */ }),
    );
    const result = await resolveSnapshot({ snapshotPath: p });
    assert.equal(result.kind, "invalid");
    if (result.kind === "invalid") {
      assert.match(result.reason, /^schema:/);
    }
  });
});

describe("TEST-SITE-009 / TEST-SITE-032 — fresh vs stale freshness math", () => {
  test("Case 4: fresh (1 hour ago) -> stale: false", async () => {
    const now = new Date("2026-05-07T12:00:00.000Z");
    const generated = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    const p = writeSnapshot("fresh.json", makeValidSnapshot(generated));
    const result = await resolveSnapshot({ snapshotPath: p, now: () => now });
    assert.equal(result.kind, "present");
    if (result.kind === "present") {
      assert.equal(result.stale, false);
    }
  });

  test("Case 5: stale (7 days + 1 hour ago, EC-020 DST-irrelevant) -> stale: true", async () => {
    const now = new Date("2026-05-07T12:00:00.000Z");
    const generated = new Date(
      now.getTime() - (7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    ).toISOString();
    const p = writeSnapshot("stale.json", makeValidSnapshot(generated));
    const result = await resolveSnapshot({ snapshotPath: p, now: () => now });
    assert.equal(result.kind, "present");
    if (result.kind === "present") {
      assert.equal(result.stale, true);
    }
  });

  test("EC-020 boundary: 6 days 23 h ago -> still fresh", async () => {
    const now = new Date("2026-05-07T12:00:00.000Z");
    const generated = new Date(
      now.getTime() - (6 * 24 * 60 * 60 * 1000 + 23 * 60 * 60 * 1000),
    ).toISOString();
    const p = writeSnapshot("nearly-stale.json", makeValidSnapshot(generated));
    const result = await resolveSnapshot({ snapshotPath: p, now: () => now });
    assert.equal(result.kind, "present");
    if (result.kind === "present") {
      assert.equal(result.stale, false);
    }
  });
});

describe("TEST-SITE-045 — lastSnapshotAt equals data.generated_at", () => {
  test("Case 6: present snapshot exposes generated_at via data field", async () => {
    const generated = "2026-05-07T11:00:00.000Z";
    const p = writeSnapshot("with-generated-at.json", makeValidSnapshot(generated));
    const result = await resolveSnapshot({
      snapshotPath: p,
      now: () => new Date("2026-05-07T12:00:00.000Z"),
    });
    assert.equal(result.kind, "present");
    if (result.kind === "present") {
      assert.equal(result.data.generated_at, generated);
    }
  });
});
