[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-analysis](../README.md) / hasFrontmatter

# Function: hasFrontmatter()

> **hasFrontmatter**(`filePath`): `boolean`

Return whether the artifact at `filePath` has a non-empty frontmatter block.

Convenience wrapper over [analyzeArtifact](analyzeArtifact.md) for callers that need only a
boolean presence check — the same question `quality-metrics.ts` answers via
`safeExtractFrontmatter`.

## Parameters

### filePath

`string`

Absolute path to the Markdown artifact.

## Returns

`boolean`

`true` if the file exists, is readable, and has a non-empty YAML frontmatter block.
