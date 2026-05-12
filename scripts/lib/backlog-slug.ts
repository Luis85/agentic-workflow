/**
 * Obsidian-safe slug derivation for backlog filenames.
 *
 * Rules:
 *   - lowercase
 *   - replace any character outside [a-z0-9] with '-'
 *   - collapse repeated '-'
 *   - trim leading/trailing '-'
 *   - truncate to 60 characters at a hyphen boundary (no split words)
 *   - fall back to "untitled" when the result is empty
 *
 * @module backlog-slug
 */

const MAX_SLUG_LEN = 60;

export function deriveSlug(title: string): string {
  const normalised = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (normalised.length === 0) return "untitled";
  if (normalised.length <= MAX_SLUG_LEN) return normalised;

  const truncated = normalised.slice(0, MAX_SLUG_LEN);
  const lastHyphen = truncated.lastIndexOf("-");
  return lastHyphen > 0 ? truncated.slice(0, lastHyphen) : truncated;
}
