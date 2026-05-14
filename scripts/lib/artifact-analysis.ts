import { z } from "zod";
import { readArtifactSafe } from "./artifact-reader.js";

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

// YAML `key:` (bare key, no scalar value) parses as {} — treat it as missing.
function isEmptyValue(value: unknown): boolean {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value === "object" && value !== null && Object.keys(value as Record<string, unknown>).length === 0) return true;
  return false;
}

function toStringField(value: unknown): string {
  return isEmptyValue(value) ? "unknown" : String(value);
}

/**
 * Read a single Markdown artifact and report its frontmatter completeness.
 *
 * Returns `null` when the file does not exist or cannot be read (uses
 * {@link readArtifactSafe} internally). Returns a report with
 * `completenessScore` of 0 when the file is present but has no frontmatter
 * block.
 *
 * @param filePath - Absolute path to the Markdown artifact.
 * @param requiredFields - Fields to check for presence; defaults to
 *   {@link KNOWN_REQUIRED_FIELDS}.
 * @returns Report, or `null` if the file is missing or unreadable.
 */
export function analyzeArtifact(
  filePath: string,
  requiredFields: readonly string[] = KNOWN_REQUIRED_FIELDS,
): ArtifactReport | null {
  let artifact;
  try {
    artifact = readArtifactSafe(filePath, ArtifactFrontmatterSchema);
  } catch {
    // readArtifactSafe re-throws non-Zod I/O errors (EACCES, EISDIR, etc.);
    // analyzeArtifact's contract is null-on-unreadable for diagnostic callers.
    return null;
  }
  if (!artifact) return null;

  const hasFm = artifact.frontmatterRaw !== "";
  const data = hasFm ? (artifact.data as Record<string, unknown>) : {};

  const present = requiredFields.filter((field) => !isEmptyValue(data[field]));
  const missing = requiredFields.filter((field) => !present.includes(field));

  const score =
    requiredFields.length === 0
      ? 100
      : Math.round((present.length / requiredFields.length) * 1000) / 10;

  return {
    path: filePath,
    stage: toStringField(data["stage"]),
    status: toStringField(data["status"]),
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
 * @returns `true` if the file exists, is readable, and has a non-empty YAML frontmatter block.
 */
export function hasFrontmatter(filePath: string): boolean {
  try {
    const artifact = readArtifactSafe(filePath, ArtifactFrontmatterSchema);
    return artifact !== null && artifact.frontmatterRaw !== "";
  } catch {
    return false;
  }
}
