[**specorator**](../../README.md)

***

[specorator](../../modules.md) / [markdown-parser](../README.md) / MarkdownDoc

# Interface: MarkdownDoc

## Properties

### body

> **body**: `string`

Content after the frontmatter delimiter block, or the full text if no frontmatter.

***

### frontmatterRaw

> **frontmatterRaw**: `string` \| `null`

Raw YAML block content between `---` delimiters, or `null` when absent.

***

### headings

> **headings**: [`MarkdownHeading`](MarkdownHeading.md)[]

ATX headings found in the body.

***

### links

> **links**: [`MarkdownLink`](MarkdownLink.md)[]

Markdown links found in the body.
