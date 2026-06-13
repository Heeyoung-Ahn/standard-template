# Requirement Trace Matrix Must Not Become Coverage Approval

## Context

PVH-FUP-002 added a requirement trace matrix that maps requirement rows to packets, files, tests, evidence manifests, documentation, reviewer/security status, residual risk, and risk metadata.

## Reusable Lesson

Traceability reports should make missing proof visible without turning coverage into approval. A complete row can show that cited artifacts exist and evidence manifests are valid, but it still cannot approve implementation, close packets, release, accept residual risk, or prove product behavior by itself.

## Pattern

- Keep `validationKind` explicit so product behavior, harness validation, security review, browser evidence, documentation, and reviewer/risk rows do not collapse into one generic pass.
- Treat missing tests and evidence manifests as `hold`.
- Treat missing documentation as `warn`.
- Treat high or critical risk without owner, impact, or mitigation as `block`.
- Preserve reviewer profile, specialist review, security review, and residual-risk fields as evidence-only metadata.
- Allow packet-field fallback for evidence/documentation paths, but keep explicit row data as the clearest source.
- Add command taxonomy entries when adding package scripts; full tests will catch unclassified scripts.

## Applied In

- `final-artifacts/standard-harness/.harness/runtime/state/v2-p2-conductor.js`
- `final-artifacts/standard-harness/.harness/test/v2-p2-conductor.test.js`
- `final-artifacts/standard-harness/reference/artifacts/REQUIREMENT_TRACE_MATRIX.md`
- `final-artifacts/standard-harness/reference/evidence/fixtures/requirement-trace-matrix.json`
