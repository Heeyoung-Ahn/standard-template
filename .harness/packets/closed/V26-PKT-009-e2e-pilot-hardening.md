---
packet_id: V26-PKT-009
packet_type: work
title: 'E2E pilot hardening'
risk_mode: standard
route: execute
status: completed
approval_status: approved
created: 2026-06-09T00:00:00Z
source_refs: ['docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-009']
authority: requires_explicit_user_approval
---
# WORK_PACKET: V26-PKT-009

**Title:** E2E pilot hardening  
**Risk Mode:** Standard  
**Route:** Execute  
**Status:** Completed  
**Approval Status:** Approved
**Created:** 2026-06-09

## 1. Objective

Maintain an external expense approval E2E pilot and add HTTP integration coverage without polluting the standard-harness payload.

## 2. Source trace

- Source refs: `docs/planning/V2_6_IMPLEMENTATION_PLAN.md#V26-PKT-009`
- User approval source: 2026-06-08T15:56:21Z explicit approval for sequential implementation of all 11 V2.6 packets.
- Related decisions: local E2E pilot lacked HTTP adapter coverage
- Prior solution memories checked: V2.5 pilot notes, `docs/planning/V2_6_IMPLEMENTATION_PLAN.md`, payload boundary guard behavior.

## 3. Scope included

- Work target: `final-artifacts/standard-harness`.
- Root Codex Core Harness v1.1 files are operating controls only; edit them only for packet/state/evidence support.
- Place pilot app under a root production-project area outside `final-artifacts/standard-harness`.
- Add HTTP integration tests for health, create, approve, confirm, and CSV export.
- Report pilot evidence separately from product payload.

## 4. Scope excluded

- No pilot files inside reusable payload.
- No external dependencies unless separately approved.

## 5. Acceptance criteria

- [x] Pilot tests pass without external dependencies.
- [x] HTTP create -> approve -> confirm -> CSV flow passes.
- [x] Root/payload separation guard remains passing.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Restore/create pilot outside payload | Pilot path is root-only | Path check |
| T2 | Add HTTP test | Flow passes | Pilot tests |
| T3 | Run payload guard | No pilot contamination | Packaging guard |

## 7. Approval boundary

Requires explicit approval because it creates root E2E files.

## 8. Verification plan

- Pilot test command.
- Payload npm tests.
- Packaging guard.

## 9. Security considerations

- Use fake/local data only.
- No network dependency.

## 10. Compound learning target

Capture evidence about right-sized harness pilot projects.


## Approval Evidence

- 2026-06-08T15:56:21Z: User requested full sequential implementation of all 11 active V2.6 packets.

## Closeout Evidence

- Pilot files were placed under root-only `pilot-projects/expense-approval-e2e`, outside `final-artifacts/standard-harness`.
- Pilot test: `node --test pilot-projects/expense-approval-e2e/expense-app.test.js` passed 1/1.
- HTTP flow covered `/health`, `POST /expenses`, self-approval rejection, manager approval, finance confirmation, and `GET /exports/finance.csv`.
- Payload contamination check: `final-artifacts\standard-harness\pilot-projects` absent.
- Payload boundary: `npm.cmd run harness:payload-boundary` passed with `forbiddenPathCount: 0`.
- Payload full suite: `npm.cmd test` passed 273/273.
- Root validation: `python tools\harness_cli.py validate --write-report` passed with 0 errors and 0 warnings.
- Root tests: `python -m unittest discover -s tests -p "test_*.py"` passed 9/9.

