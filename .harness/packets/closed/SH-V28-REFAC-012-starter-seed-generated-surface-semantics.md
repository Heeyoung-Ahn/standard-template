---
packet_id: SH-V28-REFAC-012
packet_type: work
title: 'Starter seed and generated surface semantics'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F7', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#7-packet-sh-v28-refac-012']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-012

**Title:** Starter seed and generated surface semantics  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Clarify the difference between shipped starter seed/read surfaces and post-init generated runtime state, including expected pre-init validation behavior.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F7`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#7-packet-sh-v28-refac-012`.
- User approval source: 2026-06-12 explicit user approval: "WORK_PACKET SH-V28-REFAC-012 구현을 승인합니다."
- Related decisions: do not run `harness:init` against the reusable clean starter during hardening.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`.
- Define starter seed, read surface, generated runtime output, and post-init project state.
- Document `ACTIVE_CONTEXT.brief.md` as a shipped seed/read surface.
- Explain why clean payload validation returns `starter_bootstrap_pending` before init.
- Add tests protecting seed/generated terminology.

## 4. Scope excluded

- No initialization of the clean starter payload.
- No manual edit of generated runtime state as source authority.
- No runtime behavior change. If runtime output drift is discovered, route it to a separate guarded packet or obtain a narrow explicit waiver.

## 5. Acceptance criteria

- [x] Operators can distinguish clean payload state from initialized project state.
- [x] `starter_bootstrap_pending` is documented as expected pre-init behavior.
- [x] `ACTIVE_CONTEXT.brief.md` is classified as shipped seed/read surface, not live project truth.
- [x] No generated runtime file is edited as authoritative source.
- [x] Payload boundary still passes.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Create seed/generated semantics doc | required terms are defined | doc review |
| T2 | Update entry/operator docs | pre-init vs post-init is clear | docs review |
| T3 | Add terminology tests | removed terminology fails | targeted tests |
| T4 | Run non-mutating validate | expected pre-init hold recorded | `harness:validate` |
| T5 | Verify | payload/docs/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-012` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
npm run harness:validate
npm run harness:payload-boundary
npm run harness:docs-commands -- audit
npm run harness:doc-policy
npm test
```

For this packet only, `npm run harness:validate` must be interpreted as a non-mutating clean-payload check before `harness:init`. If it returns `starter_bootstrap_pending`, record that expected pre-init hold and do not run `harness:init` against the reusable starter artifact.

## 9. Security considerations

- Standard risk, but generated-state wording can affect authority boundaries.
- Do not imply generated summaries override approved packets, user approvals, or source files.

## 10. Compound learning target

Capture a reusable starter seed versus generated runtime state terminology pattern.

## Approval Evidence

- 2026-06-12: User said: "WORK_PACKET SH-V28-REFAC-012 구현을 승인합니다."

## Implementation Summary

- Added `final-artifacts/standard-harness/reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`.
- Documented starter seed, read surface, generated runtime output, and post-init project state terminology.
- Updated README, START_HERE, operator quickstart, drift recovery runbook, and human manual references.
- Added terminology protection to `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js`.
- Did not run `harness:init` against the reusable starter artifact.
- Did not edit generated runtime output as source authority.

## Verification Evidence

- `node --test .harness/test/template-health-docs.test.js`: pass, 22/22.
- `npm run harness:validate`: expected pre-init hold, `starter_bootstrap_pending`; recorded as expected for this packet and no `harness:init` was run.
- `npm run harness:payload-boundary`: pass, `forbiddenPathCount: 0`.
- `npm run harness:docs-commands -- audit`: pass, 0 diagnostics.
- `npm run harness:doc-policy`: pass, 0 errors.
- `npm test`: pass, 354/354.

- 2026-06-12T04:36:05Z: User said: WORK_PACKET SH-V28-REFAC-012 구현을 승인합니다.
