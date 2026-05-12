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
(#387). The same `id-token: write` permission also mints the OIDC token
consumed by `npm publish --provenance` for npmjs.com Trusted Publishing
(ADR-0044, restoring ADR-0040 after the ADR-0041 NPM_TOKEN fallback used
for v0.7.0 / v0.7.1; #411 closed). `packages: write` is no longer required
because GitHub Packages publication has been removed (ADR-0040).
