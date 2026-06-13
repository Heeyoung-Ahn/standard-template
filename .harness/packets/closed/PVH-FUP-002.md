---
packet_id: PVH-FUP-002
packet_type: work
title: 'Requirement Trace Matrix'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-FUP-001.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-002

**Title:** Requirement Trace Matrix  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Make requirements traceability visible as a first-class operator artifact: requirement -> packet -> implementation file -> test -> evidence -> documentation -> risk/review status.

The packet must preserve the PVH direction principles: no generated approval authority, product requirement coverage and harness structural validation must remain separate, missing evidence must stay visible as `warn` or `hold`, and reviewer/security/residual-risk fields must remain independent evidence rather than closeout authority.

## 2. Source Trace

Source refs:

- `docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md`
- `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
- `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`
- `.harness/packets/closed/PVH-FUP-001.md`

Related plan item:

- `POST_PVH_WAVE_FOLLOWUP_PLAN.md` section `PVH-FUP-002 Requirement Trace Matrix`.

Plan approval evidence:

- 2026-06-13 KST: user approved the follow-up plan and asked to open the first packet.
- 2026-06-13 KST: user completed PVH-FUP-001 and then asked, "다음 패킷을 열어 주세요."

Implementation approval status:

- Approved by explicit user message for `WORK_PACKET PVH-FUP-002`.

Prior solution memories checked:

- `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`
- `.harness/memory/solutions/20260612-221627-transition-apply-must-preflight-before-mutation.md`
- `.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md`
- `.harness/memory/solutions/20260612-231500-ai-review-and-refactor-surfaces-must-remain-advisory.md`
- `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`
- `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`

## 3. Scope Included

- Inspect current payload packet, evidence, validation, review, and documentation surfaces in `final-artifacts/standard-harness`.
- Add a trace matrix command or report builder.
- Parse existing packet fields, requirement references, verification manifests, evidence manifests, security review artifacts, and documentation links where those artifacts exist.
- Report missing links as `warn` or `hold` depending on lane strictness.
- Distinguish product requirement coverage from harness structural validation coverage.
- Include row classification for product behavior, harness validation, security review, browser evidence, documentation, risk, and reviewer status.
- Include reviewer profile, specialist reviewer routing, security reviewer status, residual-risk disposition, risk owner, risk impact, mitigation, and closeout blocking decision fields when those artifacts exist.
- Add a sample trace fixture or sample packet evidence that demonstrates complete and incomplete trace rows.
- Add manual guidance for how to author traceable requirements and packet source refs.
- Stabilize trace matrix schema enough for later operator digest work to consume without redefining core fields.
- Capture packet-bound security review and compound learning if implementation reveals reusable patterns.

## 4. Scope Excluded

- Full semantic requirement inference from arbitrary prose.
- Automatically approving requirement coverage.
- Rewriting old closed packets except for optional sample fixtures.
- Treating trace output as implementation approval, closeout approval, release approval, security approval, reviewer approval, residual-risk acceptance, or product verification by itself.
- Live provider-backed AI review.
- Network/API calls.
- New dependencies unless separately approved.
- Broad refactors outside trace matrix runtime, tests, fixtures, and related docs.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- A trace matrix command/report exists and is documented.
- A sample product packet shows every requirement mapped to at least one test/evidence item.
- Missing test or evidence links are flagged with actionable next steps.
- The matrix explicitly states whether each row is product behavior, harness validation, security review, browser evidence, or documentation.
- Open critical risk rows expose owner, impact, mitigation, and whether implementation or closeout must remain blocked.
- Reviewer profile and specialist/residual-risk disposition are visible when required by the packet risk class.
- Generated trace output cannot mark a packet as complete.
- Product requirement coverage and harness structural validation coverage remain separate in JSON and Markdown/report output.
- Trace output can consume the PVH-FUP-001 directional pilot lane taxonomy where useful without changing its meaning.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map current traceable surfaces | Identify packet fields, evidence manifests, verification outputs, security reports, docs links, and PVH-FUP-001 pilot schema to reuse | Code/doc references in closeout |
| T2 | Add RED complete-trace fixture | Current harness lacks a first-class matrix showing requirement -> packet -> file -> test -> evidence -> docs -> risk/review | Targeted test fails first |
| T3 | Add RED missing-link fixtures | Missing test, missing evidence, missing doc, and missing security review rows must be actionable `warn`/`hold` | Targeted tests fail first |
| T4 | Add RED product/harness separation fixture | Product behavior rows must not be merged with harness validation rows | Targeted test fails first |
| T5 | Implement trace schema and builder | Matrix rows expose requirement id, source, packet, files, tests, evidence, docs, risk/review fields, status, next action, and authority denial | Targeted tests pass |
| T6 | Implement CLI/report output | Command writes bounded JSON and Markdown/operator report without mutating state | Golden output tests pass |
| T7 | Update manual guidance | Future agents can author traceable requirements and packet source refs without guessing schema | Docs command audit or targeted docs test |
| T8 | Run full verification and security review | Guarded trace/report surface has packet-bound review evidence | Payload tests, payload boundary, root validation, security review |
| T9 | Close packet with direction-principle trace | Closeout records every touched principle and confirms none were weakened | Packet closeout evidence |

## 7. Approval Boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-FUP-002`.

