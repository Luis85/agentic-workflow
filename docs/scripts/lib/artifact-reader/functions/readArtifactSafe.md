[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-reader](../README.md) / readArtifactSafe

# Function: readArtifactSafe()

> **readArtifactSafe**\<`T`\>(`filePath`, `schema`): `ParsedArtifact`\<`T`\> \| `null`

Like readArtifactOrNull but also returns null when frontmatter fails schema validation.
Use in diagnostic collectors (functions returning string[]/Diagnostic[] rather than throwing).
For callers that require valid frontmatter, use readArtifact or readArtifactOrNull.

## Type Parameters

### T

`T`

## Parameters

### filePath

`string`

### schema

`ZodType`\<`T`\>

## Returns

`ParsedArtifact`\<`T`\> \| `null`
