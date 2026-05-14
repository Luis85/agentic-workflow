[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-analysis](../README.md) / KNOWN\_REQUIRED\_FIELDS

# Variable: KNOWN\_REQUIRED\_FIELDS

> `const` **KNOWN\_REQUIRED\_FIELDS**: readonly `string`[]

The set of well-known frontmatter fields that `analyzeArtifact` considers
"required" when computing completeness. Callers may extend the list by
passing `requiredFields` to [analyzeArtifact](../functions/analyzeArtifact.md).
