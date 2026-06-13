---
packet_id: SH-PROMOTE-001
packet_type: work
title: 'Promotion Boundary Contract'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T14:24:40Z
source_refs: ['User objective: implement five SH-PROMOTE packets for clean starter regeneration', 'final-artifacts/standard-harness payload boundary', '.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md', '.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-PROMOTE-001

**Title:** Promotion Boundary Contract  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Define the promotion boundary contract inside `final-artifacts/standard-harness` so a future product project can distinguish reusable harness/starter files from product-specific or runtime-contaminated files before exporting a clean starter candidate.

## 2. Source trace

- Source refs: ['User objective: implement five SH-PROMOTE packets for clean starter regeneration', 'final-artifacts/standard-harness payload boundary', '.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md', '.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md']
- User approval source: 2026-06-13 user objective: "5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요."
- Related decisions:
  - The implementation target is `final-artifacts/standard-harness`, not the root operating harness.
  - Future product projects will run the promotion workflow from their copied starter payload.
  - Promotion must recreate a clean starter candidate; it must not clean the product project in place.
- Prior solution memories checked:
  - `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`
  - `.harness/memory/solutions/20260613-093700-requirement-trace-matrix-must-not-become-coverage-approval.md`
  - `.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md`
  - `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`

## 3. Scope included

- Add a machine-readable promotion boundary contract to the payload.
- Classify include, exclude, and manual-review paths for future product-project promotion.
- Add tests proving deny rules take priority over include rules.
- Add tests for required candidate surfaces:
  - `.harness/runtime/**`
  - `.harness/test/**`
  - `.agents/rules/**`
  - `.agents/workflows/**`
  - `.agents/skills/**`
  - `reference/manuals/**`
  - `reference/schemas/**`
  - starter-needed `reference/artifacts/**`
  - harness-related `package.json` scripts
  - `START_HERE.md`, `AGENTS.md`, `README.md`
- Add tests for excluded contamination surfaces:
  - product code
  - `.agents/runtime/**`
  - packet/evidence/review/security reports
  - generated validation/context/report output
  - DB/state/cache/log files
  - project-specific requirement/planning/decision documents
  - credentials, local secrets, browser session, raw transcripts

## 4. Scope excluded

- Implementing the export command.
- Creating or deleting target directories.
- Running fresh starter verification.
- Changing root harness behavior.
- Copying root operating harness files into the payload.
- Release, publish, deploy, approval-state mutation, or destructive cleanup.

## 5. Acceptance criteria

- [ ] Promotion boundary contract exists in the payload and can be loaded by tests.
- [ ] Classifier returns include, exclude, or review for representative future-project paths.
- [ ] Exclude rules override include rules.
- [ ] `package.json` is treated as a special merge/classification surface, not a blind full-copy approval.
- [ ] Boundary output includes authority-denial metadata: no release, publish, approval, packet closeout, risk closure, product verification, or residual-risk acceptance.
- [ ] Targeted payload tests prove the contract behavior.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Inspect existing payload command/test patterns | Identify module and test location for promotion contract | File references in closeout |
| T2 | Add RED tests for promotion boundary classification | Tests fail because promotion contract does not exist yet | `node --test .harness/test/promote-starter.test.js` fails |
| T3 | Implement promotion boundary module and contract data | Tests classify include/exclude/review paths correctly | Targeted test passes |
| T4 | Add package script classification and authority metadata | Tests prove `package.json` is special and no-authority fields exist | Targeted test passes |
| T5 | Run packet verification | Payload targeted tests and execute validation pass | Verification commands in closeout |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence. The user objective quoted above explicitly instructs implementation of the five promotion packets; this packet records that approval only for `SH-PROMOTE-001`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root execute validation: `python tools\harness_cli.py validate --for-route execute`.
- Targeted RED/GREEN test: from `final-artifacts\standard-harness`, run `node --test .harness/test/promote-starter.test.js`.
- Related command taxonomy/docs test if package scripts are added in this packet.
- Full payload verification is deferred to later packets unless this packet changes shared CLI behavior.

## 9. Security considerations

- Data/auth/secrets/deployment impact: guarded because the contract must prevent credentials, local sessions, raw transcripts, and project artifacts from being promoted.
- Required security review: packet-bound review before closeout because promotion touches secret and contamination boundaries.
- Rollback or safe recovery: revert the promotion boundary module/tests and rerun targeted payload tests plus root execute validation.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

## 11. Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added payload promotion boundary module at `final-artifacts/standard-harness/.harness/runtime/state/promotion-boundary.js`.
- Added `PROMOTION_BOUNDARY_CONTRACT`, `AUTHORITY_DENIAL`, and path classification helpers.
- Added targeted tests at `final-artifacts/standard-harness/.harness/test/promote-starter.test.js`.
- Contract distinguishes reusable starter files from future product-project contamination.
- `package.json` is classified as a review/merge surface for harness scripts, not blind full-copy approval.
- Authority-denial fields explicitly deny release, publish, implementation approval, packet closeout, risk closure, product verification, and residual-risk acceptance.

### TDD Evidence

- RED: `node --test .harness/test/promote-starter.test.js` failed with `ERR_MODULE_NOT_FOUND` for missing `promotion-boundary.js`.
- GREEN: `node --test .harness/test/promote-starter.test.js` passed with 5 tests.

### Verification Evidence

- `python tools\harness_cli.py validate --for-route execute` passed before implementation.
- `node --test .harness/test/promote-starter.test.js` passed.

### Security Evidence

- Security review: `.harness/reports/security/SECURITY_REVIEW_20260613-142651.md`.
- Decision: `review`.
- Findings are existing payload test fixtures:
  - `final-artifacts\standard-harness\.harness\test\dev05-tooling.test.js:576`
  - `final-artifacts\standard-harness\.harness\test\v2-2-hardening.test.js:77`
- No new secret finding was reported for the promotion boundary module or tests.


## Approval Evidence

- 2026-06-13T14:25:19Z: 2026-06-13 user objective: 5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요.
