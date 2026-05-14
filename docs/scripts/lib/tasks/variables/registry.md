[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/tasks](../README.md) / registry

# Variable: registry

> `const` **registry**: [`Check`](../../check-contract/interfaces/Check.md)[] = `[]`

Registry of composable checks registered at module load time.

Checks registered here are available to `checksForChangedPaths` in
`changed-checks.ts` for file-scoped incremental verification.
