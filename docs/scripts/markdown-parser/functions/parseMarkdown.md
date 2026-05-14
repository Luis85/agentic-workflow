[**specorator**](../../README.md)

***

[specorator](../../modules.md) / [markdown-parser](../README.md) / parseMarkdown

# Function: parseMarkdown()

> **parseMarkdown**(`text`): [`MarkdownDoc`](../interfaces/MarkdownDoc.md)

Parse a Markdown document in a single pass, extracting frontmatter,
inline links, ATX headings, and the post-frontmatter body.

Frontmatter detection follows the same rule as extractFrontmatter in
`repo.ts`: the document must start with `---\n` (or `---\r\n`) and contain a
closing `\n---\n` sequence. When frontmatter is present, line numbers for
links and headings are one-based within the body, not the full document.

## Parameters

### text

`string`

Raw Markdown document text.

## Returns

[`MarkdownDoc`](../interfaces/MarkdownDoc.md)

Structured parse result with frontmatter, links, headings, and body.
