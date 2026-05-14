[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-reader](../README.md) / readArtifactOrNull

# Function: readArtifactOrNull()

> **readArtifactOrNull**\<`T`\>(`filePath`, `schema`): [`ParsedArtifact`](../interfaces/ParsedArtifact.md)\<`T`\> \| `null`

Like readArtifact but returns null if the file does not exist.
Still throws ZodError if file exists but frontmatter is invalid.

## Type Parameters

### T

`T`

## Parameters

### filePath

`string`

### schema

`ZodType`\<`T`\>

## Returns

[`ParsedArtifact`](../interfaces/ParsedArtifact.md)\<`T`\> \| `null`
