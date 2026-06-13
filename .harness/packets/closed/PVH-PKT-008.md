---
packet_id: PVH-PKT-008
packet_type: work
title: 'Directional Regression Pilot'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-PKT-007.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-PKT-008

**Title:** Directional Regression Pilot  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Create a repeatable directional regression pilot that verifies the post-validation hardening wave against every direction principle from `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md` and the original validation report. The pilot must be runnable by future agents without reconstructing the scenario from memory and must separate clean reusable payload checks from initialized-project checks.

## 2. Source trace

- Source refs:
  - `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`
  - `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`
  - `.harness/packets/closed/PVH-PKT-007.md`
- Related plan item: `POST_VALIDATION_HARNESS_HARDENING_PLAN.md` section `PVH-PKT-008 Directional Regression Pilot`.
- Required behavior from plan:
  - Maintain a repeatable validation pilot that exercises the direction principles in the plan.
  - Include TDD, browser evidence, security review, compound learning, manual-following, context budget, and closeout preflight.
  - Verify the combined wave after P0/P1/P2 surfaces land.
- Prior solution memories checked:
  - `.harness/memory/solutions/20260612-214550-node-sqlite-warning-normalization-for-cli-stderr-tests.md`
  - `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`
  - `.harness/memory/solutions/20260612-221627-transition-apply-must-preflight-before-mutation.md`
  - `.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md`
  - `.harness/memory/solutions/20260612-224255-negative-classifier-signals-must-not-hide-positive-risk.md`

## 3. Scope included

- Inspect existing payload validation, browser evidence, packet preflight, security review, context budget, manual fidelity, and closeout evidence surfaces in `final-artifacts/standard-harness`.
- Add or refine a repeatable pilot instruction/report artifact that maps results to all direction principles.
- Add targeted fixtures or tests proving the pilot report structure separates:
  - clean-payload checks,
  - initialized-project checks,
  - product behavior checks,
  - harness structural/state checks,
  - browser evidence pass/warn/blocked states,
  - security review evidence,
  - compound learning evidence,
  - context-budget evidence,
  - closeout preflight evidence.
- Ensure the pilot can be followed from documented instructions without relying on generated summaries or prior conversational context.
- Update command taxonomy/manual/docs only if a new command or operator flow is introduced.
- Capture packet-bound security review and compound learning if implementation reveals reusable pilot/regression patterns.

## 4. Scope excluded

- Reopening or changing the already closed PVH-PKT-001 through PVH-PKT-007 implementations except where a narrowly scoped regression hook is needed.
- Adding live network-backed AI calls, real provider credentials, paid API use, or new dependencies.
- Claiming product behavior verification from harness structural validation alone.
- Weakening browser evidence policy by turning missing real-browser evidence into a false pass.
- Allowing AI-assisted review, pilot reports, generated summaries, or validation reports to approve, close, release, close risk, or override role authority.
- Broad refactors outside the minimal pilot/report/test/docs surfaces needed for this packet.
- Staging, committing, deployment, migration, or destructive cleanup.

## 5. Acceptance criteria

