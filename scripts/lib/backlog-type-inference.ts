/**
 * Pure type inference for backlog records.
 *
 * Resolution order:
 *   1. If `type_locked: true` AND a `currentType` exists, keep it.
 *   2. Otherwise, walk `cfg.typePriority`. For each type T, look up
 *      `cfg.labelAliases[T]`; if any of those aliases (case-insensitive)
 *      appears in `labels`, return T.
 *   3. Otherwise, fall back to `kind` (issue or pull-request) verbatim.
 *
 * @module backlog-type-inference
 */
import type { BacklogConfig, BacklogContentType } from "./backlog-config.js";

export type BacklogKind = "issue" | "pull-request";
export type BacklogType = BacklogContentType | BacklogKind;

export interface InferTypeInput {
  kind: BacklogKind;
  labels: ReadonlyArray<string>;
  typeLocked: boolean;
  currentType: BacklogType | undefined;
}

export function inferType(input: InferTypeInput, cfg: BacklogConfig): BacklogType {
  if (input.typeLocked && input.currentType !== undefined) {
    return input.currentType;
  }

  const labelSet = new Set(input.labels.map((l) => l.toLowerCase()));
  for (const t of cfg.typePriority) {
    const aliases = cfg.labelAliases.get(t) ?? [];
    if (aliases.some((alias) => labelSet.has(alias.toLowerCase()))) {
      return t;
    }
  }

  return input.kind;
}
