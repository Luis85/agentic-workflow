import { test, expect } from "vitest";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  EXPECTED_PACKAGE_FILES,
  EXPECTED_PACKAGE_NAME,
  EXPECTED_PACKAGE_REGISTRY,
  EXPECTED_PACKAGE_REPOSITORY,
  RELEASE_READINESS_DIAGNOSTIC_CODES,
  RELEASE_READINESS_WARNING_CODES,
  checkReleaseReadiness,
  checkRepoImmutableSetting,
  parseReleaseReadinessArgs,
  type GitHubInterface,
  type GitInterface,
  type QualitySignals,
} from "../../scripts/lib/release-readiness.js";
import { RELEASE_PACKAGE_DIAGNOSTIC_CODES } from "../../scripts/lib/release-package-contract.js";

const SCRIPT_PATH = fileURLToPath(
  new URL("../../scripts/check-release-readiness.ts", import.meta.url),
);

// Resolve `tsx` to an absolute file URL once so spawnSync can invoke the CLI
// from any working directory — bare `--import tsx` would resolve relative to
// the spawned child's cwd and fail when cwd is outside the repo (the case the
// CWD regression test deliberately exercises).
const TSX_LOADER_URL = import.meta.resolve("tsx");

interface RunCliOptions {
  env?: NodeJS.ProcessEnv;
  cwd?: string;
}

function runCli(args: readonly string[], opts: RunCliOptions = {}) {
  return spawnSync(
    process.execPath,
    ["--import", TSX_LOADER_URL, SCRIPT_PATH, ...args],
    {
      encoding: "utf8",
      windowsHide: true,
      env: { ...process.env, ...(opts.env ?? {}) },
      cwd: opts.cwd,
    },
  );
}

const VERSION = "0.5.0";
const TAG_SHA = "0123456789abcdef0123456789abcdef01234567";

const VALID_PACKAGE_JSON = {
  name: EXPECTED_PACKAGE_NAME,
  version: VERSION,
  publishConfig: { registry: EXPECTED_PACKAGE_REGISTRY },
  repository: EXPECTED_PACKAGE_REPOSITORY,
  files: [...EXPECTED_PACKAGE_FILES],
};

const VALID_RELEASE_YML = `
changelog:
  exclude:
    labels:
      - release
      - chore-release
    authors:
      - dependabot
  categories:
    - title: Features
      labels: [feat]
    - title: Bug Fixes
      labels: [fix]
    - title: Other Changes
      labels: ["*"]
`;

const VALID_RELEASE_WORKFLOW = `
name: Release
on:
  workflow_dispatch:
    inputs:
      version:
        required: true
permissions:
  contents: write
  attestations: write
  id-token: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - run: echo release
`;

const VALID_CHANGELOG = `# Changelog

## [v${VERSION}] — 2026-05-04

### Added
- v0.5 release readiness check.
`;

const GREEN_QUALITY: QualitySignals = {
  ciStatus: "green",
  validationStatus: "green",
  openBlockers: 0,
  openClarifications: 0,
  maturityLevel: 4,
};

const STUB_GIT: GitInterface = {
  resolveRef(ref) {
    if (ref === `v${VERSION}`) return TAG_SHA;
    if (ref === "refs/heads/main" || ref === "main") return TAG_SHA;
    return null;
  },
  firstParentChain(ref) {
    if (ref === "refs/heads/main" || ref === "main") return [TAG_SHA];
    return null;
  },
};

interface FixtureOverrides {
  packageJson?: unknown;
  changelog?: string | null;
  releaseYml?: string | null;
  releaseWorkflow?: string | null;
  pluginManifest?: unknown;
}

const VALID_PLUGIN_MANIFEST = {
  name: "specorator",
  version: VERSION,
  description: "Spec-driven agentic software development workflow for Claude Code.",
  author: { name: "Luis Mendez" },
  repository: "https://github.com/Luis85/agentic-workflow",
  license: "MIT",
};

