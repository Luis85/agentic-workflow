[**specorator**](../../README.md)

***

[specorator](../../modules.md) / [backlog-sync-core](../README.md) / SyncAction

# Type Alias: SyncAction

> **SyncAction** = \{ `action`: `"create"`; `ghNumber`: `number`; `nextBody`: `string`; `nextFrontmatter`: [`BacklogFrontmatter`](../../backlog-frontmatter/interfaces/BacklogFrontmatter.md); `targetSlug`: `string`; \} \| \{ `action`: `"update"`; `ghNumber`: `number`; `nextBody`: `string`; `nextFrontmatter`: [`BacklogFrontmatter`](../../backlog-frontmatter/interfaces/BacklogFrontmatter.md); `targetSlug`: `string`; \} \| \{ `action`: `"rename"`; `fromSlug`: `string`; `ghNumber`: `number`; `nextBody`: `string`; `nextFrontmatter`: [`BacklogFrontmatter`](../../backlog-frontmatter/interfaces/BacklogFrontmatter.md); `targetSlug`: `string`; \} \| \{ `action`: `"noop"`; `ghNumber`: `number`; `targetSlug`: `string`; \}
