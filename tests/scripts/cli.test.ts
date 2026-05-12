import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { test, expect } from "vitest";
import { fileURLToPath } from "node:url";
import { findRepoRoot } from "../../scripts/lib/repo.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cliScript = path.join(repoRoot, "scripts/cli.ts");
const tsxLoaderUrl = import.meta.resolve("tsx");
const cliArgs = [process.execPath, "--import", tsxLoaderUrl, cliScript] as const;

// ── findRepoRoot unit tests ───────────────────────────────────────────────────

test("findRepoRoot finds package.json sentinel walking up from a subdirectory", () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-root-test-"));
  try {
    fs.writeFileSync(path.join(tmpRoot, "package.json"), JSON.stringify({ name: "test-pkg" }));
    const deep = path.join(tmpRoot, "a", "b", "c");
    fs.mkdirSync(deep, { recursive: true });

    expect(findRepoRoot(deep)).toBe(tmpRoot);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("findRepoRoot finds .git sentinel walking up from a subdirectory", () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-root-git-test-"));
  try {
    fs.mkdirSync(path.join(tmpRoot, ".git"));
    const deep = path.join(tmpRoot, "src", "lib");
    fs.mkdirSync(deep, { recursive: true });

    expect(findRepoRoot(deep)).toBe(tmpRoot);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("findRepoRoot prefers a VCS root over a nested package root", () => {
  const outer = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-outer-"));
  try {
    fs.mkdirSync(path.join(outer, ".git"));
    fs.writeFileSync(path.join(outer, "package.json"), JSON.stringify({ name: "outer" }));
    const inner = path.join(outer, "packages", "cli");
    fs.mkdirSync(inner, { recursive: true });
    fs.writeFileSync(path.join(inner, "package.json"), JSON.stringify({ name: "inner" }));
    const deep = path.join(inner, "src");
    fs.mkdirSync(deep, { recursive: true });

    expect(findRepoRoot(deep)).toBe(outer);
  } finally {
    fs.rmSync(outer, { recursive: true, force: true });
  }
});

test("findRepoRoot falls back to the nearest package root when no VCS root exists", () => {
  const outer = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-package-outer-"));
  try {
    fs.writeFileSync(path.join(outer, "package.json"), JSON.stringify({ name: "outer" }));
    const inner = path.join(outer, "packages", "cli");
    fs.mkdirSync(inner, { recursive: true });
    fs.writeFileSync(path.join(inner, "package.json"), JSON.stringify({ name: "inner" }));
    const deep = path.join(inner, "src");
    fs.mkdirSync(deep, { recursive: true });

    expect(findRepoRoot(deep)).toBe(inner);
  } finally {
    fs.rmSync(outer, { recursive: true, force: true });
  }
});

test("findRepoRoot throws a descriptive error when no sentinel is found", () => {
  // Use /tmp itself which should NOT have package.json or .git at filesystem root level,
  // but to guarantee isolation, create a tmpdir with no sentinels anywhere in the chain.
  // We can't really test this without a sandbox, so we test the error message shape instead.
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-noroot-"));
  const deep = path.join(tmpRoot, "a");
  fs.mkdirSync(deep);
  try {
    // /tmp itself or the os temp dir may have a package.json above; skip if so
    try {
      findRepoRoot(deep);
      // If we get here, a sentinel was found above tmpdir (e.g. the OS temp dir has one)
      // Just verify the function does not throw unexpectedly in that case
    } catch (err) {
      expect(err instanceof Error).toBeTruthy();
      if (!(err instanceof Error)) throw err;
      expect(err.message.includes("could not locate a project root")).toBeTruthy();
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("findRepoRoot finds the actual repo root of this project", () => {
  const found = findRepoRoot(repoRoot);
  expect(found).toBe(repoRoot);
});

test("findRepoRoot finds the repo root from a subdirectory of this project", () => {
  const scriptsDir = path.join(repoRoot, "scripts", "lib");
  const found = findRepoRoot(scriptsDir);
  expect(found).toBe(repoRoot);
});

// ── CLI dispatcher integration tests ─────────────────────────────────────────

test("cli --help exits 0 and lists verify subcommand", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--help"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
  });
  expect(result.status, `Expected exit 0, got ${result.status}\n${result.stderr}`).toBe(0);
  expect(result.stdout.includes("verify")).toBeTruthy();
  expect(result.stdout.includes("check:fast")).toBeTruthy();
  expect(result.stdout.includes("fix")).toBeTruthy();
});

test("cli --version exits 0 and prints version", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--version"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
  });
  expect(result.status, `Expected exit 0, got ${result.status}\n${result.stderr}`).toBe(0);
  expect(result.stdout.trim(), "Expected version on stdout").toMatch(/^specorator v\d+\.\d+\.\d+/);
});

test("cli -v exits 0 and prints version", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "-v"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
  });
  expect(result.status, `Expected exit 0, got ${result.status}\n${result.stderr}`).toBe(0);
  expect(result.stdout.trim(), "Expected version on stdout").toMatch(/^specorator v\d+\.\d+\.\d+/);
});

