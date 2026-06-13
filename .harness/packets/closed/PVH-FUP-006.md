---
packet_id: PVH-FUP-006
packet_type: work
title: 'First-Run Rehearsal And Manual Compression'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-FUP-001.md', '.harness/packets/closed/PVH-FUP-002.md', '.harness/packets/closed/PVH-FUP-003.md', '.harness/packets/closed/PVH-FUP-004.md', '.harness/packets/closed/PVH-FUP-005.md', '.harness/packets/closed/PVH-FUP-007.md', '.harness/packets/closed/PVH-FUP-008.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-006

**Title:** First-Run Rehearsal And Manual Compression  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved  
**Created:** 2026-06-13

## 1. Objective

Make the first-user path shorter and more verifiable without weakening the detailed manuals.

The first-run material must give a new operator one primary path, exact next actions for common states, and a clear warning that `harness:validate` is not product verification.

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
- `.harness/packets/closed/PVH-FUP-007.md`
- `.harness/packets/closed/PVH-FUP-008.md`

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-006 First-Run Rehearsal And Manual Compression`.

Prior solution memories checked:

- `.harness/memory/solutions/20260612-225710-guard-output-must-name-next-operator-action.md`
- `.harness/memory/solutions/20260613-102800-recovery-diagnostics-must-be-report-first.md`
- `.harness/memory/solutions/20260613-095300-operator-digest-must-summarize-not-decide.md`
- `.harness/memory/solutions/20260613-100500-advisory-ai-review-must-use-file-fixtures-and-no-authority.md`
- `.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md`

## 3. Scope Included

- Add a 5-minute first-run rehearsal document.
- Include non-interactive init, validation, status, context, first-packet readiness, trace expectations, browser evidence states, closeout caveats, recovery/context policy, and packaging readiness pointer.
- Add a manual fidelity test or builder that classifies command blocks as executable, preflighted, or manual-only.
- Compress first-user manual routing so one primary path is obvious and advanced material stays behind links.
- Preserve detailed manuals without deleting them.
- Capture packet-bound security review and compound learning.

## 4. Scope Excluded

- Removing detailed manuals.
- Changing runtime behavior unless a command example is invalid.
- Hiding strict/high-risk flows.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- A new operator can follow one page without choosing among multiple competing quickstarts.
- Every command block in the rehearsal is executable, safely preflighted, or explicitly marked manual-only.
- The rehearsal maps each state to an exact next operator action.
- The rehearsal points packaging, migration, and version-upgrade concerns to the dedicated readiness smoke packet/command.
- The rehearsal explicitly states that `harness:validate` is not product verification.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current first-run manual surfaces | Existing quickstart/manual paths identified | Code/doc references in closeout |
| T2 | Add RED manual fidelity fixture | Missing first-run rehearsal or unclassified command blocks fail | Targeted test fails first |
| T3 | Add first-run rehearsal document | One primary path and state-to-next-action table exist | Targeted test passes |
| T4 | Add command block classifier | Commands are executable/preflight/manual-only | Targeted test passes |
| T5 | Update manual index/entry points | First user path points to rehearsal first | Docs command audit |
| T6 | Run full verification/security review | Packet-bound evidence captured | Payload tests, boundary, root validation, security review |
| T7 | Close packet with direction-principle trace | Direction principles explicitly preserved | Packet closeout evidence |

## 7. Approval Boundary

Implementation approval evidence:

- 2026-06-13 KST user instructed: "위 세 개의 패킷을 순서대로 열어서 끝까지 구현해 주세요." The named remaining packets include `PVH-FUP-006 First-Run Rehearsal And Manual Compression`.

This packet may not grant implementation approval, product verification, release approval, security approval, closeout approval, reviewer disposition, risk closure, or residual-risk acceptance.

## 8. Verification Plan

- Root route validation before execute: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - rehearsal document exists,
  - command blocks are classified,
  - exact state-to-next-action rows exist,
  - `harness:validate` product-verification warning exists,
  - packaging readiness pointer exists,
  - manual index points first users to the primary path.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Manual changes must not include secrets, credentials, raw transcripts, browser storage, or environment-specific paths.
- Rehearsal commands must be local and safe.
- Manual-only steps must be labeled so tests do not execute unsafe or human-dependent commands.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- keeping first-run manuals short while preserving advanced manuals,
- classifying manual command blocks for fidelity tests,
- preventing harness validation from being mistaken for product verification.

## 11. Direction Principle Trace

Touched principles:

- Friction loop, confidence control, anti-rubber-stamp, product verification separation, real browser evidence, manual fidelity, token discipline, and maintenance docs.

Closeout must explicitly state that none of these touched direction principles were weakened.

## Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added `reference/manuals/human/first-run-rehearsal.md` as the 5-minute primary first-run path.
- Added command block classification rules for `executable`, `preflight`, and `manual-only`.
- Added exact state-to-next-action rows for starter bootstrap, pass/warn/hold/block, blocked environment, agent/browser error, Ready For Code hold, browser evidence hold, packaging readiness hold, and closeout hold.
- Linked the rehearsal from `reference/manuals/MANUAL_INDEX.md` and `reference/manuals/human/getting-started.md`.
- Preserved detailed manuals and kept advanced material behind links.

### TDD Evidence

- RED: targeted manual health test failed because `reference/manuals/human/first-run-rehearsal.md` did not exist.
- GREEN: `node --test .harness/test/template-health-docs.test.js` passed with 29 tests after implementation.

### Verification Evidence

- `npm.cmd run docs:commands:check` passed with 45 documented command sources, 313 command references, and 0 diagnostics.
- `npm.cmd test` passed with 423 tests.
- `npm.cmd run harness:payload-boundary` passed in clean-payload mode.
- `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings, and 0 info.

### Security Evidence

- Packet summary: `.harness/reports/security/PVH-FUP-006-security-review.md`.
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-103844.md`.
- Decision was `review` because of two existing review-severity test fixtures not introduced by this packet.
- No command guard findings were reported.

### Compound Learning

- Added `.harness/memory/solutions/20260613-103900-first-run-manuals-need-classified-command-blocks.md`.
- Updated `.harness/memory/learning-index.md`.

### Direction Principle Closeout

The packet strengthened first-user manual fidelity and token discipline while preserving the direction principles from `PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`.

None of the touched direction principles were weakened:

- Friction loop: first-run confusion is converted into exact state-to-next-action guidance.
- Confidence control and anti-rubber-stamp: the rehearsal states that harness validation is not product verification.
- Product verification separation: closeout guidance keeps product evidence separate from structural validation.
- Real browser evidence: browser evidence states are explicit and do not false-pass screenshot-required work.
- Manual fidelity: command blocks are classified and tested.
- Token discipline: one primary first-run page points to advanced manuals instead of forcing broad reading.
- Maintenance docs: detailed manuals remain intact and are linked from the compressed path.
