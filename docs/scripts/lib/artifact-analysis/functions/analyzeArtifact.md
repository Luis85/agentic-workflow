[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-analysis](../README.md) / analyzeArtifact

# Function: analyzeArtifact()

> **analyzeArtifact**(`filePath`, `requiredFields?`): [`ArtifactReport`](../interfaces/ArtifactReport.md) \| `null`

Read a single Markdown artifact and report its frontmatter completeness.

Returns `null` when the file does not exist or cannot be read (uses
[readArtifactSafe](../../artifact-reader/functions/readArtifactSafe.md) internally). Returns a report with
`completenessScore` of 0 when the file is present but has no frontmatter
block.

## Parameters

### filePath

`string`

Absolute path to the Markdown artifact.

### requiredFields?

readonly `string`[] = `KNOWN_REQUIRED_FIELDS`

Fields to check for presence; defaults to
  [KNOWN\_REQUIRED\_FIELDS](../variables/KNOWN_REQUIRED_FIELDS.md).

## Returns

[`ArtifactReport`](../interfaces/ArtifactReport.md) \| `null`

Report, or `null` if the file is missing or unreadable.
