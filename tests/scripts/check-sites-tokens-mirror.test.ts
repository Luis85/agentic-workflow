/**
 * TEST-SITE-015 / TEST-SITE-020 — `check:sites-tokens-mirror` exit codes.
 *
 * Verifies SPEC-SITE-007 / REQ-SITE-015 / REQ-SITE-020 by spawning the
 * rewritten script against a synthetic repo root (via `SPECORATOR_ROOT`):
 *
 *   Case 1: canonical `@import` present in `sites/src/styles/global.css`
 *           -> exit 0; stdout matches `OK: import resolves to …`.
 *   Case 2: `@import` absent -> exit 1; stderr matches `FAIL: …`.
 *   Case 3: `@import` resolves to a different path -> exit 1; stderr `FAIL: …`.
 *   Case 4: `sites/` absent (REQ-SITE-020) -> exit 0; stdout matches
 *           `sites/ not present, skipping import-reference check`.
 *
 * All four cases must fail against the *current* (pre-rewrite) script
 * which still operates on the deleted byte-mirror at `sites/colors_and_type.css`.
 *
 * Owned by T-SITE-006 (qa scope; written by dev per the Batch B prompt's
 * TDD discipline directive).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, test, beforeEach, afterEach } from "vitest";
import assert from "node:assert/strict";

const here = path.dirname(fileURLToPath(import.meta.url));
const realRepoRoot = path.resolve(here, "..", "..");
const checkScript = path.join(realRepoRoot, "scripts", "check-sites-tokens-mirror.ts");

// Canonical token file — copied verbatim into each fixture so the resolver has
// a real target to compare against (path equivalence, not content equivalence).
const canonicalRel = ".claude/skills/specorator-design/colors_and_type.css";
const realCanonical = path.join(realRepoRoot, canonicalRel);

interface Fixture {
  root: string;
}

function makeFixture(): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "spec-tokens-mirror-"));
  fs.mkdirSync(path.join(root, "sites/src/styles"), { recursive: true });
  fs.mkdirSync(path.join(root, ".claude/skills/specorator-design"), { recursive: true });
  // Copy the canonical CSS so path-resolution has a real target.
  fs.copyFileSync(realCanonical, path.join(root, canonicalRel));
  // package.json sentinel so findRepoRoot resolves to the fixture, not the
  // surrounding worktree, when SPECORATOR_ROOT is unset (defence in depth).
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ name: "fixture" }));
  return { root };
}

function cleanup(fixture: Fixture): void {
  fs.rmSync(fixture.root, { recursive: true, force: true });
}

function runCheck(root: string): SpawnSyncReturns<string> {
  // cwd stays at the real repo root so Node can resolve `tsx` from
  // `node_modules`; SPECORATOR_ROOT redirects the script's `repoRoot` lookup
  // to the temp fixture (see `scripts/lib/repo.ts` resolveRepoRoot()).
  return spawnSync(process.execPath, ["--import", "tsx", checkScript], {
    cwd: realRepoRoot,
    env: { ...process.env, SPECORATOR_ROOT: root },
    encoding: "utf8",
    windowsHide: true,
  });
}

let fixture: Fixture;

beforeEach(() => {
  fixture = makeFixture();
});

afterEach(() => {
  cleanup(fixture);
});

describe("TEST-SITE-015 check:sites-tokens-mirror import-reference behaviour", () => {
  test("Case 1: canonical @import present -> exit 0 with OK log", () => {
    fs.writeFileSync(
      path.join(fixture.root, "sites/src/styles/global.css"),
      [
        '@import "tailwindcss";',
        '@import "../../../.claude/skills/specorator-design/colors_and_type.css";',
        "@theme inline { --color-ink: var(--ink); }",
      ].join("\n"),
      "utf8",
    );

    const result = runCheck(fixture.root);
    assert.equal(
      result.status,
      0,
      `expected exit 0; got ${result.status}\nstdout:${result.stdout}\nstderr:${result.stderr}`,
    );
    const combined = `${result.stdout}\n${result.stderr}`;
    assert.match(combined, /\[check:sites-tokens-mirror] OK: import resolves to/);
  });

  test("Case 2: @import absent -> exit 1 with FAIL log", () => {
    fs.writeFileSync(
      path.join(fixture.root, "sites/src/styles/global.css"),
      "/* no @import here */\n@theme inline { }\n",
      "utf8",
    );

    const result = runCheck(fixture.root);
    assert.notEqual(result.status, 0);
    const combined = `${result.stdout}\n${result.stderr}`;
    assert.match(
      combined,
      /\[check:sites-tokens-mirror] FAIL: no @import in sites\/src\/styles\/global\.css resolves to \.claude\/skills\/specorator-design\/colors_and_type\.css/,
    );
  });

  test("Case 3: @import resolves elsewhere -> exit 1 with FAIL log", () => {
    fs.writeFileSync(
      path.join(fixture.root, "sites/src/styles/global.css"),
      [
        '@import "tailwindcss";',
        '@import "./not-the-canonical.css";',
      ].join("\n"),
      "utf8",
    );
    fs.writeFileSync(
      path.join(fixture.root, "sites/src/styles/not-the-canonical.css"),
      "/* decoy */\n",
      "utf8",
    );

    const result = runCheck(fixture.root);
    assert.notEqual(result.status, 0);
    const combined = `${result.stdout}\n${result.stderr}`;
    assert.match(combined, /\[check:sites-tokens-mirror] FAIL:/);
  });
});

describe("TEST-SITE-020 check:sites-tokens-mirror sites-absent skip", () => {
  test("Case 4: sites/ absent -> exit 0 with skip log", () => {
    fs.rmSync(path.join(fixture.root, "sites"), { recursive: true, force: true });

    const result = runCheck(fixture.root);
    assert.equal(
      result.status,
      0,
      `expected exit 0; got ${result.status}\nstdout:${result.stdout}\nstderr:${result.stderr}`,
    );
    const combined = `${result.stdout}\n${result.stderr}`;
    assert.match(
      combined,
      /\[check:sites-tokens-mirror] sites\/ not present, skipping import-reference check/,
    );
  });
});
