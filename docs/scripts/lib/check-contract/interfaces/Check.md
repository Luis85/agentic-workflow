[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/check-contract](../README.md) / Check

# Interface: Check

A composable repository check that can match files and run diagnostics.

## Properties

### id

> **id**: `string`

Unique identifier for this check.

***

### match

> **match**: (`file`) => `boolean`

Predicate that returns true when a changed file path should trigger this check.

#### Parameters

##### file

`string`

#### Returns

`boolean`

## Methods

### run()

> **run**(`ctx`): `Promise`\<[`Diagnostic`](../../diagnostics/type-aliases/Diagnostic.md)[]\>

Execute the check and return any diagnostics found.

#### Parameters

##### ctx

[`CheckCtx`](CheckCtx.md)

#### Returns

`Promise`\<[`Diagnostic`](../../diagnostics/type-aliases/Diagnostic.md)[]\>
