[**specorator**](../../../README.md)

***

[specorator](../../../modules.md) / [lib/release-readiness](../README.md) / REQUIRED\_WORKFLOW\_PERMISSIONS

# Variable: REQUIRED\_WORKFLOW\_PERMISSIONS

> `const` **REQUIRED\_WORKFLOW\_PERMISSIONS**: `Readonly`\<`Record`\<`string`, `string`\>\>

Least-privilege workflow permissions allowed on the manual release workflow
per ADR-0020 / ADR-0040 / SPEC-V05-002 / NFR-V05-001.

The set is exhaustive — any other key (for example `actions: write`,
`pull-requests: write`, or `packages: write`) is a violation, and any
value other than the one below for a permitted key is a violation. The
check applies to both the workflow-level `permissions:` block and any
`jobs.<job>.permissions` block so a compliant top-level cannot be widened
by a job override (Codex round-3 P1 on PR #158). `attestations: write` and
`id-token: write` are required so the release workflow can sign and persist
a build-provenance attestation for the packed GitHub Release tarball asset
(#387). The same `id-token: write` permission also unlocks npmjs.com Trusted
Publishing (ADR-0040) when that path is enabled; ADR-0041 currently defers
Trusted Publishing in favour of an `NPM_TOKEN`-authenticated `npm publish`
(tracked in #411), but the GitHub Release tarball still gets a sigstore
attestation, so `id-token: write` stays required. `packages: write` is no
longer required because GitHub Packages publication has been removed
(ADR-0040).