- Future agents can run the pilot from checked-in instructions without reconstructing the scenario.
- Pilot report maps results to every direction principle from the hardening plan.
- Clean-payload checks and initialized-project checks are explicitly separated.
- Pilot evidence includes TDD, browser evidence, security review, compound learning, manual-following, context budget, and closeout preflight.
- Browser evidence outcome is either a valid pass/conditional pass or an honestly classified `warn`, `hold`, `blocked_environment`, or `not_run_agent_error`.
- The pilot distinguishes harness validation from product feature verification.
- The pilot does not grant approval, release, closeout, risk closure, or residual-risk acceptance.
- Existing payload tests remain green.
- `npm.cmd test` passes in `final-artifacts/standard-harness`.
- `npm.cmd run harness:payload-boundary` passes for clean payload mode.
- `python tools\harness_cli.py validate` passes at root.
- Closeout evidence states that the report section `2. 검증 항목별 상세 결과` direction principles were not weakened.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Map current regression/pilot surfaces | Identify existing validation-report, browser evidence, security review, context, manual, and closeout hooks to reuse | Code/doc references in closeout |
| T2 | Add RED pilot-report structure fixture | Current payload lacks complete direction-principle pilot mapping or separation of clean/initialized/product/harness checks | Targeted test fails first |
| T3 | Add RED pilot evidence coverage fixture | Current pilot evidence does not prove TDD, browser, security, compound, manual, context budget, and closeout-preflight coverage together | Targeted test fails first |
| T4 | Implement minimal pilot/report/docs surface | Pilot is repeatable and checked in without live credentials or new dependencies | Targeted tests pass |
| T5 | Verify browser/product/harness boundary wording | Pilot cannot convert static or structural checks into product/browser pass claims | Browser/pilot fixture and docs audit pass |
| T6 | Run full verification and security review | Guarded regression surface has packet-bound review evidence | Payload tests, payload boundary, root validation, security review |
| T7 | Close packet with direction-principle trace | Closeout records every touched principle and confirms none were weakened | Packet closeout evidence |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-PKT-008`.

Non-authority examples:

- this draft packet being opened,
- generated summaries,
- handoff text,
- previous PVH packet approvals,
- agreement with the hardening plan,
- passing validation,
- pilot report output.

This packet may not grant Ready For Code, implementation approval, security approval, release approval, migration approval, closeout approval, product verification, AI-review approval, or residual-risk acceptance to any other packet or product.

## 8. Verification plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted RED/GREEN tests for pilot report structure and evidence coverage.
- Pilot command/report dry run if a command is introduced.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Related payload tests for validation-report, browser evidence, packet preflight, security review, context budget, and manual fidelity.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review: `python tools\harness_cli.py security-review --path final-artifacts\standard-harness --write-report`.

## 9. Security considerations

- Risk mode is guarded because the pilot touches security review, browser evidence, AI-review boundaries, closeout evidence, and validation authority language.
- Pilot fixtures must not store real secrets, cookies, credentials, raw browser storage, or unbounded transcripts.
- Browser/prompt-injection evidence must remain bounded and evidence-only.
- Security review output remains review evidence, not security approval for unrelated packets.
- Pilot report output must not mutate approval, release, migration, risk, or packet closeout state.
- Rollback or safe recovery: revert touched runtime/tests/docs/report-template files and rerun targeted pilot tests, payload tests, payload boundary, root validation, and security review.

## 10. Compound learning target

Capture reusable learning if implementation reveals a repeatable pattern for wave-level regression pilots, direction-principle traceability, clean-payload versus initialized-project separation, or preventing pilot evidence from becoming false approval.

## 11. Direction principle trace

Touched principles:

- Friction loop: the pilot should expose friction as evidence rather than hide it.
- Long memory: prior packet learnings should feed the regression pilot.
- Compound engineering: the pilot should make future waves easier to validate.
- TDD realism: pilot structure and evidence coverage should start with RED/GREEN fixtures.
- Confidence control: pilot output must not overclaim pass/completion/approval.
- Anti-rubber-stamp: user agreement and AI output remain separate from evidence and approval boundaries.
- Product verification: product checks must be separated from harness structural validation.
- Security/review: security review must be packet-bound evidence.
- Real browser evidence: browser pass/warn/blocked states must be honest.
- Skill invocation: pilot instructions should make required workflow skills visible.
- Manual fidelity: future agents must be able to run the pilot from checked-in instructions.
- Anti-spaghetti: pilot hooks should remain localized to existing validation/report/test surfaces.
- Refactor awareness: pilot can consume advisory refactor evidence without executing refactors.
- AI-assisted review: any AI review remains advisory and authority-bounded.
- Token discipline: context budget evidence is part of the pilot.
- Maintenance docs: pilot instructions/report become maintainable closeout artifacts.

Closeout must explicitly state that none of these touched direction principles were weakened.


## 12. Closeout Evidence

**Closed:** 2026-06-13T08:24:00+09:00  
**Result:** Implemented within approved PVH-PKT-008 scope.

### Implementation Summary

- Added `p2 directional-pilot` / `harness:directional-pilot` as a repeatable evidence-only pilot report surface.
- Added a checked-in operator guide at `reference/artifacts/DIRECTIONAL_REGRESSION_PILOT.md`.
- Added pilot JSON/Markdown output that separates clean-payload, initialized-project, product behavior, and harness structural/state validation lanes.
- Mapped every hardening direction principle to required evidence keys.
- Preserved browser evidence `warn`, `hold`, `blocked_environment`, `not_run_agent_error`, and `not_required` states instead of converting them to false pass.
- Explicitly denied approval, closeout, release, and risk-closure authority in pilot output.

### RED/GREEN Evidence

- RED: `node --test .harness/test/v2-p2-conductor.test.js` failed because `buildDirectionalRegressionPilot` was not exported.
- GREEN: after implementation, `node --test .harness/test/v2-p2-conductor.test.js` passed with 16 tests.

### Verification Evidence

- `npm.cmd run harness:directional-pilot`
- `npm.cmd run docs:commands:check`
- `node --test .harness/test/v2-p2-conductor.test.js .harness/test/template-health-docs.test.js .harness/test/v2-8-docs-commands.test.js .harness/test/v2-8-browser-evidence.test.js .harness/test/packet-preflight.test.js .harness/test/v2-4-risk-adaptive.test.js`
- `npm.cmd test`
- `npm.cmd run harness:payload-boundary`
- `python tools\harness_cli.py validate`

All listed verification commands passed.

### Security Review Evidence

- Packet security review: `.harness/reports/security/PVH-PKT-008-security-review.md`
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-082221.md`
- Scanner decision: `review`
- Disposition: findings are existing test fixtures outside PVH-PKT-008 touched files:
  - `final-artifacts\standard-harness\.harness\test\dev05-tooling.test.js:576`
  - `final-artifacts\standard-harness\.harness\test\v2-2-hardening.test.js:77`

### Compound Learning Evidence

- `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`

### Direction Principle Trace

The report section `2. 검증 항목별 상세 결과` direction principles were not weakened:

- Friction loop: the pilot keeps friction as explicit evidence lanes.
- Long memory: closeout captured reusable learning and references prior solution memories.
- Compound engineering: the pilot makes future hardening waves easier to validate.
- TDD realism: RED/GREEN evidence was captured.
- Confidence control: pilot output is evidence-only and cannot overclaim approval or completion.
- Anti-rubber-stamp: approval and evidence remain separate from generated pilot output.
- Product verification: product behavior checks are separate from harness validation checks.
- Security/review: security review is required evidence and remains independent.
- Real browser evidence: browser outcomes preserve honest pass/warn/blocked states.
- Skill invocation: packet execution used executing-plans, TDD, security-review, verification, and compound-learning guidance.
- Manual fidelity: checked-in guide explains how future agents run the pilot.
- Anti-spaghetti: implementation stayed localized to P2 conductor, tests, package script, and docs.
- Refactor awareness: pilot can consume advisory refactor evidence without performing refactors.
- AI-assisted review: pilot output cannot approve or override AI-review authority boundaries.
- Token discipline: context-budget evidence is a required pilot lane.
- Maintenance docs: pilot guide, command taxonomy, closeout, security review, and solution memory were produced.


## Approval Evidence

- 2026-06-13T08:17:20Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-PKT-008 for implementation within its stated scope.
