[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/artifact-analysis](../README.md) / ArtifactReport

# Interface: ArtifactReport

## Properties

### completenessScore

> **completenessScore**: `number`

Completeness percentage 0–100 (DoD specified 0.0–1.0; 0–100 chosen for readability).

***

### missingFields

> **missingFields**: `string`[]

Required fields that are absent from the frontmatter.

***

### path

> **path**: `string`

Absolute or repo-relative path as supplied by the caller.

***

### requiredFieldsPresent

> **requiredFieldsPresent**: `string`[]

Required fields whose values are present in the frontmatter.

***

### stage

> **stage**: `string`

Value of the `stage` frontmatter field, or `"unknown"` if absent.

***

### status

> **status**: `string`

Value of the `status` frontmatter field, or `"unknown"` if absent.
