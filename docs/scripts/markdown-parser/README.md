---
title: "markdown-parser"
folder: "docs/scripts/markdown-parser"
description: "Entry point for generated API reference for the markdown-parser script."
entry_point: true
---
[**specorator**](../README.md)

***

[specorator](../modules.md) / markdown-parser

# markdown-parser

Single-pass Markdown parser for frontmatter, links, and headings.

Consolidates duplicated extraction patterns across multiple consumers so
each caller pays the parse cost once and accesses a structured result.

## Interfaces

- [MarkdownDoc](interfaces/MarkdownDoc.md)
- [MarkdownHeading](interfaces/MarkdownHeading.md)
- [MarkdownLink](interfaces/MarkdownLink.md)

## Functions

- [parseMarkdown](functions/parseMarkdown.md)