function createFixture(overrides: FixtureOverrides = {}): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "release-readiness-"));
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify(overrides.packageJson ?? VALID_PACKAGE_JSON, null, 2),
  );
  if (overrides.changelog !== null) {
    fs.writeFileSync(path.join(dir, "CHANGELOG.md"), overrides.changelog ?? VALID_CHANGELOG);
  }
  fs.mkdirSync(path.join(dir, ".github", "workflows"), { recursive: true });
  if (overrides.releaseYml !== null) {
    fs.writeFileSync(path.join(dir, ".github", "release.yml"), overrides.releaseYml ?? VALID_RELEASE_YML);
  }
  if (overrides.releaseWorkflow !== null) {
    fs.writeFileSync(
      path.join(dir, ".github", "workflows", "release.yml"),
      overrides.releaseWorkflow ?? VALID_RELEASE_WORKFLOW,
    );
  }
  if (overrides.pluginManifest !== null) {
    const pluginManifestDir = path.join(dir, "claude-plugin", "specorator", ".claude-plugin");
    fs.mkdirSync(pluginManifestDir, { recursive: true });
    fs.writeFileSync(
      path.join(pluginManifestDir, "plugin.json"),
      JSON.stringify(overrides.pluginManifest ?? VALID_PLUGIN_MANIFEST, null, 2),
    );
  }
  return dir;
}

function cleanup(dir: string): void {
  fs.rmSync(dir, { recursive: true, force: true });
}

function run(repoRoot: string, archive?: string, signals: QualitySignals = GREEN_QUALITY) {
  return checkReleaseReadiness({
    version: VERSION,
    repoRoot,
    archive,
    git: STUB_GIT,
    qualitySignals: signals,
  });
}

