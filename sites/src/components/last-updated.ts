/**
 * Locale-invariant timestamp formatter for `LastUpdated.astro`.
 *
 * Per EC-019 / SPEC-SITE-004 §LastUpdated, all timestamp formatting on the
 * deployed page must use `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })`
 * so output is identical regardless of the build runner's `process.env.LANG`
 * or the user agent's negotiated locale. This module is the single source
 * of that contract; `LastUpdated.astro` and the unit tests both consume it.
 */

const FORMATTER = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

/**
 * Format an ISO-8601 timestamp as a `Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })`
 * string. Returns `"Invalid date"` if the input does not parse — defensive
 * against a malformed snapshot leaking through `resolveSnapshot`'s schema
 * gate (the SPEC-SITE-008 invalid branch already maps malformed snapshots
 * to `kind: 'invalid'`, but defence-in-depth on the renderer is cheap).
 */
export function formatLastUpdated(generatedAt: string): string {
  const ts = Date.parse(generatedAt);
  if (Number.isNaN(ts)) return "Invalid date";
  return FORMATTER.format(new Date(ts));
}
