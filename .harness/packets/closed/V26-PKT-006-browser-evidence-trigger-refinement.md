---
packet_id: V26-PKT-006
packet_type: work
title: 'Browser evidence trigger refinement'
risk_mode: standard
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-006']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-006

**Title:** Browser evidence trigger refinement  
**Risk Mode:** Standard  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Require browser evidence only for likely UI or user-facing changes, not for generic backend files under `app/`.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-006`
- User approval source: 2026-06-08T15:56:20Z explicit approval for sequential implementation of all 11 V2.6 packets.
- Related decisions: ChatGPT pilot `app/approval.js` false positive
- Prior solution memories checked: V2.5 pilot result, `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`, payload `v2-5-gates.js` and classifier tests.

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Refine UI/user-facing trigger rules.
- Add positive and negative fixtures.

## 4. Scope excluded

- No removal of browser evidence for actual UI changes.
- No frontend test implementation beyond gate fixtures.

## 5. Acceptance criteria

- [x] `app/approval.js` does not require browser evidence by default.
- [x] `app/page.tsx` requires browser evidence.
- [x] `components/Form.tsx` requires browser evidence.
- [x] Explicit user-facing signal requires browser evidence.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add trigger fixtures | False positive reproduced | RED/GREEN tests |
| T2 | Refine predicate | Backend app JS excluded | Unit tests |
| T3 | Confirm positives | UI paths still require evidence | Unit tests |

## 7. Approval boundary

Requires explicit approval because closeout evidence requirements change.

## 8. Verification plan

- Targeted gate tests.
- Payload full test suite.

## 9. Security considerations

- Avoid under-requiring browser evidence for true user-facing surfaces.

## 10. Compound learning target

Record path-only trigger false positives if repeated.


## Approval Evidence

- 2026-06-08T15:56:20Z: User requested full sequential implementation of all 11 active V2.6 packets.

## Closeout Evidence

- RED: `node --test .harness/test/lane-classifier-gate.test.js` failed before implementation because `browserEvidence` was undefined.
- GREEN: `node --test .harness/test/lane-classifier-gate.test.js` passed 6/6.
- CLI smoke: `app/approval.js` closeout did not require browser evidence; `app/page.tsx`, `components/Form.tsx`, and `--user-facing-impact medium` required browser evidence and blocked closeout without evidence.
- Payload boundary: `npm.cmd run harness:payload-boundary` passed with `forbiddenPathCount: 0`.
- Payload full suite: `npm.cmd test` passed 265/265.
- Root validation: `python tools\harness_cli.py validate --write-report` passed with 0 errors and 0 warnings.
- Root tests: `python -m unittest discover -s tests -p "test_*.py"` passed 9/9.