test("Scenario 1 — valid release passes with no diagnostics", () => {
  const repoRoot = createFixture();
  try {
    const report = run(repoRoot);
    expect(report.diagnostics, `expected zero diagnostics, got: ${JSON.stringify(report.diagnostics, null, 2)}`).toEqual([]);
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 2 — missing CHANGELOG entry fails with stable diagnostic", () => {
  const repoRoot = createFixture({ changelog: "# Changelog\n\n## [v0.4.0] — 2026-04-01\n" });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ChangelogMissing,
    );
    expect(d).toBeTruthy();
    expect(d!.message).toMatch(/\[v0\.5\.0\]/);
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 2b — absent CHANGELOG.md file also fails with the same code", () => {
  const repoRoot = createFixture({ changelog: null });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ChangelogMissing,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 3 — missing lifecycle release notes fails with stable diagnostic", () => {
  const repoRoot = createFixture({ releaseYml: null });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ReleaseNotesMissing,
    );
    expect(d).toBeTruthy();
    expect(d!.path).toBe(".github/release.yml");
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 3b — release.yml missing changelog block fails ReleaseNotesShape", () => {
  const repoRoot = createFixture({ releaseYml: "# empty\n" });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ReleaseNotesShape,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 3c — release.yml `exclude: {}` fails ReleaseNotesShape (Codex round-3 P2)", () => {
  // T-V05-003 contract requires both `exclude.labels` and `exclude.authors`
  // arrays so generated release notes filter maintenance/bot entries.
  // Previously, `exclude: {}` passed because only the block's existence was
  // checked.
  const releaseYml = `
changelog:
  exclude: {}
  categories:
    - title: Features
      labels: [feat]
`;
  const repoRoot = createFixture({ releaseYml });
  try {
    const report = run(repoRoot);
    const labels = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ReleaseNotesShape &&
        /changelog\.exclude\.labels/.test(x.message),
    );
    const authors = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.ReleaseNotesShape &&
        /changelog\.exclude\.authors/.test(x.message),
    );
    expect(labels).toBeTruthy();
    expect(authors).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4 — package metadata drift fails per drifting field", () => {
  const repoRoot = createFixture({
    packageJson: {
      name: "@someone-else/agentic-workflow",
      version: VERSION,
      publishConfig: { registry: "https://npm.pkg.github.com" },
      repository: "https://github.com/someone-else/agentic-workflow",
      files: [...EXPECTED_PACKAGE_FILES],
    },
  });
  try {
    const report = run(repoRoot);
    const codes = new Set(report.diagnostics.map((d) => d.code));
    expect(codes.has(RELEASE_READINESS_DIAGNOSTIC_CODES.PkgName)).toBeTruthy();
    expect(codes.has(RELEASE_READINESS_DIAGNOSTIC_CODES.PkgRegistry)).toBeTruthy();
    expect(codes.has(RELEASE_READINESS_DIAGNOSTIC_CODES.PkgRepository)).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4d — missing entries in package.json#files fail PkgFiles (Codex round-3 P1)", () => {
  // Codex round-3 P1 on PR #158: previously, any non-empty `files` array was
  // accepted because the CLI did not pass `expectedPackageFiles`. The lib
  // now defaults to EXPECTED_PACKAGE_FILES (derived from
  // package-contract.md §3) so a `files` array missing required shipping
  // paths fails readiness.
  const repoRoot = createFixture({
    packageJson: {
      ...VALID_PACKAGE_JSON,
      files: ["README.md"], // only README.md — most contract entries missing
    },
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.PkgFiles,
    );
    expect(d).toBeTruthy();
    expect(d!.message).toMatch(/missing required entries/);
    expect(d!.message).toMatch(/scripts\//);
    expect(d!.message).toMatch(/templates\//);
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4b — empty package.json#files fails PkgFiles", () => {
  const repoRoot = createFixture({
    packageJson: { ...VALID_PACKAGE_JSON, files: [] },
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.PkgFiles,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4c — version mismatch fails Version code", () => {
  const repoRoot = createFixture({
    packageJson: { ...VALID_PACKAGE_JSON, version: "0.4.9" },
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.Version,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4e — plugin manifest version drift fails PluginVersion code", () => {
  const repoRoot = createFixture({
    pluginManifest: { ...VALID_PLUGIN_MANIFEST, version: "0.4.9" },
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.PluginVersion,
    );
    expect(d).toBeTruthy();
    expect(d!.message).toMatch(/run npm run build:claude-plugin/);
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 4f — missing plugin manifest fails PluginManifestMissing code", () => {
  const repoRoot = createFixture({ pluginManifest: null });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.PluginManifestMissing,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5 — unsafe workflow permissions fail with stable diagnostic", () => {
  const unsafeWorkflow = `
name: Release
on: workflow_dispatch
permissions:
  contents: write
  packages: write
  attestations: write
  actions: write
  id-token: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - run: echo release
`;
  const repoRoot = createFixture({ releaseWorkflow: unsafeWorkflow });
  try {
    const report = run(repoRoot);
    const perms = report.diagnostics.filter(
      (d) => d.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowPermissions,
    );
    expect(perms.length >= 1).toBeTruthy();
    expect(perms.some((d) => /actions/.test(d.message))).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5b — `permissions: write-all` fails", () => {
  const repoRoot = createFixture({
    releaseWorkflow: `
name: Release
on: workflow_dispatch
permissions: write-all
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - run: echo release
`,
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowPermissions,
    );
    expect(d).toBeTruthy();
    expect(d!.message).toMatch(/write-all/);
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5f — `packages: write` is no longer permitted (ADR-0040)", () => {
  // After migrating to npmjs.com trusted publishing, `packages: write` is not
  // needed. Any workflow that still declares it must fail readiness.
  const repoRoot = createFixture({
    releaseWorkflow: `
name: Release
on: workflow_dispatch
permissions:
  contents: write
  packages: write
  attestations: write
  id-token: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - run: echo release
`,
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowPermissions &&
        /packages/.test(x.message),
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5d — job-level permissions widen scope fails (Codex round-3 P1)", () => {
  // GitHub Actions applies job-level permissions after workflow-level, so a
  // compliant top-level can be widened by a job override. Layer 1 must scan
  // `jobs.<job>.permissions` to catch this.
  const widenedJob = `
name: Release
on: workflow_dispatch
permissions:
  contents: write
  attestations: write
  id-token: write
jobs:
  release:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      attestations: write
      id-token: write
      actions: write
    steps:
      - run: echo release
`;
  const repoRoot = createFixture({ releaseWorkflow: widenedJob });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowPermissions &&
        /jobs\.release\.permissions\.actions/.test(x.message),
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5e — job-level `permissions: write-all` fails (Codex round-3 P1)", () => {
  const repoRoot = createFixture({
    releaseWorkflow: `
name: Release
on: workflow_dispatch
permissions:
  contents: write
  attestations: write
  id-token: write
jobs:
  release:
    runs-on: ubuntu-latest
    permissions: write-all
    steps:
      - run: echo release
`,
  });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowPermissions &&
        /jobs\.release\.permissions: write-all/.test(x.message),
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 5c — workflow file absent fails WorkflowMissing", () => {
  const repoRoot = createFixture({ releaseWorkflow: null });
  try {
    const report = run(repoRoot);
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.WorkflowMissing,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("Scenario 6 — fresh-surface composition surfaces RELEASE_PKG_* unchanged", () => {
  const repoRoot = createFixture();
  const archive = fs.mkdtempSync(path.join(os.tmpdir(), "release-readiness-archive-"));
  try {
    // Stub template (precondition for assertion 3)
    fs.mkdirSync(path.join(archive, "templates"), { recursive: true });
    fs.writeFileSync(
      path.join(archive, "templates", "release-package-stub.md"),
      "stub template body",
    );
    // Numbered ADR — violates assertion 1
    fs.mkdirSync(path.join(archive, "docs", "adr"), { recursive: true });
    fs.writeFileSync(
      path.join(archive, "docs", "adr", "0099-leaked.md"),
      "# leaked ADR\n",
    );
    // Built-up doc that ADR README would need — violates assertion 3
    fs.writeFileSync(
      path.join(archive, "docs", "adr", "README.md"),
      "# ADR Index\n\nbuilt-up content with no TODO marker\n",
    );
    // Per-feature spec — violates assertion 2
    fs.mkdirSync(path.join(archive, "specs", "version-x"), { recursive: true });
    fs.writeFileSync(path.join(archive, "specs", "version-x", "tasks.md"), "# tasks\n");

    const report = run(repoRoot, archive);

    const codes = new Set(report.diagnostics.map((d) => d.code));
    expect(codes.has(RELEASE_PACKAGE_DIAGNOSTIC_CODES.Adr)).toBeTruthy();
    expect(codes.has(RELEASE_PACKAGE_DIAGNOSTIC_CODES.Intake)).toBeTruthy();
    expect(codes.has(RELEASE_PACKAGE_DIAGNOSTIC_CODES.DocStub)).toBeTruthy();
    expect(report.freshSurface).toBeTruthy();
    expect(report.freshSurface!.archive).toBe(archive);
  } finally {
    cleanup(archive);
    cleanup(repoRoot);
  }
});

test("quality signals: missing signals fail closed with Quality code", () => {
  const repoRoot = createFixture();
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: STUB_GIT,
      qualitySignals: undefined,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.Quality,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("quality signals: red CI status fails Quality", () => {
  const repoRoot = createFixture();
  try {
    const report = run(repoRoot, undefined, { ...GREEN_QUALITY, ciStatus: "red" });
    const d = report.diagnostics.find(
      (x) =>
        x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.Quality && /CI status/.test(x.message),
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("quality signals: explicit operator waiver bypasses Quality assertions", () => {
  const repoRoot = createFixture();
  try {
    const report = run(repoRoot, undefined, {
      ...GREEN_QUALITY,
      ciStatus: "red",
      validationStatus: "red",
      openBlockers: 5,
      maturityLevel: 0,
      waiver: "release-operator: rolling forward despite known issues",
    });
    const quality = report.diagnostics.filter(
      (d) => d.code === RELEASE_READINESS_DIAGNOSTIC_CODES.Quality,
    );
    expect(quality.length, "waiver must suppress Quality diagnostics").toBe(0);
  } finally {
    cleanup(repoRoot);
  }
});

test("tag readiness: missing tag fails TagMissing", () => {
  const repoRoot = createFixture();
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: { resolveRef: () => null, firstParentChain: () => null },
      qualitySignals: GREEN_QUALITY,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.TagMissing,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("tag readiness: tag SHA off `main` first-parent chain fails TagNotAtMain", () => {
  const repoRoot = createFixture();
  const TAG = "a".repeat(40);
  const HEAD = "b".repeat(40);
  const ANCESTOR = "c".repeat(40);
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: {
        resolveRef(ref) {
          if (ref === `v${VERSION}`) return TAG;
          if (ref === "refs/heads/main" || ref === "main") return HEAD;
          return null;
        },
        firstParentChain(ref) {
          // `main` first-parent ancestry omits the tag SHA — covers the
          // "tag on a feature-branch tip merged via a PR" case where the
          // tag is reachable via the second-parent edge but never lands on
          // main proper.
          if (ref === "refs/heads/main" || ref === "main") return [HEAD, ANCESTOR];
          return null;
        },
      },
      qualitySignals: GREEN_QUALITY,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.TagNotAtMain,
    );
    expect(d).toBeTruthy();
    expect(d!.message, "diagnostic message should explain the first-parent semantics").toMatch(/first-parent history/);
  } finally {
    cleanup(repoRoot);
  }
});

test("tag readiness: tag SHA on `main` first-parent ancestry (not at HEAD) passes — #233 prevention F", () => {
  const repoRoot = createFixture();
  const HEAD = "b".repeat(40);
  const TAG = "a".repeat(40);
  const ANCESTOR = "c".repeat(40);
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: {
        resolveRef(ref) {
          if (ref === `v${VERSION}`) return TAG;
          if (ref === "refs/heads/main" || ref === "main") return HEAD;
          return null;
        },
        firstParentChain(ref) {
          // `main` first-parent: HEAD → TAG → ANCESTOR. Tag is on chain,
          // but main has advanced past it. Strict-HEAD reading would
          // reject; first-parent-history reading accepts (ADR-0020 says
          // "tag is reachable from main", not "tag is at HEAD").
          if (ref === "refs/heads/main" || ref === "main") return [HEAD, TAG, ANCESTOR];
          return null;
        },
      },
      qualitySignals: GREEN_QUALITY,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.TagNotAtMain,
    );
    expect(d, "TagNotAtMain must not fire when tag is on main first-parent ancestry — #233 prevention F").toBe(undefined);
  } finally {
    cleanup(repoRoot);
  }
});

test("tag readiness: unresolvable first-parent chain fails TagNotAtMain", () => {
  const repoRoot = createFixture();
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: {
        resolveRef(ref) {
          if (ref === `v${VERSION}`) return TAG_SHA;
          if (ref === "refs/heads/main" || ref === "main") return TAG_SHA;
          return null;
        },
        firstParentChain: () => null,
      },
      qualitySignals: GREEN_QUALITY,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.TagNotAtMain,
    );
    expect(d).toBeTruthy();
  } finally {
    cleanup(repoRoot);
  }
});

test("tag readiness: workflow runner with no local main but origin/main present passes — release.yml dispatch path", () => {
  // The release workflow checks out the dispatched ref (v<version>), so the
  // runner has `refs/remotes/origin/main` but no `refs/heads/main`. Earlier
  // implementation only consulted `refs/heads/main` / `main` and emitted
  // TAG_NOT_AT_MAIN with "could not resolve refs/heads/main" on every
  // dispatch — surfaced by the v0.6.1 dry-run.
  const repoRoot = createFixture();
  const TAG = "a".repeat(40);
  try {
    const report = checkReleaseReadiness({
      version: VERSION,
      repoRoot,
      git: {
        resolveRef(ref) {
          if (ref === `v${VERSION}`) return TAG;
          if (ref === "refs/remotes/origin/main") return TAG;
          return null; // refs/heads/main and bare `main` absent on workflow runner
        },
        firstParentChain(ref) {
          if (ref === "refs/remotes/origin/main") return [TAG];
          return null;
        },
      },
      qualitySignals: GREEN_QUALITY,
    });
    const d = report.diagnostics.find(
      (x) => x.code === RELEASE_READINESS_DIAGNOSTIC_CODES.TagNotAtMain,
    );
    expect(d, "TagNotAtMain must not fire when origin/main resolves").toBe(undefined);
  } finally {
    cleanup(repoRoot);
  }
});

test("checkRepoImmutableSetting: setting enabled -> emits ImmutableRepo (#233 prevention E)", () => {
  const github: GitHubInterface = { immutableReleasesSetting: () => "enabled" };
  const warnings = checkRepoImmutableSetting(github);
  expect(warnings.length, "expected exactly one warning").toBe(1);
  expect(warnings[0].code).toBe(RELEASE_READINESS_WARNING_CODES.ImmutableRepo);
  expect(warnings[0].message).toMatch(/ENABLED/);
  expect(warnings[0].message).toMatch(/tag/);
});

test("checkRepoImmutableSetting: setting disabled -> no warning", () => {
  const github: GitHubInterface = { immutableReleasesSetting: () => "disabled" };
  expect(checkRepoImmutableSetting(github)).toEqual([]);
});

test("checkRepoImmutableSetting: probe denied (401/403) -> emits distinct ImmutableProbeDenied (Codex P2 round 4)", () => {
  // Round-3 coerced 401/403 to enabled which created a persistent false
  // positive against repos where the workflow token cannot read the
  // endpoint — operators saw "ENABLED" every dispatch even when the
  // setting was off. Distinct code lets the operator tell "confirmed on"
  // from "could not verify".
  const github: GitHubInterface = { immutableReleasesSetting: () => "denied" };
  const warnings = checkRepoImmutableSetting(github);
  expect(warnings.length, "expected exactly one warning for denied probe").toBe(1);
  expect(warnings[0].code).toBe(RELEASE_READINESS_WARNING_CODES.ImmutableProbeDenied);
  expect(warnings[0].message).toMatch(/Could not verify/);
  expect(warnings[0].message).toMatch(/401\/403/);
});

test("checkRepoImmutableSetting: probe unknown (network / parse error) -> no warning, fail-quiet", () => {
  const github: GitHubInterface = { immutableReleasesSetting: () => "unknown" };
  expect(checkRepoImmutableSetting(github), "unknown result must NOT emit a warning — the probe is informational and a missing signal must not block dispatch").toEqual([]);
});

test("parseReleaseReadinessArgs accepts --version and --archive in argv and env", () => {
  expect(parseReleaseReadinessArgs(["--version", "0.5.0", "--archive", "/tmp/pkg"], {})).toEqual({
    kind: "args",
    version: "0.5.0",
    versionSource: "argv",
    archive: "/tmp/pkg",
    archiveSource: "argv",
  });
  expect(parseReleaseReadinessArgs(["--version=0.5.0"], {})).toEqual({
    kind: "args",
    version: "0.5.0",
    versionSource: "argv",
  });
  expect(parseReleaseReadinessArgs([], { RELEASE_VERSION: "0.5.0" })).toEqual({
    kind: "args",
    version: "0.5.0",
    versionSource: "env",
  });
});

test("parseReleaseReadinessArgs flags empty --version value (Codex P1 regression)", () => {
  expect(parseReleaseReadinessArgs(["--version"], {})).toEqual({
    kind: "argv-empty",
    rawFlag: "--version",
  });
  expect(parseReleaseReadinessArgs(["--version", ""], {})).toEqual({
    kind: "argv-empty",
    rawFlag: "--version",
  });
  expect(parseReleaseReadinessArgs(["--version", "--archive"], {})).toEqual({
    kind: "argv-empty",
    rawFlag: "--version",
  });
  expect(parseReleaseReadinessArgs(["--version="], {})).toEqual({
    kind: "argv-empty",
    rawFlag: "--version=",
  });
});

test("parseReleaseReadinessArgs returns no version when nothing provided (skip path)", () => {
  const out = parseReleaseReadinessArgs([], {});
  expect(out.kind).toBe("args");
  expect((out as { version?: string }).version).toBe(undefined);
});

test("CLI: archive without version fails closed (Codex P1 PR #158 regression)", () => {
  // Adversary case: release automation passes only `--archive` (or only the
  // RELEASE_PACKAGE_ARCHIVE env). The CLI must NOT silently skip — supplying
  // an archive implies a release context, so readiness must run end-to-end.
  const result = runCli(["--archive", "/nonexistent-archive"], {
    env: {
      RELEASE_VERSION: "",
      RELEASE_PACKAGE_ARCHIVE: "",
    },
  });
  expect(result.status, `expected non-zero exit, got status=${result.status}; stdout=${result.stdout}; stderr=${result.stderr}`).toBe(1);
  expect(result.stderr + result.stdout).toMatch(/RELEASE_READINESS_ARG/);
  expect(result.stderr + result.stdout).toMatch(/`--archive` provided without `--version`/);
});

test("CLI: relative archive path resolves against repoRoot, not caller CWD (Codex P2 PR #158 regression)", () => {
  // Adversary case: caller invokes from a non-repo working directory with a
  // relative archive path. `check-release-package-contents` resolves relative
  // paths against repoRoot; this CLI must do the same so Layer 2 behaviour
  // does not depend on caller CWD.
  //
  // Codex round 2 (PR #158) flagged that the original test inherited the
  // test-process cwd (the repo root), making it pass even if the CLI
  // regressed to `process.cwd()`. The fix passes `cwd: tmpCwd` to spawnSync
  // so the CLI runs from a directory that is NOT the repo root, then asserts
  // the resolved path contains the repo root and is invariant to the cwd.
  const tmpCwd = fs.mkdtempSync(path.join(os.tmpdir(), "release-readiness-cwd-"));
  try {
    const result = runCli(["--version", "0.5.0", "--archive", "./does-not-exist-here"], {
      cwd: tmpCwd,
      env: {
        RELEASE_VERSION: "",
        RELEASE_PACKAGE_ARCHIVE: "",
      },
    });
    const combined = result.stdout + result.stderr;
    expect(result.status, `expected non-zero exit; combined=${combined}`).toBe(1);
    expect(combined).toMatch(/RELEASE_READINESS_ARG/);
    expect(combined).toMatch(/resolved:.*does-not-exist-here/);
    // If the CLI regresses to `process.cwd()`, the resolved path will start
    // with `tmpCwd`. Assert that `tmpCwd` does NOT appear in the diagnostic
    // and that the resolved path is in fact the worktree root + relative path.
    expect(combined, `resolved path must not be relative to caller CWD (${tmpCwd})`).not.toMatch(new RegExp(tmpCwd.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  } finally {
    fs.rmSync(tmpCwd, { recursive: true, force: true });
  }
});
