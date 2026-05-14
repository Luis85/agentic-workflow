[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/repo](../README.md) / extractFrontmatter

# ~~Function: extractFrontmatter()~~

> **extractFrontmatter**(`text`): [`FrontmatterBlock`](../type-aliases/FrontmatterBlock.md) \| `null`

Extract YAML frontmatter from a Markdown document.

## Parameters

### text

`string`

Markdown document contents.

## Returns

[`FrontmatterBlock`](../type-aliases/FrontmatterBlock.md) \| `null`

Frontmatter and body, or null when no frontmatter block exists.

## Deprecated

Use readArtifact<T> from ./artifact-reader.ts for file-based reads.
