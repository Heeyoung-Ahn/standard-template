---
packet_id: PVH-FUP-007
packet_type: work
title: 'Recovery And Context Budget Policy'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-FUP-001.md', '.harness/packets/closed/PVH-FUP-002.md', '.harness/packets/closed/PVH-FUP-003.md', '.harness/packets/closed/PVH-FUP-004.md', '.harness/packets/closed/PVH-FUP-005.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-007

**Title:** Recovery And Context Budget Policy  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-13

## 1. Objective

Make recovery/idempotency and context-budget enforcement testable instead of relying on advisory documentation.

Recovery output must diagnose drift, partial artifacts, retry conditions, and unavailable state without silently mutating source or workflow authority. Context-budget policy must distinguish advisory, warn, and strict hard-fail behavior by role/lane.

## 2. Source Trace

Source refs:

- `docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md`
- `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`
- `.harness/packets/closed/PVH-FUP-001.md`
- `.harness/packets/closed/PVH-FUP-002.md`
- `.harness/packets/closed/PVH-FUP-003.md`
- `.harness/packets/closed/PVH-FUP-004.md`
- `.harness/packets/closed/PVH-FUP-005.md`

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-007 Recovery And Context Budget Policy`.

Prior solution memories checked:

- `.harness/memory/solutions/20260612-231500-ai-review-and-refactor-surfaces-must-remain-advisory.md`
- `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`
- `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`
- `.harness/memory/solutions/20260613-093700-requirement-trace-matrix-must-not-become-coverage-approval.md`
- `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`

## 3. Scope Included

- Add a recovery rehearsal/report surface for generated-artifact drift, active packet/runtime-state mismatch, failed transition retry, partial pilot output, and unavailable or locked state classification where safely reproducible.
- Add report-first repair behavior: default output diagnoses and recommends repair before mutation.
- Add role/lane context budget policy with advisory, warn, and strict hard-fail modes.
- Add max-read settings by role/lane and tests proving hard-fail is distinct from advisory warnings.
- Feed recovery and context-budget state into the operator digest as read-only evidence.
- Preserve no-authority wording: output cannot approve, close, release, repair by itself, accept residual risk, or treat generated summaries as authority.
- Capture packet-bound security review and compound learning.

## 4. Scope Excluded

- Destructive database repair.
- Silent state mutation.
- Runtime dependency changes.
- Treating generated summaries as authority.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- Recovery rehearsal can reproduce or classify drift/partial/unavailable scenarios and report a precise next action.
- Re-running repair-safe diagnostics is idempotent or reports why it cannot proceed.
- Context budget advisory, warn, and hard-fail modes are distinct in output and exit behavior.
- Role/lane max-read violations block only when strict policy is enabled.
- Operator digest displays recovery/context holds as read-only evidence.
- Recovery and context output cannot approve, close, release, repair by itself, or accept residual risk.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current recovery, context, and digest surfaces | Existing builders and commands identified | Code references in closeout |
| T2 | Add RED recovery rehearsal fixtures | Drift/partial/unavailable states lack structured report | Targeted tests fail first |
| T3 | Add RED context-budget policy fixtures | Advisory/warn/strict role max-read behavior is not explicit enough | Targeted tests fail first |
| T4 | Implement recovery/context policy builders and CLI | Structured output includes status, next action, authority denial | Targeted tests pass |
| T5 | Integrate digest read-only fields | Recovery/context holds visible without digest repair authority | Digest fixture passes |
| T6 | Update docs/taxonomy/manual | Operators can run and interpret commands | Docs command audit |
| T7 | Run full verification/security review | Packet-bound evidence captured | Payload tests, boundary, root validation, security review |
| T8 | Close packet with direction-principle trace | Direction principles explicitly preserved | Packet closeout evidence |

## 7. Approval Boundary

Implementation approval evidence:

- 2026-06-13 KST user instructed: "위 세 개의 패킷을 순서대로 열어서 끝까지 구현해 주세요." The named remaining packets include `PVH-FUP-007 Recovery And Context Budget Policy`.

This packet may not grant Ready For Code, implementation approval, repair approval, release approval, security approval, closeout approval, product verification, reviewer disposition, technical-debt closure, or residual-risk acceptance to any other packet or product.

## 8. Verification Plan

- Root route validation before execute: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - drift detection,
  - active packet/runtime mismatch,
  - failed transition retry classification,
  - partial pilot output classification,
  - unavailable or locked state classification,
  - idempotent report-first behavior,
  - context budget advisory/warn/strict hard-fail,
  - role/lane max-read policy,
  - digest integration and no-authority fields.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Risk mode is guarded because the packet inspects recovery and context state surfaces.
- Diagnostics must not mutate source or workflow state by default.
- Strict context-budget failure is a reported policy result, not approval or release authority.
- Reports must not include raw transcript, browser storage, credentials, private keys, tokens, or unbounded source content.
- Security review output remains evidence, not approval for unrelated packets.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- report-first recovery diagnostics,
- distinguishing repair recommendation from repair authority,
- strict context-budget hard-fail behavior,
- keeping generated summaries subordinate to authoritative state.

## 11. Direction Principle Trace

Touched principles:

- Friction loop, long memory, compound engineering, confidence control, anti-rubber-stamp, security/review, skill invocation, manual fidelity, anti-spaghetti, refactor awareness, token discipline, and maintenance docs.

Closeout must explicitly state that none of these touched direction principles were weakened.

## Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added `harness:recovery-rehearsal` as a report-first recovery diagnostic for generated-artifact drift, active packet/runtime mismatch, failed transition retry, partial pilot output, and unavailable state.
- Added `harness:context-budget-policy` with explicit `advisory`, `warn`, and `strict` modes.
- Added role/lane max-read and token-budget policy output with strict hard-fail semantics.
- Integrated recovery/context surfaces into operator digest as read-only evidence and added `canRepair: false`.
- Updated package scripts, command taxonomy, operator guide, human command manual, and digest sample fixture.

### TDD Evidence

- RED: targeted tests failed because `buildRecoveryRehearsal` and `buildContextBudgetPolicy` did not exist.
- GREEN: `node --test .harness/test/v2-p2-conductor.test.js` passed with 32 tests after implementation.

### CLI Evidence

- `npm.cmd run harness:recovery-rehearsal -- --apply` passed and reported no recovery findings in the clean payload.
- `npm.cmd run harness:context-budget-policy -- --apply --mode warn --role reviewer --lane strict --read-files 9 --tokens 2500` passed with `status: warn`.
- `npm.cmd run harness:context-budget-policy -- --mode strict --role reviewer --lane strict --read-files 9 --tokens 2500` returned `Result: fail`, `status: block`, `exitCode: 1`, and `gateEffect: hard_fail` without writing artifacts.
- Generated runtime smoke artifacts were removed after verification to preserve clean-payload semantics.

### Verification Evidence

- `npm.cmd run docs:commands:check` passed with 44 documented command sources, 301 command references, and 0 diagnostics.
- `npm.cmd test` passed with 420 tests.
- `npm.cmd run harness:payload-boundary` passed in clean-payload mode.
- `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings, and 0 info.

### Security Evidence

- Packet summary: `.harness/reports/security/PVH-FUP-007-security-review.md`.
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-102707.md`.
- Decision was `review` because of two existing review-severity test fixtures not introduced by this packet.
- No command guard findings were reported.

### Compound Learning

- Added `.harness/memory/solutions/20260613-102800-recovery-diagnostics-must-be-report-first.md`.
- Updated `.harness/memory/learning-index.md`.

### Direction Principle Closeout

The packet strengthened recovery/idempotency, token discipline, and operator friction handling while preserving the direction principles from `PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`.

None of the touched direction principles were weakened:

- Friction loop: recovery/context friction now becomes structured findings and next actions.
- Long memory and compound engineering: reusable learning was captured and indexed.
- Confidence control and anti-rubber-stamp: diagnostics cannot repair, approve, close, release, or accept residual risk.
- Security/review: reports stay bounded and security review remains separate evidence.
- Skill invocation/manual fidelity/maintenance docs: command behavior and failure modes are documented.
- Anti-spaghetti/refactor awareness: recovery/context signals are packetized evidence, not silent mutation.
- Token discipline: role/lane budget policy now has distinct advisory, warn, and strict hard-fail modes.
