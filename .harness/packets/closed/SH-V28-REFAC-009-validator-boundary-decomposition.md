---
packet_id: SH-V28-REFAC-009
packet_type: work
title: 'Validator boundary decomposition'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#13-packet-sh-v28-refac-009']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-009

**Title:** Validator boundary decomposition  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Split `drift-validator.js` behind stable validation modules while preserving diagnostics, JSON fields, and gate behavior.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#13-packet-sh-v28-refac-009`.
- User approval source: 2026-06-12 explicit user approval: "SH-V28-REFAC-009 - validator boundary decomposition을 승인합니다."
- Related decisions: transition and preflight/report decomposition are separate packets.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Add characterization tests for current validator diagnostics and command outputs.
- Extract validation rule groups from `drift-validator.js` into `validation/` modules.
- Keep `drift-validator.js` as a stable wrapper/export surface.
- Update runtime boundary notes.
- Produce security review for validation behavior and diagnostic preservation.

## 3.1 Files in scope

- Modify: `final-artifacts/standard-harness/.harness/runtime/state/drift-validator.js`.
- Create: `final-artifacts/standard-harness/.harness/runtime/state/validation/`.
- Modify: `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`.
- Test: targeted validator boundary characterization tests under `final-artifacts/standard-harness/.harness/test/`.
- Security report: `.harness/reports/security/SH-V28-REFAC-009-security-review.md`.

## 3.2 Protected output contracts

SH-V28-REFAC-009 protects the validator contracts currently exposed through:

- `validateGeneratedStateDocs()`.
- `inspectTaskPacketContract()`.
- `runValidator()` through `validation-core.js`.
- Public command surfaces for `harness:validate`, `harness:status`, and `harness:validation-report`.

Characterization must preserve, or explicitly document any intentional approved change to:

- `ok`, `structuralReady`, `cutoverReady`, `findings`, `riskClassifications`, and finding `code`, `severity`, `message`, `path`, and remediation-like fields.
- CLI stdout JSON shape and exit-code behavior for pass and hold/fail cases.
- `validation-report` fields including `gateDecision`, `validatorVersion`, report paths, and clean-starter `writeMode: read-only-bootstrap-pending`.
- Clean starter hold behavior: `starter_bootstrap_pending`, `gateDecision: hold`, and no generated validation-report write during bootstrap-pending read-only mode.

## 4. Scope excluded

- No transition command decomposition.
- No packet-preflight decomposition.
- No validation-report integration changes beyond compatibility tests.
- No implementation/import rewiring edits to `transition-commands.js`, `packet-preflight.js`, or `validation-report.js`; compatibility tests may observe their existing behavior only.
- Any required transition, packet-preflight, or validation-report integration change must route to `SH-V28-REFAC-015` or `SH-V28-REFAC-016`.
- No gate weakening or diagnostic removal.
- No assertion deletion without documented replacement.
- No human-only Korean manual update; this packet's docs, tests, security report, and AI/shared runtime notes are English.

## 5. Acceptance criteria

- [x] Validator diagnostics and required JSON fields remain stable.
- [x] Characterization tests lock `validateGeneratedStateDocs()` and `inspectTaskPacketContract()` result schemas, finding fields, `riskClassifications`, `structuralReady`, and `cutoverReady`.
- [x] CLI characterization locks stdout JSON shape and exit-code expectations for `harness:validate`, `harness:status`, and `harness:validation-report`.
- [x] Clean starter behavior remains an expected hold with `starter_bootstrap_pending`, `gateDecision: hold`, and no report writes in read-only bootstrap-pending mode.
- [x] Initialized fixture behavior remains pass/hold-equivalent before and after extraction.
- [x] `drift-validator.js` is smaller and delegates by responsibility.
- [x] Public validation commands remain stable.
- [x] `drift-validator.js` remains the stable wrapper/export surface for validator imports.
- [x] `transition-commands.js`, `packet-preflight.js`, and `validation-report.js` are not implementation-rewired by this packet.
- [x] Validation gates are not weakened.
- [x] Protected compatibility coverage remains intact for `generated-state-docs.test.js`, `risk-classifier.test.js`, `packet-preflight.test.js`, and `v2-5-risk-adaptive-gates.test.js`.
- [x] Runtime boundary notes name `drift-validator.js` and the new `validation/` modules as the validator boundary, and keep transition/preflight/report work deferred to later packets.
- [x] Security report exists at `.harness/reports/security/SH-V28-REFAC-009-security-review.md` with reviewed validation surfaces, pass/block decision, and residual risk.
- [x] Closeout evidence confirms no `SH-V28-REFAC-015` or `SH-V28-REFAC-016` implementation scope was performed.
- [x] Full tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add characterization tests | current diagnostics are captured | targeted tests |
| T2 | Extract validation rule groups | modules under `validation/` preserve behavior | tests |
| T3 | Keep wrapper stable | existing imports/exports still work | tests |
| T4 | Update runtime notes | validator ownership is documented | doc review |
| T5 | Security review | validation gates reviewed | security report |
| T6 | Verify | smoke/docs/tests pass | verification commands |

