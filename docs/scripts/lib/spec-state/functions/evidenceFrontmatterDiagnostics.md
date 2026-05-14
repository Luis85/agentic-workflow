[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/spec-state](../README.md) / evidenceFrontmatterDiagnostics

# Function: evidenceFrontmatterDiagnostics()

> **evidenceFrontmatterDiagnostics**(`rel`, `text`): `string`[]

Validate the frontmatter of an EVIDENCE.md file against the golden-path contract schema.

Required keys: date, commit, commands, caveats (docs/golden-path-contract.md §Evidence-note schema).
Uses regex key-presence checks to handle block-scalar values (|) that the simple YAML parser
does not fully reconstruct.

## Parameters

### rel

`string`

Repository-relative path of the EVIDENCE.md file, used as diagnostic prefix.

### text

`string`

Raw file contents.

## Returns

`string`[]

Diagnostic messages, one per failure.
