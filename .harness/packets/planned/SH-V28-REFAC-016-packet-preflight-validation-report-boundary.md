---
packet_id: SH-V28-REFAC-016
packet_type: work
title: 'Packet preflight and validation-report boundary integration'
risk_mode: guarded
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#15-packet-sh-v28-refac-016']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-016

**Title:** Packet preflight and validation-report boundary integration  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Split packet-preflight checks and validation-report integration after validator and transition wrappers are stable, while preserving approval and validation gates.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#15-packet-sh-v28-refac-016`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-016`.
- Related decisions: validator and transition decomposition should precede this packet.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Add characterization tests for current packet-preflight and validation-report outputs.
- Extract packet-preflight checks into `preflight/` modules.
- Update `validation-report.js` imports only after validator wrapper parity is proven.
- Preserve semantic diagnostics and JSON fields.
- Update runtime boundary notes.
- Produce security review for approval-boundary, validation-report, and packet-preflight behavior.

## 4. Scope excluded

- No validator rule-group decomposition; that belongs to `SH-V28-REFAC-009`.
- No transition decomposition; that belongs to `SH-V28-REFAC-015`.
- No approval or validation gate weakening.
- No report-only release readiness; that belongs to `SH-V28-REFAC-017`.

## 5. Acceptance criteria

- [ ] Packet-preflight and validation-report behavior remain stable.
- [ ] Approval and validation gates are not weakened.
- [ ] Report integration depends on stable validator wrappers where applicable.
- [ ] Semantic diagnostics and JSON fields are preserved.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-016-security-review.md` with reviewed packet-preflight, validation-report, pass/block decision, and residual risk.
- [ ] Tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Characterize current outputs | packet-preflight/report behavior captured | targeted tests |
| T2 | Extract preflight modules | `packet-preflight.js` delegates safely | tests |
| T3 | Update report integration | report imports stable wrappers | tests |
| T4 | Update runtime notes | preflight/report ownership documented | doc review |
| T5 | Security review | approval and validation gates reviewed | security report |
| T6 | Verify | smoke/docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-016` and route validation passes.

Prerequisites:

- `WORK_PACKET SH-V28-REFAC-009` must be closed with passing validator boundary evidence or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-015` must be closed with passing transition boundary evidence or explicitly waived.
- Execution is blocked if either prerequisite blocks, drifts, or changes shared contracts that affect packet-preflight or validation-report scope.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:packet-preflight
npm run harness:validation-report
npm run harness:docs-commands -- audit
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-016-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

## 9. Security considerations

- Guarded because packet-preflight and validation-report shape go/no-go decisions.
- Security report path: `.harness/reports/security/SH-V28-REFAC-016-security-review.md`.
- Preserve approval, validation, packet, and evidence boundaries.
- Do not convert blocking findings into non-blocking findings without separate approval.

## 10. Compound learning target

Capture a preflight/report decomposition pattern that preserves go/no-go gate semantics.