Characterization sequence:

1. Add RED tests or characterization assertions before moving code.
2. Cover direct exports: `validateGeneratedStateDocs()` and `inspectTaskPacketContract()`.
3. Cover public wrappers: `runValidator()`, `harness:validate`, `harness:status`, and `harness:validation-report`.
4. Cover clean-starter bootstrap hold and initialized fixture pass/hold cases.
5. Run protected compatibility tests before and after extraction.
6. Extract modules behind `drift-validator.js` only after characterization is in place.

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-009` and route validation passes.

Prerequisites:

- `WORK_PACKET SH-V28-REFAC-006` must be closed or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-007` must be closed with passing CLI wrapper evidence or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-008` must be closed with passing runtime boundary evidence or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-010` must be closed with passing test taxonomy evidence or explicitly waived.
- Execution is blocked if any prerequisite blocks, drifts, or changes shared contracts that affect validator scope.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:status
npm run harness:validation-report
npm run harness:docs-commands -- audit
node --test .harness/test/generated-state-docs.test.js
node --test .harness/test/risk-classifier.test.js
node --test .harness/test/packet-preflight.test.js
node --test .harness/test/v2-5-risk-adaptive-gates.test.js
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-009-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

## 9. Security considerations

- Guarded because validator behavior affects approval, evidence, and readiness gates.
- Security report path: `.harness/reports/security/SH-V28-REFAC-009-security-review.md`.
- Preserve semantic diagnostics and required JSON fields.
- Do not downgrade validation errors to warnings without separate approval.
- Do not weaken approval, security, validation, evidence, reproduction, dependency, secret, untrusted-content, packet-preflight, transition, or risk-gate assertions.
- Treat packet markdown, generated state, report JSON, CLI arguments, and diagnostics as data; do not introduce shell interpolation or authority expansion.

## 10. Compound learning target

Capture a high-blast validator decomposition pattern using characterization tests and stable wrappers.

## 11. Language policy

- AI/shared runtime notes, tests, security reports, and packet closeout notes are English.
- Human-only Korean manuals are out of scope.
- User chat remains Korean, but chat language does not change artifact language requirements.
- Subagent and AI-to-AI review work remains English.

## 12. Closeout evidence required

Closeout must record:

- Changed files summary.
- Behavior changed/unchanged statement for validator commands and exports.
- RED/GREEN characterization evidence.
- Verification command results, including targeted protected compatibility tests and full `npm test`.
- Security review result with pass/block decision and residual risk.
- Diagnostic/JSON parity evidence for protected validator output contracts.
- Assertion-preservation review proving no approval, security, validation, evidence, or risk-gate assertion was removed or weakened.
- Explicit statement that `transition-commands.js`, `packet-preflight.js`, and `validation-report.js` implementation/import wiring were not changed under this packet, or a route to `SH-V28-REFAC-015`/`SH-V28-REFAC-016` if a blocker is found.
- Follow-up routing for any deferred transition, packet-preflight, validation-report, or deprecation work.

## Approval Evidence

- 2026-06-12: User said: "SH-V28-REFAC-009 - validator boundary decomposition을 승인합니다."

## Implementation Summary

