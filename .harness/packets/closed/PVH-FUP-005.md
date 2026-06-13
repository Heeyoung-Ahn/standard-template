---
packet_id: PVH-FUP-005
packet_type: work
title: 'Structure Debt And Refactor Audit'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-FUP-001.md', '.harness/packets/closed/PVH-FUP-002.md', '.harness/packets/closed/PVH-FUP-003.md', '.harness/packets/closed/PVH-FUP-004.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-005

**Title:** Structure Debt And Refactor Audit  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Strengthen anti-spaghetti and long-project refactor awareness by detecting structure debt beyond oversized-file heuristics.

The audit must remain advisory by default. It may recommend refactor packets, strict-mode holds, or next actions, but it must not rewrite code, block unrelated work by default, approve refactors, close technical debt, or mutate workflow state.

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

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-005 Structure Debt And Refactor Audit`.

Plan sequencing basis:

- `PVH-FUP-001` completed directional pilot evidence ingestion.
- `PVH-FUP-002` completed requirement trace matrix output.
- `PVH-FUP-004` completed unified operator digest output.
- `PVH-FUP-003` completed advisory AI review runner output.
- The follow-up plan recommends structure debt audit after advisory AI review so refactor candidates can remain advisory and packetized.

Implementation approval status:

- Not approved. Opening this packet does not authorize implementation.

Prior solution memories checked:

- `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`
- `.harness/memory/solutions/20260613-093700-requirement-trace-matrix-must-not-become-coverage-approval.md`
- `.harness/memory/solutions/20260613-095300-operator-digest-must-summarize-not-decide.md`
- `.harness/memory/solutions/20260613-100500-advisory-ai-review-must-use-file-fixtures-and-no-authority.md`

## 3. Scope Included

- Inspect current `refactor-audit` behavior, output schema, tests, and documentation.
- Extend refactor audit to report:
  - oversized files,
  - hotspot files,
  - duplicate command wiring,
  - circular imports where safely detectable,
  - runtime/manual/test boundary violations,
  - repeated logic candidates.
- Output severity, rationale, source path, finding code, confidence, and recommended packet type.
- Keep findings advisory by default.
- Add strict mode that can convert selected severe findings into `hold` without mutating code.
- Add examples showing how to convert audit findings into a separate refactor packet.
- Add bounded fixtures for oversized, duplicated, circular, boundary-crossing, and repeated-logic patterns.
- Preserve no-authority wording: audit output cannot approve refactors, rewrite code, close debt, release, close packets, or override reviewer judgment.
- Capture packet-bound security review and compound learning if implementation reveals reusable patterns.

## 4. Scope Excluded

- Large refactors in this packet.
- Automatic code rewriting.
- New heavy static-analysis dependencies.
- Network/API calls.
- Treating audit findings as mandatory blockers by default.
- Closing technical debt, approving refactor scope, or changing release readiness.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- Audit identifies sample fixtures for oversized, duplicated command wiring, circular import, boundary-crossing, and repeated-logic patterns.
- Findings include clear next actions and recommended packet types.
- Advisory mode does not block unrelated work by default.
- Strict mode can convert selected severe findings into `hold` without mutating code.
- Output includes severity, rationale, source path, finding code, confidence, and recommended packet type.
- Output includes authority-denial wording for code mutation, approval, closeout, release, and technical-debt closure.
- Documentation explains how to turn findings into a follow-up refactor packet.
- Existing `refactor-audit` behavior remains backward-compatible unless tests prove a safer schema refinement is required.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current refactor audit surface | Identify existing builder, CLI, tests, docs, output fields | Code/doc references in closeout |
| T2 | Add RED duplicate/boundary/circular fixtures | Current audit lacks these structure-debt findings | Targeted tests fail first |
| T3 | Add RED strict-mode fixture | Severe findings should become hold only when strict mode is explicit | Targeted test fails first |
| T4 | Implement structure-debt detectors | Findings include code, severity, rationale, path, confidence, recommended packet type | Targeted tests pass |
| T5 | Preserve advisory/no-mutation authority | Default mode stays advisory and read-only | Golden assertions pass |
| T6 | Update docs and taxonomy | Future operators can convert findings into refactor packets | Docs command audit or targeted docs test |
| T7 | Run full verification and security review | Audit surface has packet-bound verification evidence | Payload tests, payload boundary, root validation, security review |
| T8 | Close packet with direction-principle trace | Closeout records touched principles and confirms none were weakened | Packet closeout evidence |

## 7. Approval Boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-FUP-005`.

Non-authority examples:

- this draft packet being opened,
- plan approval,
- prior PVH-PKT or PVH-FUP approvals,
- generated summaries,
- handoff text,
- validation reports,
- directional pilot output,
- trace matrix output,
- operator digest output,
- advisory AI review output,
- refactor audit output,
- subagent recommendations,
- passing tests.

This packet may not grant Ready For Code, implementation approval, refactor approval, security approval, release approval, closeout approval, product verification, reviewer disposition, technical-debt closure, or residual-risk acceptance to any other packet or product.

