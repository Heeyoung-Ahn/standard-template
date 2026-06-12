---
packet_id: SH-V28-REFAC-017
packet_type: work
title: 'Final release hardening and readiness'
risk_mode: guarded
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-5', '.harness/reports/refactoring/SH-V28-REFAC-014-release-readiness-summary.md#follow-up-routing', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#16-packet-sh-v28-refac-017']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-017

**Title:** Final release hardening and readiness  
**Risk Mode:** guarded  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Perform the real final release-readiness pass after all remaining implementation packets close, producing evidence-only readiness and security reports without modifying payload files.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-5`, `.harness/reports/refactoring/SH-V28-REFAC-014-release-readiness-summary.md#follow-up-routing`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#16-packet-sh-v28-refac-017`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-017`.
- Related decisions: `SH-V28-REFAC-014` is already closed as early hardening only; this packet is report-only final readiness.
- Prior solution memories checked: audit, comprehensive plan, early 014 readiness summary, and remaining packet plan.

## 3. Scope included

- Run final entry/skill/routing scan.
- Run final language-policy scan.
- Run final version identity and compatibility marker scan.
- Run final command taxonomy scan.
- Run final reference lifecycle and deprecation index scan.
- Run final runtime boundary scan.
- Run full final verification matrix.
- Produce `.harness/reports/refactoring/SH-V28-REFAC-017-final-release-readiness.md`.
- Produce `.harness/reports/security/SH-V28-REFAC-017-security-review.md`.

## 4. Scope excluded

- No payload file edits.
- No release, publication, deployment, or approval-state mutation.
- No compatibility deletion.
- No catch-all cleanup. Any drift must be routed to a new explicit packet unless the user grants a narrow waiver.

## 5. Acceptance criteria

- [ ] All packet-level verification for `SH-V28-REFAC-006` through `SH-V28-REFAC-016` has passed or unresolved drift is routed to explicit follow-up packets.
- [ ] Final readiness report exists and states pass/block with evidence.
- [ ] Security review exists and confirms no release/deploy/approval mutation is implied.
- [ ] Language policy remains intact: human-only docs are Korean, AI-only or AI/human shared docs are English, user chat remains Korean, and AI-to-AI work remains English.
- [ ] Full readiness is not claimed if any Wave 2-4 packet remains incomplete.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Confirm dependencies | packets 006-016 are closed or explicitly waived | packet review |
| T2 | Run final scans | entry/skill/routing/language/version/command/reference/runtime surfaces reviewed | targeted scans |
| T3 | Run verification matrix | final commands produce evidence | verification commands |
| T4 | Write readiness report | pass/block decision is evidence-based | report review |
| T5 | Write security review | authority boundaries are intact | security report |
| T6 | Closeout routing | unresolved drift has follow-up packet | report review |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-017` and route validation passes.

Prerequisites:

- `WORK_PACKET SH-V28-REFAC-006` through `WORK_PACKET SH-V28-REFAC-013`, plus `WORK_PACKET SH-V28-REFAC-015` and `WORK_PACKET SH-V28-REFAC-016`, must be closed with passing evidence or explicitly waived.
- Execution is blocked if any prerequisite remains active, blocks, drifts, or changes shared contracts that affect final readiness scope.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved. This packet is report-only and may not modify payload files without a new explicit waiver.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:skills-check
npm run harness:doc-policy
npm run harness:docs-commands -- audit
npm run harness:payload-boundary
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-017-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

Also run targeted scans for entry references, active skill surface, language policy, canonical workflow names, command taxonomy coverage, reference lifecycle coverage, version identity, and runtime boundary notes.

## 9. Security considerations

- Guarded because readiness reports can be misread as release approval.
- Security report path: `.harness/reports/security/SH-V28-REFAC-017-security-review.md`.
- Report must not publish, deploy, release, mutate approval state, initialize the clean starter, or delete compatibility material.
- Any unresolved approval, security, destructive command, or compatibility deletion concern must block readiness or route to a new packet.

## 10. Compound learning target

Capture a final-readiness pattern that stays evidence-only and cannot become unbounded cleanup.
