/**
 * Cross-reference rewrite for backlog body text.
 *
 * Transforms:
 *   - `#N` -> `[[<N>-<slug>]]` when index has N
 *   - `https://github.com/<org>/<repo>/issues/N` (and /pull/N) -> same wikilink
 *   - `Source: <url>` line preserved at the top; prepended if missing
 *
 * Code blocks (fenced ``` ``` and inline `...`) are skipped so embedded
 * `#N` strings in shell commands or example text are not rewritten.
 *
 * @module backlog-body-rewrite
 */

export interface RewriteOptions {
  sourceUrl?: string;
}

const FENCE_RE = /```[\s\S]*?```/g;
const INLINE_RE = /`[^`\n]*`/g;
const HASH_RE = /(?<![\[\w])#(\d+)\b/g;
const URL_RE = /https?:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(?:issues|pull)\/(\d+)\b/g;

export function rewriteBody(
  body: string,
  index: ReadonlyMap<number, string>,
  opts: RewriteOptions = {},
): string {
  // Carve out code regions so they survive untouched.
  const placeholders: string[] = [];
  const stash = (s: string): string => {
    s = s.replace(FENCE_RE, (m) => {
      placeholders.push(m);
      return ` FENCE${placeholders.length - 1} `;
    });
    s = s.replace(INLINE_RE, (m) => {
      placeholders.push(m);
      return ` INLINE${placeholders.length - 1} `;
    });
    return s;
  };
  const restore = (s: string): string =>
    s.replace(/ (?:FENCE|INLINE)(\d+) /g, (_, idx) => placeholders[Number(idx)] ?? "");

  // Extract and preserve any existing Source: line before rewriting so the URL
  // it contains is not turned into a wikilink.
  const SOURCE_LINE_RE = /^(Source: [^\n]+)\n\n/;
  let existingSourceLine = "";
  let bodyWithoutSource = body;
  const sourceMatch = body.match(SOURCE_LINE_RE);
  if (sourceMatch) {
    existingSourceLine = sourceMatch[1];
    bodyWithoutSource = body.slice(sourceMatch[0].length);
  }

  let work = stash(bodyWithoutSource);

  work = work.replace(URL_RE, (m, n) => {
    const slug = index.get(Number(n));
    return slug ? `[[${slug}]]` : m;
  });
  work = work.replace(HASH_RE, (m, n) => {
    const slug = index.get(Number(n));
    return slug ? `[[${slug}]]` : m;
  });

  let out = restore(work);

  if (opts.sourceUrl) {
    const sourceLine = `Source: ${opts.sourceUrl}`;
    // Re-attach existing source line (idempotent) or prepend new one.
    if (existingSourceLine) {
      out = `${existingSourceLine}\n\n${out}`;
    } else {
      out = `${sourceLine}\n\n${out}`;
    }
  } else if (existingSourceLine) {
    // No sourceUrl requested but body had one — restore it.
    out = `${existingSourceLine}\n\n${out}`;
  }

  return out;
}
