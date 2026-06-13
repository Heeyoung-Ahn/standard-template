---
packet_id: PVH-FUP-009
packet_type: work
title: 'Fresh-Copy Manual Fidelity Smoke Closure'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-13T00:00:00+09:00
source_refs: ['docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md', 'docs/reports/POST_PVH_WAVE_FOLLOWUP_IMPLEMENTATION_REVIEW.md', '.harness/packets/closed/PVH-FUP-006.md', '.harness/packets/closed/PVH-FUP-008.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: PVH-FUP-009

**Title:** Fresh-Copy Manual Fidelity Smoke Closure  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Close the remaining `POST_PVH_WAVE_FOLLOWUP_PLAN.md` evidence gap around fresh copied payload manual rehearsal.

The packet must make the compressed first-run rehearsal match actual copied-starter behavior: non-interactive init guidance must be runnable or explicitly separated from human-only placeholders, and the first-run command blocks must be executable, safely preflightable, or honestly manual-only in a fresh copied payload smoke.

## 2. Source Trace

Source refs:

- `docs/planning/POST_PVH_WAVE_FOLLOWUP_PLAN.md`
- `docs/reports/POST_PVH_WAVE_FOLLOWUP_IMPLEMENTATION_REVIEW.md`
- `.harness/packets/closed/PVH-FUP-006.md`
- `.harness/packets/closed/PVH-FUP-008.md`

Related findings:

- `PVH-FUP-006` classified first-run command blocks but did not prove the full fresh-copy first-run path.
- The rehearsal primary path says non-interactive init, while the current command block is a `manual-only` placeholder without the fuller non-interactive example used elsewhere in the starter docs.

## 3. Scope Included

- Update `reference/manuals/human/first-run-rehearsal.md` so its primary path includes a copy-ready non-interactive init example or clearly links to one without forcing operators to choose among competing quickstarts.
- Preserve a separate `manual-only` placeholder only for human-edited project-specific values.
- Add or extend a manual fidelity test/smoke that extracts the first-run rehearsal command blocks and verifies:
  - `executable` blocks can run in a fresh copied payload or are represented by safe deterministic checks,
  - `preflight` blocks are syntactically valid and safely preflighted or explicitly skipped because placeholders are required,
  - `manual-only` blocks are never executed with placeholders,
  - the non-interactive init command shape matches the actual `harness:init` interface.
- Capture fresh copied payload evidence for the first-run rehearsal smoke.
- Keep `harness:validate` clearly separate from product verification.
- Update command/manual docs only where needed to keep the compressed first-run page aligned with actual behavior.

## 4. Scope Excluded

- Changing runtime init semantics unless the current command examples are objectively invalid.
- Removing detailed manuals.
- Publishing, deployment, registry release, credential handling, or network use.
- Treating manual smoke, harness validation, or packaging readiness as product behavior verification.
- Staging, committing, or pushing unless separately requested.

## 5. Acceptance Criteria

- A fresh copied payload can run a documented first-run rehearsal smoke without editing source files.
- The first-run rehearsal contains a copy-ready non-interactive init example or a single unambiguous pointer to the copy-ready command.
- Every command block remains classified as `executable`, `preflight`, or `manual-only`.
- Placeholder-containing commands are not executed by automated tests.
- The test/smoke fails if the rehearsal promises non-interactive init but only provides an ambiguous manual-only init placeholder.
- The rehearsal still states that `harness:validate` is not product verification.
- No generated runtime artifacts are left in the reusable payload after verification.

## 6. Implementation Plan

| Task ID | Task | Acceptance Check | Verification |
|---|---|---|---|
| T1 | Map first-run command blocks and init interfaces | Current mismatch is documented | Code/doc references in closeout |
| T2 | Add RED manual smoke assertion | Existing rehearsal fails on missing runnable non-interactive init path | Targeted test fails first |
| T3 | Update first-run rehearsal wording and command blocks | One primary path is runnable or explicitly manual-only | Targeted docs/manual test passes |
| T4 | Add fresh copied payload rehearsal smoke | Copy can run safe executable/preflight checks | Fresh-copy smoke passes |
| T5 | Run verification and cleanup | No reusable-payload runtime artifacts remain | Payload tests, boundary, root validation |
| T6 | Close with direction-principle trace | Manual fidelity and confidence control are preserved | Packet closeout evidence |

## 7. Approval Boundary

This draft packet is not implementation approval.

Implementation requires explicit user approval naming this packet, for example:

```text
I approve WORK_PACKET PVH-FUP-009 for implementation within its stated scope.
```

This packet may not grant implementation approval, closeout approval, product verification, release approval, security approval, reviewer disposition, risk closure, or residual-risk acceptance.

## 8. Verification Plan

- Root route validation before execute: `python tools\harness_cli.py validate --for-route execute`.
- Targeted RED/GREEN manual fidelity tests.
- Fresh copied payload first-run rehearsal smoke.
- Docs command audit if docs changed: from `final-artifacts\standard-harness`, run `npm.cmd run docs:commands:check`.
- Full payload tests: from `final-artifacts\standard-harness`, run `npm.cmd test`.
- Payload boundary: from `final-artifacts\standard-harness`, run `npm.cmd run harness:payload-boundary`.
- Root validation: `python tools\harness_cli.py validate`.
- Security review if touched files or generated evidence cross guarded surfaces.

## 9. Security Considerations

- Do not execute placeholder commands as real commands.
- Do not collect or store credentials, tokens, browser session data, or environment-specific secrets.
- Smoke commands must remain local and non-destructive.
- Fresh-copy temporary output must not be promoted into the reusable payload unless it is intentional documentation or test fixture evidence.

## 10. Direction Principle Trace

Touched principles:

- Manual fidelity
- Confidence control
- Anti-rubber-stamp
- Product verification separation
- Token discipline
- Maintenance docs

Closeout must explicitly state that none of these direction principles were weakened.



## Approval Evidence

- 2026-06-13T12:43:54Z: 2026-06-13 KST user instructed: '009 먼저 진행하세요.'

## Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Updated `reference/manuals/human/first-run-rehearsal.md` so the primary path includes the copy-ready `--non-interactive` init command shape.
- Kept placeholder-bearing init examples as `manual-only`.
- Added `harness:sync-state` before separate `validate`, `status`, and `context` checks so fresh copied starter status converges after init.
- Updated the starter bootstrap state row to point operators to non-interactive init for copied-starter setup.
- Added a docs/manual regression assertion that fails if the first-run rehearsal promises non-interactive init without the matching command shape.
- Moved the later `PVH-FUP-010` draft to `.harness/packets/planned/PVH-FUP-010.md` and incorporated subagent plan-review feedback so it no longer blocks `PVH-FUP-009` execution.

### TDD Evidence

- RED: `node --test .harness/test/template-health-docs.test.js` failed because `reference/manuals/human/first-run-rehearsal.md` did not include the copy-ready non-interactive init command shape.
- GREEN: `node --test .harness/test/template-health-docs.test.js` passed with 29 tests after updating the manual.

### Fresh Copied Payload Smoke

Fresh copy path:

- `C:\tmp\pvh-fup-009-smoke\standard-harness`

Commands:

- `npm.cmd run harness:init -- --non-interactive --project-name "PVH FUP 009 Smoke" --project-slug "pvh-fup-009-smoke" --user-goal "Verify first-run rehearsal smoke" --ops-goal "Confirm manual fidelity" --approval-goal "No approval by smoke" --profiles none` passed.
- `npm.cmd run harness:sync-state` passed and produced ordered `validate -> validation-report -> context -> status` convergence.
- `npm.cmd run harness:validate` passed before sync-state as structural validation.
- `npm.cmd run harness:status` passed after sync-state, with workflow gate still correctly blocked by open kickoff decision.
- `npm.cmd run harness:context` passed.
- `npm.cmd run harness:packaging-readiness -- --readiness-file reference/evidence/fixtures/packaging-readiness.json` passed without `--apply`, preserving evidence-only behavior.

### Verification Evidence

- `npm.cmd run docs:commands:check` passed with 45 docs, 315 command references, and 0 diagnostics.
- `npm.cmd test` passed with 423 tests.
- `npm.cmd run harness:payload-boundary` passed in clean-payload mode.
- `python tools\harness_cli.py validate` passed with 0 errors, 0 warnings, and 0 info.

### Security Evidence

- Packet summary: `.harness/reports/security/PVH-FUP-009-security-review.md`.
- Scanner report: `.harness/reports/security/SECURITY_REVIEW_20260613-124732.md`.
- Decision was `review` because of two existing review-severity test fixtures not introduced by this packet.
- No command guard findings were reported.

### Compound Learning

- Added `.harness/memory/solutions/20260613-124800-first-run-rehearsal-smoke-needs-sync-state.md`.
- Updated `.harness/memory/learning-index.md`.

### Direction Principle Closeout

The packet strengthened first-run manual fidelity while preserving the direction principles from `PAYLOAD_HARNESS_VALIDATION_REPORT.md` section `2. 검증 항목별 상세 결과`.

None of the touched direction principles were weakened:

- Manual fidelity: the first-run rehearsal now includes the non-interactive init command shape it promises and a fresh-copy smoke proved the sequence.
- Confidence control and anti-rubber-stamp: status and sync-state output remain evidence only and do not approve kickoff, product behavior, release, closeout, or risk closure.
- Product verification separation: the manual still states that harness validation is not product verification.
- Token discipline: the compact first-run page remains short and points deeper material behind links.
- Maintenance docs: reusable learning and packet closeout evidence were recorded.
