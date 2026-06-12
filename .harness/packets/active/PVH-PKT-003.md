---
packet_id: PVH-PKT-003
packet_type: work
title: 'Transition Apply Safety'
risk_mode: guarded
route: execute
status: draft
approval_status: not_approved
created: 2026-06-12T22:10:00Z
source_refs: ['docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md', 'docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md', '.harness/packets/closed/PVH-PKT-002.md', '.harness/memory/solutions/20260612-220234-bootstrap-risk-closure-must-not-become-approval.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-PKT-003

**Title:** Transition Apply Safety  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Draft  
**Approval Status:** Not approved  
**Created:** 2026-06-12

## 1. Objective

Make `transition --apply` validation-first and mutation-second so blocking implementation-transition or closeout diagnostics cannot partially mutate DB/state. If transition apply is blocked, the command must name the failed preflight and leave active owner, stage, work item status, handoff, and generated state unchanged.

## 2. Source trace

- Source refs: `docs/planning/POST_VALIDATION_HARNESS_HARDENING_PLAN.md`, `docs/reports/PAYLOAD_HARNESS_VALIDATION_REPORT.md`, `.harness/packets/closed/PVH-PKT-002.md`
- User approval source: pending explicit approval for `WORK_PACKET PVH-PKT-003`
- Related plan item: `POST_VALIDATION_HARNESS_HARDENING_PLAN.md` section `PVH-PKT-003 Transition Apply Safety`
- Related finding: `Transition apply mutates before blocking validation`
- Prior solution memories checked: `python tools\harness_cli.py compound-check --request "PVH-PKT-003 Transition Apply Safety packet 개설"` returned related approval-boundary learning from `PVH-PKT-002`; apply safety must keep mutation authority and approval authority separate.

## 3. Scope included

- Inspect the current payload transition apply flow in `final-artifacts/standard-harness`.
- Add regression coverage that reproduces a blocked `implementation-transition` apply attempt and proves no DB/state mutation occurs.
- Add regression coverage for blocked closeout apply when applicable to the existing transition API.
- Preserve the successful transition path: allowed transitions must still write handoff/state/context as before.
- Change transition apply ordering so preflight/blocking diagnostics are evaluated before any mutating transition side effect.
- Ensure blocked apply output names the failed preflight/check and includes a concrete next action.
- Ensure generated state artifacts are not refreshed to a misleading post-transition state when apply is blocked.
- Update operator docs only if command behavior, output fields, or troubleshooting guidance changes.
- Capture security review and compound learning if implementation reveals a reusable mutation-order pattern.

## 4. Scope excluded

- Bootstrap risk close/defer behavior; completed in `PVH-PKT-002`.
- New decision-closure CLI behavior.
- Browser evidence fallback policy; belongs to `PVH-PKT-004`.
- Reviewer profile classifier, AI-assisted review, refactor audit, or context hard-budget work.
- Broad transition UX redesign or route taxonomy changes not required to make apply safe.
- Dependency additions or package upgrades.
- Any relaxation of Ready For Code, security, release, migration, or Reviewer closeout gates.

## 5. Acceptance criteria

- A regression fixture proves blocked `planner-to-developer` or equivalent implementation-transition `--apply` exits/fails before mutation when required preflight diagnostics block.
- The blocked regression proves active owner/stage/work item status/latest handoff/generated state remain unchanged.
- A closeout-blocked transition fixture proves the same no-mutation behavior where the current transition surface supports closeout apply.
- A successful transition fixture still passes and shows handoff/state updates are preserved.
- CLI output for blocked apply names the failed preflight/check and gives a concrete next action.
- `npm.cmd test` passes in `final-artifacts/standard-harness`.
- `npm.cmd run harness:payload-boundary` passes for clean payload mode.
- `python tools\harness_cli.py validate` passes at root.
- Closeout evidence states that report section `2. 검증 항목별 상세 결과` direction principles were not weakened.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Map current transition apply mutation order | Identify where validation/preflight runs relative to DB writes/state refresh | Code references in closeout notes |
| T2 | Add RED blocked-transition regression | Test fails on current behavior if mutation occurs before blocking diagnostics | Targeted `node --test` transition fixture |
| T3 | Implement validation-first apply guard | Blocked apply returns structured failure before DB or generated state mutation | Targeted blocked-transition fixture passes |
| T4 | Preserve successful transitions | Existing successful transition tests remain green | Existing transition-related tests and full payload test suite |
| T5 | Add or update docs if output/operation changes | Manual matches actual command/output semantics | Docs command audit if docs changed |
| T6 | Security/review closeout | Guarded mutation-order change reviewed for unsafe approval bypass or partial-state risk | Scoped security review report |
| T7 | Fresh-copy or fixture smoke | Demonstrate blocked apply and successful apply behavior in a realistic payload state | Targeted fixture or disposable copy evidence |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence for `WORK_PACKET PVH-PKT-003`.

Non-authority examples:

- approval of `PVH-PKT-001` or `PVH-PKT-002`,
- generated summaries,
- handoff text,
- rough agreement,
- passing validation,
- absence of correction.

This packet may not grant Ready For Code, implementation, security, release, migration, or residual-risk approval to any product packet. It only hardens transition mutation ordering.

## 8. Verification plan

- Root route validation before execute after approval: `python tools\harness_cli.py validate --for-route execute`
- Targeted transition tests: run the specific test file(s) covering transition apply ordering.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Root validation: `python tools\harness_cli.py validate`.
- Fresh-copy or high-fidelity fixture smoke for blocked transition apply if targeted tests do not already exercise an initialized copied starter.

## 9. Security considerations

- Data/auth/secrets/deployment impact: no intended data, auth, secret, dependency, release, or deployment impact.
- Guarded risk basis: transition apply is a state mutation boundary. Partial state mutation can create false approval, false owner, stale handoff, or misleading generated state.
- Required security review: scoped guarded review of changed transition code, tests, and any command output/docs. Confirm no blocked transition can advance owner/stage/status/handoff, no success transition is silently weakened, and no approval gate is bypassed.
- Rollback or safe recovery: revert touched transition runtime/tests/docs files and rerun payload tests plus root validation.

## 10. Compound learning target

Capture reusable learning if the implementation reveals a general pattern for mutation-order guards, preflight-before-write checks, or generated-state refresh suppression on blocked operations.

## 11. Direction principle trace

Touched principles:

- Friction loop: convert transition-apply friction into regression tests and concrete next-action output.
- Test-based implementation: start with failing blocked-mutation fixture before implementation.
- Confidence control: do not claim transition safety without state-before/state-after evidence.
- Anti-rubber-stamp: prior packet approval cannot authorize this implementation.
- Security/review: guarded mutation boundary requires scoped security review.
- Manual fidelity: update docs only when behavior/output changes and verify examples.
- Long-term maintainability: keep transition guard localized and avoid broad route refactors.

Closeout must explicitly state that none of these touched direction principles were weakened.
