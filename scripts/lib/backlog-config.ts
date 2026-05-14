/**
 * Backlog sync config reader.
 *
 * Loads `tools/backlog-config.yml` (or a caller-supplied path) and validates:
 *   - every `type_priority` entry is one of the known content types
 *   - every `type_priority` entry has a corresponding `label_aliases` block
 *
 * Returns a normalised, immutable config object consumed by sync, migrate,
 * and check scripts.
 *
 * @module backlog-config
 */
import fs from "node:fs";
import { parse as parseYaml } from "yaml";

export type BacklogContentType =
  | "prd"
  | "task"
  | "requirement"
  | "bug"
  | "deliverable";

export const KNOWN_CONTENT_TYPES: ReadonlySet<BacklogContentType> = new Set([
  "prd",
  "task",
  "requirement",
  "bug",
  "deliverable",
]);

export interface BacklogConfig {
  /** Order in which content types are matched against labels; first match wins. */
  typePriority: ReadonlyArray<BacklogContentType>;
  /** Map of content type -> the GitHub label names that resolve to it. */
  labelAliases: ReadonlyMap<BacklogContentType, ReadonlyArray<string>>;
}

interface RawConfig {
  type_priority?: unknown;
  label_aliases?: unknown;
}

export function loadBacklogConfig(filePath: string): BacklogConfig {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = parseYaml(raw) as RawConfig | null;
  if (!parsed || typeof parsed !== "object") {
    throw new Error(`backlog-config: expected mapping, got ${typeof parsed}`);
  }

  const typePriorityRaw = parsed.type_priority;
  if (!Array.isArray(typePriorityRaw) || typePriorityRaw.some((v) => typeof v !== "string")) {
    throw new Error("backlog-config: type_priority must be an array of strings");
  }
  const typePriority = (typePriorityRaw as string[]).map((entry) => {
    if (!KNOWN_CONTENT_TYPES.has(entry as BacklogContentType)) {
      throw new Error(`backlog-config: unknown type_priority entry "${entry}"`);
    }
    return entry as BacklogContentType;
  });

  const labelAliasesRaw = parsed.label_aliases;
  if (!labelAliasesRaw || typeof labelAliasesRaw !== "object") {
    throw new Error("backlog-config: label_aliases must be a mapping");
  }
  const labelAliases = new Map<BacklogContentType, ReadonlyArray<string>>();
  for (const [key, value] of Object.entries(labelAliasesRaw as Record<string, unknown>)) {
    if (!KNOWN_CONTENT_TYPES.has(key as BacklogContentType)) {
      throw new Error(`backlog-config: unknown label_aliases key "${key}"`);
    }
    if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
      throw new Error(`backlog-config: label_aliases.${key} must be an array of strings`);
    }
    labelAliases.set(key as BacklogContentType, [...(value as string[])]);
  }

  for (const t of typePriority) {
    if (!labelAliases.has(t)) {
      throw new Error(`backlog-config: type_priority entry "${t}" has no label_aliases entry`);
    }
  }

  return Object.freeze({
    typePriority: Object.freeze(typePriority),
    labelAliases,
  });
}
