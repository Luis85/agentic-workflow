import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { expect, test } from "vitest";
import { fileURLToPath } from "node:url";
import { initProject } from "../../scripts/lib/project-init.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cliScript = path.join(repoRoot, "scripts/cli.ts");
const tsxLoaderUrl = import.meta.resolve("tsx");
const cliArgs = [process.execPath, "--import", tsxLoaderUrl, cliScript] as const;

test("initProject creates a durable shell in an empty directory", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-init-empty-"));
  try {
    const report = initProject({ packageRoot: repoRoot, targetRoot: target });

    expect(fs.existsSync(path.join(target, "AGENTS.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "CLAUDE.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "memory", "constitution.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "docs", "specorator.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "docs", "specorator-plugin-experience-checklist.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "templates", "workflow-state-template.md"))).toBe(true);
    expect(fs.existsSync(path.join(target, "specs"))).toBe(true);
    expect(report.created).toContain("AGENTS.md");
    expect(report.reportPath).toMatch(/^\.specorator\/install-report-/);
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("initProject skips existing files without changing them", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-init-existing-"));
  try {
    fs.writeFileSync(path.join(target, "AGENTS.md"), "# Existing agent policy\n", "utf8");
    fs.mkdirSync(path.join(target, "docs"), { recursive: true });
    fs.writeFileSync(path.join(target, "docs", "specorator.md"), "# Existing docs\n", "utf8");
    fs.writeFileSync(
      path.join(target, "docs", "specorator-plugin-experience-checklist.md"),
      "# Existing checklist\n",
      "utf8",
    );

    const report = initProject({ packageRoot: repoRoot, targetRoot: target });

    expect(fs.readFileSync(path.join(target, "AGENTS.md"), "utf8")).toBe("# Existing agent policy\n");
    expect(fs.readFileSync(path.join(target, "docs", "specorator.md"), "utf8")).toBe("# Existing docs\n");
    expect(fs.readFileSync(path.join(target, "docs", "specorator-plugin-experience-checklist.md"), "utf8")).toBe(
      "# Existing checklist\n",
    );
    expect(report.skipped).toContain("AGENTS.md");
    expect(report.skipped).toContain("docs/specorator.md");
    expect(report.skipped).toContain("docs/specorator-plugin-experience-checklist.md");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli init works from a directory without package.json or git", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(fs.existsSync(path.join(target, "AGENTS.md"))).toBe(true);
    expect(result.stdout).toContain("specorator init: ok");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli init resolves --target relative paths against caller cwd, not package root (Codex P1 #396)", () => {
  // The CLI spawns subcommands with cwd=PACKAGE_ROOT, so a relative `--target`
  // path must resolve against the caller's invocation dir (forwarded via
  // SPECORATOR_TARGET_ROOT), not process.cwd().
  const callerCwd = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-relative-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "init", "--target", "demo"], {
      encoding: "utf8",
      cwd: callerCwd,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    // Created under callerCwd/demo, NOT inside the package install dir
    expect(fs.existsSync(path.join(callerCwd, "demo", "AGENTS.md"))).toBe(true);
  } finally {
    fs.rmSync(callerCwd, { recursive: true, force: true });
  }
});

test("cli doctor reports project anchor failure in a directory without .git or package.json", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-doctor-no-git-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "doctor"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).not.toBe(0);
    const output = result.stdout + result.stderr;
    expect(output).toContain("project anchor");
    expect(output).toContain("git init");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli doctor resolves ancestor .git when run from a subfolder (Codex P2 regression)", () => {
  const ancestor = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-doctor-ancestor-git-"));
  try {
    spawnSync("git", ["init"], { cwd: ancestor, encoding: "utf8" });
    const subdir = path.join(ancestor, "subdir");
    fs.mkdirSync(subdir);

    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", subdir, "doctor"], {
      encoding: "utf8",
      cwd: subdir,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    const output = result.stdout + result.stderr;
    // projectAnchorCheck should pass — the early-exit line must not appear
    expect(output).not.toContain("project anchor missing — fix above before running other checks");
  } finally {
    fs.rmSync(ancestor, { recursive: true, force: true });
  }
}, 30_000);

test("cli init warns about missing git repo when no .git exists", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-no-git-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(result.stderr).toContain("git init");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli init suppresses git warning in --dry-run mode", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-dry-run-git-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init", "--dry-run"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(result.stderr).not.toContain("git init");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli init suppresses git warning when .git already exists", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-with-git-"));
  try {
    fs.mkdirSync(path.join(target, ".git"));
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(result.stderr).not.toContain("git init");
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("cli init suppresses git warning when .git exists in an ancestor directory", () => {
  const ancestor = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-ancestor-git-"));
  try {
    fs.mkdirSync(path.join(ancestor, ".git"));
    const target = path.join(ancestor, "subdir");
    fs.mkdirSync(target, { recursive: true });
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(result.stderr).not.toContain("git init");
  } finally {
    fs.rmSync(ancestor, { recursive: true, force: true });
  }
});

test("cli init dry-run writes the advertised report without creating the project shell", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "specorator-cli-init-dry-run-"));
  try {
    const result = spawnSync(cliArgs[0], [...cliArgs.slice(1), "--cwd", target, "init", "--dry-run"], {
      encoding: "utf8",
      cwd: target,
      env: { ...process.env, SPECORATOR_ROOT: undefined, SPECORATOR_TARGET_ROOT: undefined },
    });

    expect(result.status, `stdout:\n${result.stdout}\nstderr:\n${result.stderr}`).toBe(0);
    expect(fs.existsSync(path.join(target, "AGENTS.md"))).toBe(false);
    const reportLine = result.stdout.split(/\r?\n/).find((line) => line.trim().startsWith("report:"));
    expect(reportLine).toBeTruthy();
    const reportPath = reportLine?.replace(/^\s*report:\s*/, "");
    expect(reportPath).toBeTruthy();
    expect(fs.existsSync(path.join(target, reportPath!))).toBe(true);
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});
