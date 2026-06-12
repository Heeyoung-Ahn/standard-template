# SH-V28-REFAC-005 Version Marker Inventory

**Packet:** SH-V28-REFAC-005  
**Target payload:** `final-artifacts/standard-harness`  
**Date:** 2026-06-12  
**Decision:** Current product identity is standard-harness V2.8. Older v2.x markers are retained only when they identify schema compatibility, command namespaces, fixtures, or legacy implementation filenames.

## Current Product Identity

| Surface | Marker | Disposition |
|---|---|---|
| `package.json` | `name: standard-harness-v2.8-starter`, `version: 2.8.0`, V2.8 description | current product identity |
| `package-lock.json` | `standard-harness-v2.8-starter`, `2.8.0` | lockfile reflection of package identity |
| `.codex-plugin/plugin.json` | `version: 2.8.0` | current Codex plugin identity |
| `AGENTS.md` | standard-harness V2.8 Codex entry contract | current Codex entry identity |
| `.agents/rules/HARNESS_OPERATING_CONTRACT.md` | standard-harness V2.8 Codex-only operation | current operating contract identity |
| `.agents/runtime/HARNESS_ADAPTER_MANIFEST.json` | `managedBy: standard-harness-v2.8-codex` | current adapter management identity |
| `reference/skills-src/shared/codex-runtime-note.md` | standard-harness V2.8 | current generated-skill source wording |

## Retained Compatibility Markers

| Marker family | Examples | Classification | Disposition |
|---|---|---|---|
| v2.2 schemas | `standard-harness-tdd-evidence/v2.2`, `standard-harness-security-review/v2.2`, review finding/scope schemas | schema compatibility | retain |
| v2.3 schemas and commands | `standard-harness-v2.3-lean-conductor/v1`, `harness:v23` | command namespace and schema compatibility | retain |
| v2.4 schemas and commands | `standard-harness-v2.4-risk-adaptive/v1`, `harness:v24`, adapter manifest schema | command namespace and schema compatibility | retain |
| v2.5 schemas and commands | `standard-harness-v2.5-*`, `harness:v25`, risk gate | command namespace and schema compatibility | retain |
| v2.6 command namespace | `harness:v26` | compatibility command namespace | retain |
| v2.7 compatibility | `standard-harness-evidence-manifest/v2.7`, `standard-harness-v2.7-gate/v1`, `harness:v27` | compatibility schema/command namespace | retain |
| v2.8 schemas and commands | evidence manifest/browser evidence/doc command inventory, `harness:v28` | current schema/command family | retain |
| `dev05` | `dev05-cli.js`, `dev05-tooling.js`, `dev05-test-helpers.js`, temp fixture names | legacy implementation filename and fixture naming | retain until a later CLI wrapper/runtime rename packet |

## Changed In This Packet

- `.agents/rules/HARNESS_OPERATING_CONTRACT.md`: changed visible current product wording from `standard-harness v2.6` to `standard-harness V2.8`.
- `.agents/runtime/HARNESS_ADAPTER_MANIFEST.json`: changed `managedBy` from `standard-harness-v2.6-codex` to `standard-harness-v2.8-codex`.
- `reference/skills-src/shared/codex-runtime-note.md`: changed visible runtime note from `standard-harness v2.7` to `standard-harness V2.8`.

## Search Evidence

- `rg -n "v2\.6|V2\.6|standard-harness-v2\.6|standard-harness v2\.6|v2\.7|V2\.7|standard-harness v2\.7" final-artifacts\standard-harness` now returns only the intentional `standard-harness-evidence-manifest/v2.7` compatibility enum.
- `rg -n "V2\.8|v2\.8|2\.8\.0|standard-harness-v2\.8-codex" ...` confirms package, plugin, entry, operating contract, adapter manifest, skill source note, and evidence schema V2.8 identity markers.

## Boundary Decision

Do not rename `dev05-cli.js`, v23/v24/v25/v26/v27 command namespaces, or v2.2-v2.7 schema IDs in this packet. Those identifiers are compatibility or implementation-history surfaces, not current product identity claims.
