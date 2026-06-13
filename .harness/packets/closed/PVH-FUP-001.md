---
packet_id: PVH-FUP-001
packet_type: work
title: 'Directional Pilot Evidence Completion'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-PKT-008.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-001

**Title:** Directional Pilot Evidence Completion  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Turn `harness:directional-pilot` from an evidence skeleton into a completed pilot evidence pipeline that can ingest actual verification results from a fresh copied payload run.

The packet must preserve the PVH direction principles: no false pass, no approval authority from generated reports, separation between harness validation and product behavior verification, and explicit evidence lanes for browser, security, compound learning, context budget, manual following, and closeout preflight.

## 2. Source Trace

Source refs:

- `docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md`
- `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
- `.harness/packets/closed/PVH-PKT-008.md`

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-001 Directional Pilot Evidence Completion`.

Plan approval evidence:

- 2026-06-13 KST: user said, "계획을 승인합니다. 첫번째 패킷(PVH-FUP-001 Directional Pilot Evidence Completion)을 열어 주세요."

Implementation approval status:

- Approved by explicit user message for `WORK_PACKET PVH-FUP-001`.

Prior solution memories checked:

- `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`
- `.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md`
- `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`

## 3. Scope Included

- Inspect current payload directional pilot code, tests, generated JSON/Markdown, and operator guide in `final-artifacts/standard-harness`.
- Add an evidence ingestion path for directional pilot output.
- Support a JSON evidence file or manifest that records command, status, artifact path, artifact lane, and lane mapping.
- Validate evidence manifest fields for:
  - command,
  - exit code,
  - cwd,
  - timestamp,
  - artifact path,
  - artifact existence,
  - artifact hash when available,
  - source lane,
  - generated-versus-manual provenance.
- Produce completed JSON and Markdown reports that distinguish `pass`, `warn`, `hold`, `block`, `blocked_environment`, `not_run_agent_error`, and `not_required`.
- Preserve separate lanes for:
  - clean-payload checks,
  - initialized-project checks,
  - product behavior checks,
  - harness structural/state validation,
  - browser evidence,
  - security review,
  - compound learning,
  - context budget,
  - manual-following,
  - closeout preflight.
- Stabilize lane taxonomy and evidence key names so later `PVH-FUP-002` trace matrix and `PVH-FUP-004` operator digest packets can consume pilot output without redefining schema.
- Add a checked-in sample completed pilot fixture that contains no secrets, credentials, cookies, raw browser storage, or unbounded transcript.
- Update pilot guide/manual references only where needed to explain evidence ingestion and completed report generation.
- Capture packet-bound security review and compound learning if implementation reveals reusable patterns.

## 4. Scope Excluded

- Live provider-backed AI review.
- Real network/API calls.
- New dependencies.
- Publishing, deployment, migration, or release.
- Reopening or changing closed PVH-PKT-001 through PVH-PKT-008 implementations except for narrowly scoped compatibility hooks required by this packet.
- Treating pilot output as implementation approval, closeout approval, release approval, risk closure, residual-risk acceptance, security approval, AI-review approval, or product verification by itself.
- Weakening browser evidence policy by turning missing real-browser evidence into a false pass.
- Broad refactors outside the directional pilot, targeted tests, fixtures, and related docs.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- `harness:directional-pilot -- --apply --evidence-file <file>` produces completed JSON and Markdown reports.
- A manually edited JSON file is not enough to produce `pass` when required artifacts, exit codes, hashes, or provenance checks are missing.
- Completed JSON and Markdown outputs have golden assertions for:
  - required lanes,
  - direction-principle evidence keys,
  - product-versus-harness conclusions,
  - authority-denial text,
  - missing-lane classification,
  - no false pass behavior.
