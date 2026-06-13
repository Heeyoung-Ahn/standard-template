---
packet_id: SH-PROMOTE-004
packet_type: work
title: 'Fresh Starter Verification'
risk_mode: standard
route: execute
status: closed
approval_status: approved
created: 2026-06-13T14:34:09Z
source_refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', '.harness/packets/closed/SH-PROMOTE-003.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
authority: requires_explicit_user_approval
---
# WORK_PACKET: SH-PROMOTE-004

**Title:** Fresh Starter Verification  
**Risk Mode:** standard  
**Route:** execute  
**Status:** Closed  
**Approval Status:** Approved
**Created:** 2026-06-13

## 1. Objective

Add fresh starter verification lanes so an exported clean starter candidate can be checked as both a reusable payload and an initialized project before it is used for the next product project.

## 2. Source trace

- Source refs: ['.harness/packets/closed/SH-PROMOTE-001.md', '.harness/packets/closed/SH-PROMOTE-002.md', '.harness/packets/closed/SH-PROMOTE-003.md', 'User objective: implement five SH-PROMOTE packets for clean starter regeneration']
- User approval source: 2026-06-13 user objective: "5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요."
- Related decisions:
  - Reusable payload verification and initialized project verification must remain separate.
  - Verification output is evidence-only and cannot become release, publish, approval, closeout, or product verification authority.
- Prior solution memories checked:
  - `.harness/memory/solutions/20260613-124800-first-run-rehearsal-smoke-needs-sync-state.md`
  - `.harness/memory/solutions/20260613-103400-packaging-smoke-must-not-become-release-authority.md`

## 3. Scope included

- Add verification command plan for exported starter candidates.
- Support injected runner for tests and real command execution for CLI `--verify`.
- Include reusable payload checks:
  - `npm install`
  - `npm test`
  - `npm run harness:payload-boundary`
  - `npm run harness:validate`
- Include initialized project checks:
  - `npm run harness:init -- --non-interactive ...`
  - `npm run harness:sync-state`
  - `npm run harness:status`
- Preserve lane separation and no-authority fields.

## 4. Scope excluded

- Product feature verification.
- Live network verification beyond `npm install` when the operator chooses to run it.
- Release, publish, deploy, approval mutation, or packet closeout approval.

## 5. Acceptance criteria

- [ ] Verification plan contains reusable payload and initialized project lanes.
- [ ] `harness:init` is followed by `harness:sync-state` before status.
- [ ] Verification can run through an injected runner for deterministic tests.
- [ ] Failed command produces `block` with next action.
- [ ] Passing commands produce evidence-only `pass`.
- [ ] CLI export can include verification when `--verify` is passed.

## 6. Implementation plan

| Task ID | Task | Acceptance check | Verification |
|---|---|---|---|
| T1 | Add RED verification tests | Tests fail because verification API is missing | `node --test .harness/test/promote-starter.test.js` fails |
| T2 | Implement verification plan and runner | Command sequence and lane separation pass tests | Targeted test passes |
| T3 | Wire `--verify` into promote command | Export output includes fresh verification result | Targeted test passes |
| T4 | Run packet verification | Targeted tests pass | Verification commands in closeout |

## 7. Approval boundary

Implementation may not begin until `approval_status: approved` is set from explicit user evidence. The user objective quoted above explicitly instructs implementation of the five promotion packets; this packet records that approval only for `SH-PROMOTE-004`.

Non-authority examples:

- rough agreement,
- generated summaries,
- handoff text,
- prior planning discussion without a direct approval phrase.

## 8. Verification plan

- Root execute validation: `python tools\harness_cli.py validate --for-route execute`.
- Targeted RED/GREEN test: from `final-artifacts\standard-harness`, run `node --test .harness/test/promote-starter.test.js`.
- CLI dry-run remains available without executing verification.

## 9. Security considerations

- Data/auth/secrets/deployment impact: standard. Verification can run package installation when explicitly requested with `--verify`; docs must make that clear.
- Required security review: not required unless implementation adds secret handling or dependency intake.
- Rollback or safe recovery: revert verification runner changes and rerun targeted tests.

## 10. Compound learning target

Capture reusable learning when this work reveals a repeatable cause, fix, prevention, or review pattern.

## 11. Closeout Evidence

Closed: 2026-06-13 KST

### Implemented

- Added `buildFreshStarterVerificationPlan` and `verifyStarterCandidate`.
- Added `--verify` option to `harness:promote-starter`.
- Verification lanes separate reusable payload commands from initialized project commands.
- Non-interactive init is followed by `harness:sync-state` before `harness:status`.
- Verification output keeps no-authority metadata.

### TDD Evidence

- RED: `node --test .harness/test/promote-starter.test.js` failed because `promote-starter.js` did not provide `verifyStarterCandidate`.
- GREEN: `node --test .harness/test/promote-starter.test.js` passed with 13 tests.

### Verification Evidence

- `python tools\harness_cli.py validate --for-route execute` passed.
- `node --test .harness/test/promote-starter.test.js` passed.

### Security Evidence

- Security review: `.harness/reports/security/SECURITY_REVIEW_20260613-143600.md`.
- Decision: `review`.
- Findings are existing payload test fixtures:
  - `final-artifacts\standard-harness\.harness\test\dev05-tooling.test.js:576`
  - `final-artifacts\standard-harness\.harness\test\v2-2-hardening.test.js:77`


## Approval Evidence

- 2026-06-13T14:34:23Z: 2026-06-13 user objective: 5개의 패킷을 하나 하나 열어서 clean starter 재생성 기능을 구현해 주세요.
