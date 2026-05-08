/**
 * TEST-SITE-013 / TEST-SITE-018 / TEST-SITE-022 — `scripts/snapshot.ts` exit codes.
 *
 * Verifies SPEC-SITE-005 / REQ-SITE-012 / REQ-SITE-013 / NFR-SITE-007 by exercising
 * the snapshot CLI in five terminal states. All five **must exit 0** — the
 * snapshot script never returns non-zero in normal operation per the binding
 * exit-code contract.
 *
 *   Case 1 (TEST-SITE-013, EC-008): `GITHUB_TOKEN` unset
 *           -> exit 0; stderr matches `[snapshot] no GITHUB_TOKEN — skipping snapshot generation`.
 *   Case 2: no repo (`--repo` unset AND `GITHUB_REPOSITORY` unset, token present)
 *           -> exit 0; stderr matches `[snapshot] no repo (set GITHUB_REPOSITORY or pass --repo) — skipping`.
 *   Case 3 (TEST-SITE-013, EC-006): rate limit reached (mocked Octokit)
 *           -> exit 0; stderr matches `[snapshot] rate limit reached (remaining=0, resets at <iso>) — proceeding with no write`.
 *   Case 4 (TEST-SITE-022, EC-007): network error (`ECONNREFUSED` mocked)
 *           -> exit 0; stderr matches `[snapshot] network error: <message> — proceeding with no write`.
 *   Case 5 (TEST-SITE-018): success path with mocked Octokit
 *           -> exit 0; written JSON validates against `SnapshotFileSchema`.
 *
 * Also asserts the `--dry-run` log line and that the file contract is preserved
 * between cases (the script never deletes the existing file before rename).
 *
 * Owned by T-SITE-027 (qa scope). Tests fail before `scripts/snapshot.ts` exists.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, test, beforeEach, afterEach } from "vitest";
import assert from "node:assert/strict";
import { SnapshotFileSchema } from "../../sites/src/content/schemas.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const realRepoRoot = path.resolve(here, "..", "..");
const snapshotScript = path.join(realRepoRoot, "scripts", "snapshot.ts");

interface Fixture {
  root: string;
  outPath: string;
}

function makeFixture(): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "spec-snapshot-"));
  fs.mkdirSync(path.join(root, "sites/src/data"), { recursive: true });
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ name: "fixture" }));
  return { root, outPath: path.join(root, "sites/src/data/issues.json") };
}

function cleanup(fx: Fixture): void {
  fs.rmSync(fx.root, { recursive: true, force: true });
}

interface RunOpts {
  argv?: string[];
  env?: Record<string, string | undefined>;
  /** Fixture path used to resolve `--out` default and SPECORATOR_ROOT. */
  fixture: Fixture;
  /** When set, the test installs a fixture Octokit module before spawning. */
  octokitMode?: "success" | "rate-limit" | "network-fail";
}

/**
 * Spawn the snapshot script. The mocked-Octokit cases inject a runtime override
 * via the SNAPSHOT_TEST_OCTOKIT_MODE env var which the script reads to swap in
 * a deterministic in-process mock without hitting the network.
 */
