[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/changed-checks](../README.md) / checksForChangedPaths

# Function: checksForChangedPaths()

> **checksForChangedPaths**(`changedPaths`): [`Check`](../../check-contract/interfaces/Check.md)[]

Select the registered checks whose `match` predicate matches at least one of
the supplied changed paths.

## Parameters

### changedPaths

`string`[]

POSIX-style repository-relative paths.

## Returns

[`Check`](../../check-contract/interfaces/Check.md)[]

Registered checks triggered by the changed paths.