- Missing required lanes remain visible as `hold` or `warn`, not false `pass`.
- Artifact references are checked for existence and, where supported, hash consistency.
- Evidence records distinguish generated command output from manual operator-provided notes.
- A fresh copied payload run can follow the guide and generate a complete report from recorded command results.
- Browser fallback evidence remains policy-bound and cannot be upgraded to pass unless the policy explicitly allows it.
- Pilot output cannot mutate approval, risk, release, migration, packet closeout, reviewer disposition, or residual-risk state.
- Existing payload tests remain green.
- `npm.cmd test` passes in `final-artifacts/standard-harness`.
- `npm.cmd run harness:payload-boundary` passes for clean payload mode.
- `python tools\harness_cli.py validate` passes at root.
- Closeout evidence states that the report section `2. 검증 항목별 상세 결과` direction principles were not weakened.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current pilot surfaces | Identify existing directional pilot builder, CLI wiring, generated outputs, guide, and tests to reuse | Code/doc references in closeout |
| T2 | Add RED evidence ingestion fixture | Current pilot cannot validate completed evidence-file fields and artifact provenance | Targeted test fails first |
| T3 | Add RED artifact/provenance fixture | Manual JSON without artifact existence/hash/exit-code/provenance can otherwise look complete | Targeted test fails first |
| T4 | Add RED completed report golden fixture | Current completed JSON/Markdown output lacks golden assertions for lane taxonomy and authority denial | Targeted test fails first |
| T5 | Implement minimal ingestion and validation | Evidence-file ingestion validates required fields and preserves honest statuses | Targeted tests pass |
| T6 | Implement completed report rendering | JSON/Markdown reports show required lanes, missing lanes, product-vs-harness conclusions, and no-authority text | Golden tests pass |
| T7 | Update pilot guide and sample fixture | Future agents can run completed pilot without reconstructing scenario | Docs command audit or targeted docs test |
| T8 | Run full verification and security review | Guarded evidence/report surface has packet-bound review evidence | Payload tests, payload boundary, root validation, security review |
| T9 | Close packet with direction-principle trace | Closeout records every touched principle and confirms none were weakened | Packet closeout evidence |

## 7. Approval Boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-FUP-001`.

Non-authority examples:

- this draft packet being opened,
- plan approval,
- prior PVH-PKT approvals,
- generated summaries,
- handoff text,
- validation reports,
- directional pilot output,
- AI review output,
- subagent recommendations,
- passing tests.

This packet may not grant Ready For Code, implementation approval, security approval, release approval, migration approval, closeout approval, product verification, AI-review approval, reviewer disposition, or residual-risk acceptance to any other packet or product.

## 8. Verification Plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - evidence ingestion,
  - artifact existence/hash checks,
  - generated-versus-manual provenance,
  - missing-lane handling,
  - status classification,
  - lane taxonomy compatibility,
  - authority denial.
- Golden/sample output tests for completed JSON and Markdown reports.
- Fresh copied payload pilot smoke.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Related payload tests for directional pilot, browser evidence, packet preflight, security review, context budget, and manual fidelity.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Risk mode is guarded because the packet touches evidence ingestion, browser evidence classification, security review evidence, closeout reports, and authority-denial language.
- Evidence fixtures must not store real secrets, cookies, credentials, raw browser storage, private keys, tokens, or unbounded transcripts.
- Browser/session/prompt-injection evidence must remain bounded, sanitized, and evidence-only.
- Manual evidence and generated command evidence must be distinguishable.
- Security review output remains review evidence, not security approval for unrelated packets.
- Pilot report output must not mutate approval, release, migration, risk, packet closeout, reviewer disposition, or residual-risk state.
- Rollback or safe recovery: revert touched runtime/tests/docs/fixture files and rerun targeted pilot tests, payload tests, payload boundary, root validation, and security review.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- validating evidence manifests without creating false pass states,
- separating generated evidence from manual operator notes,
- stabilizing lane taxonomy for trace matrix and digest consumers,
- preserving product verification versus harness validation boundaries,
- preventing pilot reports from becoming approval or release authority.

## 11. Direction Principle Trace

Touched principles:

