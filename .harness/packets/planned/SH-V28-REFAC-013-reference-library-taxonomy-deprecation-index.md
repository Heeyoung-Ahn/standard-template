---
packet_id: SH-V28-REFAC-013
packet_type: work
title: 'Reference library taxonomy and deprecation index'
risk_mode: standard
route: plan
status: draft
approval_status: not_approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F8', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#9-packet-sh-v28-refac-013']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-013

**Title:** Reference library taxonomy and deprecation index  
**Risk Mode:** standard  
**Route:** plan  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Give `reference/*` lifecycle ownership so future agents do not infer whether files are active, optional, compatibility, generated, or deprecated from folder names alone.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F8`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#9-packet-sh-v28-refac-013`.
- User approval source: pending explicit approval of `WORK_PACKET SH-V28-REFAC-013`.
- Related decisions: reference material should not be deleted without a separate approved packet.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `reference/REFERENCE_LIFECYCLE_INDEX.md`.
- Create `reference/DEPRECATION_CANDIDATES.md`.
- Classify major reference sections as active starter essential, optional profile package, optional artifact template, compatibility reference, generated schema/reference contract, or deprecated candidate.
- Update `reference/README.md`.
- Update route audit matrix pointers.
- Add tests requiring the lifecycle and deprecation indexes.

## 4. Scope excluded

- No reference file deletion.
- No compatibility command removal.
- No payload packaging behavior change.
- No active skill surface changes; `reference/skills` was already removed by `SH-V28-REFAC-003`.

## 5. Acceptance criteria

- [ ] Every major `reference` section has a lifecycle category.
- [ ] Deprecated candidates are marked but not deleted.
- [ ] Optional reference material remains outside default agent context.
- [ ] Compatibility references are distinguished from current product identity.
- [ ] Docs/payload/tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Define lifecycle categories | category list exists | doc review |
| T2 | Inventory reference sections | major sections classified | lifecycle index review |
| T3 | Create deprecation index | candidates marked without deletion | doc review |
| T4 | Update reference docs | README and route audit point to lifecycle | docs review |
| T5 | Add index tests | missing indexes fail | targeted tests |
| T6 | Verify | docs/payload/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-013` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm run harness:payload-boundary
npm test
```

## 9. Security considerations

- Standard risk, but lifecycle labels must not weaken approval, security, generated-state, or compatibility boundaries.
- Do not turn deprecated candidates into deletions in this packet.

## 10. Compound learning target

Capture a reusable reference lifecycle index model for future starter payloads.
