[**specorator**](../../README.md)

***

[specorator](../../modules.md) / [backlog-config](../README.md) / BacklogConfig

# Interface: BacklogConfig

## Properties

### labelAliases

> **labelAliases**: `ReadonlyMap`\<[`BacklogContentType`](../type-aliases/BacklogContentType.md), readonly `string`[]\>

Map of content type -> the GitHub label names that resolve to it.

***

### typePriority

> **typePriority**: readonly [`BacklogContentType`](../type-aliases/BacklogContentType.md)[]

Order in which content types are matched against labels; first match wins.
