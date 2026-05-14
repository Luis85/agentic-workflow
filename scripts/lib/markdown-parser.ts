/**
 * Single-pass Markdown parser for frontmatter, links, and headings.
 *
 * Consolidates duplicated extraction patterns across multiple consumers so
 * each caller pays the parse cost once and accesses a structured result.
 *
 * @module markdown-parser
 */

export interface MarkdownLink {
  /** Link label text (content between `[` and `]`). */
  text: string;
  /** Link href (content between `(` and `)`). */
  href: string;
  /** One-based line number of the match in the body. */
  line: number;
}

export interface MarkdownHeading {
  /** ATX heading level (1–6). */
  level: number;
  /** Heading text after the leading `#` markers and whitespace. */
  text: string;
  /** One-based line number of the heading in the body. */
  line: number;
}

export interface MarkdownDoc {
  /** Raw YAML block content between `---` delimiters, or `null` when absent. */
  frontmatterRaw: string | null;
  /** Markdown links found in the body. */
  links: MarkdownLink[];
  /** ATX headings found in the body. */
  headings: MarkdownHeading[];
  /** Content after the frontmatter delimiter block, or the full text if no frontmatter. */
  body: string;
}

const LINK_PATTERN = /\[([^\]]*)\]\(([^)]+)\)/g;
const HEADING_PATTERN = /^(#{1,6})\s+(.+)$/;

/**
 * Parse a Markdown document in a single pass, extracting frontmatter,
 * inline links, ATX headings, and the post-frontmatter body.
 *
 * Frontmatter detection follows the same rule as {@link extractFrontmatter} in
 * `repo.ts`: the document must start with `---\n` (or `---\r\n`) and contain a
 * closing `\n---\n` sequence. When frontmatter is present, line numbers for
 * links and headings are one-based within the body, not the full document.
 *
 * @param text - Raw Markdown document text.
 * @returns Structured parse result with frontmatter, links, headings, and body.
 */
export function parseMarkdown(text: string): MarkdownDoc {
  const normalized = text.replace(/\r\n/g, "\n");

  let frontmatterRaw: string | null = null;
  let body: string;

  if (normalized.startsWith("---\n")) {
    const end = normalized.indexOf("\n---\n", 4);
    if (end !== -1) {
      frontmatterRaw = normalized.slice(4, end);
      body = normalized.slice(end + 5);
    } else {
      body = normalized;
    }
  } else {
    body = normalized;
  }

  const links: MarkdownLink[] = [];
  const headings: MarkdownHeading[] = [];
  const lines = body.split("\n");

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const lineNumber = i + 1;

    // Extract ATX headings
    const headingMatch = HEADING_PATTERN.exec(line);
    if (headingMatch) {
      headings.push({
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
        line: lineNumber,
      });
    }

    // Extract inline links
    LINK_PATTERN.lastIndex = 0;
    let linkMatch: RegExpExecArray | null;
    while ((linkMatch = LINK_PATTERN.exec(line)) !== null) {
      links.push({
        text: linkMatch[1],
        href: linkMatch[2],
        line: lineNumber,
      });
    }
  }

  return { frontmatterRaw, links, headings, body };
}
