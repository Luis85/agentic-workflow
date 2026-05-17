// Prompt-extraction binding: detect stale extractions whose source
// material, rules, or schema changed since the extraction was produced.
//
// We hash the *load-bearing inputs* to the LLM extraction (target id,
// per-file content hash, rule content hashes, flag schema content),
// NOT the rendered prompt text. That way cosmetic edits to the prompt
// template don't invalidate extractions, but a real change in source
// content does.

import type { CollectedFile } from "./context.js";
import type { FlagSchema } from "./flag-schema.js";
import { canonicalJson, sha256 } from "./hash.js";
import type { LoadedRule } from "./types.js";

export interface PromptHashInput {
  targetId: string;
  files: CollectedFile[];
  rules: LoadedRule[];
  flagSchema: FlagSchema;
}

export function computePromptHash(input: PromptHashInput): string {
  const payload = {
    targetId: input.targetId,
    files: input.files
      .map((f) => ({ path: f.relativePath, sha: sha256(f.content) }))
      .sort((a, b) => a.path.localeCompare(b.path)),
    ruleHashes: input.rules.map((r) => r.hash).sort(),
    schemaHash: sha256(canonicalJson(input.flagSchema)),
  };
  return sha256(canonicalJson(payload));
}

export function hashSidecarPath(promptPath: string): string {
  return promptPath.replace(/\.md$/, ".hash.txt");
}
