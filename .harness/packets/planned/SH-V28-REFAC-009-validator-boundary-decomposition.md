---
packet_id: SH-V28-REFAC-009
packet_type: work
title: 'Validator boundary decomposition'
risk_mode: guarded
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#13-packet-sh-v28-refac-009']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-009

**Title:** Validator boundary decomposition  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Split `drift-validator.js` behind stable validation modules while preserving diagnostics, JSON fields, and gate behavior.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#13-packet-sh-v28-refac-009`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-009`.
- Related decisions: transition and preflight/report decomposition are separate packets.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Add characterization tests for current validator diagnostics and command outputs.
- Extract validation rule groups from `drift-validator.js` into `validation/` modules.
- Keep `drift-validator.js` as a stable wrapper/export surface.
- Update runtime boundary notes.
- Produce security review for validation behavior and diagnostic preservation.

## 4. Scope excluded

- No transition command decomposition.
- No packet-preflight decomposition.
- No validation-report integration changes beyond compatibility tests.
- No gate weakening or diagnostic removal.

## 5. Acceptance criteria

- [ ] Validator diagnostics and required JSON fields remain stable.
- [ ] `drift-validator.js` is smaller and delegates by responsibility.
- [ ] Public validation commands remain stable.
- [ ] Validation gates are not weakened.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-009-security-review.md` with reviewed validation surfaces, pass/block decision, and residual risk.
- [ ] Full tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add characterization tests | current diagnostics are captured | targeted tests |
| T2 | Extract validation rule groups | modules under `validation/` preserve behavior | tests |
| T3 | Keep wrapper stable | existing imports/exports still work | tests |
| T4 | Update runtime notes | validator ownership is documented | doc review |
| T5 | Security review | validation gates reviewed | security report |
| T6 | Verify | smoke/docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-009` and route validation passes.

Prerequisites:

- `WORK_PACKET SH-V28-REFAC-007` must be closed with passing CLI wrapper evidence or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-010` must be closed with passing test taxonomy evidence or explicitly waived.
- Execution is blocked if either prerequisite blocks, drifts, or changes shared contracts that affect validator scope.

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

## 10. Compound learning target

Capture a high-blast validator decomposition pattern using characterization tests and stable wrappers.
