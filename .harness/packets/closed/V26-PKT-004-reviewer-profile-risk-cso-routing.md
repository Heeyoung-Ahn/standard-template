---
packet_id: V26-PKT-004
packet_type: work
title: 'Reviewer profile risk and CSO routing'
risk_mode: guarded
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-004']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-004

**Title:** Reviewer profile risk and CSO routing  
**Risk Mode:** Guarded  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Make reviewer profile selection honor explicit risk inputs and detect security-sensitive approval/RBAC content even in generic filenames.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-004`
- User approval source: 2026-06-09 user clarified that all 11 packets target `final-artifacts/standard-harness`
- Related decisions: local E2E reviewer-profile findings
- Prior solution memories checked: V2.5 pilot review-routing friction and `V26-PKT-001` command surface map

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Honor CLI risk/profile/change-zone options.
- Add content hints for role, permission, approval, finance, audit, access control, forbidden, and state transition.
- Add high-risk expense approval fixtures.

## 4. Scope excluded

- No mandatory human reviewer workflow changes beyond recommendation output.
- No false claim that heuristic routing replaces security review.

## 5. Acceptance criteria

- [x] High-risk expense approval service reports high risk.
- [x] Security-sensitive content includes CSO/governance/QA.
- [x] Existing profile tests remain passing.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add failing reviewer-profile fixtures | Current gap reproduced | RED tests |
| T2 | Pass explicit risk inputs | Output risk matches CLI | Unit tests |
| T3 | Add content-sensitive routing | CSO triggered by domain hints | Unit tests |

## 7. Approval boundary

Requires explicit approval because reviewer routing affects governance controls.

## 8. Verification plan

- Targeted reviewer-profile tests.
- Payload full test suite.
- Expense approval fixture check.

## 9. Security considerations

- This packet improves CSO routing. Treat regressions as guarded.

## 10. Compound learning target

Record filename-only routing as an anti-pattern if repeated.


## Approval Evidence

- 2026-06-08T15:56:20Z: User requested full sequential implementation of all 11 active V2.6 packets.
- 2026-06-09: User clarified the 11 packets work on `standard-harness`, specifically `final-artifacts/standard-harness`.

## Closeout Evidence

- Implementation updated `final-artifacts/standard-harness/.harness/runtime/state/v2-p2-conductor.js`.
- Reviewer profile command now honors explicit `--risk`, `--profiles`, `--change-zone`, `--gate-profile`, `--user-facing-impact`, and `--text` hints.
- Routing patterns now include access control, forbidden actions, finance/expense/accounting, and state transition hints.
- Regression coverage added in `final-artifacts/standard-harness/.harness/test/v2-p2-conductor.test.js`.
- Targeted test `node --test .harness/test/v2-p2-conductor.test.js`: 9/9 tests passed.
- CLI probe `node .harness/runtime/state/dev05-cli.js p2 reviewer-profile --risk high --profiles PRF-06 --files src/domain/service.js --text "expense finance approval forbidden state transition access control audit"`: risk `high`, profiles include `qa-lead`, `cso`, `data-correctness`, `governance`.
- `npm.cmd run harness:payload-boundary` from `final-artifacts/standard-harness`: pass, `forbiddenPathCount: 0`.
- `npm.cmd test` from `final-artifacts/standard-harness`: 263/263 tests passed.
- `python tools\harness_cli.py validate --write-report` from root: 0 errors, 0 warnings.
- `python -m unittest discover -s tests -p "test_*.py"` from root: 9/9 tests passed.

