[**@luis85/agentic-workflow**](../../../README.md)

***

[@luis85/agentic-workflow](../../../modules.md) / [lib/spec-state](../README.md) / examplesEvidenceDiagnostics

# Function: examplesEvidenceDiagnostics()

> **examplesEvidenceDiagnostics**(`missingSubdirs`): `string`[]

Emit a diagnostic for each example subdirectory that has a workflow-state.md
but is missing an EVIDENCE.md file.

## Parameters

### missingSubdirs

`string`[]

Repository-relative paths of example subdirectories that lack EVIDENCE.md.

## Returns

`string`[]

Diagnostic messages, one per missing path.