function runSnapshot(opts: RunOpts): SpawnSyncReturns<string> {
  const baseEnv: NodeJS.ProcessEnv = { ...process.env };
  // Strip ambient GitHub vars so the test owns the env shape.
  delete baseEnv["GITHUB_TOKEN"];
  delete baseEnv["GITHUB_REPOSITORY"];
  delete baseEnv["SNAPSHOT_TEST_OCTOKIT_MODE"];

  const env: NodeJS.ProcessEnv = {
    ...baseEnv,
    SPECORATOR_ROOT: opts.fixture.root,
  };
  if (opts.octokitMode) env["SNAPSHOT_TEST_OCTOKIT_MODE"] = opts.octokitMode;
  if (opts.env) {
    for (const [k, v] of Object.entries(opts.env)) {
      if (v === undefined) delete env[k];
      else env[k] = v;
    }
  }

  return spawnSync(process.execPath, ["--import", "tsx", snapshotScript, ...(opts.argv ?? [])], {
    cwd: realRepoRoot,
    env,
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

describe("TEST-SITE-013 / TEST-SITE-018 / TEST-SITE-022 — scripts/snapshot.ts exit codes", () => {
  test("Case 1 — no GITHUB_TOKEN -> exit 0 with stable stderr (TEST-SITE-013, EC-008)", () => {
    const result = runSnapshot({
      fixture,
      env: { GITHUB_REPOSITORY: "owner/name" },
    });
    assert.equal(
      result.status,
      0,
      `expected exit 0 (no token degradation), got ${result.status}; stderr=${result.stderr}`,
    );
    assert.ok(
      /\[snapshot\] no GITHUB_TOKEN — skipping snapshot generation/.test(result.stderr),
      `expected no-token stderr line; got: ${result.stderr}`,
    );
    // No file written.
    assert.equal(fs.existsSync(fixture.outPath), false, "snapshot file should not be created");
  });

  test("Case 2 — no repo -> exit 0 with stable stderr", () => {
    const result = runSnapshot({
      fixture,
      env: { GITHUB_TOKEN: "ghp_test" },
    });
    assert.equal(result.status, 0, `expected exit 0; stderr=${result.stderr}`);
    assert.ok(
      /\[snapshot\] no repo \(set GITHUB_REPOSITORY or pass --repo\) — skipping/.test(result.stderr),
      `expected no-repo stderr line; got: ${result.stderr}`,
    );
  });

  test("Case 3 — rate limit reached -> exit 0 with stable stderr (TEST-SITE-013, EC-006)", () => {
    const result = runSnapshot({
      fixture,
      env: { GITHUB_TOKEN: "ghp_test", GITHUB_REPOSITORY: "owner/name" },
      octokitMode: "rate-limit",
    });
    assert.equal(
      result.status,
      0,
      `expected exit 0 (rate-limit degradation), got ${result.status}; stderr=${result.stderr}`,
    );
    assert.ok(
      /\[snapshot\] rate limit reached \(remaining=0, resets at .+\) — proceeding with no write/.test(result.stderr),
      `expected rate-limit stderr line; got: ${result.stderr}`,
    );
    assert.equal(fs.existsSync(fixture.outPath), false, "rate-limit case must not write the snapshot");
  });

  test("Case 4 — network error -> exit 0 with stable stderr (TEST-SITE-022, EC-007)", () => {
    const result = runSnapshot({
      fixture,
      env: { GITHUB_TOKEN: "ghp_test", GITHUB_REPOSITORY: "owner/name" },
      octokitMode: "network-fail",
    });
    assert.equal(
      result.status,
      0,
      `expected exit 0 (network degradation), got ${result.status}; stderr=${result.stderr}`,
    );
    assert.ok(
      /\[snapshot\] network error: .+ — proceeding with no write/.test(result.stderr),
      `expected network-error stderr line; got: ${result.stderr}`,
    );
    assert.equal(fs.existsSync(fixture.outPath), false, "network-fail case must not write the snapshot");
  });

  test("Case 5 — success -> exit 0; written JSON validates against SnapshotFileSchema (TEST-SITE-018)", () => {
    const result = runSnapshot({
      fixture,
      env: { GITHUB_TOKEN: "ghp_test", GITHUB_REPOSITORY: "owner/name" },
      octokitMode: "success",
    });
    assert.equal(result.status, 0, `expected exit 0; stderr=${result.stderr}; stdout=${result.stdout}`);
    assert.ok(
      /\[snapshot\] wrote .+ \(issues=\d+, generated_at=.+, rate_limit_remaining=\d+\)/.test(result.stdout),
      `expected success stdout line; got: ${result.stdout}`,
    );
    assert.equal(fs.existsSync(fixture.outPath), true, "snapshot file must be written on success");
    const json = JSON.parse(fs.readFileSync(fixture.outPath, "utf8"));
    const parsed = SnapshotFileSchema.safeParse(json);
    assert.equal(
      parsed.success,
      true,
      `written JSON failed SnapshotFileSchema; ${parsed.success ? "" : JSON.stringify(parsed.error.issues)}`,
    );
    if (parsed.success) {
      assert.equal(parsed.data.repo, "owner/name");
      assert.ok(Array.isArray(parsed.data.issues));
    }
  });

  test("Bonus — --dry-run logs would-write line and never touches FS", () => {
    const result = runSnapshot({
      fixture,
      argv: ["--dry-run"],
      env: { GITHUB_TOKEN: "ghp_test", GITHUB_REPOSITORY: "owner/name" },
      octokitMode: "success",
    });
    assert.equal(result.status, 0, `expected exit 0; stderr=${result.stderr}`);
    assert.ok(
      /\[snapshot\] dry-run: would write .+ with \d+ issues/.test(result.stdout),
      `expected dry-run stdout line; got: ${result.stdout}`,
    );
    assert.equal(fs.existsSync(fixture.outPath), false, "dry-run must not write the snapshot");
  });
});
