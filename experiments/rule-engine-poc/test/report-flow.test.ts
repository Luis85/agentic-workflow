// Integration tests for the report.ts / validate-cli.ts CLIs covering
// the prompt-extraction binding (research/12 S2-2) and the
// --skip-validate stderr warning (research/12 S2-3).
//
// We drive the actual CLIs via spawnSync so the test exercises the same
// code path operators see. Each test sets up a tmpdir with a minimal
// config + rules + flag schema + target source file, then runs the CLI
// and asserts on stdout/stderr/exit-code.

import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "..");
const reportEntry = join(repoRoot, "src", "report.ts");
const validateEntry = join(repoRoot, "src", "validate-cli.ts");

interface Workspace {
  dir: string;
  configPath: string;
  promptsDir: string;
  extractionsDir: string;
  sourcePath: string;
}

const MINIMAL_RULES_YAML = `# Minimal rule set for binding tests.
- id: ci-green-progresses
  description: CI green -> ready.
  stage: any
  priority: 10
  when:
    all:
      - flag: ci_passing
        eq: true
  then:
    verdict: ready-to-progress
    weight: 10
    actions: []
  tags: [test]
`;

const MINIMAL_SCHEMA_YAML = `ci_passing:
  type: boolean
  description: ci is green
  example: true
`;

function setupWorkspace(): Workspace {
  const dir = mkdtempSync(join(tmpdir(), "rep-poc-flow-"));
  const promptsDir = join(dir, "prompts");
  const extractionsDir = join(dir, "extractions");
  const reportsDir = join(dir, "reports");
  const rulesDir = join(dir, "rules");
  const sourceDir = join(dir, "src-target");
  mkdirSync(promptsDir);
  mkdirSync(extractionsDir);
  mkdirSync(reportsDir);
  mkdirSync(rulesDir);
  mkdirSync(sourceDir);
  writeFileSync(join(rulesDir, "rules.yaml"), MINIMAL_RULES_YAML, "utf8");
  writeFileSync(join(rulesDir, "schema.yaml"), MINIMAL_SCHEMA_YAML, "utf8");
  const sourcePath = join(sourceDir, "spec.md");
  writeFileSync(sourcePath, "# Spec\n\nFeature notes.\n", "utf8");

  const configBody = {
    rules: "rules/rules.yaml",
    flagSchema: "rules/schema.yaml",
    promptsDir: "prompts",
    extractionsDir: "extractions",
    reportsDir: "reports",
    openBrowser: false,
    targets: [
      {
        id: "alpha",
        label: "Alpha",
        paths: ["src-target"],
      },
    ],
  };
  const configPath = join(dir, "rule-engine.config.json");
  writeFileSync(configPath, JSON.stringify(configBody, null, 2), "utf8");
  return { dir, configPath, promptsDir, extractionsDir, sourcePath };
}

function runCli(
  entry: string,
  args: string[],
  cwd: string,
): { status: number | null; stdout: string; stderr: string } {
  const r = spawnSync("npx", ["tsx", entry, ...args], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  });
  return {
    status: r.status,
    stdout: r.stdout ?? "",
    stderr: r.stderr ?? "",
  };
}

function writeExtraction(ws: Workspace, body: Record<string, unknown>): void {
  writeFileSync(
    join(ws.extractionsDir, "alpha.json"),
    JSON.stringify(body),
    "utf8",
  );
}

function writePrompt(ws: Workspace): void {
  // Body content does not matter for the binding decision — only the
  // presence of the file does. Hash is recomputed from source on every
  // run, not read from this file.
  writeFileSync(
    join(ws.promptsDir, "alpha.md"),
    "# extraction prompt for alpha\n",
    "utf8",
  );
}

describe("report-flow: prompt-extraction binding tied to prompt file presence", () => {
  it("fails validation when prompt file exists and extraction omits __prompt_hash", () => {
    const ws = setupWorkspace();
    writePrompt(ws);
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(reportEntry, ["--config", ws.configPath, "--quiet"], ws.dir);
    expect(r.status).toBe(2);
    expect(r.stderr).toMatch(/missing-prompt-hash/);
  }, 30_000);

  it("fails validation when prompt file exists and __prompt_hash is stale", () => {
    const ws = setupWorkspace();
    writePrompt(ws);
    writeExtraction(ws, { ci_passing: true, __prompt_hash: "stale-value" });

    const r = runCli(reportEntry, ["--config", ws.configPath, "--quiet"], ws.dir);
    expect(r.status).toBe(2);
    expect(r.stderr).toMatch(/stale-extraction/);
  }, 30_000);

  it("does NOT require __prompt_hash when prompt file is absent (fixture flow)", () => {
    const ws = setupWorkspace();
    // No writePrompt(ws) — single-shot / fixture flow.
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(reportEntry, ["--config", ws.configPath, "--quiet"], ws.dir);
    expect(r.status).toBe(0);
    expect(r.stderr).not.toMatch(/missing-prompt-hash/);
  }, 30_000);

  it("validate CLI also requires __prompt_hash when prompt file exists", () => {
    const ws = setupWorkspace();
    writePrompt(ws);
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(validateEntry, ["--config", ws.configPath], ws.dir);
    expect(r.status).toBe(1);
    expect(r.stdout + r.stderr).toMatch(/missing-prompt-hash/);
  }, 30_000);

  it("validate CLI skips hash check when prompt file is absent", () => {
    const ws = setupWorkspace();
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(validateEntry, ["--config", ws.configPath], ws.dir);
    expect(r.status).toBe(0);
    expect(r.stdout + r.stderr).not.toMatch(/missing-prompt-hash/);
  }, 30_000);

  it("operator deleting only the sidecar does NOT disable the staleness check", () => {
    // Reproduce the bypass the reviewer flagged: prompt file is still
    // present, sidecar is missing (or never existed). Validation MUST
    // still recompute and require the hash.
    const ws = setupWorkspace();
    writePrompt(ws);
    // No sidecar at all.
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(reportEntry, ["--config", ws.configPath, "--quiet"], ws.dir);
    expect(r.status).toBe(2);
    expect(r.stderr).toMatch(/missing-prompt-hash/);
  }, 30_000);
});

describe("report-flow: --skip-validate stderr warning", () => {
  it("prints a loud warning on stderr when --skip-validate is set", () => {
    const ws = setupWorkspace();
    writePrompt(ws);
    // Extraction would otherwise fail (no __prompt_hash) but
    // --skip-validate is supposed to bypass validation entirely.
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(
      reportEntry,
      ["--config", ws.configPath, "--quiet", "--skip-validate"],
      ws.dir,
    );
    expect(r.stderr).toContain(
      "[report] WARNING: --skip-validate is set for 'alpha'; validation gate disabled. This is for debugging only.",
    );
    // Report still emits successfully despite the missing hash.
    expect(r.status).toBe(0);
  }, 30_000);

  it("does NOT print the skip-validate warning when the flag is absent", () => {
    const ws = setupWorkspace();
    // No prompt file -> validation runs but passes without hash binding.
    writeExtraction(ws, { ci_passing: true });

    const r = runCli(reportEntry, ["--config", ws.configPath, "--quiet"], ws.dir);
    expect(r.stderr).not.toContain("--skip-validate is set");
    expect(r.status).toBe(0);
  }, 30_000);
});