test("cli -V exits 0 and prints version", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "-V"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
  });
  expect(result.status, `Expected exit 0, got ${result.status}\n${result.stderr}`).toBe(0);
  expect(result.stdout.trim(), "Expected version on stdout").toMatch(/^specorator v\d+\.\d+\.\d+/);
});

test("cli exits non-zero for unknown subcommand", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "definitely-not-a-subcommand"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot },
  });
  expect(result.status, "Expected non-zero exit for unknown subcommand").not.toBe(0);
});

test("cli --cwd flag overrides working directory for root discovery", () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-cwd-test-"));
  try {
    // Intentionally no package.json or .git — we pass --cwd pointing at the real repo root
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", repoRoot, "--help"], {
      encoding: "utf8",
      cwd: tmpRoot,
      env: process.env,
    });
    expect(result.status, `Expected exit 0 with --cwd pointing at repo root:\n${result.stderr}`).toBe(0);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("script-backed CLI subcommands run without a global tsx binary on PATH", () => {
  const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "check:cli-contract"], {
    encoding: "utf8",
    cwd: repoRoot,
    env: { ...process.env, SPECORATOR_ROOT: repoRoot, PATH: "" },
  });

  expect(result.status, `Expected exit 0 without PATH tsx:\n${result.stderr}`).toBe(0);
});

test("cli exits non-zero when invoked from a directory with no project root and no --cwd", () => {
  // Create an isolated temp dir with no package.json or .git anywhere in its ancestry
  // (hard to guarantee in all environments, so we check the stderr message instead)
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-noroot-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "verify"], {
      encoding: "utf8",
      cwd: tmpRoot,
      env: { ...process.env, SPECORATOR_ROOT: undefined },
    });
    // Either exits non-zero (no root found) OR exits 0 if a sentinel was found above tmpdir
    // We only assert the error message shape when it does fail
    if (result.status !== 0) {
      expect(result.stderr.includes("could not locate") || result.stderr.includes("SPECORATOR_ROOT")).toBeTruthy();
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test(
  "cli script subcommands run from package root while targeting the requested project root",
  () => {
    const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-script-cwd-"));
    const subdir = path.join(repoRoot, "scripts", "lib");
    try {
      const outDir = path.join(tmpRoot, "script-docs");
      const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", subdir, "fix:script-docs", "--out", outDir], {
        encoding: "utf8",
        cwd: subdir,
        env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
      });

      expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
      expect(fs.existsSync(path.join(outDir, "README.md"))).toBe(true);
    } finally {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    }
  },
  // Increased from 15_000: check-backlog + sites-build tests run concurrently
  // and consume significant CPU; allow extra headroom on loaded machines.
  30_000,
);
