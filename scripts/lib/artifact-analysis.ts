import { z } from "zod";
import { readArtifactOrNull } from "./artifact-reader.js";

// Permissive passthrough schema — field types are intentionally unconstrained.
// analyzeArtifact cares only about field presence, not value types, so using
// z.string() for fields like `stage` would throw on valid YAML that happens to
// parse as a non-string (e.g. unquoted numeric stage values in some artifacts).
const ArtifactFrontmatterSchema = z.object({}).passthrough();

/**
 * The set of well-known frontmatter fields that `analyzeArtifact` considers
 * "required" when computing completeness. Callers may extend the list by
 * passing `requiredFields` to {@link analyzeArtifact}.
 */
export const KNOWN_REQUIRED_FIELDS: readonly string[] = ["title", "stage", "status"];

export interface ArtifactReport {
  /** Absolute or repo-relative path as supplied by the caller. */
  path: string;
  /** Value of the `stage` frontmatter field, or `"unknown"` if absent. */
  stage: string;
  /** Value of the `status` frontmatter field, or `"unknown"` if absent. */
  status: string;
  /** Required fields whose values are present in the frontmatter. */
  requiredFieldsPresent: string[];
  /** Required fields that are absent from the frontmatter. */
  missingFields: string[];
  /** Completeness percentage 0–100 (DoD specified 0.0–1.0; 0–100 chosen for readability). */
  completenessScore: number;
}

/**
 * Read a single Markdown artifact and report its frontmatter completeness.
 *
 * Returns `null` when the file does not exist (uses
 * {@link readArtifactOrNull} internally). Returns a report with
 * `completenessScore` of 0 when the file is present but has no frontmatter
 * block.
 *
 * @param filePath - Absolute path to the Markdown artifact.
 * @param requiredFields - Fields to check for presence; defaults to
 *   {@link KNOWN_REQUIRED_FIELDS}.
 * @returns Report, or `null` if the file is missing.
 */
export function analyzeArtifact(
  filePath: string,
  requiredFields: readonly string[] = KNOWN_REQUIRED_FIELDS,
): ArtifactReport | null {
  const artifact = readArtifactOrNull(filePath, ArtifactFrontmatterSchema);
  if (!artifact) return null;

  const hasFrontmatter = artifact.frontmatterRaw !== "";
  const data = hasFrontmatter ? (artifact.data as Record<string, unknown>) : {};

  const present = requiredFields.filter((field) => {
    const value = data[field];
    return value !== undefined && value !== null && value !== "";
  });
  const missing = requiredFields.filter((field) => !present.includes(field));

  const score =
    requiredFields.length === 0
      ? 100
      : Math.round((present.length / requiredFields.length) * 1000) / 10;

  return {
    path: filePath,
    stage: String(data["stage"] ?? "unknown"),
    status: String(data["status"] ?? "unknown"),
    requiredFieldsPresent: present,
    missingFields: missing,
    completenessScore: score,
  };
}

/**
 * Return whether the artifact at `filePath` has a non-empty frontmatter block.
 *
 * Convenience wrapper over {@link analyzeArtifact} for callers that need only a
 * boolean presence check — the same question `quality-metrics.ts` answers via
 * `safeExtractFrontmatter`.
 *
 * @param filePath - Absolute path to the Markdown artifact.
 * @returns `true` if the file exists and has a non-empty YAML frontmatter block.
 */
export function hasFrontmatter(filePath: string): boolean {
  const artifact = readArtifactOrNull(filePath, ArtifactFrontmatterSchema);
  return artifact !== null && artifact.frontmatterRaw !== "";
}
