---
packet_id: SH-V28-REFAC-008
packet_type: work
title: 'Runtime boundary decomposition phase 1'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T00:00:00+09:00
source_refs: ['.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4', '.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-3', '.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#11-packet-sh-v28-refac-008']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-V28-REFAC-008

**Title:** Runtime boundary decomposition phase 1  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Reduce runtime module size and blast radius by decomposing lower-risk browser evidence and reviewer profile helpers before touching validator, transition, packet-preflight, or validation-report critical paths.

## 2. Source trace

- Source refs: `.harness/reports/refactoring/SH-V28-REFAC-001-audit.md#F4`, `.harness/reports/refactoring/SH-V28-COMPREHENSIVE-REFACTOR-PLAN.md#Wave-3`, `.harness/reports/refactoring/SH-V28-REMAINING-IMPLEMENTATION-PACKET-PLAN.md#11-packet-sh-v28-refac-008`.
- User approval source: 2026-06-12 explicit user approval: "WORK_PACKET SH-V28-REFAC-008 구현을 승인합니다."
- Related decisions: critical validator and transition paths are deferred to separate guarded packets.
- Prior solution memories checked: audit and remaining packet plan.

## 3. Scope included

- Decompose `browser-evidence.js` through a stable wrapper.
- Treat `reviewer-profiles.js` as the stable reviewer profile wrapper/resolver.
- Extract reviewer profile helpers only through `reviewer-profiles.js`.
- Keep `v2-p2-conductor.js` exports stable.
- Create `reference/runtime/RUNTIME_BOUNDARY_NOTES.md`.
- Produce security review for evidence ingestion and untrusted text boundaries.

## 4. Scope excluded

- No validator decomposition.
- No transition decomposition.
- No `packet-preflight.js` or `validation-report.js` source changes. This packet may document deferred boundaries only in `reference/runtime/RUNTIME_BOUNDARY_NOTES.md`; source changes to those critical paths belong to `SH-V28-REFAC-016` or a separate approved waiver.
- No public command behavior change.

## 5. Acceptance criteria

- [x] Browser evidence helpers are split behind `browser-evidence.js`.
- [x] Reviewer profile helpers are split behind `reviewer-profiles.js`.
- [x] No duplicate reviewer resolver logic is introduced in `v2-p2-conductor.js`.
- [x] Existing exports and command behavior remain stable.
- [x] Runtime boundary notes explain deferred critical modules.
- [x] Security report exists at `.harness/reports/security/SH-V28-REFAC-008-security-review.md` with reviewed evidence ingestion, reviewer profile, untrusted text, pass/block decision, and residual risk.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Characterize current behavior | targeted tests cover current exported behavior | targeted tests |
| T2 | Extract browser evidence helpers | wrapper preserves exports | tests |
| T3 | Extract reviewer profile helpers | `reviewer-profiles.js` remains wrapper | tests |
| T4 | Document runtime boundary | boundary notes exist | doc review |
| T5 | Security review | untrusted evidence/profile surfaces reviewed | security report |
| T6 | Verify | docs/payload/tests pass | verification commands |

## 7. Approval boundary

Implementation may not begin until the user explicitly approves `WORK_PACKET SH-V28-REFAC-008` and route validation passes.

Before execution, run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py validate --for-route execute
```

Execution is blocked unless validation passes and any route ambiguity is resolved.

## 8. Verification plan

Run from `C:\20_GitHub\standard-harness\final-artifacts\standard-harness`:

```bash
node --test .harness/test/browser-evidence*.test.js .harness/test/*review*.test.js
npm run harness:docs-commands -- audit
npm run harness:payload-boundary
npm test
```

Run from `C:\20_GitHub\standard-harness`:

```bash
python tools/harness_cli.py security-review --path . --write-report
```

The guarded security review must be summarized in `.harness/reports/security/SH-V28-REFAC-008-security-review.md`. If the review blocks or requires scope changes, stop and route the finding before closeout.

## 9. Security considerations

- Guarded because browser evidence and reviewer profile content can contain untrusted or operator-provided text.
- Security report path: `.harness/reports/security/SH-V28-REFAC-008-security-review.md`.
- Do not weaken evidence binding, audit, review, or profile routing behavior.
- Preserve wrapper exports to avoid downstream authority drift.

## 10. Compound learning target

Capture a low-blast runtime decomposition pattern before critical module movement.

## Approval Evidence

- 2026-06-12: User said: "WORK_PACKET SH-V28-REFAC-008 구현을 승인합니다."

- 2026-06-12T03:25:34Z: User said: WORK_PACKET SH-V28-REFAC-008 구현을 승인합니다.

## Implementation Summary

- Added SH-008 characterization coverage in `final-artifacts/standard-harness/.harness/test/runtime-boundary-decomposition.test.js`.
- Reduced `final-artifacts/standard-harness/.harness/runtime/state/browser-evidence.js` to a compatibility wrapper.
- Moved browser evidence implementation behind `.harness/runtime/state/browser-evidence/core.js` with smaller exported helper modules for constants, normalizers, prompt, manifest builder, audit, binding, and Playwright capture.
- Reduced `final-artifacts/standard-harness/.harness/runtime/state/reviewer-profiles.js` to a compatibility wrapper.
- Split reviewer profile argument parsing, index resolution, and command handling under `.harness/runtime/state/reviewer-profiles/`.
- Added `final-artifacts/standard-harness/reference/runtime/RUNTIME_BOUNDARY_NOTES.md`.
- Added `.harness/reports/security/SH-V28-REFAC-008-security-review.md`.

## Verification Evidence

- `node --test .harness/test/runtime-boundary-decomposition.test.js`: pass, 5/5.
- `node --test .harness/test/v2-8-browser-evidence.test.js .harness/test/reviewer-profile-index.test.js .harness/test/v2-p2-conductor.test.js .harness/test/runtime-boundary-decomposition.test.js`: pass, 22/22.
- `npm run harness:docs-commands -- audit`: pass, 0 diagnostics.
- `npm run harness:payload-boundary`: pass, `forbiddenPathCount: 0`.
- `py tools\harness_cli.py security-review --path . --write-report`: repository decision `review` due to two pre-existing test fixture findings; SH-008 scoped report decision is pass.
- `npm test`: pass, 353/353.
