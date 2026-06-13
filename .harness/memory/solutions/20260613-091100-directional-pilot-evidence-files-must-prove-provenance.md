# Directional Pilot Evidence Files Must Prove Provenance

## Context

PVH-FUP-001 converted the directional regression pilot from a skeleton report into an evidence-ingestion flow. The risk was that a manually edited JSON file could make an incomplete or unverifiable lane look like a pass.

## Reusable Lesson

Evidence manifests should separate requested status from accepted status. A lane can request `pass`, but the harness should only accept it when required command metadata, exit code, provenance, artifact existence, and optional artifact hash checks support the claim.

Generated evidence, manual notes, and policy-driven statuses need distinct provenance labels. Manual notes can explain friction, but they should not promote a lane to pass without an artifact-backed proof path.

## Pattern

- Keep lane taxonomy stable and machine-readable.
- Require artifact-backed proof for pass evidence when strict manifest fields are present.
- Compute artifact hashes from the local file instead of trusting a supplied hash.
- Treat missing lanes and missing artifacts as `hold`, not false `pass`.
- Make top-level CLI success follow the completed evidence status, not merely successful report generation.
- Repeat authority-denial text in both JSON and Markdown outputs.

## Applied In

- `final-artifacts/standard-harness/.harness/runtime/state/v2-p2-conductor.js`
- `final-artifacts/standard-harness/.harness/test/v2-p2-conductor.test.js`
- `final-artifacts/standard-harness/reference/artifacts/DIRECTIONAL_REGRESSION_PILOT.md`