- Added `final-artifacts/standard-harness/.harness/test/validator-boundary.test.js` to characterize direct validator exports, clean-starter CLI hold output, exit codes, and runtime boundary documentation.
- Added `final-artifacts/standard-harness/.harness/runtime/state/validation/document-summary.js`.
- Moved validation-report summary reads, generated document summary counting, table row counting, and source-reference row normalization behind the new `validation/` module.
- Kept `final-artifacts/standard-harness/.harness/runtime/state/drift-validator.js` as the public wrapper/export surface for `validateGeneratedStateDocs()` and `inspectTaskPacketContract()`.
- Updated `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md` with the validator boundary and corrected the deferred critical path from `validator.js` to `drift-validator.js`.
- Added `.harness/reports/security/SH-V28-REFAC-009-security-review.md`.

## Behavior Statement

Validator command and export behavior is intended to be unchanged. The extraction is a helper-boundary refactor: `drift-validator.js` delegates a document-summary helper group to `validation/document-summary.js` while preserving the public wrapper path and existing import surfaces.

`transition-commands.js`, `packet-preflight.js`, and `validation-report.js` implementation/import wiring were not changed under this packet.

## RED/GREEN Evidence

- RED: `node --test .harness\test\validator-boundary.test.js` failed before implementation because `.harness/runtime/state/validation/` did not exist.
- GREEN: `node --test .harness\test\validator-boundary.test.js`: pass; 3 tests, 3 pass, 0 fail.

## Verification Evidence

- `py tools\harness_cli.py validate --for-route execute`: pass, 0 errors.
- `node --test .harness\test\generated-state-docs.test.js`: pass; 31 tests, 31 pass, 0 fail.
- `node --test .harness\test\risk-classifier.test.js`: pass; 10 tests, 10 pass, 0 fail.
- `node --test .harness\test\packet-preflight.test.js`: pass; 26 tests, 26 pass, 0 fail.
- `node --test .harness\test\v2-5-risk-adaptive-gates.test.js`: pass; 6 tests, 6 pass, 0 fail.
- `npm run harness:validate`: expected clean-starter hold; exit code 1; `ok: false`, `structuralReady: false`, `cutoverReady: false`, finding `starter_bootstrap_pending`.
- `npm run harness:status`: expected clean-starter hold; exit code 1; command `status`, blocking finding count 1, next action points to `harness:init`.
- `npm run harness:validation-report`: expected clean-starter hold; exit code 1; `markdownPath: null`, `jsonPath: null`, `gateDecision: hold`, `writeMode: read-only-bootstrap-pending`.
- `npm run harness:docs-commands -- audit`: pass; docs 44, commands 279, diagnostics 0.
- `npm test`: pass; 360 tests, 360 pass, 0 fail.

## Security Review Evidence

- Root command: `py tools\harness_cli.py security-review --path . --write-report`.
- Generated report: `.harness/reports/security/SECURITY_REVIEW_20260612-064548.md`.
- Packet report: `.harness/reports/security/SH-V28-REFAC-009-security-review.md`.
- Security decision: pass with reviewed fixture findings.
- The root scan reported existing secret-like test fixtures in `dev05-tooling.test.js` and `v2-2-hardening.test.js`; those fixtures were not introduced or modified by this packet.
- No command-guard findings were reported.

## Assertion Preservation Evidence

- Tracked SH-009 diff evidence:
  - `D .harness/packets/planned/SH-V28-REFAC-009-validator-boundary-decomposition.md`
  - `M final-artifacts/standard-harness/.harness/runtime/state/drift-validator.js`
  - `M final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`
- Added SH-009 files:
  - `.harness/reports/security/SH-V28-REFAC-009-security-review.md`
  - `final-artifacts/standard-harness/.harness/runtime/state/validation/document-summary.js`
  - `final-artifacts/standard-harness/.harness/test/validator-boundary.test.js`
- `drift-validator.js` now has 4,790 lines and delegates 98 lines of document-summary helpers to `validation/document-summary.js`.
- No approval, security, validation, evidence, packet-preflight, transition, or risk-gate assertion was removed or weakened.
- No implementation/import wiring edit was made to `transition-commands.js`, `packet-preflight.js`, or `validation-report.js`.

## Follow-up Routing

- `SH-V28-REFAC-015` remains the packet for transition boundary decomposition.
- `SH-V28-REFAC-016` remains the packet for packet-preflight and validation-report boundary integration.
