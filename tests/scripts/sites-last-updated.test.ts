/**
 * TEST-SITE-021 / TEST-SITE-031 — LastUpdated locale-invariance contract.
 *
 * Two scenarios per T-SITE-024:
 *   (1) `formatLastUpdated(generatedAt)` returns the exact output of
 *       `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })` applied
 *       to the parsed ISO-8601 timestamp (TEST-SITE-021).
 *   (2) Output is invariant under different `process.env.LANG` values —
 *       the formatter pins the locale explicitly so a runner with
 *       `LANG=de_DE.UTF-8` (or any non-en-US value) renders the same
 *       string (TEST-SITE-031, EC-019).
 *
 * Owned by T-SITE-024 (qa scope; written by dev per the Batch G prompt's
 * TDD discipline directive). Goes green after T-SITE-023 — the formatter
 * helper module is the test seam.
 */
import { describe, test, afterEach, vi } from "vitest";
import assert from "node:assert/strict";

const FIXTURE_TIMESTAMP = "2026-05-07T12:34:56.000Z";

describe("TEST-SITE-021 LastUpdated formatter matches en-US Intl.DateTimeFormat", () => {
  test("formatLastUpdated() returns Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }) output", async () => {
    const { formatLastUpdated } = (await import(
      "../../sites/src/components/last-updated.ts"
    )) as { formatLastUpdated: (ts: string) => string };

    const expected = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
      new Date(FIXTURE_TIMESTAMP),
    );
    const actual = formatLastUpdated(FIXTURE_TIMESTAMP);
    assert.equal(actual, expected);
  });

  test('formatLastUpdated() returns "Invalid date" for malformed input', async () => {
    const { formatLastUpdated } = (await import(
      "../../sites/src/components/last-updated.ts"
    )) as { formatLastUpdated: (ts: string) => string };
    assert.equal(formatLastUpdated("not-a-date"), "Invalid date");
  });
});

describe("TEST-SITE-031 LastUpdated output is locale-invariant", () => {
  const previousLang = process.env["LANG"];
  const previousLcAll = process.env["LC_ALL"];

  afterEach(() => {
    if (previousLang === undefined) delete process.env["LANG"];
    else process.env["LANG"] = previousLang;
    if (previousLcAll === undefined) delete process.env["LC_ALL"];
    else process.env["LC_ALL"] = previousLcAll;
  });

  test("output is identical under en-US and de-DE LANG", async () => {
    const importPath = "../../sites/src/components/last-updated.ts";

    // Capture output under en-US-ish env.
    process.env["LANG"] = "en_US.UTF-8";
    process.env["LC_ALL"] = "en_US.UTF-8";
    vi.resetModules();
    let mod = (await import(importPath)) as { formatLastUpdated: (ts: string) => string };
    const enUS = mod.formatLastUpdated(FIXTURE_TIMESTAMP);

    // Re-import with a different LANG / LC_ALL to force a fresh module
    // instance and prove the formatter does not consult `process.env.LANG`.
    process.env["LANG"] = "de_DE.UTF-8";
    process.env["LC_ALL"] = "de_DE.UTF-8";
    vi.resetModules();
    mod = (await import(importPath)) as { formatLastUpdated: (ts: string) => string };
    const deDE = mod.formatLastUpdated(FIXTURE_TIMESTAMP);

    assert.equal(enUS, deDE, "expected formatter to be locale-invariant (EC-019)");
  });
});