- Friction loop: completed pilot evidence should expose friction and missing artifacts rather than hide them.
- Long memory: prior solution memories feed the evidence ingestion design.
- Compound engineering: stable pilot schema should make later trace matrix and operator digest work easier.
- TDD realism: ingestion, provenance, and completed report behavior must start with RED/GREEN fixtures.
- Confidence control: pilot output must not overclaim pass, completion, approval, or release readiness.
- Anti-rubber-stamp: user agreement, manual notes, and AI output remain separate from evidence and approval boundaries.
- Product verification: product checks must remain separate from harness structural/state validation.
- Security/review: security review remains packet-bound evidence.
- Real browser evidence: browser outcomes preserve honest pass/warn/hold/blocked states.
- Skill invocation: execution should use the appropriate TDD, verification, security-review, and compound-learning workflows.
- Manual fidelity: pilot instructions must match actual commands and failure modes.
- Anti-spaghetti: changes should stay localized to existing pilot/report/test/docs surfaces.
- Refactor awareness: this packet should not expand into broad refactor work.
- AI-assisted review: AI output, if packaged, remains advisory and authority-bounded.
- Token discipline: completed pilot output should stay bounded and digest-oriented.
- Maintenance docs: guide, fixtures, and closeout evidence should be maintainable by future operators.

Closeout must explicitly state that none of these touched direction principles were weakened.



## Approval Evidence

- 2026-06-13T09:00:13Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-FUP-001 for implementation within its stated scope.

## 12. Closeout Evidence

**Closed:** 2026-06-13  
**Result:** Implemented within approved PVH-FUP-001 scope.

### Implementation Summary

- Added `--evidence-file`, `--evidence`, and `--manifest` ingestion for `harness:directional-pilot`.
- Added strict evidence validation for command, exit code, cwd, timestamp, source lane, provenance, artifact existence, and optional artifact SHA-256.
- Added `completionStatus`, `evidenceIntegrity`, `laneTaxonomyVersion`, artifact/provenance details, and product-versus-harness boundary text to directional pilot outputs.
- Changed directional pilot CLI success so skeleton or incomplete evidence remains `hold` instead of reporting a false top-level pass.
- Added a completed sample evidence fixture and updated the operator guide for completed pilot generation.

### RED/GREEN Evidence

- RED: `node --test .harness/test/v2-p2-conductor.test.js` failed two new PVH-FUP-001 tests because evidence-file ingestion did not yet populate completed lane evidence.
- GREEN: `node --test .harness/test/v2-p2-conductor.test.js` passed with 18 tests after implementation.

### Verification Evidence

- `node --test .harness/test/v2-p2-conductor.test.js` -> pass, 18 tests.
- `npm.cmd run harness:directional-pilot -- --apply --evidence-file reference/evidence/fixtures/directional-pilot-completed-evidence.json` -> pass, `completionStatus: pass`.
- `npm.cmd run docs:commands:check` -> pass, diagnostics 0.
- `npm.cmd test` -> pass, 406 tests.
- `npm.cmd run harness:payload-boundary` -> pass.
- `python tools\harness_cli.py validate` -> pass, errors 0.
- `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report` -> scanner decision `review`; only pre-existing test fixture findings outside touched files.

### Security Review Evidence

- Packet review summary: `.harness/reports/security/PVH-FUP-001-security-review.md`
- Latest scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-091021.md`
- Touched files introduced no secrets, credentials, cookies, browser storage, new dependencies, network calls, destructive commands, or approval-authority mutation.

### Compound Learning Evidence

- Captured reusable lesson: `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`

### Direction Principle Trace

The packet preserves the direction principles from `2. 검증 항목별 상세 결과`:

- Friction and missing proof are surfaced as `hold` or findings, not hidden.
- Long-memory and compound-learning evidence were consulted and updated.
- TDD remained real through failing PVH-FUP-001 tests before implementation.
- Confidence control was strengthened by making top-level CLI success follow completed evidence status.
- Manual notes and user agreement cannot override missing artifacts, exit codes, hashes, or provenance.
- Product behavior evidence remains separate from harness structural validation.
- Security review remains packet-bound evidence, not broad approval.
- Browser evidence keeps policy-bound statuses and cannot become a false pass.
- Manual guidance now matches the actual evidence-file command path.
- Changes stayed localized to directional pilot runtime, tests, guide, and fixtures.
- AI/review output remains advisory and authority-bounded.
- Pilot output remains bounded, digest-oriented, and maintainable.

No touched direction principle was weakened.
