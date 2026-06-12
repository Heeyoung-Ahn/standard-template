---
packet_id: SH-V28-REFAC-015
packet_type: work
title: 'Transition boundary decomposition'
risk_mode: guarded
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#14-packet-sh-v28-refac-015']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-015

**Title:** Transition boundary decomposition  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Split transition state mutation helpers behind `transition-commands.js` without changing transition command behavior or weakening approval and packet-state gates.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#14-packet-sh-v28-refac-015`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-015`.
- Related decisions: `SH-V28-REFAC-014` is already closed as early hardening; final readiness is `SH-V28-REFAC-017`.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Add characterization tests for current transition command outputs and state mutation behavior.
- Extract transition helpers into `transitions/` modules.
- Keep `transition-commands.js` as the public command wrapper.
- Preserve semantic diagnostics and JSON fields.
- Update runtime boundary notes.
- Produce security review for approval-boundary and packet/state mutation behavior.

## 4. Scope excluded

- No validator decomposition.
- No packet-preflight or validation-report decomposition.
- No approval-state mutation outside test fixtures.
- No command output weakening.

## 5. Acceptance criteria

- [ ] Transition command behavior and required diagnostics remain stable.
- [ ] Packet/state mutation gates are not weakened.
- [ ] `transition-commands.js` remains the public command wrapper.
- [ ] Semantic diagnostics and JSON fields are preserved.
- [ ] Security report exists at `.harness/reports/security/SH-V28-REFAC-015-security-review.md` with reviewed transition and packet/state mutation surfaces, pass/block decision, and residual risk.
- [ ] Tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Characterize transition behavior | current outputs and state changes captured | targeted tests |
| T2 | Extract transition helpers | helpers live under `transitions/` | tests |
| T3 | Preserve wrapper | `transition-commands.js` remains public wrapper | tests |
| T4 | Update runtime notes | transition ownership documented | doc review |
| T5 | Security review | approval and packet mutation behavior reviewed | security report |
| T6 | Verify | smoke/docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-015` and route validation passes.

Prerequisites:

- `WORK_PACKET SH-V28-REFAC-007` must be closed with passing CLI wrapper evidence or explicitly waived.
- `WORK_PACKET SH-V28-REFAC-010` must be closed with passing test taxonomy evidence or explicitly waived.
- Execution is blocked if either prerequisite blocks, drifts, or changes shared contracts that affect transition scope.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:status
npm run harness:transition
npm run harness:docs-commands -- audit
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-015-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

## 9. Security considerations

- Guarded because transition behavior can mutate packet/workflow state.
- Security report path: `.harness/reports/security/SH-V28-REFAC-015-security-review.md`.
- Preserve approval-boundary and packet-state safety.
- Any behavior drift must be explicitly documented and approved.

## 10. Compound learning target

Capture a transition decomposition pattern that preserves state mutation gates.