## 8. Verification Plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - oversized file finding,
  - hotspot finding,
  - duplicate command wiring,
  - circular import where safely detectable,
  - runtime/manual/test boundary violation,
  - repeated logic candidate,
  - advisory default mode,
  - explicit strict mode hold,
  - no mutation of code or workflow state,
  - authority denial.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Risk mode is standard because the packet is read-only and advisory, but it scans source and documentation paths.
- Audit must not read outside repo boundaries.
- Fixtures must not store real secrets, credentials, private keys, tokens, or raw transcripts.
- Audit output must not expose sensitive file content; report paths and bounded rationale only.
- Strict mode must hold through audit output only and must not mutate workflow state.
- Security review output remains review evidence, not security approval for unrelated packets.
- Rollback or safe recovery: revert touched runtime/tests/docs/fixture files and rerun targeted refactor-audit tests, payload tests, payload boundary, root validation, and security review.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- detecting structure debt without rewriting code,
- keeping advisory audit output separate from refactor approval,
- converting repeated debt findings into packetized refactor work,
- avoiding false blockers in default audit mode,
- safely implementing strict-mode holds.

## 11. Direction Principle Trace

Touched principles:

- Friction loop: audit findings should turn refactor friction into structured next actions.
- Long memory: repeated structure-debt patterns should feed compound learning.
- Compound engineering: findings should make later implementation smoother through packetized refactor candidates.
- TDD realism: detectors and strict-mode behavior must start with RED/GREEN fixtures.
- Confidence control: audit must not overclaim technical-debt closure or refactor readiness.
- Anti-rubber-stamp: AI or audit findings remain evidence, not approval.
- Product verification: structure audit is harness/code health evidence, not product behavior verification.
- Security/review: audit must remain bounded and avoid leaking sensitive source content.
- Skill invocation: execution should use TDD, verification, and compound-learning workflows.
- Manual fidelity: refactor-audit instructions must match actual command behavior and failure modes.
- Anti-spaghetti: this packet directly strengthens anti-spaghetti detection.
- Refactor awareness: long-running projects should receive proactive refactor candidates.
- AI-assisted review: any AI/review linkage remains advisory.
- Token discipline: output should stay bounded and operator-oriented.
- Maintenance docs: guide, fixtures, and closeout evidence should be maintainable by future operators.

Closeout must explicitly state that none of these touched direction principles were weakened.


## Approval Evidence

- 2026-06-13T10:11:07Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-FUP-005 for implementation within its stated scope.

## Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Extended `refactor-audit` to emit structured findings for oversized files, hotspots, duplicate command wiring, circular imports, runtime/manual boundary violations, and repeated logic candidates.
- Added default advisory mode and explicit strict mode. Advisory mode remains non-blocking; strict mode can report `status: hold` for severe findings without mutating code or workflow state.
- Added machine-readable no-authority fields for code mutation, technical-debt closure, refactor approval, release, packet closeout, and approval authority.
- Updated operator guide, command taxonomy, and human command manual to explain advisory and strict behavior and how to turn findings into a separate refactor packet.

### TDD Evidence

- RED: targeted `PVH-FUP-005` tests initially failed because `refactor-audit` did not expose mode-aware advisory/strict output or the new structure-debt finding codes.
- GREEN: `node --test .harness/test/v2-p2-conductor.test.js` passed with 29 tests after implementation.

### Verification Evidence

- `npm.cmd run harness:refactor-audit -- --apply` passed in advisory mode and wrote advisory next actions.
- `npm.cmd run harness:refactor-audit -- --apply --mode strict` intentionally returned strict hold evidence without mutation.
- `npm.cmd run docs:commands:check` passed with 44 documented commands, 296 package commands, and 0 diagnostics.
- `npm.cmd test` passed with 417 tests.
- `npm.cmd run harness:payload-boundary` passed in clean-payload mode.
- `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings, and 0 info.

### Security Evidence

- Packet summary: `.harness/reports/security/PVH-FUP-005-security-review.md`.
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-101612.md`.
- Decision was `review` because of two existing review-severity test fixtures not introduced by this packet.
- No command guard findings were reported.

### Compound Learning

- Added `.harness/memory/solutions/20260613-101700-refactor-audit-must-stay-advisory-unless-strict.md`.

### Direction Principle Closeout

The packet strengthened anti-spaghetti and long-project refactor awareness while preserving the direction principles from `PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`.

None of the touched direction principles were weakened:

- Friction loop: findings now provide structured next actions.
- Long memory and compound engineering: reusable learning was captured.
- TDD realism: structure-debt and strict-mode behavior were introduced through RED/GREEN tests.
- Confidence control and anti-rubber-stamp: audit output cannot approve, close, release, mutate, or accept risk.
- Product verification: structure audit remains harness/code-health evidence, not product behavior verification.
- Security/review: output stays bounded and security review remains separate evidence.
- Skill invocation/manual fidelity/maintenance docs: command behavior is documented in operator and human-facing references.
- Token discipline: findings use bounded fields and paths rather than source dumps.
