/**
 * TEST-SITE-044 — toggle-filter client-side behaviour.
 *
 * Loads the built `sites/dist/index.html` into jsdom, runs the bundled
 * `filter.ts` (the only `client:load` island), then simulates clicks on
 * a `FilterChip` and the `ClearFilterButton`. Asserts:
 *   - `aria-pressed` toggles on the active chip.
 *   - The TrackerList re-renders to matching entries (rows whose
 *     `data-roadmap-status` / `data-stage` / `data-feature-type` match the
 *     chip's `data-filter-key` / `data-filter-value` are visible; others
 *     are hidden via `hidden` attribute).
 *   - "Clear filter" resets `aria-pressed` and unhides every row.
 *
 * Owned by T-SITE-025 (qa scope; written by dev per the Batch H prompt's
 * TDD discipline directive). Goes red on Batch G output (no FilterGroup
 * + no client-side filter logic).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { describe, test, beforeAll } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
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
        `astro build failed in filter-island setup\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
      );
    }
  } finally {
    lock.release();
  }
}, 180_000);

describe("TEST-SITE-044 toggle filter aria-pressed + list visibility", () => {
  test("clicking a FilterChip filters the list; Clear restores the full list", async () => {
    assert.equal(fs.existsSync(distIndex), true, "expected dist/index.html");
    const html = fs.readFileSync(distIndex, "utf8");

    const dom = new JSDOM(html, {
      url: "https://luis85.github.io/agentic-workflow/",
      pretendToBeVisual: true,
      runScripts: "outside-only",
    });
    const { window } = dom;
    const { document } = window;

    // Markup contract: at least one FilterChip with data-filter-key /
    // data-filter-value. The filter logic operates on rows inside
    // `[data-tracker-list]`.
    const chips = Array.from(
      document.querySelectorAll<HTMLButtonElement>(
        '[data-filter-chip][data-filter-key][data-filter-value]',
      ),
    );
    assert.ok(chips.length > 0, "expected at least one FilterChip in the built HTML");

    // Activate the script: dynamic import the source module and run its
    // attach() helper against jsdom's window/document.
    const previousWindow = (globalThis as Record<string, unknown>)["window"];
    const previousDocument = (globalThis as Record<string, unknown>)["document"];
    (globalThis as Record<string, unknown>)["window"] = window;
    (globalThis as Record<string, unknown>)["document"] = document;
    try {
      const filterModule = (await import(
        "../../sites/src/scripts/filter.ts"
      )) as { attachFilterIsland: (root?: ParentNode) => void };
      filterModule.attachFilterIsland(document);

      const list = document.querySelector('[data-tracker-list]');
      assert.ok(list, "expected element with data-tracker-list");
      const rows = Array.from(list!.querySelectorAll<HTMLLIElement>("li.tracker-item"));
      assert.ok(rows.length > 0, "expected at least one tracker row");

      // Pick a chip whose value matches at least one row.
      const candidate = chips.find((chip) => {
        const key = chip.getAttribute("data-filter-key") ?? "";
        const value = chip.getAttribute("data-filter-value") ?? "";
        const dataAttr = `data-${key}`;
        return rows.some((row) => row.getAttribute(dataAttr) === value);
      });
      assert.ok(candidate, "expected a chip whose value matches at least one row");

      // Click the chip.
      candidate!.click();
      assert.equal(
        candidate!.getAttribute("aria-pressed"),
        "true",
        "expected aria-pressed=\"true\" on the active chip",
      );

      // After filtering: rows whose attribute matches are visible; others
      // are hidden via `hidden` attribute or `aria-hidden`.
      const filterKey = candidate!.getAttribute("data-filter-key") ?? "";
      const filterValue = candidate!.getAttribute("data-filter-value") ?? "";
      const dataAttr = `data-${filterKey}`;
      for (const row of rows) {
        const matches = row.getAttribute(dataAttr) === filterValue;
        const hidden = row.hasAttribute("hidden");
        if (matches) {
          assert.equal(hidden, false, `expected matching row #${row.getAttribute("data-feature-slug")} to remain visible`);
        } else {
          assert.equal(hidden, true, `expected non-matching row #${row.getAttribute("data-feature-slug")} to be hidden`);
        }
      }

      // Click "Clear filter" — a single button with data-filter-clear.
      const clearBtn = document.querySelector<HTMLButtonElement>('[data-filter-clear]');
      assert.ok(clearBtn, "expected a [data-filter-clear] button");
      clearBtn!.click();

      // After clearing: aria-pressed=false on every chip; no row hidden.
      for (const chip of chips) {
        assert.equal(
          chip.getAttribute("aria-pressed"),
          "false",
          `expected aria-pressed=\"false\" on chip ${chip.getAttribute("data-filter-value")} after clear`,
        );
      }
      for (const row of rows) {
        assert.equal(
          row.hasAttribute("hidden"),
          false,
          `expected row #${row.getAttribute("data-feature-slug")} to be visible after clear`,
        );
      }
    } finally {
      (globalThis as Record<string, unknown>)["window"] = previousWindow;
      (globalThis as Record<string, unknown>)["document"] = previousDocument;
      dom.window.close();
    }
  }, 30_000);
});
