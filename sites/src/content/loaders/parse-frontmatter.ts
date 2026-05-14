/**
 * Minimal YAML frontmatter parser for Astro content loaders.
 * Cannot import from scripts/lib — must be self-contained.
 *
 * Supports:
 * - Simple `key: value` scalar pairs
 * - YAML block-list form (`key:` followed by indented `- item` lines)
 * - Optional inline comment stripping (`key: value  # comment`)
 * - Quoted string values (single and double quotes)
 * - Inline array syntax (`[a, b, c]`)
 */

export interface ParseFrontmatterOptions {
  /**
   * When true, strip `# comment` suffixes from values before parsing.
   * Required for workflow-state.md files that annotate enum values inline.
   */
  stripInlineComments?: boolean;
}

/**
 * Strip a trailing `# comment` from a YAML value string.
 * Respects single and double quoted regions so that `#` inside quotes is left
 * alone. A `#` is a comment start only when preceded by whitespace (or at
 * position 0) and outside of any open quote.
 */
export function stripInlineComment(value: string): string {
  let quote: string | null = null;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i];
    const prev = value[i - 1];
    if ((ch === '"' || ch === "'") && prev !== "\\") {
      quote = quote === ch ? null : quote ?? ch;
      continue;
    }
    if (ch === "#" && !quote && (i === 0 || /\s/.test(prev ?? ""))) {
      return value.slice(0, i).trimEnd();
    }
  }
  return value;
}

function parseScalar(value: string): unknown {
  if (value === "" || value === "~" || value === "null") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+$/.test(value)) return Number(value);
  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((s) => parseScalar(s.trim()));
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

/**
 * Parse YAML frontmatter from Markdown text.
 *
 * Returns `null` if no `--- ... ---` block is found at the start of the text.
 * Otherwise returns `{ frontmatter, body }` where:
 * - `frontmatter` is a flat `Record<string, unknown>` of parsed key/value pairs
 * - `body` is the text after the closing `---` delimiter
 *
 * Parsing rules:
 * - Lines that are blank or start with `#` (YAML comments) are skipped.
 * - Keys must match `[A-Za-z_][A-Za-z0-9_-]*`.
 * - YAML block-list form: a `key:` with no inline value followed by indented
 *   `- item` lines is collected into an array (required for backlog files
 *   emitted by `yaml.stringify` which renders non-empty arrays as block lists).
 * - If `options.stripInlineComments` is true, `# …` suffixes are stripped from
 *   both scalar values and block-list item values before parsing.
 */
export function parseFrontmatter(
  text: string,
  options?: ParseFrontmatterOptions,
): { frontmatter: Record<string, unknown>; body: string } | null {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const raw = match[1] ?? "";
  const body = match[2] ?? "";
  const data: Record<string, unknown> = {};
  const lines = raw.split(/\r?\n/);
  const strip = options?.stripInlineComments ?? false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!m) continue;

    const key = m[1] as string;
    let value = (m[2] ?? "").trim();

    // YAML block-list form: `key:` on its own line followed by indented
    // `- item` lines. Required for backlog files emitted by `yaml.stringify`
    // where non-empty arrays render as block lists.
    if (value === "") {
      const items: unknown[] = [];
      let j = i + 1;
      while (j < lines.length) {
        const next = lines[j] ?? "";
        const itemMatch = next.match(/^\s+-\s+(.*)$/);
        if (!itemMatch) break;
        let item = (itemMatch[1] ?? "").trim();
        if (strip) item = stripInlineComment(item).trim();
        items.push(parseScalar(item));
        j += 1;
      }
      if (items.length > 0) {
        data[key] = items;
        i = j - 1;
        continue;
      }
    }

    if (strip) value = stripInlineComment(value).trim();
    data[key] = parseScalar(value);
  }

  return { frontmatter: data, body };
}
