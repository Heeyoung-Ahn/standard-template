---
packet_id: SH-V28-REFAC-010
packet_type: work
title: 'Test suite taxonomy and fixture ownership'
risk_mode: standard
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-010

**Title:** Test suite taxonomy and fixture ownership  
**Risk Mode:** standard  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Classify current behavior tests, compatibility regression fixtures, integration smoke tests, docs/policy validation, and security/risk gate tests before high-blast runtime movement.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F5`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-4`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#12-packet-sh-v28-refac-010`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-010`.
- Related decisions: version-named tests should be classified before any rename.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `.harness/test/TEST_TAXONOMY.md` inside the payload.
- Inventory version-named tests as compatibility regression fixtures.
- Extract only low-risk repeated setup helpers if useful.
- Update `final-artifacts/standard-harness/reference/README.md` or explicitly document there why test taxonomy is discoverable from `.harness/test/TEST_TAXONOMY.md`.
- Add tests or doc checks requiring the taxonomy.
- Review diff to prove no behavior assertion was deleted without replacement.

## 4. Scope excluded

- No broad test rename.
- No assertion deletion without replacement.
- No critical runtime decomposition.
- No compatibility fixture removal.

## 5. Acceptance criteria

- [ ] Test taxonomy document exists.
- [ ] Version-named tests are preserved or explicitly classified.
- [ ] Current behavior and compatibility regression tests are distinguishable.
- [ ] Shared helpers do not weaken assertions.
- [ ] Full tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Create test taxonomy | categories are defined | doc review |
| T2 | Inventory version-named tests | compatibility fixtures are classified | taxonomy review |
| T3 | Extract low-risk helpers | repeated setup reduced without assertion loss | tests |
| T4 | Link taxonomy from reference docs | `reference/README.md` points to test taxonomy or defers with rationale | docs review |
| T5 | Add taxonomy check | missing taxonomy fails | targeted test |
| T6 | Verify assertions | diff shows assertions preserved | diff review |
| T7 | Verify | tests/docs pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-010` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm test
npm run harness:docs-commands -- audit
```

## 9. Security considerations

- Standard risk, but do not weaken tests that protect approval, security, validation, or evidence gates.
- Any deleted assertion must have a documented replacement.

## 10. Compound learning target

Capture a reusable test taxonomy pattern for separating compatibility fixtures from current behavior tests.