Non-authority examples:

- this draft packet being opened,
- plan approval,
- prior PVH-PKT or PVH-FUP approvals,
- generated summaries,
- handoff text,
- validation reports,
- directional pilot output,
- trace matrix output,
- AI review output,
- subagent recommendations,
- passing tests.

This packet may not grant Ready For Code, implementation approval, security approval, release approval, migration approval, closeout approval, product verification, AI-review approval, reviewer disposition, or residual-risk acceptance to any other packet or product.

## 8. Verification Plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for:
  - complete trace rows,
  - missing evidence,
  - missing documentation,
  - missing security review,
  - product versus harness validation separation,
  - reviewer profile visibility,
  - specialist reviewer routing,
  - residual-risk disposition,
  - open critical risk owner/impact/mitigation/blocking decision,
  - authority denial.
- Golden/sample output tests for JSON and Markdown/report output.
- Manual command audit.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security Considerations

- Risk mode is guarded because this packet aggregates requirements, evidence, security review, browser evidence, reviewer disposition, and risk fields into one operator-facing artifact.
- Trace fixtures must not store real secrets, cookies, credentials, raw browser storage, private keys, tokens, or unbounded transcripts.
- Trace output must not create a false sense of product verification, security approval, closeout readiness, release readiness, or residual-risk acceptance.
- Missing or conflicting source artifacts must remain visible as `warn`, `hold`, or `block`, not silently pass.
- Security review output remains review evidence, not security approval for unrelated packets.
- Trace matrix output must not mutate approval, release, migration, risk, packet closeout, reviewer disposition, or residual-risk state.
- Rollback or safe recovery: revert touched runtime/tests/docs/fixture files and rerun targeted trace tests, payload tests, payload boundary, root validation, and security review.

## 10. Compound Learning Target

Capture reusable learning if implementation reveals a repeatable pattern for:

- mapping requirements to evidence without semantic overclaiming,
- separating product behavior coverage from harness structural validation,
- preserving reviewer/security/risk fields as evidence rather than authority,
- designing trace schema that later operator digest can consume,
- preventing missing evidence from becoming a false pass.

## 11. Direction Principle Trace

Touched principles:

- Friction loop: missing trace links should become actionable evidence and next steps.
- Long memory: prior solution memories and PVH-FUP-001 lane taxonomy should inform schema design.
- Compound engineering: trace rows should make later digest and review packets easier.
- TDD realism: complete and missing-link behaviors must start with RED/GREEN fixtures.
- Confidence control: trace output must not overclaim completion, approval, release, or product verification.
- Anti-rubber-stamp: user agreement, AI output, and manual notes remain separate from evidence and approval boundaries.
- Product verification: product checks must remain separate from harness structural/state validation.
- Security/review: security review and reviewer disposition remain independent evidence.
- Real browser evidence: browser evidence rows preserve honest pass/warn/hold/blocked states.
- Skill invocation: execution should use the appropriate TDD, verification, security-review, and compound-learning workflows.
- Manual fidelity: trace authoring instructions must match actual command behavior and failure modes.
- Anti-spaghetti: changes should stay localized to existing report/test/docs surfaces.
- Refactor awareness: trace results may expose debt but should not perform broad refactors.
- AI-assisted review: AI output remains advisory and authority-bounded.
- Token discipline: trace output should stay bounded and digest-oriented.
- Maintenance docs: guide, fixtures, and closeout evidence should be maintainable by future operators.

