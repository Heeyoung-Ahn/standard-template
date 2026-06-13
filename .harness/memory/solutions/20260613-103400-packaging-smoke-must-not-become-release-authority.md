# Packaging Smoke Must Not Become Release Authority

Date: 2026-06-13  
Packet: PVH-FUP-008  
Scope: Payload harness packaging, migration, and version readiness smoke

## Problem

Maintainers need a compact packaging readiness view, but a green packaging smoke can be misread as publish, deploy, or release approval. Reusable starter payload readiness also needs to stay separate from initialized-project runtime readiness.

## Reusable Pattern

- Model packaging readiness as evidence-only smoke, not release automation.
- Separate `reusable_payload` checks from `initialized_project` checks in output.
- Require migration, version/change, rollback, command taxonomy, manual entry, payload-boundary, and deprecated-doc policy surfaces.
- Convert missing migration/version/rollback notes into actionable `hold` findings.
- Keep release authority fields explicit and false: deploy, publish, release approval, packet closeout, risk closure, and residual-risk acceptance.
- Remove generated `.agents/runtime` smoke artifacts after CLI verification to preserve clean-payload semantics.

## Verification

- RED test: `buildPackagingReadiness` export was missing.
- GREEN tests: complete readiness, missing migration/version/rollback notes, lane separation, and no-release-authority fields passed.
- CLI smoke passed with `npm run harness:packaging-readiness -- --apply --readiness-file reference/evidence/fixtures/packaging-readiness.json`.
- Docs command audit passed with `npm run docs:commands:check`.
- Full payload tests passed with 422 tests.

## When To Reuse

Use this pattern for future packaging, migration, compatibility, or release-candidate diagnostics where readiness evidence is useful but release/deploy authority must remain outside the smoke report.
