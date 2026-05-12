/**
 * REQ-SITE-007 — empty-collection guards consumed by `src/pages/index.astro`.
 *
 * The content collections (`adrs`, `glossary`, `workflowStates`, `features`,
 * and `userManuals`) are loaded by custom Astro loaders that soft-skip invalid
 * entries with a stderr log; per spec, the build must hard-fail when any
 * collection ends up empty after filtering. The page consumer calls
 * `assertCollectionNonEmpty()` for each collection before rendering.
 *
 * Spec source: SPEC-SITE-001 §Errors (`EMPTY_COLLECTION_ADRS`),
 * SPEC-SITE-002 §Errors (`EMPTY_COLLECTION_GLOSSARY`), SPEC-SITE-003
 * §Errors (`EMPTY_COLLECTION_WORKFLOW_STATES`), SPEC-SITE-004 §Errors
 * (`EMPTY_COLLECTION_FEATURES`). The manuals collection uses the same stable
 * diagnostic format documented in design.md Part A §Empty states /
 * "Build failure — empty required collection".
 */

const SOURCE_PATHS: Record<string, string> = {
  adrs: "docs/adr/",
  glossary: "docs/glossary/",
  workflowStates: "specs/<feature>/workflow-state.md",
  features: "docs/backlog/",
  userManuals: "docs/user-manuals/",
};

/**
 * Build-time diagnostic identical to the spec's stable contract:
 *
 *   `[astro-product-page] Content collection "<name>" returned zero entries.
 *    Build aborted. Add at least one valid file to <source path> before
 *    building.`
 *
 * Throwing inside an Astro page surfaces the message in the build's stderr
 * and exits non-zero — exactly the contract REQ-SITE-007 demands.
 */
export function assertCollectionNonEmpty<T>(
  name: keyof typeof SOURCE_PATHS,
  entries: ReadonlyArray<T>,
): void {
  if (entries.length > 0) return;
  const source = SOURCE_PATHS[name] ?? "<unknown source>";
  const message =
    `[astro-product-page] Content collection "${name}" returned zero entries. ` +
    `Build aborted. Add at least one valid file to ${source} before building.`;
  // Mirror the diagnostic to stderr so verify-gate test harnesses that grep
  // logs (independent of the thrown error) can detect the abort path.
  process.stderr.write(`${message}\n`);
  throw new Error(message);
}
