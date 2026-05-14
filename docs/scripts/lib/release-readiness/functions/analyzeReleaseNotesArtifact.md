[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/release-readiness](../README.md) / analyzeReleaseNotesArtifact

# Function: analyzeReleaseNotesArtifact()

> **analyzeReleaseNotesArtifact**(`featureDir`): [`ArtifactReport`](../../artifact-analysis/interfaces/ArtifactReport.md) \| `null`

Analyze a feature's `release-notes.md` spec artifact for frontmatter
completeness using the shared [analyzeArtifact](../../artifact-analysis/functions/analyzeArtifact.md) core.

This is the release-readiness consumer of `artifact-analysis.ts` — it lets
release operators verify that the workflow artifact produced at the Release
stage is present and has required frontmatter before dispatch.

## Parameters

### featureDir

`string`

Absolute path to the feature directory under `specs/`.

## Returns

[`ArtifactReport`](../../artifact-analysis/interfaces/ArtifactReport.md) \| `null`

Artifact report, or `null` if `release-notes.md` does not exist.
