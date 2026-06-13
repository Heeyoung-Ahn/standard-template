---
packet_id: SH-PROMOTE-003
packet_type: work
title: 'Promotion Contamination Audit'
risk_mode: guarded
route: execute
status: closed
approval_status: approved
created: 2026-06-13T14:31:05Z
source_refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-PROMOTE-003

**Title:** Promotion Contamination Audit  
**Risk Mode:** guarded  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Add a contamination audit surface for exported starter candidates so promotion can distinguish clean reusable payloads from product/runtime/evidence/secret-contaminated outputs.

## 2. Source trace

- Source refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
- User approval source: 2026-06-13 user objective: "5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요."
- Related decisions:
  - Audit output is evidence-only and does not approve release, closeout, risk closure, or product verification.
  - Audit lanes must classify product code, runtime state, packet/evidence/report output, generated output, DB/cache/log, secrets/sessions/transcripts, project-specific docs, and provenance gaps.
- Prior solution memories checked:
  - `.harness/memory/solutions/20260613-091100-directional-pilot-evidence-files-must-prove-provenance.md`
  - `.harness/memory/solutions/20260613-082300-directional-pilots-must-separate-evidence-lanes.md`

## 3. Scope included

- Add audit API for a candidate starter directory.
- Return lane-specific findings using `pass`, `warn`, `hold`, and `block`.
- Treat secret/session/raw transcript suspicion as `block`.
- Treat missing provenance/manifest markers as `hold`.
- Integrate audit summary into `harness:promote-starter` export output.

## 4. Scope excluded

- Fresh starter command execution.
- Release or publish approval.
- Full malware/security scanning beyond bounded path/name/content heuristics.
- Destructive cleanup of contaminated targets.

## 5. Acceptance criteria

- [ ] Clean candidate passes contamination audit.
- [ ] Product code contamination blocks.
- [ ] Runtime state contamination blocks.
- [ ] Evidence/report/generated output contamination blocks.
- [ ] Credential/session/transcript contamination blocks.
- [ ] Missing provenance marker holds.
- [ ] Audit report includes no-authority metadata.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add RED contamination audit tests | Tests fail because audit function is missing | `node --test .harness/test/promote-starter.test.js` fails |
| T2 | Implement audit lanes | Fixtures pass/block/hold by lane | Targeted test passes |
| T3 | Include audit in export output | Export result reports audit summary | Targeted test passes |
| T4 | Run packet verification | Targeted tests pass | Verification commands in closeout |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence. The user objective quoted above explicitly instructs implementation of the five promotion packets; this packet records that approval only for `SH-PROMOTE-003`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root execute validation: `python tools\harness_cli.py validate --for-route execute`.
- Targeted RED/GREEN test: from `final-artifacts\standard-harness`, run `node --test .harness/test/promote-starter.test.js`.
- Security review because audit touches secret/session contamination policy.

## 9. Security considerations

- Data/auth/secrets/deployment impact: guarded because audit inspects secret/session/transcript contamination.
- Required security review: packet-bound review before closeout.
- Rollback or safe recovery: revert audit implementation/tests and rerun targeted tests.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

## 11. Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added `auditStarterCandidate` to the payload promotion command module.
- Added contamination lanes for product code, runtime state, evidence/report output, secret/session/transcript files, project-specific docs, generated/excluded surfaces, and provenance.
- Export now writes `.harness/promotion/EXPORT_PROVENANCE.json` and includes `contaminationAudit` in export output.
- Clean `.agents/runtime/.gitkeep` placeholder is allowed while real runtime files remain blocked.

### TDD Evidence

- RED: `node --test .harness/test/promote-starter.test.js` failed because `promote-starter.js` did not provide `auditStarterCandidate`.
- GREEN: `node --test .harness/test/promote-starter.test.js` passed with 11 tests.

### Verification Evidence

- `python tools\harness_cli.py validate --for-route execute` passed.
- `node --test .harness/test/promote-starter.test.js` passed.

### Security Evidence

- Security review: `.harness/reports/security/SECURITY_REVIEW_20260613-143337.md`.
- Decision: `review`.
- Findings are existing payload test fixtures:
  - `final-artifacts\standard-harness\.harness\test\dev05-tooling.test.js:576`
  - `final-artifacts\standard-harness\.harness\test\v2-2-hardening.test.js:77`


## Approval Evidence

- 2026-06-13T14:31:11Z: 2026-06-13 user objective: 5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요.
