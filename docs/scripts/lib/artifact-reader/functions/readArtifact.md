[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-reader](../README.md) / readArtifact

# Function: readArtifact()

> **readArtifact**\<`T`\>(`filePath`, `schema`): [`ParsedArtifact`](../interfaces/ParsedArtifact.md)\<`T`\>

Read a Markdown file and validate its frontmatter against schema.
- File missing → throws ENOENT.
- No frontmatter block → schema.parse({}) is called, which throws ZodError for required fields.
- Frontmatter present but fails schema → throws ZodError.

## Type Parameters

### T

`T`

## Parameters

### filePath

`string`

### schema

`ZodType`\<`T`\>

## Returns

[`ParsedArtifact`](../interfaces/ParsedArtifact.md)\<`T`\>

## See

ADR-0042
