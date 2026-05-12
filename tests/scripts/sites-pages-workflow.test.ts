/**
 * TEST-SITE-026 / TEST-SITE-011 (gate) — `.github/workflows/pages.yml` structure.
 *
 * Verifies SPEC-SITE-012 / REQ-SITE-009 / REQ-SITE-013 / NFR-SITE-007:
 *
 *   Case 1: pages.yml uploads from `sites/dist` (positive); does NOT upload
 *           from `sites` alone (negative).
 *   Case 2: snapshot step has both `continue-on-error: true` and
 *           `if: ${{ env.GITHUB_TOKEN != '' }}`.
 *   Case 3 (TEST-SITE-026, EC-008, EC-013): fork-PR simulation —
 *           `npm run snapshot` with `GITHUB_TOKEN` unset exits 0 with the
 *           expected stderr line. This is the binding fork-PR safety check.
 *
 * All three fail against the current `pages.yml` (which has neither the
 * snapshot step nor the corrected upload path).
 *
 * Owned by T-SITE-031 (qa scope; written by dev per Batch K TDD discipline).
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, test } from "vitest";
import assert from "node:assert/strict";

const here = path.dirname(fileURLToPath(import.meta.url));
const realRepoRoot = path.resolve(here, "..", "..");
const pagesYmlPath = path.join(realRepoRoot, ".github/workflows/pages.yml");
const snapshotScript = path.join(realRepoRoot, "scripts/snapshot.ts");

describe("TEST-SITE-026 / TEST-SITE-011 — pages.yml structure + fork-PR safety", () => {
  test("Case 1 — pages.yml uploads from sites/dist (not sites)", () => {
    assert.equal(fs.existsSync(pagesYmlPath), true, "pages.yml must exist");
    const yaml = fs.readFileSync(pagesYmlPath, "utf8");
    assert.ok(/path:\s*sites\/dist/.test(yaml), "pages.yml must contain `path: sites/dist`");
    const badPath = /^\s*path:\s*sites\b(?!\/dist)/m;
    assert.equal(badPath.test(yaml), false, "pages.yml must not contain `path: sites` alone");
  });

  test("Case 2 — snapshot step is gated by continue-on-error + token guard", () => {
    const yaml = fs.readFileSync(pagesYmlPath, "utf8");
    // Look for the snapshot step block — minimum surface: `npm run snapshot`,
    // `continue-on-error: true`, and the GITHUB_TOKEN guard expression.
    assert.ok(
      /npm run snapshot/.test(yaml),
      "pages.yml must invoke `npm run snapshot`",
    );
    assert.ok(
      /continue-on-error:\s*true/.test(yaml),
      "snapshot step must set `continue-on-error: true`",
    );
    assert.ok(
      /if:\s*\$\{\{\s*env\.GITHUB_TOKEN\s*!=\s*''\s*\}\}/.test(yaml),
      "snapshot step must guard `if: ${{ env.GITHUB_TOKEN != '' }}`",
    );
  });

  test("Case 3 — fork-PR simulation: npm run snapshot with GITHUB_TOKEN='' exits 0 (TEST-SITE-026, EC-008)", () => {
    const env: NodeJS.ProcessEnv = { ...process.env };
    delete env["GITHUB_TOKEN"];
    delete env["SNAPSHOT_TEST_OCTOKIT_MODE"];
    env["GITHUB_REPOSITORY"] = "owner/name";

    const result = spawnSync(process.execPath, ["--import", "tsx", snapshotScript], {
      cwd: realRepoRoot,
      env,
      encoding: "utf8",
      windowsHide: true,
    });
    assert.equal(
      result.status,
      0,
      `expected exit 0 for fork-PR simulation; got ${result.status}; stderr=${result.stderr}`,
    );
    assert.ok(
      /\[snapshot\] no GITHUB_TOKEN — skipping snapshot generation/.test(result.stderr),
      `expected no-token stderr line; got: ${result.stderr}`,
    );
  });
});
