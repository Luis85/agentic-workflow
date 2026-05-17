import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

export type ActionUrgency = "high" | "medium" | "low";

export interface ActionGlossaryEntry {
  human: string;
  urgency?: ActionUrgency;
  category?: string;
}

export type ActionGlossary = Record<string, ActionGlossaryEntry>;

const VALID_URGENCIES: readonly ActionUrgency[] = ["high", "medium", "low"] as const;

export function loadActionGlossary(filePath: string): ActionGlossary {
  const abs = resolve(filePath);
  const raw = readFileSync(abs, "utf8");
  const parsed = yaml.load(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Action glossary ${filePath} must be a YAML mapping`);
  }
  const out: ActionGlossary = {};
  for (const [slug, entry] of Object.entries(parsed)) {
    if (!entry || typeof entry !== "object") {
      throw new Error(`Action '${slug}' must be an object`);
    }
    const e = entry as Record<string, unknown>;
    if (typeof e.human !== "string" || e.human.length === 0) {
      throw new Error(`Action '${slug}' missing human sentence`);
    }
    if (e.urgency !== undefined && !VALID_URGENCIES.includes(e.urgency as ActionUrgency)) {
      throw new Error(
        `Action '${slug}' has unknown urgency '${String(e.urgency)}'. Expected one of: ${VALID_URGENCIES.join(", ")}`,
      );
    }
    if (e.category !== undefined && typeof e.category !== "string") {
      throw new Error(`Action '${slug}' category must be a string when present`);
    }
    out[slug] = {
      human: e.human,
      urgency: e.urgency === undefined ? undefined : (e.urgency as ActionUrgency),
      category: e.category === undefined ? undefined : (e.category as string),
    };
  }
  return out;
}

export interface ActionCoverage {
  ruleActions: string[];
  glossaryActions: string[];
  undocumented: string[];
  unused: string[];
}

export function diffActionCoverage(
  glossary: ActionGlossary,
  actionSlugs: Iterable<string>,
): ActionCoverage {
  const ruleSet = new Set(actionSlugs);
  const glossarySet = new Set(Object.keys(glossary));
  const undocumented = [...ruleSet].filter((s) => !glossarySet.has(s)).sort();
  const unused = [...glossarySet].filter((s) => !ruleSet.has(s)).sort();
  return {
    ruleActions: [...ruleSet].sort(),
    glossaryActions: [...glossarySet].sort(),
    undocumented,
    unused,
  };
}
