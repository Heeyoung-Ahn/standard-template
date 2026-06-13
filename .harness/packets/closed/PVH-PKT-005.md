---
packet_id: PVH-PKT-005
packet_type: work
title: 'Reviewer Profile And Risk Classifier Precision'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-12T22:43:00Z
source_refs: ['docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-PKT-004.md', '.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md', '.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-PKT-005

**Title:** Reviewer Profile And Risk Classifier Precision  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-12

## 1. Objective

Reduce reviewer-profile over-escalation for lightweight local-only apps while preserving escalation for genuinely security-sensitive, governance-sensitive, data-sensitive, release-sensitive, approval/RBAC, audit, or external-integration work. The classifier must explain both positive and negative signals so operators can understand why reviewers were or were not recommended.

## 2. Source trace

- Source refs: `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`, `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`, `.harness/packets/closed/PVH-PKT-004.md`
- User request source: 2026-06-13 KST user asked `PVH-PKT-005 Reviewer Profile And Risk Classifier Precision 패킷 개설을 진행해주세요.`
- Related plan item: `POST_VALIDATION_HARNESS_HARDENING_PLAN.md` section `PVH-PKT-005 Reviewer Profile And Risk Classifier Precision`
- Related validation finding: lightweight localStorage task-board work over-recommended governance, release/SRE, and data-correctness reviewers because terms such as evidence, approval, and localStorage were treated as positive escalation signals without local-only negative signals.
- Prior learning checked:
  - `.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md`
  - `.harness/memory/solutions/20260612-221627-transition-apply-must-preflight-before-mutation.md`
  - `.harness/memory/solutions/20260612-222832-browser-fallback-evidence-must-not-become-false-pass.md`

## 3. Scope included

- Inspect the existing reviewer profile classifier, risk classifier, reviewer profile CLI output, and related tests in `final-artifacts/standard-harness`.
- Add negative-signal handling for lightweight local-only work, including `local-only`, `no auth`, `no DB`, `no API`, `no deploy`, `no external network`, `static/local browser app`, and equivalent explicit evidence.
- Prevent generic words such as `evidence`, `approval`, `audit`, or `localStorage` from requiring governance/release/data reviewers by themselves when negative signals prove no auth, DB, API, deploy, external network, or regulated workflow.
- Preserve escalation for real approval workflows, RBAC/authorization, audit/compliance systems, sensitive data, migrations, release/deploy, external integrations, payments, and security-sensitive content.
- Add classifier output fields or diagnostics that explain positive signals and negative signals separately.
- Add regression fixtures for lightweight local task-board classification and high-risk approval/RBAC/audit classification.
- Update operator docs only if command output, reviewer recommendation fields, or classifier interpretation changes.
- Capture scoped security review and compound learning if implementation reveals a reusable classifier precision pattern.

## 4. Scope excluded

- Browser evidence fallback; completed in `PVH-PKT-004`.
- Guard command usability and security/manual example fidelity; belongs to `PVH-PKT-006`.
- AI-assisted review, refactor audit, or context hard-budget policy; belongs to `PVH-PKT-007`.
- Adding new reviewer roles or changing reviewer role authority.
- Removing security/governance/data/release escalation from genuinely sensitive work.
- Any approval-state, Ready For Code, release, migration, or security gate relaxation.
- Dependency additions or package upgrades.

## 5. Acceptance criteria

- A local-only task-board fixture with `localStorage`, product evidence, and approval wording recommends QA/UX/staff at most and does not require governance, release/SRE, data-correctness, or CSO solely from generic wording.
- Approval/RBAC/audit fixture still escalates to governance and CSO/security reviewers.
- Sensitive-data or external-integration fixture still escalates to data/security reviewers.
- Release/deploy fixture still escalates to release/SRE reviewers.
- Classifier output explains positive signals and negative signals in operator-readable fields.
- Negative signals can reduce over-escalation only when they are explicit and compatible with the file paths/text being classified.
- Negative signals cannot suppress positive high-risk signals such as auth, RBAC, payments, regulated data, production deploy, external integration, or migration.
- Existing reviewer-profile and risk-classifier tests remain green.
- `npm.cmd test` passes in `final-artifacts/standard-harness`.
- `npm.cmd run harness:payload-boundary` passes for clean payload mode.
- `python tools\harness_cli.py validate` passes at root.
- Closeout evidence states that report section `2. 검증 항목별 상세 결과` direction principles were not weakened.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Map current reviewer/risk classifier signals | Identify where reviewer roles are selected and which terms over-escalate lightweight local apps | Code references in closeout notes |
| T2 | Add RED local-only over-escalation fixture | Current classifier requires governance/release/data for a local-only task-board fixture | Targeted reviewer-profile test fails first |
| T3 | Add RED high-risk preservation fixtures | Approval/RBAC/audit, sensitive data, and release/deploy fixtures prove escalation must remain | Targeted reviewer-profile tests |
| T4 | Implement positive/negative signal model | Classifier separates positive and negative signals without hiding high-risk triggers | Targeted tests pass |
| T5 | Add operator-readable explanation fields | Output names why reviewers were recommended or suppressed | Golden/result shape assertions |
| T6 | Update docs if output changed | Manual/command docs explain negative-signal meaning and stop conditions | Docs command audit if docs changed |
| T7 | Security/review closeout | Confirm no sensitive work can be under-escalated by local-only wording | Scoped security review report |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-PKT-005`.

Non-authority examples:

- this packet being opened,
- approval of any prior `PVH-PKT-*` packet,
- generated summaries,
- handoff text,
- a classifier output that merely looks lower-risk,
- rough agreement,
- passing structural validation,
- absence of correction.

This packet may not grant Ready For Code, implementation, security, release, migration, closeout, or residual-risk approval to any product packet. It only tunes reviewer-profile/risk-classifier recommendation precision.

## 8. Verification plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted reviewer profile/risk classifier tests:
  - local-only task-board fixture avoids governance/release/data over-escalation,
  - approval/RBAC/audit fixture preserves governance/CSO escalation,
  - sensitive-data or external-integration fixture preserves data/security escalation,
  - release/deploy fixture preserves release/SRE escalation,
  - output includes positive and negative signal explanations.
- Related regression tests for existing high-risk approval workflow.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Root validation: `python tools\harness_cli.py validate`.

## 9. Security considerations

- Reviewer classification is guarded because under-escalation can skip security, governance, data, release, or compliance review.
- Negative signals must be explicit and cannot override strong positive indicators for auth, RBAC, approvals, audit/compliance systems, sensitive data, payments, external integrations, deploy/release, migrations, or production operations.
- Security review must check for false low-risk/false no-review states and prompt-injection-like text in classifier inputs.
- Rollback or safe recovery: revert touched classifier runtime/tests/docs files and rerun targeted classifier tests, full payload tests, payload boundary, and root validation.

## 10. Compound learning target

Capture reusable learning if implementation reveals a general pattern for classifier precision, negative-signal safety, or preserving high-risk escalation while reducing lightweight friction.

## 11. Direction principle trace

Touched principles:

- Friction loop: over-escalated reviewer friction becomes a testable classifier rule.
- Long memory: reusable classifier precision patterns should be recorded.
- Compound engineering: local-only negative signals should improve later lightweight app implementation.
- TDD realism: start with RED fixtures for over-escalation and escalation preservation.
- Confidence control: lower reviewer recommendations must be evidence-backed and explained.
- Anti-rubber-stamp: user wording cannot suppress real high-risk signals.
- Product verification: reviewer recommendation is not product verification or closeout approval.
- Security/review: high-risk work must still receive appropriate security/governance/data/release review.
- Skill invocation: review and security skills should be visible when implementation begins.
- Manual fidelity: docs must match actual classifier output if output changes.
- Anti-spaghetti: keep signal rules localized in classifier/reviewer-profile boundaries.
- Refactor awareness: avoid broad risk taxonomy rewrite unless a separate packet opens it.
- AI-assisted review: classifier output remains advisory routing evidence, not approval authority.
- Token discipline: explanations should be compact and not require full-context rereads.
- Maintenance docs: closeout must include verification and any docs/schema updates.

Closeout must explicitly state that none of these touched direction principles were weakened.

## 12. Closeout

**Closed:** 2026-06-12T22:43:30Z  
**Result:** implemented  

### Implementation summary

- Added reviewer classifier signal separation for `positive`, `negative`, and `suppressed` reviewer signals.
- Added explicit local-only/no-external-surface suppression for noisy reviewer escalation.
- Preserved escalation for high/critical risk, PRF-06/PRF-10, approval/RBAC/permission/authorization/audit, data, migration, release/deploy, external integration, core, and contract signals.
- Added RED/GREEN fixtures for local-only task-board over-escalation and local-only approval/RBAC/audit preservation.
- Updated the P2 conductor guide to document `reviewerSignals`.
- Captured scoped security review and compound learning.

### Verification evidence

- `python tools\harness_cli.py validate --for-route execute` passed before implementation.
- `node --test .harness/test/v2-p2-conductor.test.js` passed.
- `node --test .harness/test/v2-p2-conductor.test.js .harness/test/release-hardening.test.js .harness/test/lane-classifier-gate.test.js .harness/test/risk-classifier.test.js` passed.
- `npm.cmd run docs:commands:check` passed.
- `npm.cmd test` passed with 395 passing tests.
- `npm.cmd run harness:payload-boundary` passed in clean-payload mode.
- `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings, and 0 info.

### Security and learning evidence

- Security review: `.harness/reports/security/PVH-PKT-005-security-review.md`
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260612-224140.md`
- Compound learning: `.harness/memory/solutions/20260612-224255-negative-classifier-signals-must-not-hide-positive-risk.md`

### Direction principle closeout

The direction principles from report section `2. 검증 항목별 상세 결과` were not weakened. The change reduces reviewer friction only when explicit evidence supports it, keeps high-risk/security/governance/data/release escalation intact, adds TDD coverage, records operator-readable rationale, updates documentation, and captures reusable compound learning.



## Approval Evidence

- 2026-06-12T22:35:34Z: 2026-06-13 KST user said: I approve WORK_PACKET PVH-PKT-005 for implementation within its stated scope.
