import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

export type FlagType = "boolean" | "number" | "string" | "string[]";

export interface FlagSchemaEntry {
  type: FlagType;
  description: string;
  example: unknown;
  stage?: string;
  allowed_values?: unknown[];
}

export type FlagSchema = Record<string, FlagSchemaEntry>;

const VALID_TYPES: readonly FlagType[] = [
  "boolean",
  "number",
  "string",
  "string[]",
] as const;

export function loadFlagSchema(filePath: string): FlagSchema {
  const abs = resolve(filePath);
  const raw = readFileSync(abs, "utf8");
  const parsed = yaml.load(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Flag schema ${filePath} must be a YAML mapping`);
  }
  const out: FlagSchema = {};
  for (const [name, entry] of Object.entries(parsed)) {
    if (!entry || typeof entry !== "object") {
      throw new Error(`Flag '${name}' must be an object`);
    }
    const e = entry as Record<string, unknown>;
    if (!VALID_TYPES.includes(e.type as FlagType)) {
      throw new Error(
        `Flag '${name}' has unknown type '${e.type}'. Expected one of: ${VALID_TYPES.join(", ")}`,
      );
    }
    if (typeof e.description !== "string" || e.description.length === 0) {
      throw new Error(`Flag '${name}' missing description`);
    }
    if (!("example" in e)) {
      throw new Error(`Flag '${name}' missing example`);
    }
    out[name] = {
      type: e.type as FlagType,
      description: e.description,
      example: e.example,
      stage: typeof e.stage === "string" ? e.stage : undefined,
      allowed_values: Array.isArray(e.allowed_values) ? e.allowed_values : undefined,
    };
  }
  return out;
}

export interface SchemaCoverage {
  ruleFlags: string[];
  schemaFlags: string[];
  undocumented: string[];
  unused: string[];
}

export function diffSchemaCoverage(
  schema: FlagSchema,
  ruleFlags: Iterable<string>,
): SchemaCoverage {
  const ruleSet = new Set(ruleFlags);
  const schemaSet = new Set(Object.keys(schema));
  const undocumented = [...ruleSet].filter((f) => !schemaSet.has(f)).sort();
  const unused = [...schemaSet].filter((f) => !ruleSet.has(f)).sort();
  return {
    ruleFlags: [...ruleSet].sort(),
    schemaFlags: [...schemaSet].sort(),
    undocumented,
    unused,
  };
}
