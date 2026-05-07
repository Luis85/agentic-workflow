/**
 * TEST-SITE-006 / TEST-SITE-007 — info-hub section + empty-collection guard.
 *
 * Two scenarios per T-SITE-020:
 *   (a) Given the real `docs/adr/*.md` set, the built page contains
 *       `<section id="info-hub">` with at least one ADR id + title +
 *       a status keyword (TEST-SITE-006).
 *   (b) `assertCollectionNonEmpty('adrs', [])` throws and emits the stable
 *       SPEC-SITE-001 `EMPTY_COLLECTION_ADRS` diagnostic (TEST-SITE-007).
 *
 * Owned by T-SITE-020 (qa scope; written by dev per the Batch F prompt's
 * TDD discipline directive). Goes red on Batch E output (no info-hub
 * section, guard module not yet authored).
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

beforeAll(async () => {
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
        `astro build failed in info-hub setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-006 info-hub section in built HTML", () => {
  test('dist/index.html contains <section id="info-hub"> with ADR rows', () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const sectionMatch = html.match(
      /<section[^>]*\bid=["']info-hub["'][^>]*>([\s\S]*?)<\/section>/,
    );
    assert.ok(
      sectionMatch,
      'expected <section id="info-hub"> in dist/index.html',
    );
    const inside = sectionMatch[1] ?? "";
    assert.match(
      inside,
      /ADR-\d{4}/,
      'expected at least one ADR id (ADR-NNNN) inside <section id="info-hub">',
    );
    assert.match(
      inside,
      /\b(accepted|proposed|superseded|deprecated|rejected)\b/i,
      'expected at least one ADR status keyword inside <section id="info-hub">',
    );
  });
});

describe("TEST-SITE-007 empty-collection guard fires for adrs", () => {
  test("assertCollectionNonEmpty('adrs', []) throws with stable diagnostic", async () => {
    const mod = (await import("../../sites/src/content/guards.ts")) as {
      assertCollectionNonEmpty: (name: string, entries: ReadonlyArray<unknown>) => void;
    };

    let captured = "";
    const originalWrite = process.stderr.write.bind(process.stderr);
    (process.stderr as unknown as { write: typeof process.stderr.write }).write =
      ((chunk: string | Uint8Array, ...rest: unknown[]): boolean => {
        captured += typeof chunk === "string" ? chunk : Buffer.from(chunk).toString();
        return originalWrite(chunk as string, ...(rest as []));
      }) as typeof process.stderr.write;

    try {
      assert.throws(
        () => mod.assertCollectionNonEmpty("adrs", []),
        (err: unknown) => {
          if (!(err instanceof Error)) return false;
          return /Content collection "adrs" returned zero entries\. Build aborted\. Add at least one valid file to docs\/adr\/ before building\./.test(
            err.message,
          );
        },
        "expected EMPTY_COLLECTION_ADRS to throw with the stable diagnostic message",
      );
    } finally {
      (process.stderr as unknown as { write: typeof process.stderr.write }).write =
        originalWrite;
    }

    assert.match(
      captured,
      /\[astro-product-page\] Content collection "adrs" returned zero entries\./,
      "expected stable diagnostic to mirror to stderr",
    );
  });

  test("assertCollectionNonEmpty('glossary', [...]) accepts non-empty input", async () => {
    const mod = (await import("../../sites/src/content/guards.ts")) as {
      assertCollectionNonEmpty: (name: string, entries: ReadonlyArray<unknown>) => void;
    };
    assert.doesNotThrow(() => mod.assertCollectionNonEmpty("glossary", [{ slug: "x" }]));
  });
});
