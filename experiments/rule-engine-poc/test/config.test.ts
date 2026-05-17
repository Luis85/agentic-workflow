import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { findTarget, loadConfig } from "../src/config.js";

function writeTempConfig(body: unknown): string {
  const dir = mkdtempSync(join(tmpdir(), "rep-poc-cfg-"));
  const file = join(dir, "rule-engine.config.json");
  writeFileSync(file, JSON.stringify(body), "utf8");
  return file;
}

const validBody = {
  rules: "rules/quality-gates.yaml",
  flagSchema: "rules/flag-schema.yaml",
  promptsDir: "prompts",
  extractionsDir: "extractions",
  reportsDir: "reports",
  openBrowser: true,
  targets: [
    { id: "alpha", label: "Alpha", paths: ["alpha"] },
    { id: "beta", label: "Beta", paths: ["beta", "shared"] },
  ],
};

describe("loadConfig", () => {
  it("resolves all paths relative to the config file", () => {
    const file = writeTempConfig(validBody);
    const cfg = loadConfig(file);
    expect(cfg.rulesPath.endsWith("rules/quality-gates.yaml")).toBe(true);
    expect(cfg.flagSchemaPath.endsWith("rules/flag-schema.yaml")).toBe(true);
    expect(cfg.targets).toHaveLength(2);
  });

  it("rejects duplicate target ids", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [
        { id: "alpha", label: "A", paths: ["a"] },
        { id: "alpha", label: "B", paths: ["b"] },
      ],
    });
    expect(() => loadConfig(file)).toThrow(/duplicate target id 'alpha'/);
  });

  it("rejects target ids with path separators", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [{ id: "../escape", label: "x", paths: ["a"] }],
    });
    expect(() => loadConfig(file)).toThrow(/safe filename slug/);
  });

  it("rejects target ids starting with non-alphanumeric", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [{ id: "-leading-dash", label: "x", paths: ["a"] }],
    });
    expect(() => loadConfig(file)).toThrow(/safe filename slug/);
  });

  it("rejects case-colliding target ids (case-insensitive filesystem safety)", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [
        { id: "Alpha", label: "A1", paths: ["a"] },
        { id: "alpha", label: "A2", paths: ["b"] },
      ],
    });
    expect(() => loadConfig(file)).toThrow(/case-insensitive collision/);
  });

  it("accepts kebab-case and snake_case target ids", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [
        { id: "kebab-case", label: "k", paths: ["a"] },
        { id: "snake_case", label: "s", paths: ["a"] },
      ],
    });
    expect(() => loadConfig(file)).not.toThrow();
  });

  it("rejects targets with empty paths", () => {
    const file = writeTempConfig({
      ...validBody,
      targets: [{ id: "alpha", label: "A", paths: [] }],
    });
    expect(() => loadConfig(file)).toThrow(/non-empty 'paths' array/);
  });

  it("rejects missing openBrowser", () => {
    const { openBrowser: _, ...rest } = validBody;
    const file = writeTempConfig(rest);
    expect(() => loadConfig(file)).toThrow(/missing required boolean 'openBrowser'/);
  });
});

describe("findTarget", () => {
  it("returns the named target", () => {
    const cfg = loadConfig(writeTempConfig(validBody));
    expect(findTarget(cfg, "beta").label).toBe("Beta");
  });

  it("throws helpfully on unknown id", () => {
    const cfg = loadConfig(writeTempConfig(validBody));
    expect(() => findTarget(cfg, "gamma")).toThrow(/Known targets: alpha, beta/);
  });
});
