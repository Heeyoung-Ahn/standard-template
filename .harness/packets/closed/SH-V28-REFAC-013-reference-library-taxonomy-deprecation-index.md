---
packet_id: SH-V28-REFAC-013
packet_type: work
title: 'Reference library taxonomy and deprecation index'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F8', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#9-packet-sh-v28-refac-013']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-013

**Title:** Reference library taxonomy and deprecation index  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-12

## 1. Objective

Give the payload `final-artifacts/standard-harness/reference/*` library lifecycle ownership so future agents do not infer whether files are route-selected, optional, compatibility, generated, or deprecation-candidate material from folder names alone.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F8`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-2`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#9-packet-sh-v28-refac-013`.
- User approval source: 2026-06-12 explicit user approval: "SH-V28-REFAC-013 패킷을 승인합니다."
- Related decisions: reference material should not be deleted without a separate approved packet.
- Prerequisites: `SH-V28-REFAC-003`, `SH-V28-REFAC-006`, `SH-V28-REFAC-011`, and `SH-V28-REFAC-012` are expected to be closed before execution.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Create `final-artifacts/standard-harness/reference/REFERENCE_LIFECYCLE_INDEX.md`.
- Create `final-artifacts/standard-harness/reference/DEPRECATION_CANDIDATES.md`.
- Update `final-artifacts/standard-harness/reference/README.md`.
- Update `final-artifacts/standard-harness/reference/artifacts/HARNESS_FILE_ROUTE_AUDIT_MATRIX.md`.
- Add targeted tests in `final-artifacts/standard-harness/.harness/test/template-health-docs.test.js` or an equivalent focused docs test.
- Classify `final-artifacts/standard-harness/reference/README.md` and every current top-level payload `reference/` directory exactly once:
  - `artifacts`
  - `commands`
  - `evidence`
  - `manuals`
  - `packets`
  - `planning`
  - `profiles`
  - `reports`
  - `reviewer-profiles`
  - `runtime`
  - `schemas`
  - `skills-src`
- Define lifecycle categories with decision rules, rationale, lifecycle owner, and default read policy.
- Use these required lifecycle categories:
  - `route-selected starter essential`: needed by kickoff or specific routes, but still outside the default constitutional AI load order.
  - `optional profile package`: selected only by explicit active profile or packet need.
  - `optional artifact template`: created or read only when the active packet/workflow asks for it.
  - `compatibility reference`: retained for compatibility, migration, or older namespace explanation; not current product identity by itself.
  - `generated schema/reference contract`: schema, runtime contract, or generated-output explanation; not live generated state.
  - `deprecation candidate`: candidate-only marker requiring a future approved deprecation/removal packet before deletion, hiding, renaming, behavior change, or compatibility weakening.
- Require the lifecycle and deprecation indexes to carry shared AI+human metadata or equivalent front matter: `audience: agent-and-human`, `language: en`, `llm_read_policy: route_selected`, and `default_context: false`.
- Link lifecycle references to `reference/commands/COMMAND_TAXONOMY.md`, `reference/commands/COMPATIBILITY_COMMAND_POLICY.md`, and `reference/runtime/STARTER_SEED_AND_GENERATED_STATE.md`.

## 4. Scope excluded

- No reference file deletion.
- No compatibility command removal.
- No payload packaging behavior change.
- No active skill surface changes; `reference/skills` was already removed by `SH-V28-REFAC-003`.
- No default AI read-set expansion.
- No Korean rewrite of human-only manuals; human-only manual files touched indirectly must remain Korean.

## 5. Acceptance criteria

- [x] `final-artifacts/standard-harness/reference/README.md` and every current top-level payload `reference/` directory listed in scope has exactly one primary lifecycle category.
- [x] Lifecycle categories include decision rules, rationale, lifecycle owner, and default read policy.
- [x] `route-selected starter essential` is explicitly defined as outside the default constitutional AI load order.
- [x] `REFERENCE_LIFECYCLE_INDEX.md` and `DEPRECATION_CANDIDATES.md` use shared AI+human English metadata/read-policy conventions.
- [x] Deprecated candidates are marked but not deleted.
- [x] Deprecated candidate wording states candidate-only status and requires a future approved deprecation/removal packet with migration guidance before deletion, hiding, renaming, behavior change, or compatibility weakening.
- [x] Optional reference material remains outside default agent context.
- [x] Compatibility references are distinguished from current product identity and link to the command taxonomy/compatibility policy where relevant.
- [x] `reference/skills` is not reintroduced as an active skill surface.
- [x] `reference/README.md` links both new indexes.
- [x] `HARNESS_FILE_ROUTE_AUDIT_MATRIX.md` points readers to the lifecycle index for reference-layer classification.
- [x] Docs/payload/tests pass.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Define lifecycle categories | category list, decision rules, owner, and default read policy exist | doc review |
| T2 | Inventory reference sections | `reference/README.md` and every top-level payload `reference/` directory is classified exactly once | lifecycle index review |
| T3 | Create deprecation index | candidates are marked candidate-only, with rationale and future approved removal packet requirement | doc review |
| T4 | Update reference docs | README and route audit matrix point to lifecycle and deprecation indexes | docs review |
| T5 | Add index tests | missing indexes, missing categories, missing top-level folder coverage, missing README/matrix links, or unsafe deprecation wording fail | targeted tests |
| T6 | Verify | docs/payload/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-013` and route validation passes.

Before execution, the packet must be moved or recorded as active, `route: execute`, `status: active`, and `approval_status: approved` only from explicit full-ID user approval evidence.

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

## Approval Evidence

- 2026-06-12: User said: "SH-V28-REFAC-013 패킷을 승인합니다."

## Implementation Summary

- Added `final-artifacts/standard-harness/reference/REFERENCE_LIFECYCLE_INDEX.md`.
- Added `final-artifacts/standard-harness/reference/DEPRECATION_CANDIDATES.md`.
- Classified `reference/README.md` and every top-level payload `reference/` directory with lifecycle category, owner, rationale, and read policy.
- Documented deprecation-candidate-only semantics without deletion, hiding, renaming, behavior change, or compatibility weakening.
- Updated `final-artifacts/standard-harness/reference/README.md` and `reference/artifacts/HARNESS_FILE_ROUTE_AUDIT_MATRIX.md` to point to the new indexes.
- Added targeted tests for metadata, category coverage, top-level folder coverage, deprecation safety wording, reference navigation links, and default AI read-set exclusion.

## Verification Evidence

- `py tools\harness_cli.py validate --for-route execute`: pass, 0 errors.
- `node --test .harness\test\template-health-docs.test.js`: RED failed before implementation on missing lifecycle index; GREEN passed 24/24 after implementation.
- `npm run harness:docs-commands -- audit`: pass, 0 diagnostics.
- `npm run harness:doc-policy`: pass, 0 errors.
- `npm run harness:payload-boundary`: pass, `forbiddenPathCount: 0`.
- `npm test`: pass, 356/356.
