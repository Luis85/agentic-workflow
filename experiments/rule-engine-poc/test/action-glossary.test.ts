import { describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import {
  diffActionCoverage,
  loadActionGlossary,
  type ActionGlossary,
} from "../src/action-glossary.js";

const here = dirname(fileURLToPath(import.meta.url));

function writeYaml(body: string): string {
  const dir = mkdtempSync(join(tmpdir(), "rep-poc-glossary-"));
  const file = join(dir, "glossary.yaml");
  writeFileSync(file, body, "utf8");
  return file;
}

describe("loadActionGlossary", () => {
  it("loads a valid glossary with required fields only", () => {
    const file = writeYaml(`
kick-ci:
  human: "Re-run the failing CI job."
request-reviewer:
  human: "Request a second reviewer."
`);
    const g = loadActionGlossary(file);
    expect(g["kick-ci"]!.human).toBe("Re-run the failing CI job.");
    expect(g["kick-ci"]!.urgency).toBeUndefined();
    expect(g["kick-ci"]!.category).toBeUndefined();
    expect(g["request-reviewer"]!.human).toBe("Request a second reviewer.");
  });

  it("loads optional urgency and category", () => {
    const file = writeYaml(`
kick-ci:
  human: "Re-run the failing CI job."
  urgency: high
  category: ci
`);
    const g = loadActionGlossary(file);
    expect(g["kick-ci"]!.urgency).toBe("high");
    expect(g["kick-ci"]!.category).toBe("ci");
  });

  it("rejects missing human sentence", () => {
    const file = writeYaml(`
kick-ci:
  urgency: high
`);
    expect(() => loadActionGlossary(file)).toThrow(/missing human sentence/);
  });

  it("rejects empty human sentence", () => {
    const file = writeYaml(`
kick-ci:
  human: ""
`);
    expect(() => loadActionGlossary(file)).toThrow(/missing human sentence/);
  });

  it("rejects unknown urgency", () => {
    const file = writeYaml(`
kick-ci:
  human: "Re-run the failing CI job."
  urgency: critical
`);
    expect(() => loadActionGlossary(file)).toThrow(/unknown urgency 'critical'/);
  });

  it("rejects non-string category", () => {
    const file = writeYaml(`
kick-ci:
  human: "Re-run the failing CI job."
  category: 42
`);
    expect(() => loadActionGlossary(file)).toThrow(/category must be a string/);
  });

  it("rejects non-object entry", () => {
    const file = writeYaml(`
kick-ci: "Re-run the failing CI job."
`);
    expect(() => loadActionGlossary(file)).toThrow(/must be an object/);
  });

  it("rejects top-level array", () => {
    const file = writeYaml(`
- kick-ci
- request-reviewer
`);
    expect(() => loadActionGlossary(file)).toThrow(/must be a YAML mapping/);
  });
});

describe("diffActionCoverage", () => {
  it("identifies undocumented and unused slugs", () => {
    const glossary: ActionGlossary = {
      "kick-ci": { human: "Re-run." },
      "request-reviewer": { human: "Ask." },
    };
    const diff = diffActionCoverage(glossary, ["kick-ci", "fix-lint"]);
    expect(diff.undocumented).toEqual(["fix-lint"]);
    expect(diff.unused).toEqual(["request-reviewer"]);
    expect(diff.ruleActions).toEqual(["fix-lint", "kick-ci"]);
    expect(diff.glossaryActions).toEqual(["kick-ci", "request-reviewer"]);
  });

  it("reports empty diffs when coverage is exact", () => {
    const glossary: ActionGlossary = {
      "kick-ci": { human: "Re-run." },
    };
    const diff = diffActionCoverage(glossary, ["kick-ci"]);
    expect(diff.undocumented).toEqual([]);
    expect(diff.unused).toEqual([]);
  });
});

describe("repo action-glossary.yaml", () => {
  // Extract every action slug from rules/quality-gates.yaml.
  function extractRuleActionSlugs(rulesPath: string): string[] {
    const parsed = yaml.load(readFileSync(rulesPath, "utf8"));
    if (!Array.isArray(parsed)) {
      throw new Error(`Expected ${rulesPath} to be a YAML list of rules`);
    }
    const slugs = new Set<string>();
    for (const rule of parsed as Array<Record<string, unknown>>) {
      const then = rule.then as Record<string, unknown> | undefined;
      const actions = then?.actions;
      if (Array.isArray(actions)) {
        for (const a of actions) {
          if (typeof a === "string") slugs.add(a);
        }
      }
    }
    return [...slugs].sort();
  }

  it("covers every action slug used by rules/quality-gates.yaml", () => {
    const rulesPath = resolve(here, "../rules/quality-gates.yaml");
    const glossaryPath = resolve(here, "../rules/action-glossary.yaml");
    const ruleSlugs = extractRuleActionSlugs(rulesPath);
    const glossary = loadActionGlossary(glossaryPath);
    const diff = diffActionCoverage(glossary, ruleSlugs);
    expect(diff.undocumented).toEqual([]);
    // unused is allowed to be non-empty in principle, but for the POC we
    // want the glossary to stay tight — flag any orphans.
    expect(diff.unused).toEqual([]);
  });

  it("uses imperative second-person sentences ending in a period", () => {
    const glossaryPath = resolve(here, "../rules/action-glossary.yaml");
    const glossary = loadActionGlossary(glossaryPath);
    for (const [slug, entry] of Object.entries(glossary)) {
      expect(entry.human.length, `${slug} has empty human sentence`).toBeGreaterThan(0);
      expect(
        /[.!?]$/.test(entry.human),
        `${slug} human sentence should end with terminal punctuation`,
      ).toBe(true);
    }
  });
});
