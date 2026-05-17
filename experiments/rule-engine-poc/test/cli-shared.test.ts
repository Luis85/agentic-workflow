// Unit tests for the shared CLI scaffolding extracted from
// plan.ts / report.ts / validate-cli.ts.

import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  loadCliBaseContext,
  loadExtractionForTarget,
  parseStandardArgs,
  selectTargets,
  takeFlag,
  takeOpt,
} from "../src/cli-shared.js";

const MINIMAL_RULES_YAML = `- id: ci-green-progresses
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

interface MiniWorkspace {
  dir: string;
  configPath: string;
}

function setupMiniWorkspace(): MiniWorkspace {
  const dir = mkdtempSync(join(tmpdir(), "cli-shared-"));
  mkdirSync(join(dir, "prompts"));
  mkdirSync(join(dir, "extractions"));
  mkdirSync(join(dir, "reports"));
  mkdirSync(join(dir, "rules"));
  mkdirSync(join(dir, "src-target"));
  writeFileSync(join(dir, "rules", "rules.yaml"), MINIMAL_RULES_YAML, "utf8");
  writeFileSync(join(dir, "rules", "schema.yaml"), MINIMAL_SCHEMA_YAML, "utf8");
  writeFileSync(join(dir, "src-target", "spec.md"), "# Spec\n", "utf8");
  const configPath = join(dir, "rule-engine.config.json");
  writeFileSync(
    configPath,
    JSON.stringify(
      {
        rules: "rules/rules.yaml",
        flagSchema: "rules/schema.yaml",
        promptsDir: "prompts",
        extractionsDir: "extractions",
        reportsDir: "reports",
        openBrowser: false,
        targets: [
          { id: "alpha", label: "Alpha", paths: ["src-target"] },
          { id: "beta", label: "Beta", paths: ["src-target"] },
        ],
      },
      null,
      2,
    ),
    "utf8",
  );
  return { dir, configPath };
}

describe("takeOpt", () => {
  it("returns the value after the flag and removes both from argv", () => {
    const argv = ["--config", "foo.json", "--other"];
    expect(takeOpt(argv, "--config")).toBe("foo.json");
    expect(argv).toEqual(["--other"]);
  });

  it("returns undefined and leaves argv untouched when flag is absent", () => {
    const argv = ["--other", "x"];
    expect(takeOpt(argv, "--config")).toBeUndefined();
    expect(argv).toEqual(["--other", "x"]);
  });

  it("throws when the flag is present but no value follows", () => {
    const argv = ["--target"];
    expect(() => takeOpt(argv, "--target")).toThrow(/Missing value for option '--target'/);
  });

  it("throws when the next argv entry is another flag", () => {
    const argv = ["--target", "--quiet"];
    expect(() => takeOpt(argv, "--target")).toThrow(/Missing value for option '--target'/);
  });
});

describe("takeFlag", () => {
  it("returns true and removes the flag when present", () => {
    const argv = ["--quiet", "--config", "x"];
    expect(takeFlag(argv, "--quiet")).toBe(true);
    expect(argv).toEqual(["--config", "x"]);
  });

  it("returns false and leaves argv untouched when absent", () => {
    const argv = ["--config", "x"];
    expect(takeFlag(argv, "--quiet")).toBe(false);
    expect(argv).toEqual(["--config", "x"]);
  });
});

describe("parseStandardArgs", () => {
  it("pulls --config, --target, --quiet and returns remaining argv", () => {
    const argv = [
      "--config",
      "my.json",
      "--target",
      "alpha",
      "--quiet",
      "--extra",
      "x",
    ];
    const r = parseStandardArgs(argv);
    expect(r.configPath).toBe("my.json");
    expect(r.targetFilter).toBe("alpha");
    expect(r.quiet).toBe(true);
    expect(r.remaining).toEqual(["--extra", "x"]);
  });

  it("defaults configPath when --config is absent", () => {
    const r = parseStandardArgs([]);
    expect(r.configPath).toBe("rule-engine.config.json");
    expect(r.targetFilter).toBeUndefined();
    expect(r.quiet).toBe(false);
    expect(r.remaining).toEqual([]);
  });
});

describe("selectTargets", () => {
  it("returns all targets when no filter is given", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    const out = selectTargets(ctx.config);
    expect(out.map((t) => t.id)).toEqual(["alpha", "beta"]);
  });

  it("returns a single target when filter matches", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    const out = selectTargets(ctx.config, "beta");
    expect(out.map((t) => t.id)).toEqual(["beta"]);
  });

  it("throws on unknown target id", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    expect(() => selectTargets(ctx.config, "ghost")).toThrow(
      /Target 'ghost' not found/,
    );
  });
});

describe("loadExtractionForTarget", () => {
  it("returns ok with flags and computed hash when prompt file is present", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    writeFileSync(
      join(ws.dir, "extractions", "alpha.json"),
      JSON.stringify({ ci_passing: true }),
      "utf8",
    );
    writeFileSync(
      join(ws.dir, "prompts", "alpha.md"),
      "# prompt body\n",
      "utf8",
    );

    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("ok");
    if (result.kind !== "ok") return;
    expect(result.flags).toEqual({ ci_passing: true });
    expect(result.promptFileExists).toBe(true);
    expect(typeof result.expectedPromptHash).toBe("string");
    expect(result.expectedPromptHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("returns ok with undefined hash when no prompt file (fixture flow)", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    writeFileSync(
      join(ws.dir, "extractions", "alpha.json"),
      JSON.stringify({ ci_passing: true }),
      "utf8",
    );
    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("ok");
    if (result.kind !== "ok") return;
    expect(result.promptFileExists).toBe(false);
    expect(result.expectedPromptHash).toBeUndefined();
  });

  it("returns missing when extraction file does not exist", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("missing");
  });

  it("returns invalid-json when extraction is not valid JSON", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    writeFileSync(
      join(ws.dir, "extractions", "alpha.json"),
      "{ not json",
      "utf8",
    );
    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("invalid-json");
  });

  it("returns non-object when extraction is a JSON array", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    writeFileSync(
      join(ws.dir, "extractions", "alpha.json"),
      JSON.stringify([1, 2, 3]),
      "utf8",
    );
    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("non-object");
    if (result.kind !== "non-object") return;
    expect(result.got).toBe("array");
  });

  it("returns non-object when extraction is JSON null", () => {
    const ws = setupMiniWorkspace();
    const ctx = loadCliBaseContext(ws.configPath);
    writeFileSync(
      join(ws.dir, "extractions", "alpha.json"),
      "null",
      "utf8",
    );
    const result = loadExtractionForTarget(ctx.config.targets[0]!, ctx);
    expect(result.kind).toBe("non-object");
    if (result.kind !== "non-object") return;
    expect(result.got).toBe("null");
  });
});