Closeout must explicitly state that none of these touched direction principles were weakened.


## Approval Evidence

- 2026-06-13T09:27:40Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-FUP-002 for implementation within its stated scope.

## 12. Closeout Evidence

**Closed:** 2026-06-13  
**Result:** Implemented within approved PVH-FUP-002 scope.

### Implementation Summary

- Added `harness:trace-matrix` / P2 `trace-matrix` command.
- Added requirement trace matrix JSON and Markdown output.
- Added row validation for packet path, implementation files, tests, evidence manifests, documentation, reviewer profile, specialist review, security review, residual-risk disposition, and risk owner/impact/mitigation.
- Added packet-field fallback for evidence manifest and documentation paths.
- Preserved product requirement coverage versus harness structural validation separation through `validationKind` and boundary text.
- Added sample trace fixture, evidence manifest fixture, operator guide, and command taxonomy classification.

### RED/GREEN Evidence

- RED: `node --test .harness/test/v2-p2-conductor.test.js` failed because `buildRequirementTraceMatrix` was not exported and the command surface did not exist.
- GREEN: targeted `node --test .harness/test/v2-p2-conductor.test.js` passed with 21 tests after implementation.
- Regression fix: full `npm.cmd test` first found the new script missing from command taxonomy; `reference/commands/COMMAND_TAXONOMY.md` was updated and the taxonomy test passed.

### Verification Evidence

- `node --test .harness/test/v2-p2-conductor.test.js` -> pass, 21 tests.
- `node --test .harness/test/template-health-docs.test.js` -> pass, 28 tests.
- `npm.cmd run harness:trace-matrix -- --apply --trace-file reference/evidence/fixtures/requirement-trace-matrix.json` -> pass, `completionStatus: pass`.
- `npm.cmd run docs:commands:check` -> pass, diagnostics 0.
- `npm.cmd test` -> pass, 409 tests.
- `npm.cmd run harness:payload-boundary` -> pass.
- `python tools\harness_cli.py validate` -> pass, errors 0.
- `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report` -> scanner decision `review`; only pre-existing test fixture findings outside touched files.

### Security Review Evidence

- Packet review summary: `.harness/reports/security/PVH-FUP-002-security-review.md`
- Latest scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-093618.md`
- Touched files introduced no secrets, credentials, cookies, browser storage, new dependencies, network calls, destructive commands, or approval-authority mutation.

### Compound Learning Evidence

- Captured reusable lesson: `.harness/memory/solutions/20260613-093700-requirement-trace-matrix-must-not-become-coverage-approval.md`

### Direction Principle Trace

The packet preserves the direction principles from `2. 검증 항목별 상세 결과`:

- Friction loop: missing trace links become actionable `warn`, `hold`, or `block` findings.
- Long memory and compound engineering: prior solution memories informed the no-false-pass and no-authority design; new trace learning was captured.
- TDD realism: core behavior was added through RED/GREEN targeted tests and full regression caught taxonomy drift.
- Confidence control: trace output cannot overclaim completion, approval, release, product verification, or residual-risk acceptance.
- Anti-rubber-stamp: user approval, manual row data, and generated reports remain separate from evidence and approval boundaries.
- Product verification: product behavior rows remain distinct from harness validation rows.
- Security/review: reviewer profile, specialist review, security review, and residual risk stay independent evidence fields.
- Real browser evidence: browser evidence can be represented by row kind without upgrading missing evidence to pass.
- Manual fidelity: operator guidance and command taxonomy now include the runnable trace matrix command.
- Anti-spaghetti and refactor awareness: changes stayed localized to P2 conductor, tests, docs, command taxonomy, and bounded fixtures.
- AI-assisted review: no AI output authority was introduced.
- Token discipline: output is bounded to row summaries, findings, and artifact paths.
- Maintenance docs: guide, fixture, command taxonomy, security review summary, and solution memory were added.

No touched direction principle was weakened.
