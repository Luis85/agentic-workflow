import { describe, expect, it } from "vitest";
import { diffSchemaCoverage, loadFlagSchema } from "../src/flag-schema.js";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function writeYaml(body: string): string {
  const dir = mkdtempSync(join(tmpdir(), "rep-poc-schema-"));
  const file = join(dir, "schema.yaml");
  writeFileSync(file, body, "utf8");
  return file;
}

describe("loadFlagSchema", () => {
  it("loads a valid schema", () => {
    const file = writeYaml(`
foo:
  type: boolean
  description: foo flag
  example: true
bar:
  type: number
  description: bar flag
  example: 42
`);
    const schema = loadFlagSchema(file);
    expect(schema.foo!.type).toBe("boolean");
    expect(schema.bar!.example).toBe(42);
  });

  it("rejects unknown types", () => {
    const file = writeYaml(`
foo:
  type: float
  description: foo
  example: 1.0
`);
    expect(() => loadFlagSchema(file)).toThrow(/unknown type 'float'/);
  });

  it("rejects missing description", () => {
    const file = writeYaml(`
foo:
  type: boolean
  example: true
`);
    expect(() => loadFlagSchema(file)).toThrow(/missing description/);
  });

  it("rejects missing example", () => {
    const file = writeYaml(`
foo:
  type: boolean
  description: foo
`);
    expect(() => loadFlagSchema(file)).toThrow(/missing example/);
  });
});

describe("diffSchemaCoverage", () => {
  it("identifies undocumented and unused flags", () => {
    const schema = {
      a: { type: "boolean" as const, description: "a", example: true },
      b: { type: "boolean" as const, description: "b", example: true },
    };
    const diff = diffSchemaCoverage(schema, ["a", "c"]);
    expect(diff.undocumented).toEqual(["c"]);
    expect(diff.unused).toEqual(["b"]);
  });
});
